---
title: Transfer data to and from CBE.next
description: Move data to and from CBE.next with rsync, scp, rclone, Globus, and grid tools such as XRootD and VOMS.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md
last_updated: '2026-10-29'
section: Research computing
audience:
- hpc-users
- data-stewards
tags:
- data-transfer
- storage
- hpc
status: current
---

# Transfer data to and from CBE.next

Before you transfer data, choose where it should live. See [Choose storage on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>).

Upstream documentation (external): [rsync](<https://download.samba.org/pub/rsync/rsync.1>), [rclone](<https://rclone.org/docs/>), [Globus](<https://docs.globus.org/>), [AzCopy](<https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10>), [XRootD](<https://xrootd.org/docs.html>).

## Choose a transfer method

Choose the method by source and size.

| Source or destination | Method |
| --- | --- |
| Small and medium folders between CBE.next filesystems, such as `/clustertmp`, `/groups`, and `/scratch` | [`rclone`](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#copy-folders-with-rclone>) |
| Large folders between CBE.next filesystems | [`stage`](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#copy-large-folders-with-stage>) |
| Your laptop or a campus workstation, small or medium data | `rsync` or `scp` through the login nodes |
| Cloud and remote storage (S3, Azure Blob, SharePoint/OneDrive, WebDAV, SFTP) | `rclone` |
| Large transfers into or out of the campus, or to other institutes | Globus |
| Azure Storage archives | [AzCopy](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>) |

Do not run large transfers on the login nodes. Run them as batch jobs, as the rclone example below shows.

> [!WARNING]
>
> **Do not expose credentials**
>
> Do not place passwords, access tokens, or private keys in job scripts. Use the authentication method that the storage service documents.

## Copy with rsync or scp

Connect with the `cbe.next` alias described in [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>). Upload a directory from your computer:

```bash
rsync --archive --partial --info=progress2 ./my-project/ cbe.next:/groups/<group>/my-project/
```

Download results to your computer:

```bash
rsync --archive --partial --info=progress2 cbe.next:/groups/<group>/my-project/results/ ./results/
```

Copy a single file with `scp`:

```bash
scp ./samples.tsv cbe.next:/groups/<group>/my-project/
```

The trailing slash on the source matters. `my-project/` copies the contents of the directory, while `my-project` copies the directory itself. Run a small test first. `rsync --partial` resumes interrupted transfers when you run the same command again.

## Copy with rclone

Use `rclone` to move data between CBE.next and cloud or remote storage, such as S3-compatible object storage, Azure Blob Storage, SharePoint or OneDrive, WebDAV services like CERNBox, and SFTP servers.

Create a remote once with the interactive configuration. The configuration is stored in your home directory:

```bash
rclone config
```

Copy a directory to a remote named `mystorage`, with 8 parallel transfers and progress output:

```bash
rclone copy --progress --transfers 8 /groups/<group>/my-project/ mystorage:my-bucket/my-project/
```

Verify the transfer afterwards. `rclone check` compares sizes and checksums without copying data:

```bash
rclone check /groups/<group>/my-project/ mystorage:my-bucket/my-project/
```

> [!WARNING]
>
> **rclone sync deletes files**
>
> `rclone sync` makes the destination identical to the source and deletes destination files that do not exist in the source. Test with `--dry-run` first, and use `rclone copy` when you only want to add files.

Run large transfers in a batch job. This script copies a dataset from a remote to your scratch directory:

```bash
#!/bin/bash
#SBATCH --job-name=rclone-copy
#SBATCH --cpus-per-task=8
#SBATCH --mem=8G
#SBATCH --qos=medium
#SBATCH --time=12:00:00

rclone copy --transfers 8 mystorage:my-bucket/dataset/ "$SCRATCHDIR/dataset/"
```

The default `short` QOS allows only 8 hours, so this script requests the `medium` QOS for its 12-hour limit. See [Partitions, time limits, and QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>).

## Transfer with Globus

Use Globus for large transfers into and out of the campus. Globus handles retries and checksums for you, and the transfer continues after you close your browser or shut down your computer.

To transfer data to or from your laptop or workstation:

1. Open [app.globus.org](<https://app.globus.org/>). Under **Use your organizational login**, type `Vienna`, select **Vienna Biocenter**, and choose **Continue**. Then sign in with your VBC account on the Microsoft sign-in page.

   [![Globus login page with Vienna Biocenter selected as the organizational login and the Continue button](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/transfer-data/globus-login-organization.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/transfer-data/globus-login-organization.png>)
2. Install [Globus Connect Personal](<https://www.globus.org/globus-connect-personal>) on your computer, and keep it running during the transfer. Each installation is a separate collection in Globus.
3. Open the [Globus file manager](<https://app.globus.org/file-manager>) and choose the two-pane view under **Panels**. In one pane, search for the collection **Vienna BioCenter Scratch**. Its top level contains the folder `clustertmp`; open it, so the path is `/clustertmp/`, and then your own directory. In the other pane, select your personal collection.
4. Select the files or folders to copy in the source pane, and choose the **Start** button above that pane. Follow the progress in the **Activity** tab.

   [![Globus file manager in two-pane view: Vienna BioCenter Scratch with the clustertmp folder on the left, a collection with two selected files on the right, and the active Start button above the right pane](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/transfer-data/globus-file-manager-transfer.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/transfer-data/globus-file-manager-transfer.png>)

   The screenshot uses the public Globus tutorial collection in place of a personal collection. The **Start** button above the right pane copies the selected files to the path shown in the left pane.

Globus can also copy directly between two institutes' collections (third-party transfer). Your computer is not in the data path in that case.

The CBE.next Globus collection is called **Vienna BioCenter Scratch** and exposes `/clustertmp`. To transfer data into another directory on CBE.next, copy it to `/clustertmp` with Globus, and then move it on the cluster. Unmodified data in `/clustertmp` is deleted after 28 days, so move it soon (see the [storage overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#storage-overview>)). There is no Globus client on CBE.next itself.

## Grid, EOS, XRootD, and VOMS

The grid experiments ALICE, Belle II, and CMS use the EOS storage of the Vienna Tier-2:

- `/eos`, mounted on the login nodes and all compute nodes.
- **XRootD:** `root://eos.grid.vbc.ac.at`, with `xrdcp`, `xrdfs`, and a VOMS proxy. The tools are installed on the login nodes and all compute nodes.
- **WebDAV:** `https://eos.grid.vbc.ac.at:8443`, with a grid certificate or proxy.

EOS has no snapshots and no backup. For grid certificates, VOMS proxies in Slurm jobs, and XRootD examples, see [Grid computing and the Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>).
