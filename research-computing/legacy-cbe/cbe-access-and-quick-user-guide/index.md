---
title: 'Legacy CBE: access'
description: Connect to the legacy CBE cluster over SSH until its shutdown.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-access-and-quick-user-guide/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-access-and-quick-user-guide/index.md
last_updated: '2026-10-13'
section: Research computing
audience:
- hpc-users
tags:
- access
- compute
- hpc
- ssh
- legacy
status: legacy
---

# Legacy CBE: access

> [!CAUTION]
>
> **Legacy CBE retires on 2026-12-18**
>
> This page describes legacy CBE, the previous HPC cluster. It accepts no new users and shuts down on 2026-12-18.
>
> - **New users:** start on [CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>).
> - **Existing users:** move your data, software, and job scripts with [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) before the shutdown date.

## Connect to legacy CBE

You reach legacy CBE through SSH with your institute account. The login nodes are reachable from the campus network. From another location, [connect to the network through VPN first](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>).

```bash
ssh cbe.vbc.ac.at
```

The cluster has two login nodes. Connecting to `cbe.vbc.ac.at` sends you to one of them (`clip-login-0` or `clip-login-1`) in round-robin order. To reach a specific node, use `clip-login-0.cbe.vbc.ac.at` or `clip-login-1.cbe.vbc.ac.at`.

> [!WARNING]
>
> **Do not run jobs on login nodes**
>
> Use the login nodes to submit jobs, copy data, and check job status. Run computations through Slurm.

## Maintenance

Preventive maintenance runs on the first Thursday of every month at 10 a.m. until 10 a.m. on Friday.

## Slurm basics

Submit jobs with `sbatch`, list them with `squeue -u $USER`, and cancel them with `scancel`. For partitions and QOS on legacy CBE, see the [Slurm reference](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-slurm-user-s-advanced-guide/index.md>). For current Slurm usage, see [Slurm jobs on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>).

## Next steps

- [Copy your data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-storage-user-s-guide/index.md>) to CBE.next.
- [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>).
