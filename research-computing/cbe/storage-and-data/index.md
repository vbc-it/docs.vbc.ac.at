---
title: Choose storage on CBE.next
description: Place CBE.next data on the right filesystem, check quotas, restore files from snapshots, and stage data for jobs.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md
last_updated: '2026-10-22'
section: Research computing
audience:
- hpc-users
- data-stewards
tags:
- workflow
- storage
- data-transfer
- hpc
status: current
---

# Choose storage on CBE.next

Choose storage by data lifetime, sharing needs, and I/O pattern before you start a workload. This page lists the filesystems on CBE.next and explains quotas, snapshots, and staging. To move data in and out, see [Transfer data to and from CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>).

> [!NOTE]
>
> **Coming from legacy CBE?**
>
> Some paths changed. Legacy `/scratch` is now `/clustertmp`, and legacy `/scratch-cbe` is gone. See [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) for the full path mapping.

## Storage overview

The following table lists the storage locations on CBE.next:

| Path | Use it for | Lifetime | Snapshots and backup |
| --- | --- | --- | --- |
| `$HOME` | Scripts, configuration, small files | Persistent | Snapshots, and backups kept for 180 days |
| `$SCRATCHDIR` | Large active data and intermediates during computation | Deleted after 28 days | None |
| `/groups/<group>` | Shared group data and retained results | Persistent | Hourly snapshots |
| `/resources` | Read-only reference data, such as genomes and indexes | Persistent | Not applicable |
| `/clustertmp` | Data exchange with campus workstations and other groups | Unmodified data is deleted after 28 days | None |
| `/tmp` (`$TMPDIR`) | Temporary files of a single job | Deleted when the job ends | None |
| `/dev/shm` | Many small temporary files and small caches of a single job | Deleted when the job ends | None |
| `/programs` | SBGrid structural biology software | Persistent | Not applicable |

- Your home directory is `/users/$USER`, and `$SCRATCHDIR` is `/scratch/users/$USER`. Both exist automatically after your first login, and both variables are also set inside jobs.
- More reference data is in CVMFS. See [Software sources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md#software-sources>).
- For where the snapshots are and how to use them, see [Restore files from snapshots](<#restore-files-from-snapshots>).
- To check how much space you use, see [Check your storage usage](<#check-your-storage-usage>).

For campus storage and lifecycle policies, see [Data services](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/index.md>) and [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>).

### Scratch

`/scratch` is an all-flash BeeGFS parallel filesystem with about 1,200 TB capacity. Every node reaches it over the RDMA-capable network. Use it for data that jobs read or write heavily. For measured performance, see [Cluster resources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>).

> [!CAUTION]
>
> **Files on /scratch are deleted after 28 days**
>
> Scratch is not an archive. Copy results to `/groups` or another persistent location before they expire, and never keep the only copy of important data on `/scratch`.

By default, each file lives on one storage target (stripe count 1). This setting suits many small and medium files. Very large files that many nodes read or write at the same time, such as MPI-IO output or multi-node checkpoints, can benefit from wider striping. You cannot change striping yourself. Ask the [CBE.next support team](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>) to set a wider stripe pattern on a directory.

### Per-job temporary storage

Each job gets two private temporary directories. Slurm deletes both when the job ends, so you do not need to clean them up.

- **`/tmp` (`$TMPDIR`)** is on the same fast BeeGFS filesystem as `/scratch`. It is the best place for the temporary files of a job: it is fast, and nothing is left behind after the job. `/var/tmp` works the same way.
- **`/dev/shm`** is part of the memory of your job, used as a filesystem. Everything you write there counts against the memory you request for the job, so it is small. In return, it is extremely fast. Use it when a job creates, changes, and deletes many small temporary files in a tight loop, or as a cache for small data that the job reads again and again.

Copy anything you want to keep to `$SCRATCHDIR` or `/groups` before the job ends.

### Group storage and quotas

`/groups/<group>` is the same group storage that legacy CBE and campus workstations use. Quotas are set per group. To see how full your group directories are, run [`myquota`](<#check-your-storage-usage>).

### Usage policies

Data that violates these policies may be deleted without prior notice.

- Use `/scratch` as a working area. Stage data in before a job and results out afterwards.
- Do not use `/groups` for temporary job output. For input and results of many jobs, work on `/scratch` and copy the results to `/groups` afterwards.
- Use `/clustertmp` for data exchange with workstations and other groups, not for job output.
- Clean up after your jobs. Do not rely on automatic deletion.

## Check your storage usage

`myquota` shows how much space and how many files you use on each CBE.next filesystem, and how close you are to your quotas. Run it on a login node or in a job:

```bash
myquota
```

Example output:

```text
Storage usage for clipster
LOCATION                         USED         QUOTA      USE
/groups/mylab                20.34 TB      40.00 TB    50.8%  [##########..........]
/scratch/users/clipster     308.67 MB          none        -
/clustertmp                      0 KB      16.00 TB     0.0%  [....................]
/users/clipster               3.93 GB     200.00 GB     2.0%  [....................]

Number of files for clipster
LOCATION                         USED         LIMIT      USE
/scratch/users/clipster           119          none        -
/users/clipster               114,026       900,000    12.7%  [###.................]

Filesystem totals (all users)
LOCATION                         USED      CAPACITY      USE
/scratch                     24.09 TB       1.23 PB     1.9%  [....................]
/clustertmp                 186.55 TB     237.75 TB    78.5%  [################....]
```

The report has three sections:

- **Storage usage** lists your group directories, your scratch directory, your usage of `/clustertmp`, and your home directory. The group directories come from your primary group and from the groups whose directories you can write to.
- **Number of files** lists the file count and limit for your scratch and home directories. A home directory with many small files can reach the file limit before the space quota.
- **Filesystem totals** shows how full `/scratch` and `/clustertmp` are for all users together. Check it before you stage a large dataset.

`none` and `-` mean that no quota is set for that location. For example, `/scratch` has no per-user quota, but the 28-day deletion still applies. In a terminal, usage above 75% is shown in yellow and usage above 90% in red. Run `myquota -h` for help.

## Restore files from snapshots

Snapshots let you retrieve older versions of files or recover deleted files in your home directory and on `/groups`. A hidden `.snapshot` directory exists at `/users/.snapshot` and `/groups/.snapshot`. The directory does not show up in listings, not even with `ls -a`, but you can enter it directly:

```bash
cd /groups/.snapshot
ls
```

Each entry is a point-in-time view of the filesystem. Browse into a snapshot to the same relative path as your file, then copy the file back:

```bash
cp /groups/.snapshot/<snapshot-name>/<group>/<path>/results.tsv /groups/<group>/<path>/results.tsv
```

Home directories work the same way:

```bash
ls /users/.snapshot
cp /users/.snapshot/<snapshot-name>/$USER/<path>/analysis.R ~/<path>/analysis.R
```

Snapshot names show when they were taken, for example `hourly.2026-10-13_0905`, `daily.2026-10-13_0010`, or `weekly.2026-10-11_0015`. Replace `<snapshot-name>` with one of the names that `ls` shows. Home directories are also backed up, and backups are kept for 180 days. If a file is older than the oldest snapshot, ask the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) to restore it from backup. Snapshots are read-only, and the oldest snapshot is replaced as new ones are created. Restore deleted data soon after you notice the loss. If you cannot find what you need, contact [CBE.next support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>).

## Stage a job safely

1. Keep an authoritative input copy on persistent group storage.
2. Copy only the input that the job needs to `$SCRATCHDIR`.
3. Write intermediate data to `$SCRATCHDIR`, and temporary files to the per-job `/tmp` or `/dev/shm`.
4. Write logs where they remain available after the job.
5. Copy required results to `/groups`.
6. Archive completed results when they no longer need active storage.
7. Remove disposable intermediates.

For many jobs that share one dataset, submit separate stage-in and stage-out jobs and connect them with [Slurm job dependencies](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>).

## Copy folders with rclone

For small and medium folders, use `rclone` to copy between CBE.next filesystems. It copies several files in parallel, so it is usually faster than `cp` or `rsync`, and it does not need an MPI job. For copies between two local paths, you do not need to configure an rclone remote.

`rclone copy` copies the *contents* of the source folder into the destination folder, and creates the destination if needed:

```bash
rclone copy --progress --transfers 8 /clustertmp/mylab/run42 $SCRATCHDIR/run42
```

Check the copy afterwards. `rclone check` compares sizes and checksums without copying data:

```bash
rclone check /clustertmp/mylab/run42 $SCRATCHDIR/run42
```

If you run the same `rclone copy` command again, it copies only new or changed files.

- **Permissions:** `rclone` keeps modification times and permissions. `/clustertmp` reports every file as readable, writable, and executable for everyone, so a copy from there is world-writable. Remove write access for others after the copy, for example with `chmod -R go-w $SCRATCHDIR/run42`. `stage` does this for you.
- **Symbolic links:** `rclone` skips symbolic links and prints a notice for each one. If the folder contains links that you need, use [`stage`](<#copy-large-folders-with-stage>) instead.
- **Login nodes:** run only short copies on a login node. For anything that takes more than a few minutes, run the same command in a [batch job](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md#copy-with-rclone>), or use `stage`.

> [!WARNING]
>
> **rclone sync deletes files**
>
> `rclone sync` makes the destination identical to the source and deletes destination files that do not exist in the source. Use `rclone copy` unless you want that.

## Copy large folders with stage

`stage` copies a folder from one CBE.next filesystem to another, for example from `/clustertmp` or `/groups` to your scratch directory and back. It submits the copy as a Slurm batch job that uses the parallel copy tools from [mpiFileUtils](<https://mpifileutils.readthedocs.io>) (external). For large folders and folders with many files, it is much faster than `cp` or `rsync`.

`stage` copies the source folder *into* an existing destination folder, so the result is `<destination>/<name of source>`:

```bash
stage /clustertmp/mylab/run42 $SCRATCHDIR
```

The command returns right away and prints the job ID and the log file:

```console
Staging /clustertmp/mylab/run42 -> /scratch/users/clipster/run42 with dcp
Submitted job 1297777 (4 node(s) x 4 ranks, time limit 02:00:00)
Log: /users/clipster/stage-1297777.out
Check the job with: squeue -j 1297777
```

The last line of the log is `stage: finished with exit code N`. An exit code of 0 means that the copy succeeded.

### Common stage tasks

The following examples show the most common options:

```bash
# Copy, compare the copy with the source, and follow the job until it ends
stage -c -w /clustertmp/mylab/run42 $SCRATCHDIR

# Later: copy only new or changed files into the existing copy
stage -u /clustertmp/mylab/run42 $SCRATCHDIR

# Copy results from scratch back to group storage
stage $SCRATCHDIR/results /groups/mylab/projectA

# A very large folder: more nodes and a longer time limit
stage -n 8 -T 12:00:00 $SCRATCHDIR/results /groups/mylab/projectA
```

The following table lists the common `stage` options:

| Option | Effect | Default |
| --- | --- | --- |
| `-n`, `--nodes N` | Number of nodes | 4 |
| `-t`, `--tasks N` | MPI ranks per node | 4 |
| `-T`, `--time HH:MM:SS` | Time limit of the job | `02:00:00` |
| `-A`, `--account NAME` | Slurm account | Your default account |
| `-o`, `--output FILE` | Job log; `%j` is replaced by the job ID | `./stage-%j.out` |
| `-u`, `--update` | Update an existing copy with new or changed files | Off |
| `-c`, `--verify` | Compare the source and the copy after copying | Off |
| `-w`, `--wait` | Follow the job log until the job ends; `Ctrl+C` cancels the job | Off |

Run `stage -h` for all options, including `--qos` and `--reservation`.

### How stage copies your data

- **New copy:** `stage` keeps permissions, ownership, and timestamps. Symbolic links stay links, but hard links become separate files.
- **Existing copy:** `stage` does not overwrite an existing copy unless you pass `-u`. With `-u`, it copies only files that are new or whose size or modification time changed. It never deletes files from the copy.
- **Verification:** with `-c`, `stage` checks that every file and folder exists in the copy with the same type and contents. Permissions and timestamps are not compared. If anything differs, the job fails with exit code 2 and lists the differences in `stage-<job-id>-differences.txt` next to the log.
- **Copies from `/clustertmp`:** `/clustertmp` reports every file as readable, writable, and executable for everyone. `stage` removes the permissions that your umask excludes, so with the usual umask `022` the copy is not world-writable. The original permissions cannot be recovered.
- **Job size:** each rank uses one core and 2 GB of memory. Several nodes give more bandwidth than many ranks on one node. A job takes 10 to 30 seconds to start, so small folders do not get faster with more nodes.
- **Time limit:** set `-T` to a realistic value, because jobs with short time limits usually start sooner. If a job reaches its time limit, run the same command again with `-u -c` to copy the rest and check the result.

> [!NOTE]
>
> **Limits of the update check**
>
> `/scratch` stores modification times in whole seconds. `-u` compares only size and modification time, so it does not copy a file that changed without a change to either. Add `-c` to detect such files.

## Transfer data

Choose the method by source and size.

| Source or destination | Method |
| --- | --- |
| Small and medium folders between CBE.next filesystems, such as `/clustertmp`, `/groups`, and `/scratch` | [`rclone`](<#copy-folders-with-rclone>) |
| Large folders between CBE.next filesystems | [`stage`](<#copy-large-folders-with-stage>) |
| Your laptop or a campus workstation, small or medium data | `rsync` or `scp` through the login nodes |
| Cloud and remote storage (S3, Azure Blob, SharePoint/OneDrive, WebDAV, SFTP) | `rclone` |
| Large transfers into or out of the campus, or to other institutes | Globus |
| Azure Storage archives | [AzCopy](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>) |

See [Transfer data to and from CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>) for the commands, running transfers as batch jobs, and checking a copy before you delete the source.

## Reduce avoidable I/O problems

- Bundle very large collections of tiny files when the workflow permits it.
- Avoid repeatedly scanning entire project trees from many array tasks.
- Keep software environments and container images on storage suitable for execution.
- Write each array task to a distinct output path.
- Check available capacity before a large run.

If a job reports quota, permission, or I/O errors, collect the path, job ID, timestamp, and exact error message for [CBE.next support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>).
