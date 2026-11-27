---
title: Research computing
description: Use CBE.next for high-performance computing, migrate from legacy CBE, or find additional scientific computing services and support.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- compute
- hpc
status: current
---

# Research computing

> [!WARNING]
>
> **Legacy CBE retires on 2026-12-18: migrate to CBE.next now**
>
> If you still work on [legacy CBE](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>), move your data, software, and job scripts to CBE.next before 2026-12-18. The migration guide walks you through every step. New users start directly on CBE.next.
>
> [Migrate to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>)

The CLIP - Cloud Infrastructure Platform offers an interdisciplinary, low entry barrier approach to High Performance Computing.

Use [CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>), the CLIP Batch Environment, for high-performance computing work, or choose an additional scientific computing service.

> [!TIP]
>
> **New to HPC? Get trained first**
>
> The VBC training program runs regular computational biology and HPC courses. Check the [training schedule](<https://training.vbcf.ac.at/training/schedule.php>) for upcoming sessions, including the [HPC training track](<https://training.vbcf.ac.at/training/hpc.php>).

## Request an account

> [!NOTE]
>
> **Already using legacy CBE?**
>
> If you have an account on legacy CBE, it is already enabled for CBE.next. Do not request access again: set up [SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) and connect. If you cannot sign in, follow [SSH access fails](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#ssh-access-fails>) first, and contact the HPC Servicedesk only if that does not help.

- **VBC users:** Request an account through the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6/create/29>).
- **ÖAW users:** Send an email to [contact@clip.science](<mailto:contact@clip.science>) to request access. Your account is created automatically from your ÖAW user account.

To use AI tools with the cluster, such as Claude Science, see [AI tools](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/ai-tools/index.md>).

## New to CBE.next?

1. Follow the [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>) to connect and submit a small job.
2. Read [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>) before scaling up.
3. Check [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) to plan where your data lives.

## CBE.next

The HPC cluster at the Vienna BioCenter.

- [CBE.next overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/index.md>)
- [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>)
- [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>)
- [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>)
- [Troubleshoot CBE.next and get support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>)
- [Use AI assistants with CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>)
- [CBE.next change notes](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/change-notes/index.md>)

## Run jobs

- [Cluster resources and scheduling](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>): Nodes, GPUs, partitions, job priority, and the interactive reservation.
- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>): Write, submit, and monitor batch, interactive, and array jobs.
- [Submit GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>): Request NVIDIA B200, A100, or Quadro RTX 6000 GPUs, whole or as MIG slices.
- [OpenOnDemand web applications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>): Use web applications, shell sessions, and file tools in your browser.
- [Grid computing and the Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>): Run ALICE, CMS, and Belle II work on the Tier-2 and access EOS.

## Software

- [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>): Find and load environment modules, SBGrid, and CVMFS software.
- [Use containers](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>): Run software in Apptainer containers.
- [Python and conda environments](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md>): Create, use, export, and re-create Python and conda environments.
- [Bring your own software license](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/bring-your-own-license/index.md>): Use proprietary software such as MATLAB with your own license.

## Data

- [Choose storage](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>): Choose the right filesystem and restore files from snapshots.
- [Transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>): Move data to and from CBE.next.

## Services

Additional research computing services.

- [Scientific computing services overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/index.md>)
- [CryoSPARC](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/cryosparc/index.md>)
- [UCSC Genome Browser](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/ucsc-genome-browser/index.md>)

## SSH access

- [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>): Install the SSH client tools and establish certificate trust.
- [How SSH certificates work](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-explained/index.md>): Understand how the certificate authority, your SSH agent, and jump hosts work together.
- [Use hardware keys for SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md>): Register a Touch ID or YubiKey hardware key instead of a certificate.
- [Access internal service systems](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/internal-jump-host/index.md>): Reach approved internal core-facility service hosts.
- [Troubleshoot SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md>): Fix expired certificates, agent problems, and blocked jump host connections.

## Legacy CBE

The previous HPC cluster. It retires on 2026-12-18 and accepts no new users.

- [Legacy CBE overview](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/legacy-cbe/index.md>)
- [Migrate from CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>)

## More resources

- [VBC training schedule](<https://training.vbcf.ac.at/training/schedule.php>): Find upcoming computational biology and HPC training courses, including the [HPC training track](<https://training.vbcf.ac.at/training/hpc.php>).
- [Get started with MUSICA](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/musica/index.md>): Join the correct ASC project and configure SSH access alongside VBC systems.
- [External research computing resources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/external-resources/index.md>): Find authoritative upstream documentation for common tools and workflows.
- [Acknowledge CLIP](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/acknowledgements/index.md>): Find the current official acknowledgement guidance for research outputs.

## Related

- [Data services](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/index.md>): Storage and data transfer for CBE.next workflows.
- [Hosting and publishing](<https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/index.md>): Shiny R servers and build automation.
- [Getting started](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/index.md>): Onboarding for external research computing users.
