---
title: Bring your own software license
description: Use proprietary software such as MATLAB on CBE.next with your own license file or license server.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/bring-your-own-license/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/bring-your-own-license/index.md
last_updated: '2026-10-13'
section: Research computing
audience:
- hpc-users
tags:
- software
- configuration
- requires-approval
- hpc
status: current
---

# Bring your own software license

CBE.next provides free and open source software, but not every task can be handled with it. IT cannot provide licenses for all proprietary software. With the bring your own license (BYOL) model, you run proprietary software on the cluster with a license that you or your group own.

## Before you start

You need:

- a CBE.next account (see [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>));
- a license file or a license server that you can use from the cluster; and
- an installation of the software that runs on CBE.next, which you provide yourself or as a container.

> [!NOTE]
>
> **No MATLAB module is installed**
>
> CBE.next currently has no MATLAB module. Install MATLAB in your home or group directory, or run it from a container image, as described in [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>). Check that your license terms allow this use.

## Make the license server reachable

Compute nodes must reach your license server over the network. The license server hostname and port are listed in the `SERVER` line of a network license file. The port must not be blocked by a firewall between the cluster and the server.

> [!NOTE]
>
> **Network access to license servers**
>
> Compute nodes may not be able to reach your license server. Check with the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) before you submit jobs.

## Point the software to your license

Most license managers read an environment variable. Set it in your job script rather than in `~/.bashrc`, so the job does not depend on hidden state.

| Software family | Variable |
| --- | --- |
| FlexNet (FlexLM) based software | `LM_LICENSE_FILE` |
| MATLAB | `MLM_LICENSE_FILE` |

Use a license file:

```bash
export MLM_LICENSE_FILE=/path/to/network.lic
```

Or use the license server address and port. Replace `PORT@ADDRESS` with your accessible license server, for example `27000@licenses.example.ac.at`:

```bash
export MLM_LICENSE_FILE=PORT@ADDRESS
```

Separate multiple sources with a colon.

## Example: MATLAB in a batch job

The following job script runs a MATLAB script with a network license. Replace the path to your MATLAB installation (or the container image) and the license server address.

```bash
#!/usr/bin/env bash
#SBATCH --job-name=matlab-byol
#SBATCH --time=01:00:00
#SBATCH --cpus-per-task=4
#SBATCH --mem=16G

set -euo pipefail
export MLM_LICENSE_FILE=27000@licenses.example.ac.at

# MATLAB installed in your own directory
/path/to/matlab/bin/matlab -batch "my_script"
```

To use a container, run MATLAB through Apptainer instead:

```bash
apptainer exec /path/to/matlab.sif matlab -batch "my_script"
```

Store a license file in your own directory only, for example `~/.matlab/licenses/`, and keep its permissions restricted.

## Frequently asked questions

### Can other users use my license?

No, as long as you do not share your license information and keep the file in your own directory.

### Can I sign in with my email address and password?

No. End-user licenses that require an email address and password cannot be used on a shared system.

### The software cannot connect to the license server

Check that the cluster can reach the hostname and port in the `SERVER` line of the license file. If the connection still fails, open an [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) and contact the license server administrator.
