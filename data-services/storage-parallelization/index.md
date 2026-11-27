---
title: Spread your data across the storage
description: Split large datasets into subfolders so the campus storage spreads the load and stays fast for you, your colleagues, and cluster jobs.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-parallelization/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-parallelization/index.md
last_updated: '2026-10-14'
section: Data services
audience:
- campus-users
- hpc-users
tags:
- storage
- data-transfer
- hpc
status: current
---

# Spread your data across the storage

The campus storage is not one big disk. It consists of many storage units that work in parallel. When many people or cluster jobs read and write data on the same storage unit at the same time, that unit becomes a *hot spot*. It slows down, for you and for everyone else whose data is on it.

How you organise your folders decides whether your data is spread across many storage units or piled onto one. This page shows how to spread it.

## How the storage places your files

The group folders on `/groups` are spread over 128 storage units. The storage places files by folder:

- Files in the same folder usually go to the same storage unit.
- Each subfolder goes to a different storage unit than its parent folder.

A single folder that holds a whole dataset therefore puts all the work on one storage unit. The same files spread over several subfolders use several storage units at once.

## Split large datasets into subfolders

- **Create subfolders before you write the data.** Group the files of a dataset by sample, run, or date.
- **Give each cluster job its own subfolder.** Many jobs writing into the same folder at the same time are the most common cause of a hot spot. See [Subfolders in cluster jobs](<#subfolders-in-cluster-jobs>).
- **Do not rely on moving files later.** Moving a file into another folder only changes where it is listed. Its data stays on the same storage unit.

To spread data that already exists, copy it into new subfolders. Check the copies, and then delete the originals.

### Example

Avoid keeping all files of a large dataset in a single folder. They all end up on the same storage unit:

```text
example-bad
|-- sample_001.raw
|-- sample_002.raw
|-- ...
`-- sample_900.raw
```

Instead, split the dataset into subfolders, for example one per run. The subfolders are placed on different storage units, so they share the load:

```text
example-good
|-- run_01
|   |-- sample_001.raw
|   |-- ...
|   `-- sample_300.raw
|-- run_02
|   |-- sample_301.raw
|   |-- ...
|   `-- sample_600.raw
`-- run_03
    |-- sample_601.raw
    |-- ...
    `-- sample_900.raw
```

### Subfolders in cluster jobs

In a Slurm job array, create one output subfolder per task at the start of the job script:

```bash
outdir="/groups/example-lab/lab/projects/run_2026_10/task_${SLURM_ARRAY_TASK_ID}"
mkdir -p "$outdir"
```

Then write all output of the task into `$outdir`. For more about job arrays, see [Use job arrays](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#use-job-arrays>).

## Paths to the storage

The storage server is `storage.vbc.ac.at`. For the paths on macOS, Windows, and CBE.next, see [Paths](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md#paths>) on the Storage page.

## Related

- [Keep files and folders manageable](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/index.md>): Limits for the number of files per folder and for file sizes.
- [Group folder structure](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/index.md>): Where to put which data in your group folder.
- [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>): Ask IT if you are unsure how to organise a large dataset.
