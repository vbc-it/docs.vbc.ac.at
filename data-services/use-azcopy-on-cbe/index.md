---
title: Use AzCopy on CBE.next
description: Upload folders to your group's Azure archive from CBE.next with AzCopy, check what is archived, and resume interrupted transfers.
canonical_url: https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/
markdown_url: https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md
last_updated: '2026-12-01'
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

AzCopy is Microsoft's command-line tool for Azure Storage. Use it on CBE.next for large uploads to your group's [Azure archive](<https://docs.vbc.ac.at/data-services/azure-archive/index.md>): it transfers many files in parallel, checks each file, and can resume an interrupted transfer. To browse the archive or for small uploads, [Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>) is easier.

## Before you start

- **Write access:** you must be one of your group's archive uploaders. See [Get access](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#get-access>).
- **Archive URL:** usually `https://<group>vbc.blob.core.windows.net/<group>archive`, as in the examples below. For a group named `clipster` that is `https://clipstervbc.blob.core.windows.net/clipsterarchive`. If IT gave you a different one, use that.
- **Final data:** upload data only when it no longer changes. See [Plan before you upload](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#plan-before-you-upload>).

AzCopy is installed on all CBE.next nodes; you don't need to load a module:

```console
[username@cbe-login-0 ~]$ azcopy --version
azcopy version 10.34.0
```

## Quick start

1. Connect with `ssh cbe.next` and start a tmux session, so the transfer keeps running when you disconnect:

   ```bash
   tmux new -s archive
   ```
2. Inside tmux, start an interactive job. Transfers must not run on the login nodes.

   ```bash
   salloc --time=04:00:00 --cpus-per-task=16 --mem-per-cpu=2G
   ```

   **CPUs:** AzCopy uses more parallel connections with more CPUs. 16 CPUs upload large files about three times faster than 4.

   **Memory:** keep `--mem-per-cpu=2G`. With Slurm's default memory, AzCopy is killed as soon as it uploads larger files.

   **Time:** interactive jobs end after at most 4 hours. For longer transfers, see [Get a compute node for a long transfer](<#get-a-compute-node-for-a-long-transfer>).
3. On the compute node, sign in:

   ```bash
   azcopy login
   ```

   AzCopy prints a code. Open [login.microsoft.com/device](<https://login.microsoft.com/device>) in a browser, enter the code, confirm **Azure Storage AzCopy**, and sign in with your institute account.

   The sign-in is valid only on this node and lasts about two hours, so sign in right before the transfer.
4. Upload the folder. Name the destination after the folder, so that each upload gets its own folder in the archive:

   ```bash
   azcopy sync /groups/<group>/lab/project-x "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --put-md5
   ```

   `--put-md5` stores a checksum of each file, which step 6 and later downloads check against.
5. Check the summary at the end. `Final Job Status: Completed` means every file arrived. `CompletedWithErrors` means some files failed; see [Resume an interrupted or failed transfer](<#resume-an-interrupted-or-failed-transfer>).
6. Compare the folder with the archive. Don't delete the original until this check passes:

   ```bash
   azcopy sync /groups/<group>/lab/project-x "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --compare-hash=MD5 --dry-run
   ```

   AzCopy compares the checksum of each local file with the checksum stored in the archive. It doesn't upload or change anything.

   **If everything matches, AzCopy lists no files.** It prints only a few lines starting with `INFO:` and then stops:

   ```console
   INFO: Autologin not specified.
   INFO: Authenticating to destination using Azure AD
   INFO: XAttr hash storage mode is selected. This assumes all files indexed on the source are on filesystem(s) that support user_xattr.
   INFO: One or more hash storage operations (read/write) have failed. Check the scanning log for details.
   ```

   The last line only means that AzCopy can't cache the checksums it computed on `/groups` or `/scratch` for later runs; it doesn't affect the comparison. Every file is in the archive with the right content, and you can delete the original.

   **If a file is missing or different,** AzCopy lists it on a line starting with `DRYRUN: copy`. Run the upload from step 4 again, then repeat this check.

   More details: [Compare a folder with the archive before you delete it](<#compare-a-folder-with-the-archive-before-you-delete-it>).
7. End the job with `exit`, and leave tmux with `exit` as well.

To reconnect to tmux after you disconnect, run `ssh cbe.next` and then `tmux attach -t archive`.

## Common tasks

### Add new files to an archived folder

Run the same `azcopy sync` command again. AzCopy uploads only files that are new or have a newer modification time:

```bash
azcopy sync /groups/<group>/lab/project-x "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --put-md5
```

Files you deleted locally stay in the archive. Don't add `--delete-destination=true`: it deletes files from the archive, which can't be undone and costs extra for archived files.

### Check that your files arrived intact

Always upload with `--put-md5`. AzCopy then stores a checksum (an MD5 fingerprint) with each file. Without it, files larger than a few MB get no checksum. It costs nothing extra and doesn't slow uploads down. [Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>) stores checksums as well.

The checksum is used in three ways:

- **Downloads are checked automatically.** If a downloaded file doesn't match its stored checksum, the download fails instead of leaving a damaged file. Files without a stored checksum are downloaded unchecked; add `--check-md5 FailIfDifferentOrMissing` to refuse them instead.
- **Before you delete the original,** compare your folder with the archive, as in step 6 of the [quick start](<#quick-start>).
- **You can read it yourself.** List the stored checksums with `azcopy list "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --properties "ContentMD5"`. To compute the same value for a local file, run `md5sum <file> | cut -d' ' -f1 | xxd -r -p | base64`.

### Compare a folder with the archive before you delete it

This is step 6 of the [quick start](<#quick-start>):

```bash
azcopy sync /groups/<group>/lab/project-x "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --compare-hash=MD5 --dry-run
```

- **No restore needed:** the comparison also works for files that are already in the archive tier.
- **Time:** AzCopy reads every local file, so it takes about as long as reading the folder once.
- **Files without a checksum** are always listed as `DRYRUN: copy`, even if their content is the same.
- **The hash storage message:** to avoid `One or more hash storage operations (read/write) have failed`, add `--local-hash-storage-mode=HiddenFiles --hash-meta-dir=$SCRATCHDIR/azcopy-hashes`.

### Preview what a sync would do

Add `--dry-run` to list the files AzCopy would upload, without transferring anything:

```bash
azcopy sync /groups/<group>/lab/project-x "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --dry-run
```

### Check what is in the archive

List the files in an archive folder with their storage tier:

```bash
azcopy list "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --properties "BlobAccessTier;LastModifiedTime"
```

Count the files and their total size:

```bash
azcopy list "https://<group>vbc.blob.core.windows.net/<group>archive/project-x" --running-tally
```

`Hot` or `Cool` means you can still download the file directly. `Archive` means IT must [restore it](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#restore-archived-data>) first.

### Resume an interrupted or failed transfer

AzCopy records every transfer as a job. List your jobs:

```bash
azcopy jobs list
```

Show the files that failed in a job:

```bash
azcopy jobs show <job-id> --with-status=Failed
```

Resume the job. AzCopy retries only the files that didn't complete:

```bash
azcopy jobs resume <job-id>
```

Running the original `azcopy sync` command again works too: it skips files that are already in the archive.

### Continue a transfer that runs longer than two hours

About two hours after you signed in, AzCopy pauses the transfer and waits:

```console
Authentication is required to continue the job. Reauthorize and continue?        Please confirm with: [Y] Yes
```

Reattach to tmux, press Ctrl-C, then sign in again and resume the job:

```bash
azcopy login
azcopy jobs resume <job-id>
```

The job ID is in the line `Job <job-id> has started` at the beginning of the transfer, or in `azcopy jobs list`.

Most transfers finish before the sign-in expires: AzCopy uploads roughly 4 to 13 TB of large files in two hours. For longer transfers, check the tmux session every two hours.

### Download files that are not archived yet

For some weeks after upload, files are still in the Hot or Cool tier (see [How your data moves to the archive tier](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#how-your-data-moves-to-the-archive-tier>)), and you can download them directly:

```bash
azcopy copy "https://<group>vbc.blob.core.windows.net/<group>archive/project-x/results.csv" /groups/<group>/lab/restore/ --check-md5 FailIfDifferent
```

Add `--recursive` to download a whole folder. Downloads cost money even before data is archived, so download only what you need.

## Get a compute node for a long transfer

Interactive jobs started with `salloc` end after at most 4 hours, even if you request more; see [Run interactive work](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#run-interactive-work>). For longer transfers, submit a placeholder job that holds a compute node, and connect to the node with SSH. Plan to [sign in again](<#continue-a-transfer-that-runs-longer-than-two-hours>) every two hours.

1. Inside tmux on the login node, submit the placeholder job. Set `--time` to your expected transfer time plus a margin. The QOS `medium` allows up to 2 days and `long` up to 14 days; see [Partitions, time limits, and QOS](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>).

   ```console
   [username@cbe-login-0 ~]$ sbatch --job-name=azcopy-hold --partition=c --qos=medium --time=2-00:00:00 --cpus-per-task=16 --mem-per-cpu=2G --output=/dev/null --wrap "sleep infinity"
   Submitted batch job 1234567
   ```
2. Wait until the job runs, and note its node:

   ```console
   [username@cbe-login-0 ~]$ squeue --me
                JOBID PARTITION     NAME     USER ST       TIME  NODES NODELIST(REASON)
              1234567         c azcopy-h username  R       0:12      1 cbe-c3-1
   ```

   `R` in the `ST` column means the job runs on the node in `NODELIST`. `PD` means it is still waiting.
3. Connect to the node, then continue with step 3 of the [quick start](<#quick-start>):

   ```console
   [username@cbe-login-0 ~]$ ssh cbe-c3-1
   [username@cbe-c3-1 ~]$
   ```

   You can connect only while your job runs on the node. Slurm adds your SSH session to the job, so AzCopy uses the job's resources; see [Inspect a running job on its node](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#inspect-a-running-job-on-its-node>).
4. When the transfer is done, leave the node and cancel the job, so its resources are free for others:

   ```console
   [username@cbe-c3-1 ~]$ exit
   [username@cbe-login-0 ~]$ scancel 1234567
   ```

## Troubleshooting

| Message or symptom | Cause and fix |
| --- | --- |
| `azcopy login` ends with `failed to save key, permission denied` | AzCopy can't store your sign-in in your job's session keyring. Run `keyctl session` to start a shell with your own keyring, and run `azcopy login` again in it. |
| `INFO: Autologin not specified.` followed by `RESPONSE 401` and `NoAuthenticationInformation` | You aren't signed in. Run `azcopy login` and repeat the command. |
| `RESPONSE 403` and `AuthorizationPermissionMismatch` | Your account has no upload or read permission for this archive. Ask the [IT Servicedesk](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>) to add you. |
| `Authentication is required to continue the job. Reauthorize and continue?` | Your sign-in expired during the transfer. Press Ctrl-C, run `azcopy login`, then `azcopy jobs resume <job-id>`. |
| `Killed` or `Command terminated by signal 9` during an upload | AzCopy ran out of memory. Start the job with `--mem-per-cpu=2G` as in the [quick start](<#quick-start>). |
| `please log in with azcopy's login command again` | Your sign-in expired, or you signed in on another node. Run `azcopy login` and repeat the command. |
| `Final Job Status: Failed` when downloading, and `409 This operation is not permitted on an archived blob` in the log file | The file is in the archive tier. Ask IT to [restore it](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#restore-archived-data>). |
| `Final Job Status: CompletedWithErrors` | Some files failed. Show them with `azcopy jobs show <job-id> --with-status=Failed` and run `azcopy jobs resume <job-id>`. The log file named in the output has the details. |
| Symbolic links are missing in the archive | AzCopy skips them without a message, and the summary doesn't count them. List them before you upload with `find <folder> -type l`, and upload the data they point to or replace them with copies. |
| Empty folders are missing in the archive | Azure Blob storage has no real folders, so AzCopy doesn't upload empty ones. |
| Every sync uploads the same file again | The file name ends with a dot, which Azure drops, so AzCopy never finds the file in the archive. Rename the file before you upload. |
| Your home folder fills up during large transfers | AzCopy keeps logs and job files in `~/.azcopy`. Remove finished jobs with `azcopy jobs clean`, or before the transfer run `export AZCOPY_LOG_LOCATION=$SCRATCHDIR/azcopy` and `export AZCOPY_JOB_PLAN_LOCATION=$SCRATCHDIR/azcopy/plans`. |

For other problems, open an [HPC Servicedesk ticket](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) with the job ID and the path of the log file that AzCopy printed.

## More information

- [AzCopy documentation](<https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10>) (external)
- [`azcopy sync` reference](<https://learn.microsoft.com/en-us/azure/storage/common/storage-ref-azcopy-sync>) (external)
