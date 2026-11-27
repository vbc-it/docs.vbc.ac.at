---
title: CBE.next cluster resources and scheduling
description: Reference for CBE.next compute nodes, GPUs, network, scratch storage, partitions, QOS, job priority, backfill, the interactive QOS and reservations, and maintenance.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
tags:
- reference
- compute
- scheduling
- hpc
status: current
---

# CBE.next cluster resources and scheduling

This page describes what hardware CBE.next offers and how Slurm decides which job runs next. Use it to size your requests and to understand why a job waits.

Upstream documentation (external): [Slurm](<https://slurm.schedmd.com/documentation.html>).

## Compute nodes

CBE.next has three partitions. Each column of the table describes the nodes of one partition:

| Partition | `c` (default) | `g` | `m` |
| --- | --- | --- | --- |
| Node names | `cbe-c3-[1-12]` | `cbe-g5-*`, `cbe-g4-*`, `cbe-g3-*` | `cbe-m3-[1-4]` |
| Nodes | 12 | 28 when complete; see [GPUs](<#gpus>) | 4 |
| CPU | AMD EPYC Zen5 | by node class; see [GPUs](<#gpus>) | 4× Intel Xeon Platinum 8460H |
| Cores per node | 192 | 32 to 192 | 160 |
| Memory per node | about 754 GB | about 188 GB to 1.5 TB | about 7.9 TB |
| Default memory per CPU | 3,800 MB | 7,600 MB | 3,800 MB |
| GPUs per node | none | 8× NVIDIA B200, 4× NVIDIA A100, or 4× Quadro RTX 6000 | none |

Further CPU nodes form the partition `grid` for grid experiment jobs; see [Partitions, time limits, and QOS](<#partitions-time-limits-and-qos>).

The `c`, `m`, and G5 nodes do not use simultaneous multithreading (SMT), so one CPU in Slurm is one physical core. The G4 and G3 GPU nodes use SMT with two hardware threads per core: Slurm counts 64 CPUs on their 32 cores, and `--cpus-per-task` counts hardware threads.

Use the partition `m` only for jobs that need more memory than a `c` node has. Slurm rejects `m` batch jobs that do not request memory, or that request less than 200 GB (204,800 MB) per node. Interactive sessions on `m` need at least 128 GB (131,072 MB). Request the memory per node with `--mem`, for example `--mem=2T`.

Every job gets a private `/tmp` (`$TMPDIR`) on the fast BeeGFS filesystem and a private `/dev/shm` in its memory. Slurm deletes both when the job ends. See [Per-job temporary storage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#per-job-temporary-storage>).

Slurm accepts job arrays with indices 0 to 3000.

## GPUs

The partition `g` has three classes of GPU nodes. The G4 and G3 nodes move from legacy CBE to CBE.next as legacy CBE is retired, so the table shows the target:

| Node class | GPUs per node | CPU | Cores (CPUs in Slurm) | Memory | Nodes | GPUs |
| --- | --- | --- | --- | --- | --- | --- |
| G5 | 8× NVIDIA B200 | AMD EPYC Zen5 | 192 (192) | about 1.5 TB | 8 | 64 |
| G4 | 4× NVIDIA A100-SXM4-40GB | 2× Intel Xeon Gold 6326 | 32 (64, SMT) | about 503 GB | 10 | 40 |
| G3 | 4× Quadro RTX 6000 | 2× Intel Xeon Gold 6226R | 32 (64, SMT) | about 188 GB | 10 | 40 |
| **Total** |  |  |  |  | **28** | **144** |

> [!NOTE]
>
> **G4 and G3 nodes are still moving**
>
> Until legacy CBE is shut down, only some of the G4 and G3 nodes are part of CBE.next. A node can also show fewer GPUs than its class while one is being repaired. List the current GPU nodes, their GPU types and counts, and their node features with `sinfo -p g -N -o "%N %G %f"`.

Some nodes split all their GPUs into MIG slices. Currently half of the G5 nodes have whole B200 GPUs and half have MIG slices, which gives 32 whole B200 GPUs and 224 B200 slices. See [GPU types](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-types>) for the GPU and slice types and the request syntax.

Each GPU node has Slurm node features for its GPU model (`b200`, `a100`, or `rtx6000`) and for its layout: `fullgpu` if its GPUs are whole, `mig` if they are split into MIG slices. Request any whole GPU with `--gres=gpu:1 --constraint=fullgpu`; see [GPU node features](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-node-features>).

GPU types count differently toward your [fair-share](<#job-priority-and-fair-share>) usage. Slurm weights each allocated GPU by its type:

| GPU type | Weight per GPU or slice |
| --- | --- |
| `nvidia_b200` | 24 |
| `nvidia_b200_1g.23gb` | 3.43 |
| `nvidia_a100-sxm4-40gb` | 6 |
| `nvidia_a100_3g.20gb` | 3 |
| `quadro_rtx_6000` | 2 |

## Interconnect

All nodes connect over 400 Gbit/s Ethernet with RDMA over Converged Ethernet (RoCEv2). The fabric is lossless through priority flow control. Measurements on the production network:

- about 334 Gb/s for a single stream on a 400 Gbit/s link;
- about 10.5 Tb/s cross-leaf bisection bandwidth;
- no packet loss or retransmits in production storage runs.

For MPI and NCCL jobs, Slurm sets `UCX_NET_DEVICES` and `NCCL_IB_HCA` for you in the task prolog. Do not override them, or your job may fall back to a slower network path.

## Scratch storage performance

`/scratch` is an all-flash BeeGFS parallel file system with 12 storage servers and 180 NVMe targets. Nodes access it over RDMA, and GPUDirect Storage is supported.

An IO500 run on 2026-10-10 with 8 GPU nodes as clients measured:

- 155 GiB/s bandwidth score;
- up to 607 GiB/s large-file write;
- 289 GiB/s shared-file read.

Your jobs will see less when many users share the file system.

Files on `/scratch` use a default stripe count of 1, so each file lives on one storage target. Wider striping helps large files that many nodes access at once.

For capacity, striping, and the cleanup policy, see [Scratch](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#scratch>) in Choose storage and transfer data.

## Partitions, time limits, and QOS

The partition decides which nodes run your job. The quality of service (QOS) decides how long the job may run, how much of the cluster you can use at once, and how much priority the job gets. The partitions themselves have no time limit.

Each partition has its own set of QOS: `c_rapid`, `c_short`, `c_medium`, and `c_long` on `c`, and the same levels with the prefix `g_` or `m_` on `g` and `m`. You do not need to type the prefix. A submit hook rewrites `rapid`, `short`, `medium`, and `long` to the QOS of the partition you submit to, so `--partition=g --qos=long` runs with `g_long`. Batch jobs without `--qos` get the `short` QOS of their partition. Jobs without a batch script, such as `salloc`, get the [interactive QOS](<#interactive-qos>) instead.

| QOS level | Maximum run time | Priority | Use for |
| --- | --- | --- | --- |
| `rapid` | 1 hour | high | Tests and very short jobs |
| `short` (default) | 8 hours | high | Most jobs |
| `medium` | 2 days | medium | Jobs that cannot finish in 8 hours |
| `long` | 14 days | low | Jobs that cannot be split or checkpointed |
| `interactive` | 12 hours (4 hours for `salloc`) | highest | Interactive sessions and OpenOnDemand; see [Interactive QOS](<#interactive-qos>) |

Slurm rejects a job at submission if it asks for more than its QOS allows, for example `--time=12:00:00` with the `short` QOS. Choose the shortest level that fits your run time:

```bash
sbatch --partition=c --qos=medium --time=30:00:00 my-job.sh
```

### Submission rules

The submit hook also checks each job's request. Slurm rejects a job that breaks one of these rules, with a message that explains the problem:

- **All partitions:** `--mem=0`, `--mem-per-cpu=0`, and `--mem-per-gpu=0` (all memory of the node) are not allowed. Request the memory the job needs.
- **Partition `m`:** the job must request memory: at least 200 GB (204,800 MB) per node with `--mem`, or 1,280 MB per CPU with `--mem-per-cpu`. Interactive sessions, such as OpenOnDemand and `salloc`, need at least 128 GB (131,072 MB) per node.
- **Partition `g`:** the job must request at least one GPU, with `--gres=gpu:...` or `--gpus`. The rules also apply when `g` is one of several partitions, for example `--partition=c,g`. See [Submit GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-request-rules>).
- **`--exclusive`:** the job gets whole nodes, with all CPUs, GPUs, and memory, whatever it requests, and the accounting records all of them. A memory request is ignored. To run smaller tasks on the node, start them with `srun` inside the allocation, for example `srun --ntasks=1 --cpus-per-task=8 --mem=32G --exact <command>`.
- **Jobs without a batch script**, such as `salloc` or `srun` outside a job, can run for at most 4 hours, whatever their QOS. Use [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) for longer interactive sessions.

For the messages the hook prints, see [Messages at submission](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#messages-at-submission>).

### Resource limits per QOS

Several QOS limit how much of a partition you can use at the same time. *Per user* limits count all your running jobs in that QOS. *Total* limits count the running jobs of all users in that QOS. Jobs over a limit wait with a reason such as `QOSMaxCpuPerUserLimit` or `QOSGrpCpuLimit`.

| QOS | Per user | Total for all users |
| --- | --- | --- |
| `c_rapid` | no limit | no limit |
| `c_short` | 1,152 CPUs and about 4,300 GB memory | no limit |
| `c_medium` | 460 CPUs and about 1,720 GB memory | 1,152 CPUs and about 4,300 GB memory |
| `c_long` | 230 CPUs and about 860 GB memory | 460 CPUs and about 1,720 GB memory |
| `g_rapid`, `g_short` | no limit | no limit |
| `g_medium` | 16 whole B200 GPUs, 112 B200 MIG slices, 128 GPUs and slices of all types together, 768 CPUs, and about 5,740 GB memory | same as per user |
| `g_long` | 8 whole B200 GPUs, 56 B200 MIG slices, 64 GPUs and slices of all types together, 384 CPUs, and about 2,870 GB memory | same as per user |
| `m_rapid`, `m_short`, `m_medium`, `m_long` | no limit | no limit |

Always set `--time` explicitly as well. A realistic run time helps the scheduler start your job earlier (see [Backfill scheduling](<#backfill-scheduling>)).

To see your effective limits and the current partition load, run `showuserlimits` and `showpartitions`. To list all QOS with their limits, run:

```bash
sacctmgr show qos format=Name,Priority,MaxWall,MaxTRESPU%60,GrpTRES%60
```

> [!NOTE]
>
> **Grid partition**
>
> The partition `grid` uses the QOS `grid_generic`. It only receives pilot jobs that the grid compute element routes to it; users don't submit to it with `sbatch`, and `sinfo` does not list it for most users. See [Grid computing and the Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>).

### Interactive QOS

The QOS `interactive` has the highest priority on the cluster, so interactive jobs start quickly. In exchange, its resources are very limited. Per user, all running jobs in the QOS together can use at most:

- 5 jobs;
- 48 CPUs;
- 2 GPUs, full GPUs and MIG slices counted together;
- 1,000 GB memory.

Jobs with a batch script, such as [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) sessions, can run for up to 12 hours. Jobs without a batch script, such as `salloc` and `srun` outside a job, can run for at most 4 hours. The QOS is available on all three partitions under the same name.

The submit hook routes interactive sessions to this QOS and to the [interactive reservation](<#interactive-reservation>) of the partition:

- OpenOnDemand submits every session to the QOS `interactive`, so open sessions count against the same limits as your `salloc` sessions.
- `salloc` and `srun` outside a job get the QOS `interactive` if you don't give `--qos`. With an explicit `--qos`, such as `--qos=short`, the session runs in that QOS instead.
- A job with `--qos=interactive` on partition `c` or `g` gets that partition's interactive reservation automatically.
- A job that requests an interactive reservation gets the QOS `interactive`. If the job requests another QOS, the hook replaces it and prints a NOTICE.

Use the QOS for `salloc` sessions, debugging, and short interactive tests, not for batch work. `salloc` uses it by default:

```bash
salloc --partition=c --time=01:00:00 --cpus-per-task=4 --mem=8G
```

## Job priority and fair-share

Slurm starts the job with the highest priority first. Your priority depends mostly on how much of the cluster you used recently compared to your share. If you used little, your jobs rank higher. A job also gains priority the longer it waits, up to a maximum after 7 days.

Preemption is off. A running job is never stopped to make room for another.

### How priority is calculated

Slurm uses the multifactor priority plugin. Each factor is a number between 0 and 1 multiplied by a weight:

| Factor | Weight |
| --- | --- |
| Fair-share | 100,000 |
| Age | 20,000 |
| Job size | 1,000 |
| Partition | 500 |
| QOS | 10,000 |
| Association | 1 |

The QOS factor gives `interactive` jobs the most priority, then `rapid` and `short`, then `medium`, and `long` the least. Small jobs get no extra preference.

### Fair Tree and usage decay

CBE.next uses the Fair Tree algorithm. Slurm arranges accounts in a tree, and compares shares only among siblings. For each association it calculates the Level FS value as shares relative to siblings divided by usage relative to siblings. A value above 1 means under-served, and a value below 1 means over-served. Slurm then ranks all users by a depth-first walk of the tree. Your fair-share factor is your rank divided by the number of user associations.

Past usage decays with a half-life of 7 days, so heavy use a week ago counts half as much today. Usage is never reset on a schedule.

### Account hierarchy

Slurm accounts on CBE.next form a tree with three levels below `root`:

1. **Holding**: the organisation, for example `vbc` or `oeaw`.
2. **Institute**: for example `vbc_imba` (IMBA) under `vbc`, or `oeaw_mbi` (MBI) and `oeaw_ari` (ARI) under `oeaw`.
3. **Lab, group, or project**: for example `vbc_imba_<lab>`. Users are assigned at this level.

```text
root
├── vbc
│   ├── vbc_imba
│   │   ├── vbc_imba_<lab-a>
│   │   └── vbc_imba_<lab-b>
│   └── ...
└── oeaw
    ├── oeaw_mbi
    │   └── oeaw_mbi_<group>
    └── oeaw_ari
        └── ...
```

To see which accounts you belong to and which one your jobs use by default, run:

```bash
sacctmgr show user $USER withassoc format=DefaultAccount%30,Account%30
```

#### Submit with more than one account

Some users belong to more than one account, for example when they work for several labs or groups, or for a service group such as a core facility. Jobs without an explicit account run under your default account. To charge a job to another account, set it with `-A` (or `--account`):

```bash
sbatch -A <account> my-job.sh
salloc -A <account> --time=01:00:00
```

To use one account for all jobs in your current shell, set the environment variable `SBATCH_ACCOUNT` instead. `salloc` and `srun` read their own variables, `SALLOC_ACCOUNT` and `SLURM_ACCOUNT`:

```bash
export SBATCH_ACCOUNT=<account>
```

Choose the account that matches the work, so that usage counts against the right lab or group.

#### Shares at each level

Each level of the tree divides its share among its children:

- **Holdings:** `vbc` and `oeaw` have fixed shares of the cluster.
- **Institutes:** the VBC institutes have different shares. The ÖAW institutes have equal shares.
- **Labs, groups, and projects:** all accounts in an institute have equal shares.
- **Users:** all users of an account have equal shares.

To see the shares and the fair-share values of your own accounts, run `sshare -l`.

### Fair Tree example

Fair Tree compares usage level by level, from the top of the tree down. Take three users: Alice in lab A at IMBA, Bob in lab B at IMBA, and Eve in a group at MBI. Slurm ranks them like this:

1. **Holdings:** If `vbc` used more than its share in the last weeks and `oeaw` used less, Eve ranks above Alice and Bob, whatever they used themselves.
2. **Institutes and labs:** Within IMBA, if lab A used a lot and lab B little, Bob ranks above Alice. This is true even if Alice has not run a job herself, because her lab is over-served.
3. **Users:** Within one lab, the user with less recent usage ranks higher.

Your priority therefore depends on the recent usage of your lab, your institute, and your holding, not only on your own. Heavy use by one lab lowers that lab first, and affects other labs only when the institute as a whole is over-served.

### Inspect priority

```bash
sprio -l            # priority components of your pending jobs
sshare -l           # your fair-share values
squeue --start      # estimated start time of pending jobs
```

For the details, see the upstream pages on [Fair Tree](<https://slurm.schedmd.com/fair_tree.html>) and [multifactor priority](<https://slurm.schedmd.com/priority_multifactor.html>) in the Slurm documentation (external).

## Backfill scheduling

Slurm uses the backfill scheduler. It plans job starts up to 30 days ahead and fills gaps with lower-priority jobs, as long as they do not delay a higher-priority job. It checks time in steps of 300 seconds and considers up to 200 jobs per user.

Backfill only works with a time limit. A job that asks for 2 hours instead of 7 days fits into many more gaps and starts earlier. Request the time you need plus a small margin.

## Interactive reservation

On weekdays from 09:00 to 17:00, CBE.next keeps resources free for interactive work. Only jobs with the QOS `interactive` can use them:

| Reservation | Partition | Resources |
| --- | --- | --- |
| `interactive` | `c` | 96 cores on `cbe-c3-2` |
| `interactive_gpu` | `g` | 24 cores and 7 MIG slices (`gpu:nvidia_b200_1g.23gb`) on one G5 MIG node |

You do not need to request the reservation yourself. Either `--qos=interactive` or `--reservation=<name>` is enough, because the submit hook adds the other one:

```bash
salloc --partition=c --qos=interactive --time=01:00:00 --cpus-per-task=4 --mem=8G
salloc --partition=g --qos=interactive --gres=gpu:nvidia_b200_1g.23gb:1 --time=01:00:00 --cpus-per-task=4 --mem=16G
```

The reservations are flexible (FLEX): a job in a reservation can also start outside 09:00 to 17:00 and on other nodes of the partition when the reserved resources are busy. The limits of the [interactive QOS](<#interactive-qos>) apply in all cases. The partition `m` has no interactive reservation.

## Maintenance

One day per month is reserved for maintenance. The team uses the slot only when operationally required and always announces it ahead of time. Jobs whose requested time would run into a maintenance reservation stay pending with the reason `ReqNodeNotAvail` until the maintenance ends. Jobs without a fitting `--time` can wait until a maintenance reservation ends, so set an accurate limit as described in the [`--time` advice](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#request-resources-deliberately>). See the [change notes](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/change-notes/index.md>) for announcements.

## Related documentation

- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>)
- [Submit GPU jobs on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>)
- [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>)
- [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>)
