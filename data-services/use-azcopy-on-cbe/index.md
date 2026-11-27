---
title: Use AzCopy on CBE.next
description: Use AzCopy from CBE.next to transfer data to and from Azure Storage.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azcopy-on-cbe/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md
last_updated: '2026-11-26'
section: Data services
audience:
- data-stewards
tags:
- data-transfer
- storage
- azure
- hpc
status: current
---

# Use AzCopy on CBE.next

## Overview

Because storage space on CBE.next is limited, users and groups are encouraged to clean up data they no longer need. Some data must be archived for a longer period. IT provides an archive storage solution on Microsoft Azure for cold data. For more information, see [Azure archive](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/azure-archive/index.md>). The archive solution can be used from client machines. For large datasets, IT recommends using the [AzCopy](<https://docs.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10>) tool on CBE.next.

## Workflow

Each research group owns an Azure storage blob for archival storage. To upload to the Azure storage blob, you have to authenticate. This is an interactive process that requires user input. As a result, you run AzCopy in a terminal on a compute node that a Slurm job holds for you. To make sure that the transfer keeps running independently of your login session, we recommend starting it inside a [tmux](<https://linuxize.com/post/getting-started-with-tmux/>) session. The following steps show how to synchronize a local folder with the Azure storage blob.

### Sync a local folder with Azure archive

For more detailed information about AzCopy sync, see the [official AzCopy sync documentation](<https://docs.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs-synchronize>).

### Start a tmux session on the login node

After you sign in to one of the CBE.next login nodes with `ssh cbe.next`, start a tmux session:

```console
[username@cbe-login-1 ~]$ tmux
[detached]
[username@cbe-login-1 ~]$ tmux ls
0: 1 windows (created Thu Jan 27 09:20:48 2022) [204x49]
```

Reattach to your existing tmux session with:

```console
[username@cbe-login-1 ~]$ tmux a
```

### Check AzCopy

AzCopy is installed centrally on CBE.next, in the helper tool directory `/software/system/utils/bin`, which is on your `PATH` by default. You do not need to install it yourself. To check that the shell finds it, run:

```console
[username@cbe-login-1 ~]$ azcopy --version
azcopy version 10.34.0
```

### Get a compute node within the tmux session

How you get a compute node depends on how long the transfer takes. Sessions started with `salloc` end after at most 4 hours, even if you request more; see [Run interactive work](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#run-interactive-work>).

**Transfers that take up to 4 hours:** inside the tmux session, start an interactive Slurm job. The prompt shows the name of the compute node once the session starts:

```console
[username@cbe-login-1 ~]$ salloc --time=04:00:00 --cpus-per-task=16 --mem-per-cpu=2G
```

**Longer transfers:** inside the tmux session, submit a placeholder batch job that holds the resources, and connect to its node with SSH. The QOS `medium` allows up to 2 days and `long` up to 14 days; see [Partitions, time limits, and QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>). Set `--time` to your expected transfer time plus a margin:

```console
[username@cbe-login-1 ~]$ sbatch --job-name=azcopy-hold --partition=c --qos=medium --time=2-00:00:00 --cpus-per-task=16 --mem-per-cpu=2G --output=/dev/null --wrap "sleep infinity"
Submitted batch job 1234567
[username@cbe-login-1 ~]$ squeue --me
             JOBID PARTITION     NAME     USER ST       TIME  NODES NODELIST(REASON)
           1234567         c azcopy-h username  R       0:12      1 cbe-c3-1
```

`sbatch` prints the job ID. Once the job shows `R` (running) in the `ST` column of `squeue`, the `NODELIST` column shows its compute node, for example `cbe-c3-1`. While the job shows `PD` (pending), it is still waiting for free resources; check again later with `squeue --me`. Then connect to the node:

```console
[username@cbe-login-1 ~]$ ssh cbe-c3-1
[username@cbe-c3-1 ~]$
```

You can connect to a compute node only while your job runs on it. Slurm adds your SSH session to the job, so AzCopy runs within the job's resources; see [Inspect a running job on its node](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#inspect-a-running-job-on-its-node>).

### Sync a folder to Azure archive storage

Once you have a shell on the compute node, you can start to sync local data and folders with the Azure archive storage using the `azcopy sync` command. The `azcopy sync` command takes as the first argument a local folder and as a second argument the Azure archive blob (you will receive the URL from IT). AzCopy syncs the contents (files and folders) located inside the local folder into the Azure archive blob. When you run the `azcopy sync` command, authenticate with a one-time code in your browser.

```console
[username@cbe-c3-1 ~]$ azcopy sync myfolder "https://groupXYZvbc.blob.core.windows.net/groupXYZarchive" --put-md5
To sign in, use a web browser to open the page https://microsoft.com/devicelogin and enter the code CPB9UVLTM to authenticate.

INFO: Logging in under the "Common" tenant. This will log the account in under its home tenant.
INFO: If you plan to use AzCopy with a B2B account (where the account's home tenant is separate from the tenant of the target storage account), please sign in under the target tenant with --tenant-id
```

Open [microsoft.com/devicelogin](<https://microsoft.com/devicelogin>) in your browser and enter the one-time code from the command line.

[![Microsoft device login page with one-time code entry field for AzCopy authentication](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/assets/use-azcopy-on-cbe/azcopy1.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/assets/use-azcopy-on-cbe/azcopy1.png>)

Microsoft device login page with one-time code entry field for AzCopy authentication

Choose your account.

[![Microsoft Azure account selection page showing available accounts for AzCopy](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/assets/use-azcopy-on-cbe/azcopy2.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/assets/use-azcopy-on-cbe/azcopy2.png>)

Microsoft Azure account selection page showing available accounts for AzCopy

Confirm access.

> [!NOTE]
>
> You need to authenticate every time you use an AzCopy command to access Azure archive storage.

After you finish the browser-based authentication, the sync upload starts:

```console
[username@cbe-c3-1 ~]$ azcopy sync myfolder "https://groupXYZvbc.blob.core.windows.net/groupXYZarchive" --put-md5
To sign in, use a web browser to open the page https://microsoft.com/devicelogin and enter the code CPB9UVLTM to authenticate.

INFO: Logging in under the "Common" tenant. This will log the account in under its home tenant.
INFO: If you plan to use AzCopy with a B2B account (where the account's home tenant is separate from the tenant of the target storage account), please sign in under the target tenant with --tenant-id
INFO: Login succeeded.
INFO: Authenticating to destination using Azure AD
INFO: Any empty folders will not be processed, because source and/or destination doesn't have full folder support

Job 21a0a80c-c812-4745-7a3a-109c8c39c888 has started
Log file is located at: /users/username/.azcopy/21a0a80c-c812-4745-7a3a-109c8c39c888.log

100.0 %, 91 Done, 0 Failed, 9 Pending, 100 Total, 2-sec Throughput (Mb/s): 1377.5986

Job 21a0a80c-c812-4745-7a3a-109c8c39c888 Summary
Files Scanned at Source: 100
Files Scanned at Destination: 0
Elapsed Time (Minutes): 1.2337
Number of Copy Transfers for Files: 0
Number of Copy Transfers for Folder Properties: 0
Total Number Of Copy Transfers: 100
Number of Copy Transfers Completed: 100
Number of Copy Transfers Failed: 0
Number of Deletions at Destination: 0
Total Number of Bytes Transferred: 50877956096
Total Number of Bytes Enumerated: 0
Final Job Status: Completed
```

If all files are uploaded successfully, the `Final Job Status` is **Completed**. If errors occur, the `Final Job Status` is **CompletedWithErrors**.

```console
INFO: Reducing progress output frequency to 2m0s, because there are over 1000000 files
100.0 %, 1474747 Done, 19 Failed, 1 Pending, 1474767 Total, 2-sec Throughput (Mb/s): 828.1156

Job 646191b2-10c3-bd41-4a05-cdbaa10c42ec Summary
Files Scanned at Source: 1474767
Files Scanned at Destination: 1070685
Elapsed Time (Minutes): 612.6615
Number of Copy Transfers for Files: 1474767
Number of Copy Transfers for Folder Properties: 0
Total Number Of Copy Transfers: 1474767
Number of Copy Transfers Completed: 1474748
Number of Copy Transfers Failed: 19
Number of Deletions at Destination: 0
Total Number of Bytes Transferred: 17289706947049
Total Number of Bytes Enumerated: 17289706949291
Final Job Status: CompletedWithErrors
```

List executed jobs with `azcopy jobs list`:

```console
[username@cbe-c3-1 ~]$ azcopy jobs list

Existing Jobs
JobId: 646191b2-10c3-bd41-4a05-cdbaa10c42ec
Start Time: Thursday, 27-Jan-22 09:39:58 CET
Status: CompletedWithErrors
Command: sync myfolder "https://groupXYZvbc.blob.core.windows.net/groupXYZarchive" --put-md5
```

Resume failed jobs with `azcopy jobs resume`:

```console
[username@cbe-c3-1 ~]$ azcopy jobs resume 646191b2-10c3-bd41-4a05-cdbaa10c42ec
INFO: Authenticating to destination using Azure AD

Job 646191b2-10c3-bd41-4a05-cdbaa10c42ec has started
Log file is located at: /users/username/.azcopy/646191b2-10c3-bd41-4a05-cdbaa10c42ec.log

INFO: Reducing progress output frequency to 2m0s, because there are over 1000000 files
100.0 %, 1474748 Done, 19 Failed, 0 Pending, 0 Skipped, 1474767 Total,

Job 646191b2-10c3-bd41-4a05-cdbaa10c42ec summary
Elapsed Time (Minutes): 2
Number of File Transfers: 1474767
Number of Folder Property Transfers: 0
Total Number Of Transfers: 1474767
Number of Transfers Completed: 1474767
Number of Transfers Failed: 0
Number of Transfers Skipped: 0
TotalBytesTransferred: 17289706947049
Final Job Status: Completed
```

### Release the compute node

When the transfer is done, end the Slurm job so that its resources are free for others:

- **`salloc` session:** type `exit` on the compute node.
- **Placeholder job:** type `exit` to leave the compute node, then cancel the job on the login node with the job ID that `sbatch` printed, or that `squeue --me` shows:

  ```console
  [username@cbe-c3-1 ~]$ exit
  [username@cbe-login-1 ~]$ scancel 1234567
  ```

### List files in the Azure archive blob

List files uploaded into the Azure archive blob with `azcopy list`:

```console
[username@cbe-c3-1 ~]$ azcopy list "https://groupXYZvbc.blob.core.windows.net/groupXYZarchive"
To sign in, use a web browser to open the page https://microsoft.com/devicelogin and enter the code CQ6WQF3JH to authenticate.

INFO: Logging in under the "Common" tenant. This will log the account in under its home tenant.
INFO: If you plan to use AzCopy with a B2B account (where the account's home tenant is separate from the tenant of the target storage account), please sign in under the target tenant with --tenant-id
INFO: Login succeeded.
INFO: file56;  Content Length: 922.00 MiB
INFO: file57;  Content Length: 670.00 MiB
INFO: file58;  Content Length: 276.00 MiB
INFO: file59;  Content Length: 869.00 MiB
INFO: file6;  Content Length: 710.00 MiB
INFO: file60;  Content Length: 414.00 MiB
```
