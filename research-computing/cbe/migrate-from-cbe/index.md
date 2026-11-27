---
title: Migrate from CBE to CBE.next
description: Ten essential steps to move workloads from the legacy CLIP Batch Environment to CBE.next.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
tags:
- compute
- hpc
- maintenance
status: current
---

# Migrate from CBE to CBE.next

## Overview

Use this guide to move existing workloads from the legacy CLIP Batch Environment (CBE) to CBE.next. It focuses on the 10 essential checks most users need before they run production jobs on the new cluster.

CBE.next keeps the core HPC workflow: you connect to a login node, prepare job scripts, submit work to Slurm, and manage data on shared filesystems. The main changes are access, web applications, software discovery, and validation of existing job scripts against the new platform.

> [!WARNING]
>
> **Migrate before 2026-12-18**
>
> Legacy CBE shuts down on 2026-12-18. Move your data and test each workflow on CBE.next before that date. Data that only exists on legacy CBE storage, such as your legacy home directory, is not available after the shutdown.

## Prerequisites

Before you start, make sure you have:

- Access to the legacy CBE environment so you can inspect existing jobs, software, and data locations.
- Access to CBE.next. Your legacy CBE account is already enabled for CBE.next, so you do not need to request access.
- A current list of your critical batch jobs, interactive workflows, and required software modules.
- Enough time to test representative jobs before production deadlines.

## Get help from an AI assistant

An AI assistant with the CLIP-HPC skills can do much of the routine porting for you. Its `cbe-migrate` skill knows the differences between legacy CBE and CBE.next: old login host names, `/scratch-cbe` and other storage paths, partitions, QOS names such as `c_short` or `g_rapid`, GPU types, modules, conda environments, containers, and the move from JupyterHub, RStudio, and XPRA to OpenOnDemand.

Claude Code and Codex with the skills are already installed on the CBE.next login nodes. On your own computer, see [Use AI assistants with CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>). Copy a legacy job script to CBE.next, start `claude` or `codex` in its directory, and ask, for example:

```text
Port job.sbatch from legacy CBE to CBE.next and explain each change.
```

```text
List what I need to change to run this conda environment.yml and job script on CBE.next.
```

The assistant works through the steps on this page with you. Use them as your checklist either way.

> [!WARNING]
>
> **Review the result before you submit it**
>
> The assistant can make mistakes. Check every changed script and command, especially those that delete or move data, and test with a small job as described in [Run small validation jobs first](<#9-run-small-validation-jobs-first>).

## 1\. Inventory your current CBE workloads

Start with a short inventory of what you currently run on CBE. Include batch jobs, job arrays, interactive sessions, JupyterHub notebooks, RStudio sessions, XPRA workflows, and data transfer jobs.

For each workflow, record:

- The job script or command used to start it.
- Required CPU, memory, runtime, GPU, and temporary storage resources.
- Required software modules, Conda environments, containers, or custom binaries.
- Input, output, scratch, and archive locations.
- Any notification, transfer, or cleanup steps that run before or after the job.

This inventory becomes your migration checklist and helps you avoid moving only the obvious batch scripts while missing supporting data or software dependencies.

## 2\. Set up CBE.next SSH access

CBE.next uses short-lived SSH certificates instead of passwords. Set up your device and connect as described in [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>). It covers managed and unmanaged devices, on the campus network and from anywhere else.

## 3\. Replace old login hostnames

Update local SSH shortcuts, scripts, and documentation that refer to legacy CBE login hosts.

| Legacy CBE pattern | CBE.next replacement |
| --- | --- |
| `ssh cbe.vbc.ac.at` | `ssh cbe.next` |
| `clip-login-0.cbe.vbc.ac.at` or `clip-login-1.cbe.vbc.ac.at` | `cbe.next` SSH alias |
| Direct assumptions about `clip-login-*` hostnames | Use the CBE.next login endpoint |

Avoid hardcoding the full login node hostname unless the support team asks you to do so for troubleshooting.

## 4\. Review storage paths and data lifecycle

Map every data location in your CBE inventory to its CBE.next location. Some storage is shared between both systems, and some is not.

| Legacy CBE path | CBE.next path | What to do |
| --- | --- | --- |
| `/groups/<group>` | `/groups/<group>` | Same storage. No copy needed. |
| `/resources` | `/resources` | Same storage. No copy needed. |
| `/users/$USER` (`$HOME`) | `/users/$USER` (`$HOME`) | Separate home directories. Copy what you still need. |
| `/scratch-cbe/users/$USER` (`$SCRATCHDIR`) | `/scratch/users/$USER` (`$SCRATCHDIR`) | **Path changes.** Different filesystem. Copy only what you need. Files on `/scratch` are deleted after 28 days. |
| `/scratch` (the clustertmp share) | `/clustertmp` | **Path changes.** Same data in a new place. |
| `/programs` | `/programs` | SBGrid software. |

> [!WARNING]
>
> **`/scratch` is a different place on CBE.next**
>
> The files you know from `/scratch` on legacy CBE are in `/clustertmp` on CBE.next. On CBE.next, `/scratch` is new, separate storage.

### Update the paths in your scripts

Your scripts do not show an error if they still use the old paths. They read or write in the wrong place. Change the paths before you run a script on CBE.next.

To find the lines you need to change, search your scripts for `scratch`:

```bash
grep -rn scratch ~/my-scripts/
```

Change each path as shown in the table:

| In your legacy script | On CBE.next, write |
| --- | --- |
| `/scratch/...` | `/clustertmp/...` |
| `/scratch-cbe/users/<your-vbc-username>/...` | `$SCRATCHDIR/...` |

For example, this legacy line copies an input file from clustertmp to your scratch directory:

```bash
cp /scratch/clipster/input.fa /scratch-cbe/users/clipster/run1/
```

On CBE.next, the same line reads:

```bash
cp /clustertmp/clipster/input.fa $SCRATCHDIR/run1/
```

> [!TIP]
>
> **Use `$SCRATCHDIR` instead of the full path**
>
> `$SCRATCHDIR` always points to your own scratch directory, on legacy CBE and on CBE.next. If your scripts use it, you do not need to change your scratch paths again.

### Choose where your data belongs

For each workflow, decide where each data class belongs:

- **Source code and job scripts**: `$HOME` or group storage.
- **Shared group data**: `/groups/<group>`.
- **Large active job data**: `$SCRATCHDIR`.
- **Per-job temporary files**: `/tmp` (`$TMPDIR`), or `/dev/shm` for many small files.
- **Long-term archive data**: persistent storage, not scratch.

> [!CAUTION]
>
> **Scratch storage is not an archive**
>
> Files on `/scratch` are deleted after 28 days. Do not use scratch as the only copy of important data.

See [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) for the details of each filesystem.

## 5\. Move only the data you still need

Clean up before transferring data. Do not copy entire legacy scratch trees unless you have confirmed that the data is still needed.

Use this approach:

1. Keep source code, job scripts, configuration files, and small reference inputs.
2. Move required active datasets to the appropriate CBE.next storage location.
3. Archive completed results that are not needed for active computation.
4. Delete temporary files, old logs, intermediate outputs, and failed test runs.
5. Record where each migrated dataset lives on CBE.next.

`/groups` and `/resources` are visible on both systems, so you do not need to copy their contents. Only your home directory and `/scratch-cbe` need copying.

The safest route is to copy through a share that both systems mount, such as `/groups` or the clustertmp share. Legacy CBE mounts the clustertmp share as `/scratch`, so on legacy CBE copy your data there:

```bash
mkdir -p /scratch/<your-vbc-username>/migration
rsync --archive --partial --info=progress2 $HOME/my-project/ /scratch/<your-vbc-username>/migration/my-project/
```

Then, on CBE.next, copy the data from the shared location to its final place:

```bash
rsync --archive --partial --info=progress2 /clustertmp/<your-vbc-username>/migration/my-project/ $HOME/my-project/
```

Before you remove any copy, check that the new copy is complete. On CBE.next, compare the staged data with its final place:

```bash
rsync --archive --checksum --dry-run --itemize-changes /clustertmp/<your-vbc-username>/migration/my-project/ $HOME/my-project/
```

The command copies nothing. It compares the file contents by checksum and lists every file that is missing or different in the copy. If it lists no files, the copy is complete. If it lists files, run the copy command again, then repeat the check. Use the same check on legacy CBE, between your original data and the staged copy, before you delete anything there.

Remove the staged copy from `/clustertmp` when you are done, because it is a shared area. For data that belongs to your group, stage it in `/groups/<group>` instead. Keep data that you copy from `/scratch-cbe` on `/scratch` only while you work with it, and remember the 28-day deletion.

For large transfers, run `rsync` inside a batch job and not on a login node. See [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) for more transfer methods. If you are unsure which transfer path is appropriate, ask in the CBE.next MS Teams channel before moving multi-terabyte datasets.

## 6\. Rebuild your software environment

Legacy CBE jobs often relied on Lmod module names, the `/software` tree, Conda environments, or Singularity containers. CBE.next introduces a new software environment based on EESSI and related module sources.

For each workflow:

1. List the modules loaded by the legacy job script.
2. Search for equivalent software on CBE.next.
3. Replace legacy module names and versions with CBE.next module names and versions.
4. Recreate Conda, Python, R, or other user environments where needed.
5. Rebuild containers if they depend on legacy CBE paths, drivers, MPI libraries, or module trees.

Legacy toolchains such as `foss-2018b`, `foss-2019b`, and the `/software/2020` tree are gone. The CBE.next default modules `EESSI/2025.06` and `CBE/2025.06` provide current replacements.

Do not copy conda environment directories from legacy CBE: they only work at their original path. Export each environment on legacy CBE and create it again on CBE.next:

```bash
# On legacy CBE
conda env export -n my-analysis --from-history > environment.yml
```

```bash
# On CBE.next, after copying environment.yml
conda env create -n my-analysis -f environment.yml
```

If `environment.yml` lists the `defaults` channel, replace it with `conda-forge` first. If you installed your own Anaconda or Miniconda on legacy CBE, do not copy it to CBE.next: use the provided Miniforge instead. See [Conda environments](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md#conda-environments>) for why Anaconda and Miniconda must not be used, the other export formats, and using environments in jobs.

See [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>) for the CBE.next software environment entry point.

> [!NOTE]
>
> **Avoid legacy paths in new environments**
>
> Do not keep references to `/software` or other legacy CBE module paths unless CBE.next documentation explicitly tells you to use them.

## 7\. Update Slurm job scripts

CBE and CBE.next both use Slurm, but node names, partitions, features, quality of service settings, and available hardware can differ. Review each `#SBATCH` block instead of assuming it will run unchanged.

Check these directives first:

- `--partition`
- `--qos`
- `--time`
- `--nodes`
- `--ntasks`
- `--cpus-per-task`
- `--mem` or `--mem-per-cpu`
- `--gres` or GPU-related options
- `--constraint` or feature requests
- `--reservation`
- `--output`, `--error`, and mail notification settings

Map legacy partitions and quality of service (QOS) settings like this:

| Legacy CBE | CBE.next |
| --- | --- |
| Partition `c` | Partition `c` (the default). |
| Partition `m` | Partition `m`, with four high-memory nodes and about 7.9 TB of RAM each. Batch jobs must request at least 200 GB (204,800 MB) per node with `--mem`, interactive sessions at least 128 GB; scripts with a smaller or no memory request are rejected. |
| Partition `g` | Partition `g`. Request GPUs by their CBE.next type, for example `--gres=gpu:nvidia_b200:N`, or `--gres=gpu:nvidia_b200_1g.23gb:N` for a GPU slice. The A100 and RTX 6000 nodes move to CBE.next as legacy CBE is retired, with the types `nvidia_a100-sxm4-40gb` and `quadro_rtx_6000`; P100 and V100 GPUs are not part of CBE.next. See [GPU types](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-types>). |
| QOS `c_short`, `m_long`, `g_rapid`, and similar | The same names and run times exist on CBE.next. You can also write `--qos=short`, `--qos=long`, and so on; a submit hook adds the partition prefix. The resource limits per QOS differ from legacy CBE; see [Partitions, time limits, and QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>). |
| QOS `grid_generic` | No direct replacement. Submit grid work through your experiment's framework (CRAB, JAliEn, or gbasf2); the partition `grid` only takes pilot jobs from the compute element. Run local analysis in the partition `c`. See [Grid computing and the Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>). |

Keep or adapt your `--qos` options as described above, and always set `--time` within the limit of the QOS.

Mail notifications are disabled on CBE.next. See [Job notifications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#job-notifications>) for alternatives.

Keep the script portable where possible. Prefer generic resource requests over old node names such as `clip-c*`, `clip-g*`, or `clip-m*`.

## 8\. Replace interactive services with OpenOnDemand

Legacy CBE offered several interactive access paths, including JupyterHub, RStudio, and XPRA. On CBE.next, OpenOnDemand is the replacement entry point for web-based applications, web shell access, and filesystem access.

Open the [OpenOnDemand web applications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) page and test each interactive workflow you use:

- Jupyter notebooks or JupyterLab sessions.
- RStudio sessions.
- Web-based shell access.
- Browser-based file access.
- Graphical applications in the Remote Desktop, which replaces XPRA.

On CBE.next, `--qos=interactive` is enough to use the interactive reservations `interactive` and `interactive_gpu`; see [Interactive reservation](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>). Sessions started with `salloc` or `srun --pty bash` end after at most 4 hours. If a workflow depended on an old CBE interactive reservation or XPRA-specific setup, test it from OpenOnDemand before you remove the legacy workflow.

## 9\. Run small validation jobs first

Do not make the first CBE.next run a full production workload. Submit a small test job that exercises the same software, input data, output location, and resource pattern.

Use Slurm tools to inspect the result:

```bash
sbatch test-job.sbatch
squeue --me
```

After the job finishes, check:

- The job completed with the expected exit code.
- Output and error logs were written to the expected location.
- Software versions match your expectations.
- Runtime, CPU, memory, and GPU usage look reasonable.
- Temporary data was cleaned up or staged out correctly.
- Output files match a known-good CBE result for the same test input, if available.

Only scale up after the representative test succeeds.

## 10\. Document the migrated workflow and retire the legacy one

After a workflow runs successfully on CBE.next, update your group documentation and mark the old CBE workflow as retired.

Record:

- The CBE.next login method and web application entry point.
- The final job script location.
- The required modules, environments, or containers.
- The input, output, scratch, and archive paths.
- The validation result and date.
- Any differences from the old CBE workflow.

Keep the old script for reference until the group confirms the CBE.next workflow works for all expected cases. Then remove or clearly label the old script so users do not submit new production work to the legacy platform by mistake.

## Migration checklist

Work through these steps in order:

1. Inventory legacy CBE workloads.
2. Confirm CBE.next account and SSH certificate access.
3. Replace old login hostnames with `cbe.next`.
4. Map storage paths and lifecycle requirements.
5. Clean and move only required data.
6. Rebuild modules, environments, and containers.
7. Update Slurm resource requests.
8. Move interactive workflows to OpenOnDemand.
9. Run representative validation jobs.
10. Document the CBE.next workflow and retire the old CBE workflow.

## Related documentation

- [CBE.next overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>)
- [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>)
- [OpenOnDemand web applications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>)
- [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>)
- [Legacy CBE overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>)
- [Use AI assistants with CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>)
- [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>)
- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>)
- [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>)
