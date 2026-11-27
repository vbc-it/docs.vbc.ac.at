---
title: CBE.next workflow
description: Follow the CBE.next user journey from access and data placement through software, jobs, results, and support.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md
last_updated: '2026-10-16'
section: Research computing
audience:
- hpc-users
tags:
- workflow
- compute
- storage
- support
- hpc
status: current
---

# CBE.next workflow

Use this workflow when starting a new analysis or moving an existing workload to CBE.next. If you have not connected to CBE.next yet, start with the [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>). To move work from legacy CBE, also follow [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>).

Upstream documentation (external): [Slurm](<https://slurm.schedmd.com/documentation.html>), [EESSI](<https://www.eessi.io/docs/>), [Lmod](<https://lmod.readthedocs.io/en/latest/>).

## 1\. Get access

Confirm that your account is enabled for CBE.next (see [Account](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#account>) in the quick start). Then choose an access route:

- **Command line:** follow [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>).
- **Browser:** open [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>).

## 2\. Plan data placement

| Data | Place it in | Avoid |
| --- | --- | --- |
| Job scripts, configuration, and small source files | Your home directory (`$HOME`) or `/groups/<group>` | Temporary job storage |
| Shared inputs and results | Group storage (`/groups/<group>`) | Personal home directories |
| Large intermediate files | Scratch (`$SCRATCHDIR`), deleted after 28 days | Keeping the only copy on scratch |
| Per-job temporary files | The per-job `/tmp` (`$TMPDIR`), or `/dev/shm` for many small files | `/groups` and `$HOME` |
| Completed results kept long term | Supported persistent or archive storage | Scratch |

See [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) before starting a large transfer. Storage names and policies from legacy CBE do not automatically apply to CBE.next.

## 3\. Select software

```bash
module avail
module spider <software-name>
module load <software-name>/<version>
module list
```

See [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>) for EESSI, module hygiene, environments, and reproducibility.

## 4\. Describe the job

Write a Slurm submission script that requests only the runtime, CPU, memory, and GPU resources the work needs. See [Cluster resources and scheduling](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>) for the partitions and node types. Do not copy legacy node names, partitions, reservations, or quality-of-service values into a CBE.next script.

See [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>) for examples and command references.

## 5\. Validate at small scale

Run a representative small input before scaling up. Check exit status, logs, software versions, expected output, runtime, memory use, paths, and cleanup of temporary files.

## 6\. Monitor and collect results

Use `squeue --me` while jobs are queued or running. After completion, inspect accounting information:

```bash
sacct -j <job-id> --format=JobID,State,ExitCode,Elapsed,AllocCPUS,MaxRSS
```

Move retained results from temporary storage to persistent project storage or an archive, then remove disposable intermediates.

## 7\. Record a reproducible workflow

Keep the final submission script, exact software versions, environment or container definition, input and output locations, resource requests, a small validation case, and its validation date with the project.

## 8\. Get support

Start with [CBE.next troubleshooting and support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>). Include the job ID, commands, relevant log excerpts, and time of the problem. Never include passwords, private keys, or access tokens.
