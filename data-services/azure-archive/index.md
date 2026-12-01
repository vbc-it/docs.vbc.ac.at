---
title: Azure archive
description: Long-term cold storage for finished research data on Microsoft Azure, with costs, limits, access, and restores.
canonical_url: https://docs.vbc.ac.at/data-services/azure-archive/
markdown_url: https://docs.vbc.ac.at/data-services/azure-archive/index.md
last_updated: '2026-12-01'
section: Data services
audience:
- data-stewards
tags:
- storage
- cloud
- azure
- data-transfer
- request-service
status: current
---

# Azure archive

The Azure archive is low-cost, long-term storage on Microsoft Azure for finished research data that you must keep but rarely need, such as the raw data behind a publication. Moving it there frees space on [group storage](<https://docs.vbc.ac.at/data-services/storage/index.md>).

Don't use the archive as a second copy of data you still work with: getting data back is slow and costs money.

## How the archive works

- **One archive per group:** each research group has its own storage account with one archive container, usually at `https://<group>vbc.blob.core.windows.net/<group>archive`. IT gives you the exact address.
- **Uploaders and readers:** your group decides who can upload, with as many uploaders as it needs. Other group members can get read access.
- **Tools:** upload large folders with [AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>). Use [Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>) to browse the archive and for small uploads.
- **Storage location:** Azure keeps three copies of your data in one data centre in the EU. There is no copy in a second region and no separate backup. Once you delete the original, the archive copy is the only one.

### How your data moves to the archive tier

Azure moves files to the archive tier automatically, counted from the day you last uploaded each file:

| Time after upload | Storage tier | What you can do |
| --- | --- | --- |
| Days 0–7 | Hot | Download the file directly. |
| Days 7–37 | Cool | Download the file directly, at a slightly higher cost. |
| After 37 days | Archive | Download only after IT has [restored it](<#restore-archived-data>). |

To see which tier your files are in, see [Check what is in the archive](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md#check-what-is-in-the-archive>).

## Get access

To add or remove an uploader or reader, [open an IT Servicedesk ticket](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>) with the group and the people.

## Plan before you upload

Archived files can't be renamed or moved, and every change is stored and billed again. Before the first upload:

- **Use one folder per dataset** with a meaningful name, for example `2024-project-x-raw-data`.
- **Upload final data only.** A changed file is stored again, and the earlier copy is still billed.
- **Pack small files.** Restoring is charged per file, so pack folders whose files average under about 10 MB into `tar` archives. Leave larger files unpacked, so you can restore them one by one.
- **Replace links with data.** AzCopy skips symbolic links without a message and doesn't upload empty folders. Hard-linked files are uploaded as separate full copies.
- **Compare before you delete.** Check each folder against the archive before you delete the original, as in [step 6 of the AzCopy quick start](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md#quick-start>).
- **Keep a note** of which folders you archived and when, for example in a text file in your group folder where the data was.

## Costs

Keeping data in the archive is cheap. Getting it back costs more, and every file adds to the cost.

| Step | Per TB | Per million files |
| --- | --- | --- |
| Upload | €13 | €20 |
| Store, per year | €16 | — |
| Restore and download | €35 | €440 |

Add both columns for your data. For example:

- **10 TB in 10,000 files, kept for 10 years:** about €1,700 (€130 to upload, €1,600 to store). Restoring all of it once costs about €350.
- **50 TB in 20 million small files, kept for 10 years:** about €9,000 (€1,050 to upload, €8,000 to store). Restoring all of it once costs about €10,500, mostly for the number of files. Packed into `tar` files of a few GB, the same data costs about €650 to upload and €1,750 to restore.

To keep costs down:

- **Pack small files** into `tar` files before you upload them.
- **Upload each dataset once, when it is complete.** Files spend their first five weeks in the Hot and Cool tiers, which costs about as much as nine months in the archive tier.
- **Restore only what you need.** A few files cost less than €1.
- **Don't delete early.** Files deleted less than 180 days after they reached the archive tier are charged for the full 180 days, up to about €8 per TB.

> [!WARNING]
>
> **Deleting doesn't free space straight away**
>
> The archive keeps previous versions of files. A file you delete or replace stays in the archive as a previous version for some time and is still billed during that time.

## Restore archived data

Files in the archive tier must be restored ("rehydrated") before anyone can download them. IT does this for you:

1. [Open an IT Servicedesk ticket](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>) with the archive name and the exact folders or files you need.
2. IT copies the files into a separate rehydration container in your group's storage account, next to the archive container. Microsoft quotes up to 15 hours; plan for one to two days.
3. When IT confirms, download the files with [AzCopy](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md#download-files-that-are-not-archived-yet>) or [Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md#download-files>).

IT restores a copy because restored originals would go straight back to the archive tier at the next automatic run.

Files uploaded less than 37 days ago are still online, and you can download them yourself.

## FAQ

### How long does an upload take?

It depends on the number and size of the files and on the CPUs of your job. Typical upload speeds from CBE.next:

- 100 GiB of 1 GiB files take about one minute with 16 CPUs (about 15 Gbit/s).
- 113 GB in 1,300 small and large files take about three minutes with 4 CPUs (about 5 Gbit/s).

At these speeds, 100 TB take roughly 15 to 45 hours, so plan to [sign in again](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md#continue-a-transfer-that-runs-longer-than-two-hours>) during the transfer. Many small files are slower.

### Can I use the archive from my own computer?

Yes, with [Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>) for browsing and smaller uploads. For terabytes of data, use [AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>): it reaches campus storage directly and can resume interrupted transfers.
