---
title: CBE.next quick start
description: Connect to CBE.next, inspect the cluster, submit a small Slurm job, and find the next guide.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md
last_updated: '2026-10-30'
section: Research computing
audience:
- hpc-users
tags:
- access
- workflow
- compute
- hpc
status: current
---

# CBE.next quick start

Use this page to make your first connection and submit a small test job. For the complete path from access to production work, see the [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>).

Upstream documentation (external): [Slurm quick start guide](<https://slurm.schedmd.com/quickstart.html>), [step CLI](<https://smallstep.com/docs/step-cli/>).

## Before you start

### Account

> [!NOTE]
>
> **Already using legacy CBE?**
>
> If you have an account on legacy CBE, it is already enabled for CBE.next. Do not request access again: set up [SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) and connect. If you cannot sign in, follow [SSH access fails](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#ssh-access-fails>) first, and contact the HPC Servicedesk only if that does not help.

New users need a CBE.next-enabled account:

- **VBC users:** request access through the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6/create/29>).
- **ÖAW users:** email [contact@clip.science](<mailto:contact@clip.science>). Your account is provisioned automatically from your ÖAW user.

### Device

- **Managed device** (set up by VBC IT): the VBC SSH Certificates package sets up SSH. It is installed automatically for CBE.next users. If `step` is not found, install it as described in [Managed device](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#managed-device>).
- **Personal or unmanaged device:** set it up once, as described in [Personal or unmanaged device](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#personal-or-unmanaged-device>).

> [!NOTE]
>
> **Only need a browser?**
>
> [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) gives you files, a shell, notebooks, and a remote desktop in the browser, without any SSH setup.

## 1\. Connect

For the SSH setup on your device, see [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>). Once it is set up, get a short-lived SSH certificate, then connect:

| Your device | Get a certificate | Connect on the campus network | Connect from anywhere else |
| --- | --- | --- | --- |
| Managed device | `step ssh login vbc-cbe` | `ssh cbe.next` | `ssh -P vbc-jump-ext cbe.next` |
| Personal or unmanaged device | `step ssh login --provisioner=VBC_user vbc-cbe` | `ssh cbe.next` | `ssh cbe.next` |

The certificate is valid for 16 hours. Run `step ssh login` again after it expires. If you cannot connect, see [SSH access fails](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#ssh-access-fails>).

> [!WARNING]
>
> **Keep computation off the login node**
>
> Use the login node to prepare files, inspect the cluster, submit jobs, and review results. Run CPU-intensive, memory-intensive, or long-running work through Slurm.

## 2\. Inspect the scheduler and software

```bash
sinfo
module avail
```

CBE.next has a CPU partition `c` (the default), a GPU partition `g`, and a large-memory partition `m`. Partition limits and module versions can change. Use the values reported by the cluster instead of copying legacy CBE values into new scripts.

## 3\. Create a test job

Create `hello-cbe.sbatch`:

```bash
#!/usr/bin/env bash
#SBATCH --job-name=hello-cbe
#SBATCH --time=00:02:00
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=1
#SBATCH --mem=512M
#SBATCH --output=hello-cbe-%j.out

set -euo pipefail
hostname
date
echo "Slurm job ID: ${SLURM_JOB_ID}"
```

The example does not select a partition, so Slurm uses the default partition `c`. Add `#SBATCH --partition=g` and a GPU request for GPU work, as described in [GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>). Always set `--time`: accurate limits help the scheduler start your job earlier.

Email notifications are not available. See [Job notifications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#job-notifications>) for alternatives.

## 4\. Submit and monitor the job

```bash
sbatch hello-cbe.sbatch
squeue --me
```

`sbatch` prints a job ID. When the job leaves the queue, inspect the matching output file:

```bash
cat hello-cbe-<job-id>.out
```

Replace `<job-id>` with the numeric ID returned by `sbatch`. To cancel a queued or running job:

```bash
scancel <job-id>
```

## 5\. Choose your next step

**Next:** plan your real work with the [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>). For details, see:

- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>) for batch jobs, interactive work, arrays, and resource requests.
- [Choose storage and transfer data](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) before moving large datasets.
- [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>) to find and load applications.
- [Use OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) for browser-based shells, files, and interactive applications.
- [Troubleshoot CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>) when access, jobs, software, or storage do not behave as expected.
