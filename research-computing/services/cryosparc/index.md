---
title: CryoSPARC
description: Configure CryoSPARC CBE.next lane jobs and tune resource requests.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/cryosparc/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/cryosparc/index.md
last_updated: '2026-10-13'
section: Research computing
audience:
- hpc-users
tags:
- compute
- software
- hpc
status: current
---

# CryoSPARC

CryoSPARC is available at [https://cryosparc.vbc.ac.at](<https://cryosparc.vbc.ac.at/>).

## Lane usage

Two lane types are available:

- Workstation
- Cluster CBE.next

Use the CBE.next cluster lane for all CryoSPARC jobs unless you have a specific reason to use another lane.

## Job resource parameters

When you submit jobs to the CBE.next lane, you can tune selected resource parameters.

| Parameter | Description | Default |
| --- | --- | --- |
| `cbe_time` | Runtime limit for the job. Shorter jobs can often start sooner. | `auto` (8 hours) |
| `cbe_ram_multiplier` | Multiplier for the amount of RAM requested by CryoSPARC. Change this only if jobs fail with `OUT_OF_MEMORY`. | `1.0` |

### `cbe_time` values

You can set `cbe_time` in the following ways:

- `auto`: The default. Sets a runtime limit of 8 hours, carried over from legacy CBE.
- `short`, `medium`, or `long`: CryoSPARC lane presets for 8-hour, 48-hour, and 168-hour runtime limits. They are not Slurm QOS names.
- A numeric value in minutes. For example, `120` sets the runtime limit to 2 hours.

### `cbe_ram_multiplier` values

CryoSPARC has built-in memory presets for each job type. Larger input datasets sometimes require more memory.

For example, if CryoSPARC requests `6 GB`, setting `cbe_ram_multiplier` to `1.5` increases the requested memory to `9 GB`.

> [!WARNING]
>
> **Increase memory only after failures**
>
> Increase `cbe_ram_multiplier` only if previous runs failed with `OUT_OF_MEMORY` errors in Slurm. After the next run, verify the required resources and adjust the value if needed.

## Job resource optimization

Use the standard Slurm tools to analyze job performance. The Slurm job ID is written to the job output log.

If you are not familiar with Slurm cluster jobs, inspect the `jobinfo.txt` file in the job output directory. This file contains essential job variables, including `cbe_time` and `cbe_ram_multiplier`.

Pay particular attention to walltime and memory values:

```console
$ jobinfo <slurm_job_id>

Reserved walltime   : 08:00:00
Used walltime       : 00:17:16
[...]
Mem reserved        : 8000M
Max Mem (Node/step) : 670M (cbe-c3-1, per node)
[...]
```

In this example, the job requested more resources than it used. If this happens regularly, reduce the resource request while keeping a safety margin.

| Resource | Requested | Consumed | Reduced request | Parameter value |
| --- | ---: | ---: | ---: | --- |
| Runtime | 8 hours | About 17 minutes | 2 hours | `cbe_time=120` |
| Memory | 8 GB | 670 MB | 2 GB | `cbe_ram_multiplier=0.25` |

## Report job failures

Open a support ticket if a CryoSPARC job fails because of cluster-related errors, such as time limits, out-of-memory failures, or GPU errors.

Include the following information when available:

- The link to the CryoSPARC job, or the project and job ID.
- The `jobinfo.txt` file from the output directory, if the job ran to completion.

> [!NOTE]
>
> **Queue waiting time**
>
> Support can diagnose cluster job failures, but waiting time in the Slurm queue is not a job error.

## Related pages

- [Submit and manage Slurm jobs on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>)
- [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>)
