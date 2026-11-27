---
title: Azure archive
description: Use Azure Archive storage for long-term data retention workflows.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/azure-archive/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/azure-archive/index.md
last_updated: '2026-10-13'
section: Data services
audience:
- data-stewards
tags:
- storage
- cloud
- azure
- data-transfer
status: current
---

# Azure archive

## Overview

We provide a storage solution for archiving purposes hosted on the public cloud service of Microsoft Azure. This cost-effective storage solution is intended for cold or archive data. Each scientific group can choose which group members upload and manage data. All other group members receive read access to the uploaded data.

## Access the Azure archive

- **Command line:** [Use AzCopy on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>)
- **Graphical interface:** [Use Azure Storage Explorer](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>)

## FAQ and best practices

### How long does it take to transfer 1 TB?

This depends on the number of files, their file size, and the general network utilization. In our tests where we uploaded 100 files between 1 MB and 1 GB (48 GB total) we measured approximately 5 Gbit/s transfer rates. This means that uploading or syncing 1 TB takes around 30 minutes. You can use this calculator to estimate the transfer times with the [upload time calculator](<https://downloadtimecalculator.com/Upload-Time-Calculator.html>).

### Should I compress or zip files before uploading them to the archive?

We recommend against compressing or zipping files unless they are very small and numerous. The Azure Archive client (Storage Explorer) allows you to browse the archive and see all files and restore/download individual files. It is not possible to browse/navigate into zip files and you have to restore or download the entire zip even when only one file within is required. Additionally, files will be uploaded concurrently, so there is no performance benefit of zipping or compressing files.

### What else should I know?

**The Azure archive differs from usual campus storage.**

- It is not possible to download archived data directly, it needs to be "re-hydrated" before it can be accessed again. If you need data restored please contact the IT department
- It is not possible to move or rename data once it is archived
- There is no support for symlinks

> [!CAUTION]
>
> **Danger**
>
> Costs and deletion

- Downloads are expensive. Downloading the whole archive costs roughly the same as keeping it there for a year.
- Deleting data can generate additional costs.
- There is no backup of the archive. Deleted data is kept for an additional 7 days before it is removed from Azure.

> [!TIP]
>
> **Success**
>
> Low-cost operations

- Uploading and storing data is inexpensive.

### What should I consider for copy jobs?

- Symlinks without a target will cause an error during the copy job, don't be alarmed if you see errors at the end
- Valid symlinks are created as files in Azure, so the space used by the file is doubled.

### How do I download archived data?

When data has been moved to the archive tier, it cannot be downloaded immediately. It must be *rehydrated* before it is accessible again. This takes up to 15 hours to be completed.

Since this situation rarely occurs and its complexity this has to be done by the IT department.
