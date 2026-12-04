---
title: CBE.next change notes
description: Track user-facing changes to CBE.next, including system configuration, maintenance outcomes, and documentation.
canonical_url: https://docs.vbc.ac.at/research-computing/cbe/change-notes/
markdown_url: https://docs.vbc.ac.at/research-computing/cbe/change-notes/index.md
last_updated: '2026-12-01'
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

# CBE.next change notes

This page records user-facing changes to CBE.next: system configuration, software stack, maintenance outcomes, and the documentation. The newest entries come first. Maintenance windows are announced ahead of time; this page records what changed afterwards.

## 2026-12-01

- **Hint for the partition `m`.** The submit hook suggests the partition `m` only for jobs on `c` that request more than 14,336 MB per core and at least 200 GB per node (128 GB for interactive sessions), so `m` accepts every job it suggests `m` for. Before, it suggested `m` from 10,000 MB per core, also for jobs that `m` then rejected. Its messages for rejected `m` jobs now link to [Submission rules](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>). See [Messages at submission](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#messages-at-submission>).

## 2026-11-25

- **Transparent hugepages.** All CBE.next nodes now use transparent hugepages only for memory that a program asks for (`madvise`), not for all memory (`always`, the Red Hat default). A job's memory use stays closer to what it touches, so it reaches its `--mem` limit later, and the kernel no longer compacts memory in the background for jobs that did not ask for hugepages. CryoSPARC no longer warns about transparent hugepages at job start. Programs that gain from hugepages can still request them; see [Use hugepages](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#use-hugepages>).

## 2026-11-11

- **GPU documentation for partition `g`.** [Submit GPU jobs](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>) and [Cluster resources](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#gpus>) now describe all GPU types: whole NVIDIA B200 (`nvidia_b200`) and B200 MIG slices (`nvidia_b200_1g.23gb`) on the G5 nodes, whole NVIDIA A100 (`nvidia_a100-sxm4-40gb`) and A100 MIG slices (`nvidia_a100_3g.20gb`) on the G4 nodes, and Quadro RTX 6000 (`quadro_rtx_6000`) on the G3 nodes. Corrected: half of the G5 nodes have 8 whole B200 GPUs and half have 56 MIG slices, not 4 and 4 on every node; the G4 and G3 nodes use SMT; the `interactive_gpu` reservation is on a G5 MIG node; `g_medium` and `g_long` also limit GPUs of all types together (128 and 64). G4 and G3 nodes join CBE.next as legacy CBE is retired.
- **GPU node features.** Every GPU node with whole GPUs now has the Slurm node feature `fullgpu`, and every node with MIG slices has `mig`. Request any whole GPU, without a MIG slice, with `--gres=gpu:1 --constraint=fullgpu`, or limit it to some models with `--constraint="fullgpu&(a100|b200)"`, instead of excluding MIG nodes by name. See [Request any full GPU](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#request-any-full-gpu>).

## 2026-10-30

- **Submit rules.** The partition `m` accepts batch jobs from 200 GB memory per node (previously 700,000 MB), and interactive sessions, such as RStudio in OpenOnDemand, from 128 GB. `salloc` and `srun` outside a job run in the [interactive QOS](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>) unless you give `--qos`. On `g`, jobs must request at least one GPU even when `g` is one of several partitions. Jobs with `--exclusive` get all CPUs, GPUs, and memory of each node. See [Submission rules](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>).
- Claude Code and Codex are installed on the login nodes with the CLIP-HPC `cbe` skills enabled. [Use AI assistants with CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>) and [Migrate from CBE to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md#get-help-from-an-ai-assistant>) describe how to use them.
- Accounts on legacy CBE are already enabled for CBE.next; you do not need to request access. The [quick start](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#account>) and [Migrate from CBE to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md#prerequisites>) now say so.
- **Production release.** CBE.next is in production and is the default research computing system. Sign in with `ssh cbe.next` (login host `cbenext.vbc.ac.at`), or use [OpenOnDemand](<https://ood.cbenext.vbc.ac.at/>) in the browser. Legacy CBE shuts down on 2026-12-18; move your work before then with [Migrate from CBE to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>).

## 2026-10-29

- Corrected [Inspect a running job on its node](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#inspect-a-running-job-on-its-node>) after a test job: `scontrol listpids` needs `SLURMD_NODENAME=$(hostname -s)` on the compute nodes, and the job's cgroup directory has an internal name instead of `job_<job-id>`, so the page derives it from `/proc/<pid>/cgroup`. SSH sessions on a node join your job in the step `extern`.
- AzCopy is installed centrally in `/software/system/utils/bin`. [Use AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>) no longer asks you to download it.
- The CBE.next Globus collection is **Vienna BioCenter Scratch** and exposes `/clustertmp`. To sign in to Globus, select the organization **Vienna Biocenter**. [Transfer with Globus](<https://docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md#transfer-with-globus>) shows the sign-in and a transfer in the file manager.
- Fair-share shares are set. [Shares at each level](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#shares-at-each-level>) describes how each level of the account tree divides its share.
- The XRootD tools `xrdcp` and `xrdfs` and the VOMS tools `voms-proxy-init` and `voms-proxy-info` are installed on the login nodes and all compute nodes. [Grid computing and the Vienna Tier-2](<https://docs.vbc.ac.at/research-computing/cbe/grid/index.md>) now names the EOS experiment directories under `/eos/vbc/experiments` and explains the `/etc/eos.keytab` error that XRootD shows without a valid proxy.

## 2026-10-28

- The production host names are documented: the login host is `cbenext.vbc.ac.at` (SSH alias `cbe.next`, unchanged), and OpenOnDemand is at `https://ood.cbenext.vbc.ac.at/`.
- Added [Grid computing and the Vienna Tier-2](<https://docs.vbc.ac.at/research-computing/cbe/grid/index.md>): the site names of Hephy-Vienna for CMS, ALICE, and Belle II, the compute element `ce-1.grid.vbc.ac.at`, grid certificates with an encrypted private key, VOMS proxies in Slurm jobs, and EOS access with XRootD. EOS has no backup.
- Corrected the migration of the QOS `grid_generic`: the partition `grid` only receives pilot jobs from the compute element. Submit grid work through CRAB, JAliEn, or gbasf2, and run local analysis in the partition `c`.

## 2026-10-23

- Added [Build from a definition file](<https://docs.vbc.ac.at/research-computing/cbe/containers/index.md#build-from-a-definition-file>): you can build Apptainer images on CBE.next without root. Definition files without `%post` work with any base image, and `%post` works on base images with glibc 2.38 or newer, such as Debian 13 or Ubuntu 24.04. A table shows which base images work, and the page lists the builds that do not work without root.

## 2026-10-22

- Documented the QOS `rapid`, `short` (default), `medium`, and `long` for each partition, with their run times and resource limits, in [Partitions, time limits, and QOS](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>). A submit hook adds the partition prefix, so `--qos=long` on partition `g` runs as `g_long`.
- Documented the [interactive QOS](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>), which OpenOnDemand uses for all sessions, and the weekday [interactive reservations](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>) `interactive` and `interactive_gpu`.
- Documented the [submission rules](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>) and [messages](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#messages-at-submission>) of the submit hook: the 4-hour limit for `salloc`, the minimum memory on `m`, the GPU request on `g`, and the ban on `--mem=0`.
- Corrected the partition `c` to 12 nodes (`cbe-c3-[1-12]`). The partition `grid` with the QOS `grid_generic` is separate and only receives grid pilot jobs.

## 2026-10-15

- Added [Inspect a running job on its node](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#inspect-a-running-job-on-its-node>): connect to the compute node of a running job, identify the job's processes through its cgroup, and check its CPU, memory, and GPU use.

## 2026-10-13

- Prepared the documentation for the production release. CBE.next is now the documented default for all users, and [legacy CBE](<https://docs.vbc.ac.at/research-computing/legacy-cbe/index.md>) is marked as a legacy system that shuts down on 2026-12-18.
- Corrected the GPU resource names in [Submit GPU jobs](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>) to `gpu:nvidia_b200` and `gpu:nvidia_b200_1g.23gb`, matching the Slurm configuration of all eight GPU nodes (`cbe-g5-1` to `cbe-g5-8`).

## 2026-07-15

- Added [Submit GPU jobs](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>), covering how to request full NVIDIA B200 GPUs or MIG GPU instances.

## 2026-07-14

- Clarified that CBE.next ran as a limited preview while legacy CBE remained the production system.

## 2026-07-10

- Added a quick start and an end-to-end workflow from access through support.
- Added current Slurm guidance for batch, interactive, and array jobs.
- Added data-placement and transfer decision guidance without carrying legacy CBE paths forward.
- Expanded EESSI, OpenOnDemand, troubleshooting, and support guidance.
- Removed legacy CBE procedures from the CBE.next navigation.

For current operational changes, use the CBE.next MS Teams channel. For problems and requests, open an [HPC Servicedesk ticket](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>).
