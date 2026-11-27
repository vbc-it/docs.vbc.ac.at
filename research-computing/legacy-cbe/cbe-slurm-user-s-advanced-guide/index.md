---
title: 'Legacy CBE: Slurm reference'
description: Legacy CBE partitions, QOS, and node types, for translating old job scripts to CBE.next.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-slurm-user-s-advanced-guide/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/cbe-slurm-user-s-advanced-guide/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
tags:
- configuration
- compute
- hpc
- legacy
status: legacy
---

# Legacy CBE: Slurm reference

> [!CAUTION]
>
> **Legacy CBE retires on 2026-12-18**
>
> This page describes legacy CBE, the previous HPC cluster. It accepts no new users and shuts down on 2026-12-18.
>
> - **New users:** start on [CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>).
> - **Existing users:** move your data, software, and job scripts with [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) before the shutdown date.

This page records how legacy CBE was configured so you can translate existing job scripts.

## Partitions

| Partition | Use |
| --- | --- |
| `c` | Default partition for regular compute nodes. |
| `m` | High-memory nodes. |
| `g` | GPU nodes with P100, V100, RTX, and A100 GPUs. |

## QOS and time limits

Time limits on legacy CBE come from the QOS, not from the partition. The QOS names carry a partition prefix (`c_`, `m_`, or `g_`), for example `c_short`.

| QOS suffix | Time limit |
| --- | --- |
| `rapid` | 1 hour |
| `short` | 8 hours (default) |
| `medium` | 2 days |
| `long` | 14 days |

The QOS `grid_generic` allows jobs up to 14 days.

## Node types

| Node type | Resources |
| --- | --- |
| Regular C1 | 2 x 11 core virtual processor, 85 GB RAM |
| Regular C2 | 2 x 19 core virtual processor, 170 GB RAM |
| High memory M1 | 8 x 11 core processor, 2,000 GB RAM |
| High memory M2 | 4 x 19 core virtual processor, 1,500 GB RAM |
| GPU G1 | 8 x P100 (12 GB), 192 GB RAM |
| GPU G2 | 4 x V100 (32 GB), 192 GB RAM |
| GPU G3 | 4 x RTX 6000 (24 GB), 192 GB RAM |
| GPU G4 | 4 x A100 (40 GB), 360 GB RAM |

Always set `--time` accurately. It helps the scheduler start your job sooner.

## On CBE.next

- CBE.next has the partitions `c` (default), `g`, and `m`. Use `m` for high-memory jobs. GPU jobs request B200, A100, or RTX 6000 GPUs or MIG slices by their CBE.next type names; P100 and V100 GPUs are not part of CBE.next. See [GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>).
- Replace QOS and time-limit settings as described in [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>).
- For current Slurm usage and utilities such as `jobinfo`, see [Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>). For hardware and limits, see [Cluster resources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>).
