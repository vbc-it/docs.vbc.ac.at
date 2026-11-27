---
title: 'Legacy CBE: storage'
description: Legacy CBE file systems, quota commands, and which data you must copy to CBE.next before shutdown.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-storage-user-s-guide/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-storage-user-s-guide/index.md
last_updated: '2026-10-13'
section: Research computing
audience:
- hpc-users
- data-stewards
tags:
- storage
- data-transfer
- hpc
- legacy
status: legacy
---

# Legacy CBE: storage

> [!CAUTION]
>
> **Legacy CBE retires on 2026-12-18**
>
> This page describes legacy CBE, the previous HPC cluster. It accepts no new users and shuts down on 2026-12-18.
>
> - **New users:** start on [CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>).
> - **Existing users:** move your data, software, and job scripts with [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) before the shutdown date.

## Paths and what to do with them

| Legacy path | Contents | Before shutdown |
| --- | --- | --- |
| `/users/<username>` (`$HOME`) | Home directory, 200 GB | Copy what you need. It exists only on legacy CBE. |
| `/groups/<group>` | Group shares | Nothing to copy. The same storage is mounted on CBE.next. |
| `/resources` | Curated read-only datasets | Nothing to copy. The same storage is mounted on CBE.next. |
| `/scratch` | The *clustertmp* share, unmodified files deleted after 28 days | Nothing to copy. On CBE.next it appears as `/clustertmp`. |
| `/scratch-cbe` (`$SCRATCHDIR`) | Legacy BeeGFS scratch, 20-day lifetime | Copy what you need. It is not available on CBE.next. |

`$SCRATCHDIR` is `/scratch-cbe/users/$USER`. `/tmp` (`$TMPDIR`) and `/dev/shm` are per-job and removed when the job ends.

> [!WARNING]
>
> **Replace `/scratch` paths in job scripts**
>
> On CBE.next, `/scratch` is a different, new file system. Use `/clustertmp/...` for data you previously kept on legacy `/scratch`.

## Copy your data out

Follow [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) for the copy procedure. For other destinations and transfer tools, see [Storage and data on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>). Data from EOS, XRootD, and Grid storage is covered there as well.

## Check your quota

Show your usage across the legacy storage pools:

```bash
myquota
```

Check group storage and your BeeGFS scratch usage:

```bash
quota -s
beegfs-ctl --getquota --uid $USER
```

Group quotas are also listed on [apps.vbc.ac.at quotas](<https://apps.vbc.ac.at/quotas>). Check a group share with `df -h /groups/<mygroup>`.

## Snapshots

`/users` and `/groups` keep hourly, daily, and weekly snapshots. Each directory contains a hidden `.snapshot` directory. It does not show up in `ls -a`, but you can enter it with `cd .snapshot` to restore older versions of your files. Use this to recover files before you copy them.
