---
title: Submit and manage Slurm jobs
description: Write, submit, monitor, cancel, and troubleshoot batch, interactive, and array jobs on CBE.next.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md
last_updated: '2026-11-25'
section: Research computing
audience:
- hpc-users
tags:
- workflow
- compute
- scheduling
- troubleshooting
- hpc
status: current
---

# Submit and manage Slurm jobs

CBE.next uses Slurm to schedule work on compute nodes. Submit computational work to Slurm instead of running it on a login node.

Upstream documentation (external): [Slurm](<https://slurm.schedmd.com/documentation.html>), [Slurm quick start guide](<https://slurm.schedmd.com/quickstart.html>).

## Essential commands

| Command | Purpose |
| --- | --- |
| `sinfo` | Show partitions and node state. |
| `sbatch script.sbatch` | Submit a batch script. |
| `squeue --me` | Show your queued and running jobs. |
| `scontrol show job <job-id>` | Show scheduler details for a job. |
| `sacct -j <job-id>` | Show accounting data for a current or completed job. |
| `scancel <job-id>` | Cancel a queued or running job. |
| `srun` | Start a job step or an interactive command within an allocation. |

## Write a batch script

```bash
#!/usr/bin/env bash
#SBATCH --job-name=example
#SBATCH --time=00:10:00
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=2
#SBATCH --mem=2G
#SBATCH --output=logs/%x-%j.out
#SBATCH --error=logs/%x-%j.err

set -euo pipefail
module load <software-name>/<version>
srun <application> <input-file>
```

Create `logs` before submitting. Replace placeholders with names reported by CBE.next. Add a partition, account, GPU, or other constraint only when the workload and current cluster configuration require it.

## Request resources deliberately

- Use `--ntasks` for independent or MPI tasks.
- Use `--cpus-per-task` for threads used by each task.
- Use either `--mem` for total job memory or `--mem-per-cpu` for memory per allocated CPU. Slurm rejects `--mem=0` (all memory of the node); request the memory the job needs.
- Set `--time` to a realistic upper bound.
- Request GPUs and special features only when the application uses them. See [Submit GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>) for requesting full GPUs or MIG instances on the GPU node.
- Check [Cluster resources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>) for partitions, node sizes, and how priority and fair-share decide which pending job starts first.

> [!NOTE]
>
> **Always set `--time`**
>
> Jobs run with the `short` QOS by default, which allows up to 8 hours. For longer jobs, add `--qos=medium` (2 days) or `--qos=long` (14 days); see [Partitions, time limits, and QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>). Within the QOS limit, an accurate `--time` still helps: the backfill scheduler plans up to 30 days ahead and starts jobs with short, accurate limits earlier.

Files that a job writes to `/dev/shm` count against its memory request. The per-job `/tmp` (`$TMPDIR`) is on BeeGFS and does not. Slurm deletes both when the job ends. See [Per-job temporary storage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#per-job-temporary-storage>).

> [!NOTE]
>
> **More resources can mean a longer wait**
>
> Oversized requests are harder for the scheduler to place. Start with a measured test and revise the request using accounting data.

### Use hugepages

CBE.next sets [transparent hugepages](<https://docs.kernel.org/admin-guide/mm/transhuge.html>) to `madvise` on all nodes. A program gets 2 MiB hugepages only where it asks for them; all other memory uses normal 4 KiB pages. As a result, a job's memory use stays close to what it touches, and the kernel does not compact memory in the background for jobs that did not ask for hugepages.

Most programs run just as fast without hugepages. Programs that work on large arrays and are limited by memory bandwidth can be faster with them. To try, request hugepages in the job:

| Program | How to request hugepages |
| --- | --- |
| C, C++, Fortran, Python, R, and other programs that use the system `malloc` | Set `export GLIBC_TUNABLES=glibc.malloc.hugetlb=1` before the program starts. |
| Java | Add `-XX:+UseTransparentHugePages` to the `java` command. |
| Your own code | Call `madvise(address, length, MADV_HUGEPAGE)` on large allocations. |

```bash
export GLIBC_TUNABLES=glibc.malloc.hugetlb=1
srun <application> <input-file>
```

The `GLIBC_TUNABLES` setting does not affect programs that bring their own memory allocator, such as jemalloc or tcmalloc, and in a container it needs glibc 2.35 or later in the image. See [Memory allocation tunables](<https://www.gnu.org/software/libc/manual/html_node/Memory-Allocation-Tunables.html>).

Check whether hugepages help before you keep the setting: compare the run time and the memory use (`sacct -j <job-id> --format=JobID,Elapsed,MaxRSS`) of a run with and without it. Hugepages can increase memory use, so check that `--mem` still fits. While the job runs, `grep AnonHugePages /proc/<pid>/smaps_rollup` on its node shows how much of the program's memory uses hugepages.

### Messages at submission

A submit hook checks every job before Slurm accepts it. It prints these messages:

| Message | Meaning |
| --- | --- |
| `WARNING: No --time specified.` | The job runs with the maximum time of its QOS, which makes backfill less likely. Add `--time`. |
| `WARNING: Job requested a high memory/core ratio` | A single-node job on `c` requests more than 10,000 MB per core. Consider the partition `m`, if the job needs more memory than a `c` node has. |
| `NOTICE: Job script is missing, assuming an interactive job` | The job comes from `salloc` or `srun` without a batch script. Its time limit is set to at most 4 hours, and without `--qos` it runs in the QOS `interactive`. |
| `NOTICE: --exclusive allocates all memory of each node, the memory request is ignored` | The job uses `--exclusive` and also requests memory. It gets all memory of each node. |
| `NOTICE: QOS ... replaced by interactive for interactive sessions` | The job requested an interactive reservation with another QOS. It runs with the QOS `interactive`. |
| `ERROR: Please modify your batch job script` | The job breaks a rule, and Slurm rejects it. The line above names the problem. |

Slurm rejects a job that:

- requests all memory with `--mem=0`, `--mem-per-cpu=0`, or `--mem-per-gpu=0`;
- runs on `m` with less than 200 GB memory per node (128 GB for interactive sessions), or without a memory request;
- can run on `g` without a GPU request or with a GPU count of 0 (see [Submission rules](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>));
- uses the reserved job name `MAINT`;
- passes more than 10 arguments, or more than 1,024 characters of arguments, to its job script.

## Run interactive work

Use `salloc` for short exploration, debugging, or software setup. On CBE.next, `salloc` without a command opens a shell directly on the allocated compute node:

```bash
salloc --time=00:30:00 --cpus-per-task=1 --mem=2G
```

`salloc` runs in the [interactive QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>) unless you give `--qos`. The QOS has the highest priority on the cluster, so the session starts quickly, but it allows only a few CPUs and GPUs per user. The session also uses the [interactive reservation](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>) of the partition. To run an interactive session within the limits of a regular QOS instead, add `--qos`, for example `--qos=short`.

Sessions without a batch script, such as `salloc` and `srun --pty bash`, end after at most 4 hours, even if you request more. For longer interactive work, use [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>), whose sessions can run for up to 12 hours.

The prompt shows the name of the compute node once the shell starts. Inside the shell, you can also start job steps with `srun`, for example to test an MPI program. Type `exit` when you are done, to end the allocation and free the resources for others. For notebook, RStudio, VS Code, or other browser-based sessions, use [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>). For dedicated interactive resources during working hours, see the [interactive reservations](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>).

## Use job arrays

Use a job array when you run the same program on many independent inputs, for example one alignment per sample or one index per chromosome. One script with an `--array` directive replaces many generated job scripts and has clear advantages:

- The scheduler handles one submission instead of hundreds, which reduces load.
- You cancel the whole array with one `scancel <array-job-id>`.
- You maintain one script instead of a master script plus generated scripts.

Slurm starts one array task per index. Every task runs the same script and reads its own index from `SLURM_ARRAY_TASK_ID`. All tasks share one array job ID, and you address a single task as `<array-job-id>_<task-id>`.

On CBE.next, `MaxArraySize` is 3001, so valid indices are 0 to 3000. Split larger workloads into several arrays or process several inputs per task.

### Array index syntax

| Directive | Meaning |
| --- | --- |
| `--array=0-9` | Tasks 0 to 9. |
| `--array=1,5,9` | Tasks 1, 5, and 9. |
| `--array=0-100:10` | Every tenth task: 0, 10, 20, and so on. |
| `--array=0-99%5` | Tasks 0 to 99, with at most five running at the same time. |

Throttle large arrays with `%N` when tasks share a resource such as a database or file server, or when you do not want to take a large share of the cluster.

### Output file names

| Pattern | Replaced by |
| --- | --- |
| `%A` | Array job ID (the same for all tasks). |
| `%a` | Array task ID. |
| `%j` | Job ID of the individual task. |

Use `--output=logs/%x-%A_%a.out` so that each task writes its own log file.

### Worked example

Map task IDs to arbitrary file names by listing the inputs in a Bash array. Bash arrays start at 0, so the range runs from 0 to *N*-1 for *N* input files. The following script assumes ten FASTA files in `inputs/`:

```bash
#!/usr/bin/env bash
#SBATCH --job-name=index-build
#SBATCH --array=0-9%4
#SBATCH --time=01:00:00
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=4
#SBATCH --mem=8G
#SBATCH --output=logs/%x-%A_%a.out

set -euo pipefail

inputs=(inputs/*.fa)
input=${inputs[${SLURM_ARRAY_TASK_ID}]}
outdir=results/$(basename "${input}" .fa)
mkdir -p "${outdir}"

echo "Task ${SLURM_ARRAY_TASK_ID} processes ${input}"
srun <application> "${input}" --output "${outdir}"
```

Each task writes to its own output directory. Do not delete a shared directory from inside a task, because other tasks may still be using it.

If your files are numbered consistently, build the name directly from the task ID, for example `input="inputs/sample_${SLURM_ARRAY_TASK_ID}.fastq.gz"`. Submit the script and watch the tasks:

```bash
sbatch index-build.sbatch
squeue --me
```

```console
Submitted batch job 123456
```

Running array tasks appear as `123456_0`, `123456_1`, and so on. Pending tasks are grouped as `123456_[4-9]`. The tasks can run on different nodes, even if each requests only one task.

## Monitor and diagnose jobs

```bash
squeue --me
squeue -j <job-id> -o "%.18i %.9T %.30R"
sacct -j <job-id> --format=JobID,State,ExitCode,Elapsed,AllocCPUS,MaxRSS
```

> [!WARNING]
>
> **Query Slurm sparingly**
>
> Every call of `squeue`, `sacct`, `sinfo`, `scontrol`, or one of the [site tools](<#site-tools>) sends a request to the scheduler, which serves all users. Scripts that query Slurm every few seconds load the scheduler and slow down the whole cluster. Slurm therefore limits how many requests each user can send, and delays the requests of users who exceed the limit.
>
> - Do not run `watch squeue` or loops that call Slurm tools in short intervals. A job does not need an update every second. If you monitor jobs with a script, check every few minutes.
> - Query all your jobs at once with `squeue --me` instead of calling `squeue` or `sacct` once per job.
> - Start follow-up work with `--dependency` instead of a script that waits for a job to finish.

- **Out of memory:** verify `MaxRSS`, then adjust memory or reduce concurrency.
- **Time limit:** confirm progress, then adjust the limit or split the work.
- **Application error:** inspect standard output and error before changing resources.
- **Pending:** inspect the scheduler reason below; do not repeatedly cancel and resubmit an unchanged request.

For a combined view of a running or finished job, use `jobinfo <job-id>` (see [Site tools](<#site-tools>)).

## Understand why a job is pending

The `NODELIST(REASON)` column of `squeue` and the `Reason` field of `scontrol show job <job-id>` explain why a job has not started:

```bash
squeue --me --start
scontrol show job <job-id> | grep -E "JobState|Reason"
showjobreasons
```

| Reason | Meaning and what to do |
| --- | --- |
| `Priority` | Jobs with higher priority are ahead of yours. Wait, and check the priority with `sprio -l -j <job-id>`. |
| `Resources` | The requested resources are in use by other jobs. Wait, or reduce the request. |
| `Dependency` | The job waits for a job listed in `--dependency`. |
| `DependencyNeverSatisfied` | The dependency can never be met, for example because the earlier job failed. Cancel the job and fix the dependency. |
| `BeginTime` | The earliest start time (`--begin`) is not reached yet. |
| `ReqNodeNotAvail` | Nodes required by the job are down, drained, or reserved, for example by a maintenance reservation. |
| `Reservation` | The job waits for its advance reservation to become available. |
| `JobHeldUser` | You or a script held the job. Release it with `scontrol release <job-id>`. |
| `JobHeldAdmin` | An administrator held the job. Contact support. |
| `PartitionTimeLimit` | The requested time exceeds the partition limit. Lower `--time`. |
| `QOSMax*` (for example `QOSMaxWallDurationPerJobLimit`) | The request exceeds a maximum of its QOS. Adjust the request. |
| `QOSGrp*` | The QOS reached an aggregate limit. Wait for other jobs to finish. |
| `AssocGrp*`, `AssocMax*` | Your account or association limit is reached. Wait or reduce the request. |
| `InvalidQOS` | The QOS is not valid for you. Remove the `--qos` option or ask support. |

The partitions have no time limit, so `PartitionTimeLimit` does not occur; time limits come from the QOS. The [upstream list of job reason codes](<https://slurm.schedmd.com/job_reason_codes.html>) (external) describes all codes.

`showjobreasons` lists all pending jobs grouped by user and reason, so you can see whether the cluster as a whole is busy. `sshare -l` shows your fair-share and `squeue --start` shows an estimated start time. See [Cluster resources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>) for how priority and fair-share work.

## Site tools

CBE.next provides helper tools in `/software/system/utils/bin`. They are on your `PATH` by default.

| Tool | Purpose |
| --- | --- |
| `jobinfo` | Combine `sstat`, `sacct`, and `squeue` into one view of a running or finished job. |
| `jobeff` | Report CPU and memory efficiency of jobs. |
| `showuserlimits` | Show your effective Slurm limits. |
| `showpartitions` | Show partitions with free and used nodes and cores. |
| `pestat` | Show state, load, and memory for each node. |
| `myquota` | Show your storage and file usage and quotas. See [Check your storage usage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#check-your-storage-usage>). |
| `stage` | Copy a large folder between filesystems as a batch job. See [Copy large folders with stage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#copy-large-folders-with-stage>). |

```bash
jobinfo <job-id>            # details of a running or finished job
jobeff --me                 # efficiency of your jobs
showuserlimits -u $USER     # your limits
showpartitions -g           # partitions including GPU availability
pestat -p c                 # nodes in partition c
```

Other tools:

- `showjob <job-id>` shows the details of one job.
- `showjobreasons` groups pending jobs by user and reason.
- `showuserjobs [-u user] [-a account] [-p partition]` shows jobs and resource usage per user or account.

## Job notifications

> [!NOTE]
>
> **Mail notifications are disabled**
>
> Slurm on CBE.next does not send email, so `--mail-type` and `--mail-user` have no effect. Notifications through Microsoft Teams or Telegram are planned.

Until then, use one of these approaches:

- Check progress with `squeue --me` or `sacct -j <job-id>`, or use `jobinfo <job-id>` for a combined view.
- Chain follow-up work with `--dependency`, for example `sbatch --dependency=afterok:<job-id> postprocess.sbatch`.
- Write a status line to your log file at the end of the script and check it after login.

See [Troubleshooting and support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>) if scheduler output does not explain the failure.
