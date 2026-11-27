---
title: Keep files and folders manageable
description: Learn why folders should hold fewer than 10,000 files, why very large files are unwieldy, why paths must stay short, and how to reduce the number of files.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/index.md
last_updated: '2026-11-04'
section: Data services
audience:
- campus-users
tags:
- storage
- reference
- maintenance
status: current
---

# Keep files and folders manageable

The campus storage works well with data that is organised in moderately sized folders and files. Three things make it slow or hard to use for everyone: folders with very many files, single files that are extremely large, and paths that are too long. This page gives the limits to aim for and shows how to stay below them.

## Limits to aim for

| Topic | Aim for | Why |
| --- | --- | --- |
| Files in one folder | Fewer than 10,000 files directly inside a folder | Listing, scanning, and restoring get slow. |
| Size of a single file | Well below 1 TB | Copying, restoring, and moving become unwieldy. |
| Total number of files | As few as possible | Every file adds work for listing, backup restores, and permission changes. |
| Length of the full path | Below 200 characters, including the file name | Microsoft Office and many Windows programs cannot open files whose path has 260 characters or more. |

These are recommendations for good performance, not hard limits, except for the path length on Windows (see below). IT can see which folders exceed them and may ask you to reorganise them.

## Fewer than 10,000 files per folder

The number that counts is the number of files directly inside one folder. Files in subfolders are counted for their own folder.

A folder with hundreds of thousands of files is slow to open in a file browser, and every program that scans it has to read every entry. The same applies to backups and virus scans. When you need to restore data from the backup, the restore of a folder with very many files takes much longer than the restore of the same amount of data in fewer files.

Distribute the files over subfolders, for example by date, sample, or run:

```text
example-bad
|-- image_000001.tif
|-- image_000002.tif
|-- image_000003.tif
|   ... 200,000 more files
`-- image_200000.tif
```

```text
example-good
|-- run_2026_10
|   |-- image_000001.tif
|   |-- image_000002.tif
|   `-- ... up to 5,000 files
`-- run_2026_11
    |-- image_000001.tif
    `-- ... up to 5,000 files
```

Subfolders also help the storage itself: files in different folders are spread across different parts of the storage system. See [Spread your data across the storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-parallelization/index.md>).

### Count the files in a folder

On CBE or another Linux system, count the files directly inside a folder:

```bash
find /groups/example-lab/lab/projects/run_2026_10 -maxdepth 1 -type f | wc -l
```

On Windows, use PowerShell:

```powershell
(Get-ChildItem -File '\\storage.vbc.ac.at\groups\example-lab\lab\projects\run_2026_10' | Measure-Object).Count
```

## Keep paths short

Windows and Microsoft Office cannot open a file when the full path has 260 characters or more. Excel then reports "Cannot open the file because the file path is more than 259 characters". The prefix `\\storage.vbc.ac.at\groups\example-lab\lab\` alone uses 43 characters, so aim for a total path below 200 characters.

- **Keep the structure shallow.** Use at most six to eight levels below the group folder.
- **Use short names.** Do not repeat the folder name in the file name.
- **Keep names plain.** Write dates as `YYYY-MM-DD` and avoid spaces and special characters.

If a path is already too long, map a deeper folder as a network drive:

```text
net use Z: "\\storage.vbc.ac.at\groups\example-lab\lab\projects\run_2026_10"
```

## Reduce the total number of files

Many tiny files cost far more than their size suggests. Pack them into a container when you do not need to open them one by one.

- **Archive finished projects.** Pack a finished project into one archive file instead of leaving thousands of small files in the group folder.
- **Pack small result files.** If a pipeline writes one small file per sample or per cell, bundle them at the end of the run.
- **Use formats made for many small items.** Formats such as HDF5 or Zarr store many small arrays in a few files.

Create and check a compressed archive on a Linux system:

```bash
tar -czf run_2026_10.tar.gz run_2026_10/
tar -tzf run_2026_10.tar.gz | head
```

Delete the original files only after you have checked that the archive is complete and you can open it.

## Very large files

Files larger than 1 TB become unwieldy. They take hours to copy or restore, and a failed transfer has to start again from the beginning. Many tools have trouble with files of this size, and you cannot split the transfer between several people or jobs.

- **Split the output.** Write one file per sample, per time interval, or per run instead of one file for everything.
- **Compress what you can.** Use a compressed format when the program supports it.

> [!NOTE]
>
> **Why 1 TB**
>
> There is no technical limit at 1 TB. From this size on, the time for a copy, a restore, or a check makes everyday work with the file hard.

## Related

- [Group folder structure](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/index.md>): Where to put which data.
- [Spread your data across the storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-parallelization/index.md>): Use subfolders to avoid slow hot spots on the storage.
- [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>): Storage locations and access paths.
