---
title: Storage
description: Understand campus storage services, group folders, archive options, and access methods.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md
last_updated: '2026-10-22'
section: Data services
audience:
- data-stewards
tags:
- storage
- data-transfer
- request-service
status: current
---

# Storage

GMI, IMP, IMBA, and VBCF share a common storage system. This page provides an overview of commonly used folders and how to access them across operating systems.

## Data locations

### Group data

Your group directory (`\\storage.vbc.ac.at\groups\[group]`) is the primary storage location on campus. It is accessible from both the HPC cluster (CBE.next) and end-user devices on campus.

Use the group directory for permanent storage of research data. Most groups organise it in the same way, see [Group folder structure](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/index.md>). Access is restricted to members of your group by default, see [Permissions on group folders](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-permissions/index.md>). To keep the storage fast, follow the recommendations for [files and folders](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/index.md>). This directory is backed up regularly, with historical data available for the past 180 days. The available storage capacity is determined by your group membership. View your current quota and usage in the [storage quota overview](<https://apps.vbc.ac.at/quotas/>).

### Data exchange

In addition to the group directory, IT provides `\\storage.vbc.ac.at\clustertmp` for sharing data with other groups on campus or temporarily storing results from HPC computations.

By default, all campus users have full access to files in this area. Adjust permissions if you need to exchange sensitive data.

> [!WARNING]
>
> **Temporary storage**
>
> `clustertmp` is not backed up. Files that have not been modified for 28 days are deleted automatically.

> [!NOTE]
>
> **Use relative symbolic links**
>
> If you create symbolic links on `clustertmp`, use relative targets, for example `ln -s ../results/output.txt output.txt`. An absolute target such as `/scratch/...` only works where `clustertmp` is mounted under that path. If the automatic cleanup cannot resolve the target, it decides by the age of the link alone, so the link can be deleted while the file it points to is still in use.

### Folder overview

The following table lists the storage locations at the VBC:

| Location | Quota | Policies |
| --- | --- | --- |
| Group data | [Per group](<https://apps.vbc.ac.at/quotas/>) | 180 days backup |
| ClusterTMP | 250 TB | No backup; unmodified data is deleted after 28 days |

### Paths

Replace `[group]` with the name of your group folder.

#### macOS

In Finder, select **Go** > **Connect to Server**, enter the path, and select **Connect**. For connection settings and troubleshooting, see [Storage on macOS](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/accessing-storage-vbc-ac-at-from-apple-computer/index.md>).

| Location | Path |
| --- | --- |
| Group data | `smb://storage.vbc.ac.at/groups/[group]` |
| ClusterTMP | `smb://storage.vbc.ac.at/clustertmp` |

#### Windows

Enter the path in the address bar of File Explorer and press `Enter`.

| Location | Path |
| --- | --- |
| Group data | `\\storage.vbc.ac.at\groups\[group]` |
| ClusterTMP | `\\storage.vbc.ac.at\clustertmp` |

#### CBE.next

On CBE.next, the storage is mounted directly. Use these paths in the shell and in your job scripts.

| Location | Path |
| --- | --- |
| Group data | `/groups/[group]` |
| ClusterTMP | `/clustertmp/` |

> [!TIP]
>
> **For cluster jobs: use /scratch, the fastest storage on campus**
>
> `/scratch` on CBE.next is the highest-performance filesystem on campus. It is an all-flash parallel filesystem that every cluster node reaches over a fast network. Copy the input data of your compute jobs to `/scratch` before they run: jobs that read and write there can run significantly faster than jobs that work directly on the group folder. See [Stage a job safely](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md#stage-a-job-safely>).
>
> Files on `/scratch` are deleted after 28 days. Copy your results back to your group folder. Do not confuse `/scratch` with `/scratch` on the legacy CBE, which is now `/clustertmp`.
