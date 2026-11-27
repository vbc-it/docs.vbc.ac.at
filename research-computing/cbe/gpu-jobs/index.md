---
title: Submit GPU jobs on CBE.next
description: Request NVIDIA B200, NVIDIA A100, or Quadro RTX 6000 GPUs, whole or as MIG slices, on the CBE.next GPU nodes and verify your allocation.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
tags:
- workflow
- compute
- hpc
status: current
---

# Submit GPU jobs on CBE.next

The GPU nodes of CBE.next (partition `g`) have NVIDIA B200, NVIDIA A100, and Quadro RTX 6000 GPUs. Some nodes offer their GPUs whole; others split them into smaller, isolated MIG (Multi-Instance GPU) slices. Request the GPU type that matches your workload instead of always requesting the largest GPU. For the node classes and their CPUs and memory, see [GPUs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#gpus>).

Upstream documentation (external): [Slurm generic resource scheduling (GRES)](<https://slurm.schedmd.com/gres.html>), [NVIDIA MIG user guide](<https://docs.nvidia.com/datacenter/tesla/mig-user-guide/>).

## Check the current GPU configuration

GPU nodes, their GPU types, and the MIG layout can change, and G4 and G3 nodes are still moving over from legacy CBE. Check the current configuration before you write a job script:

```bash
sinfo -p g -N -o "%N %G %f"
```

Each line shows a node, its GPU type and count, and its [node features](<#gpu-node-features>), for example (shortened):

```console
cbe-g5-1 gpu:nvidia_b200_1g.23gb:56 nodegroup_g5,gpu,b200,mig
cbe-g5-3 gpu:nvidia_b200:8 nodegroup_g5,gpu,b200,fullgpu
cbe-g4-4 gpu:nvidia_a100-sxm4-40gb:4 nodegroup_g4,gpu,a100,fullgpu
cbe-g3-1 gpu:quadro_rtx_6000:4 nodegroup_g3,gpu,rtx6000,fullgpu
```

For the details of one node, run `scontrol show node <node-name>`.

### GPU types

Request a GPU by its type, with `--gres=gpu:<type>:<count>`:

| GPU type | GPU | GPU memory | Node class |
| --- | --- | --- | --- |
| `nvidia_b200` | NVIDIA B200, whole | about 180 GB | G5 |
| `nvidia_b200_1g.23gb` | MIG slice of a B200, 1 of 7 compute slices | 23 GB | G5 |
| `nvidia_a100-sxm4-40gb` | NVIDIA A100, whole | 40 GB | G4 |
| `nvidia_a100_3g.20gb` | MIG slice of an A100, 3 of 7 compute slices | 20 GB | G4 |
| `quadro_rtx_6000` | Quadro RTX 6000, whole | 24 GB | G3 |

The MIG layout is set per node: a node offers either whole GPUs or only MIG slices. A G5 MIG node has 56 slices (7 per GPU), and a G4 MIG node has 8 slices (2 per GPU). Larger GPUs count more toward your fair-share usage; see [GPUs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#gpus>) for the weights.

> [!NOTE]
>
> **Request a GPU type or the `fullgpu` feature**
>
> An untyped request such as `--gres=gpu:1` on its own gets whichever GPU is free first, which can be a MIG slice or an RTX 6000. Request a [GPU type](<#gpu-types>), or add `--constraint=fullgpu` to get any whole GPU; see [Request any full GPU](<#request-any-full-gpu>).

## Choose a GPU type

Use a whole **B200** (`nvidia_b200`) when your job:

- Needs more than 40 GB of GPU memory on one GPU, up to about 180 GB.
- Uses several GPUs together in the same job, for example with NCCL or NVLink.
- Runs large training workloads or other jobs that need maximum GPU compute throughput.

Use a whole **A100** (`nvidia_a100-sxm4-40gb`) when your job needs a whole GPU and fits in 40 GB of GPU memory, for example training or fine-tuning medium-sized models.

Use a **Quadro RTX 6000** (`quadro_rtx_6000`) for single-GPU jobs that fit in 24 GB and do not need newer GPU features such as BF16.

Use a **MIG slice** (`nvidia_b200_1g.23gb` or `nvidia_a100_3g.20gb`) when your job:

- Fits comfortably in 23 GB (B200 slice) or 20 GB (A100 slice) of GPU memory.
- Is a single-GPU workload, such as inference, small-model training, or interactive development.
- Benefits from running alongside other users' jobs on hardware that would otherwise sit idle.

> [!WARNING]
>
> **MIG instances cannot be combined for multi-GPU jobs**
>
> Each MIG instance is an isolated slice of a GPU. Slurm can allocate MIG instances from different physical GPUs to the same job, but the instances cannot communicate directly (no NVLink or peer-to-peer access between instances). Do not request multiple MIG instances for a job that expects to use multi-GPU communication; request whole GPUs instead, for example `gpu:nvidia_b200`.

## GPU request rules

The submit hook rejects jobs on partition `g` that do not use a GPU:

- Request at least one GPU, with `--gres=gpu:<type>:N` or `--gpus=N`. A job without a GPU request, a `--gres` without a GPU, or a GPU count of 0 is rejected.
- The rule also applies when `g` is one of several partitions, for example `--partition=c,g`.
- If you request GPUs per socket or per task, for example with `--gpus-per-task`, also set `--ntasks`.
- `--exclusive` allocates the whole node: all CPUs, all its GPUs or MIG slices, and all memory, and your account is charged for all of it. Request at least one GPU anyway. Without `--exclusive`, jobs share the node and get only the GPUs they request.

## Request a whole GPU

```bash
#!/usr/bin/env bash
#SBATCH --job-name=gpu-example
#SBATCH --partition=g
#SBATCH --gres=gpu:nvidia_b200:1
#SBATCH --time=01:00:00
#SBATCH --cpus-per-task=8
#SBATCH --mem=64G
#SBATCH --output=logs/%x-%j.out
#SBATCH --error=logs/%x-%j.err

set -euo pipefail
module load <software-name>/<version>
nvidia-smi -L
srun <application> <input-file>
```

For a whole A100 or RTX 6000, use `--gres=gpu:nvidia_a100-sxm4-40gb:1` or `--gres=gpu:quadro_rtx_6000:1` instead. Increase the count up to the number of GPUs the node reports (8 B200, or 4 A100 or RTX 6000), and scale `--cpus-per-task` and `--mem` to match. Requesting a GPU does not automatically reserve CPUs or memory for you; set both explicitly for your workload. G4 and G3 nodes have fewer CPUs and less memory than G5 nodes, and Slurm counts their CPUs as hardware threads; see [GPUs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#gpus>).

## Request a MIG slice

```bash
#!/usr/bin/env bash
#SBATCH --job-name=mig-example
#SBATCH --partition=g
#SBATCH --gres=gpu:nvidia_b200_1g.23gb:1
#SBATCH --time=01:00:00
#SBATCH --cpus-per-task=4
#SBATCH --mem=16G
#SBATCH --output=logs/%x-%j.out
#SBATCH --error=logs/%x-%j.err

set -euo pipefail
module load <software-name>/<version>
nvidia-smi -L
srun <application> <input-file>
```

For a slice of an A100, use `--gres=gpu:nvidia_a100_3g.20gb:1`. Use a smaller CPU and memory request for MIG jobs, since each slice has a fraction of the node's compute and memory available. Create `logs` before submitting, and replace the placeholders with your module name and application command.

## Request any full GPU

If your job needs a whole GPU but not a particular model, request an untyped GPU together with the node feature `fullgpu`. Slurm then starts the job on whichever whole B200, A100, or RTX 6000 GPU is free first, and never on a MIG slice:

```bash
#SBATCH --partition=g
#SBATCH --gres=gpu:1
#SBATCH --constraint=fullgpu
```

To allow only some GPU models, combine `fullgpu` with the model features. This request gets any whole A100 or B200:

```bash
#SBATCH --gres=gpu:1
#SBATCH --constraint=fullgpu&(a100|b200)
```

For one model only, request its GPU type instead, for example `--gres=gpu:nvidia_b200:1`; it needs no constraint. On the command line, quote the constraint so the shell does not interpret `&`, `|`, and the parentheses, for example `salloc --partition=g --gres=gpu:1 --constraint="fullgpu&(a100|b200)" --time=00:30:00`.

### GPU node features

Each GPU node has these Slurm node features:

| Feature | Nodes |
| --- | --- |
| `gpu` | Every GPU node |
| `b200`, `a100`, `rtx6000` | Nodes with NVIDIA B200, A100, or Quadro RTX 6000 GPUs |
| `fullgpu` | Nodes whose GPUs are whole, not split into MIG slices |
| `mig` | Nodes whose GPUs are split into MIG slices |
| `nodegroup_g5`, `nodegroup_g4`, `nodegroup_g3` | The node class: G5 (B200), G4 (A100), or G3 (RTX 6000) |

A node has either `fullgpu` or `mig`, never both. The command in [Check the current GPU configuration](<#check-the-current-gpu-configuration>) lists the features of each node.

`--constraint` combines features with `&` (and), `|` (or), and parentheses. It has no "not": a request such as `--constraint=!mig` fails with `Invalid feature specification`. Use `fullgpu` instead of excluding MIG nodes, and do not list MIG nodes with `--exclude`, because the MIG layout of the nodes can change.

## Run an interactive GPU session

```bash
salloc --partition=g --gres=gpu:nvidia_b200_1g.23gb:1 --time=00:30:00 --cpus-per-task=4 --mem=16G
```

`salloc` runs in the interactive QOS by default, so the session gets the highest priority and uses the [interactive GPU reservation](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>), which holds MIG instances during working hours. The [interactive QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>) allows at most 2 GPUs per user, and `salloc` sessions end after at most 4 hours. Replace `--gres=gpu:nvidia_b200_1g.23gb:1` with another [GPU type](<#gpu-types>), such as `--gres=gpu:nvidia_b200:1`, for a whole GPU; the reservation only holds B200 MIG slices, so other types start outside it. For notebook, RStudio, or other browser-based GPU sessions, use [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) where the application offers GPU options.

## Verify your allocation

Confirm which GPU or MIG instance Slurm assigned before you start production work. Run these commands inside your job script or interactive session, not on the login node. Inside the allocation you do not need `srun`:

```bash
nvidia-smi -L
echo "${CUDA_VISIBLE_DEVICES}"
```

A whole-GPU allocation reports a single physical GPU. A MIG allocation reports the parent GPU plus the specific MIG device, for example:

```console
GPU 0: NVIDIA B200 (UUID: GPU-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
  MIG 1g.23gb     Device  0: (UUID: MIG-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
```

`CUDA_VISIBLE_DEVICES` contains the GPU or MIG instance UUIDs Slurm allocated to your job. Most GPU-aware applications and frameworks read this variable automatically; you do not need to set it yourself.

> [!WARNING]
>
> **Containers and `--cleanenv`**
>
> Do not run Apptainer or Singularity containers with `--cleanenv` on the GPU nodes. The option removes `CUDA_VISIBLE_DEVICES` from the container, and the application can then fail to detect the GPU that Slurm allocated to your job. The same option works on the older GPUs of the legacy CBE cluster. If you need a clean container environment, pass the variable through explicitly with `--env CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES}"`.

Check GPU usage after the job finishes:

```bash
sacct -j <job-id> --format=JobID,JobName,AllocTRES%40,Elapsed,State
```

The `AllocTRES` field lists the allocated GPUs by type, for example `gres/gpu:nvidia_a100-sxm4-40gb=1`, alongside CPU and memory.

## Related documentation

- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>)
- [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>)
- [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>)
- [Troubleshoot CBE.next and get support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>)
