---
title: CBE.next
description: Guides for CBE.next, the HPC cluster at the Vienna BioCenter.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- reference
- compute
- hpc
status: current
---

# CBE.next

CBE.next is the HPC cluster at the Vienna BioCenter. Use Slurm to run computational work on compute nodes and use persistent, scratch, and archive storage according to the data lifecycle.

Upstream documentation (external): [Slurm](<https://slurm.schedmd.com/documentation.html>), [EESSI](<https://www.eessi.io/docs/>), [Apptainer](<https://apptainer.org/docs/user/latest/>), [Open OnDemand](<https://osc.github.io/ood-documentation/latest/>).

> [!NOTE]
>
> **Coming from legacy CBE?**
>
> [Legacy CBE](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>) retires on 2026-12-18. Follow [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) to move your data, software, and job scripts before that date.

> [!TIP]
>
> **We highly recommend HPC training before you start**
>
> New to Slurm or HPC clusters? The VBC training program's [HPC training track](<https://training.vbcf.ac.at/training/hpc.php>) covers cluster fundamentals and container technologies. See the [full training schedule](<https://training.vbcf.ac.at/training/schedule.php>) for upcoming sessions.

## Start here

New to CBE.next? Follow these pages in order:

1. [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>): get an account, set up SSH on your device, and run a small test job.
2. [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>): plan data, software, and jobs for your real work.
3. The guides under [Run workloads](<#run-workloads>): look up details as you need them.

Moving existing work from legacy CBE? Follow [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) instead.

## Access

- [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>): Use short-lived SSH certificates from managed or unmanaged devices.
- [OpenOnDemand web applications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>): Use browser-based shells, file tools, notebooks, and other interactive applications.

## Run workloads

- [Cluster resources and scheduling](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>): Compute and GPU nodes, interconnect, scratch performance, job priority, fair-share, and maintenance.
- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>): Write batch scripts, request resources, run interactive work, use arrays, and diagnose jobs.
- [Submit GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>): Request NVIDIA B200, A100, or Quadro RTX 6000 GPUs, whole or as MIG slices.
- [Use the Slurm REST API](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-rest-api/index.md>): Query and submit jobs over HTTPS from scripts and applications with a token from `scontrol token`.
- [Grid computing and the Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>): Run ALICE, CMS, and Belle II work on the Tier-2, set up grid certificates and proxies, and access EOS.

## Software

- [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>): Find and load environment modules from EESSI and the CBE stack, and use SBGrid and CVMFS collections.
- [Use containers](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>): Run Apptainer images from Galaxy BioContainers, the CERN mirror, or public registries.
- [Python and conda environments](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md>): Create environments with uv or conda, use them in jobs, and export and re-create them.
- [Bring your own software license](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/bring-your-own-license/index.md>): Use licensed software such as MATLAB with your own license server.

## Data

- [Choose storage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>): Match data to persistent, scratch, job-local, or archive storage, and restore files from snapshots.
- [Transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>): Move data with rsync, rclone, Globus, or grid tools.

## Help and reference

- [Troubleshoot CBE.next and get support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>)
- [Use AI assistants with CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>): Install or check the CBE agent skills for Claude Code, Codex, and OpenCode.
- [CBE.next change notes](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/change-notes/index.md>)
- [Legacy CBE](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>)

> [!NOTE]
>
> **Legacy CBE and CBE.next do not share configuration**
>
> Hostnames, partitions, QOS names, storage paths, software trees, and web services of [legacy CBE](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>) do not apply to CBE.next. Use the CBE.next guides for current instructions.
