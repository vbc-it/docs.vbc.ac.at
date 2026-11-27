---
title: Group folder structure
description: Learn how group folders on the campus storage are usually organised and where to put which data.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/index.md
last_updated: '2026-10-14'
section: Data services
audience:
- campus-users
tags:
- storage
- reference
status: current
---

# Group folder structure

Every research group has a group folder on the campus storage. Most groups organise it in the same way, so you find the same folders in the same places when you work with another group or with a core facility. This page describes that default structure and what belongs where.

The group folder is available as `\\storage.vbc.ac.at\groups\[group]` on Windows, as `smb://storage.vbc.ac.at/groups/[group]` on macOS, and as `/groups/[group]` on CBE.next. For all access paths, see [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>).

## Typical structure

A group folder usually contains three kinds of subfolders: a shared lab folder, one folder per person, and folders for exchanging data with core facilities.

```text
example-lab
|-- lab
|   |-- protocols
|   |-- shared-data
|   `-- projects
|-- user
|   |-- claudia.clipster
|   `-- alice
`-- facilities
    |-- bioinformatics
    `-- biooptics
```

The folder names in this example are placeholders. Some groups name the personal folders `users`, `members`, or `people`, and not every group has all of the folders.

## What belongs where

| Folder | Purpose | Who works there |
| --- | --- | --- |
| `lab` | Data and documents that the whole group needs, such as protocols, shared datasets, and finished projects. | All group members |
| `user` (or `users`, `members`, `people`) | One subfolder per person for work in progress. The folder is named after the person, usually `firstname.lastname`. | The owner of the subfolder |
| `facilities/bioinformatics`, `facilities/biooptics` | Exchange of data with a core facility, for example raw data that the facility analyses for you or results it hands back. | Group members and the staff of that facility |

## Guidelines

- **Share through `lab`, not through personal folders.** If more than one person needs the data, put it in `lab`. Data in a personal folder is hard to find when the person changes projects or leaves.
- **Hand over before you leave.** Before you leave the group, move data that others still need from your personal folder to `lab`. The group lead decides what happens to the rest.
- **Use facility folders only for the exchange with that facility.** The facility staff get access to this folder only, not to the rest of your group folder. Keep unrelated data out of it.
- **Create subfolders for new projects.** Give each project, sample series, or measurement run its own subfolder instead of putting everything into one folder. See [Keep files and folders manageable](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/index.md>) for the reasons and for limits on the number of files.

> [!WARNING]
>
> **Facility folders do not belong at the top level**
>
> Older group folders may still have folders such as `bioinfo`, `bioinformatics`, or `biooptics` directly at the top level. This layout is outdated. Folders for the exchange with a core facility always go under `facilities/`. Contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) before you move existing folders, because permissions and scripts may depend on their current location.

> [!NOTE]
>
> **Default structure, not a rule**
>
> The structure is a convention that most groups follow. Your group can use a different layout. Who may open which folder is controlled by [permissions on group folders](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-permissions/index.md>), not by the folder names.

## Related

- [Permissions on group folders](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-permissions/index.md>): Who gets access to which folder and how permissions are inherited.
- [Keep files and folders manageable](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage-best-practices/index.md>): How many files and how large files should be.
- [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>): Storage locations and access paths.
