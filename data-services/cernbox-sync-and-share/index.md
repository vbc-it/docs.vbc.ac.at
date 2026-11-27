---
title: CERNBox sync and share
description: Use CERNBox file sync and sharing for high-energy physics data.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/cernbox-sync-and-share/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/cernbox-sync-and-share/index.md
last_updated: '2026-07-10'
section: Data services
audience:
- data-stewards
tags:
- storage
- data-transfer
status: current
---

# CERNBox sync and share

CERNBox is a file sync and share service for high-energy physics users. It is available at [https://cernbox.grid.vbc.ac.at](<https://cernbox.grid.vbc.ac.at>).

Download the [ownCloud Desktop App](<https://owncloud.com/desktop-app/>) to sync files with your workstation.

> [!NOTE]
>
> **Service scope**
>
> This service is provided for high-energy physics users only and stores data on the EOS filesystem.

## Features

CERNBox supports the following features:

- Sharing and collaboration with other CLIP physics users.
- Public shares for selected files or folders.
- Change tracking for up to 10 versions, with restore and previous-version viewing in `/eos/vbc/cernbox`.
- Web-based editing for plain text files and draw.io diagrams.
- Trash bin recovery for deleted files.
- WebDAV access.

## Available resources

- Personal CERNBox directory: `/eos/vbc/cernbox/{user.name}` with a 1 TB quota.
- Experiment data: `/eos/vbc/experiments`.
- Group directories: `/eos/vbc/group`.

## Sync selected directories only

> [!WARNING]
>
> **Avoid syncing all directories**
>
> Syncing all accessible directories can transfer several hundred TB.

Select only the directories that you need on your client machine. You can choose a subset of directories, or you can enable the experimental virtual files feature in the sync client.

## Related pages

- [Choose storage and transfer data on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>)
