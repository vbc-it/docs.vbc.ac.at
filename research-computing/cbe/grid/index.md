---
title: Grid computing and the Vienna Tier-2
description: Run ALICE, CMS, and Belle II work on the Vienna Tier-2, set up a grid certificate and VOMS proxy, and access EOS with XRootD from CBE.next.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md
last_updated: '2026-10-29'
section: Research computing
audience:
- hpc-users
tags:
- access
- data-transfer
- identity-access
- compute
- hpc
status: current
---

# Grid computing and the Vienna Tier-2

CBE.next hosts the Vienna Tier-2, a WLCG grid site for the experiments ALICE, CMS, and Belle II. This page explains how grid jobs reach the site, how to set up your grid identity, and how to access the site's EOS storage.

Upstream documentation (external): [HTCondor-CE](<https://htcondor.github.io/htcondor-ce/>), [CMS CRAB](<https://cmscrab.docs.cern.ch/>), [ALICE JAliEn](<https://jalien.docs.cern.ch/>), [Belle II gbasf2](<https://software.belle2.org/development/sphinx/online_book/computing/gbasf2.html>), [VOMS](<https://italiangrid.github.io/voms/documentation.html>), [EOS](<https://eos-docs.web.cern.ch/>), [XRootD](<https://xrootd.org/docs.html>).

## Site overview

The site is registered as **Hephy-Vienna** in the [EGI GOCDB](<https://goc.egi.eu/portal/index.php?Page_Type=Site&id=84>). Each experiment uses its own name for it:

| Experiment | Site name | Where it is used | Site monitoring |
| --- | --- | --- | --- |
| CMS | `T2_AT_Vienna` | CRAB `config.Site.whitelist`, CMS site status | [CMS site status board](<https://cmssst.web.cern.ch/siteStatus/detail.html?site=T2_AT_Vienna>) |
| ALICE | `Vienna` | JAliEn and MonALISA | [MonALISA](<https://alimonitor.cern.ch/>) (grid certificate required) |
| Belle II | `LCG.HEPHY.at` | DIRAC and gbasf2 | Belle II DIRAC web portal (grid certificate required) |

The site runs these services:

| Service | Endpoint |
| --- | --- |
| HTCondor-CE (compute element) | `ce-1.grid.vbc.ac.at` |
| EOS over XRootD | `root://eos.grid.vbc.ac.at` |
| EOS over WebDAV | `https://eos.grid.vbc.ac.at:8443` |

## How grid jobs reach the site

Grid jobs don't start with `sbatch`. You submit them through your experiment's framework, which sends pilot jobs to the compute element `ce-1.grid.vbc.ac.at`. The compute element routes them to the Slurm partition `grid`.

- **Partition `grid`:** uses the QOS `grid_generic`. It only receives pilot jobs from the compute element, so do not submit to it yourself.
- **CMS:** submit with CRAB. To run at the Vienna Tier-2, set `config.Site.whitelist = ['T2_AT_Vienna']` in the CRAB configuration.
- **ALICE:** submit with JAliEn. The ALICE central services decide where jobs run.
- **Belle II:** submit with gbasf2 through the Belle II DIRAC system.

To submit test jobs directly to the compute element, ask the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) first.

### Local analysis on CBE.next

For analysis that doesn't need the grid, submit regular Slurm jobs to the partition `c` (the default), as described in [Submit Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>). Grid data and software are available on every compute node:

- `/eos`, the EOS storage of the site, mounted on the login nodes and all compute nodes.
- `/cvmfs`, with the experiment software repositories such as `alice.cern.ch`, `belle.cern.ch`, and `cms.cern.ch`. See [Software sources](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md#software-sources>).

## Set up your grid identity

To use grid services, you need a grid certificate, membership in your experiment's virtual organization (VO), and a VOMS proxy.

### Get a grid certificate

1. Request a [CERN grid certificate](<https://ca.cern.ch/ca/user/Request.aspx?template=EE2User>) and export it as a `.p12` file.
2. Copy the `.p12` file to CBE.next.
3. Extract the certificate and the private key:

   ```bash
   mkdir -p ~/.globus
   openssl pkcs12 -in myCert.p12 -clcerts -nokeys -out ~/.globus/usercert.pem
   openssl pkcs12 -in myCert.p12 -nocerts -out ~/.globus/userkey.pem
   chmod 644 ~/.globus/usercert.pem
   chmod 400 ~/.globus/userkey.pem
   rm myCert.p12
   ```

   The second command asks for the `.p12` import password, and then for a new passphrase that protects the private key.

> [!WARNING]
>
> **Keep the private key encrypted**
>
> Anyone who can read an unencrypted `userkey.pem` can act as you on the grid until the certificate expires or is revoked. Many guides add `-nodes` to the second command, which stores the key without a passphrase. Do not do that on a shared system. With an encrypted key you enter the passphrase each time you create a proxy, and jobs only ever see the short-lived proxy.

### Join your experiment's VO

Register your certificate with your experiment. Your certificate identity must also be added to the EOS mapping list before you can use XRootD; open a ticket with the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>).

- **CMS:** [CMS IAM](<https://cms-auth.cern.ch/>)
- **ALICE:** [ALICE IAM](<https://alice-auth.cern.ch/>)
- **Belle II:** see the VOMS and DIRAC registration in the [gbasf2 documentation](<https://software.belle2.org/development/sphinx/online_book/computing/gbasf2.html>).

### Create a VOMS proxy

A VOMS proxy is a short-lived credential derived from your certificate. Grid tools use it instead of the certificate. The VOMS tools and the XRootD tools `xrdcp` and `xrdfs` are installed on the login nodes and all compute nodes. The list of VOMS servers comes preconfigured from CVMFS, so `--voms` works for your VO without setup.

Create a proxy on a login node, with your VO name, for example `cms`:

```bash
voms-proxy-init --voms cms --valid 72:00
voms-proxy-info --all
```

`voms-proxy-info` shows the remaining lifetime (`timeleft`) and your VO attributes. The VOMS server can grant a shorter lifetime than you request.

### Use a proxy in Slurm jobs

By default, `voms-proxy-init` writes the proxy to `/tmp/x509up_u<uid>`. Every Slurm job on CBE.next has its own private `/tmp`, so jobs can't see a proxy from the login node. Write the proxy to your home directory instead, and point jobs to it with `X509_USER_PROXY`:

```bash
voms-proxy-init --voms cms --valid 72:00 --out "$HOME/.globus/x509up_u$(id -u)"
```

In the job script:

```bash
export X509_USER_PROXY="$HOME/.globus/x509up_u$(id -u)"
voms-proxy-info --exists --valid 1:00 || { echo "VOMS proxy missing or expiring"; exit 1; }
```

The proxy must stay valid until the job ends. Renew it before you submit long jobs. `voms-proxy-init` creates the file readable only by you; do not copy it to shared directories.

You only need a proxy in a job when the job uses grid protocols, such as XRootD, WebDAV, or experiment tools. CRAB, JAliEn, and gbasf2 manage the proxies of their own grid jobs.

## Access EOS

The site's EOS storage is available in three ways:

- **Mount:** `/eos`, on the login nodes and all compute nodes. Use it like any other directory.
- **XRootD:** `root://eos.grid.vbc.ac.at`, with the `xrdcp` and `xrdfs` tools and a VOMS proxy.
- **WebDAV:** `https://eos.grid.vbc.ac.at:8443`, with a grid certificate or proxy.

The `eos` command-line client is available on the login nodes.

The experiment directories are `/eos/vbc/experiments/alice`, `/eos/vbc/experiments/belle`, and `/eos/vbc/experiments/cms`. Group directories are under `/eos/vbc/group/<group>`. A file has the same path under the `/eos` mount and in XRootD URLs.

> [!CAUTION]
>
> **No backup**
>
> EOS has no snapshots and no backup. Deleted or overwritten files cannot be restored. Keep a copy of data that you cannot reproduce.

List a directory and copy files with XRootD:

```bash
xrdfs root://eos.grid.vbc.ac.at ls /eos/vbc/experiments/cms/<path>
xrdcp root://eos.grid.vbc.ac.at//eos/vbc/experiments/cms/<path>/input.root .
xrdcp results.root root://eos.grid.vbc.ac.at//eos/vbc/experiments/cms/<path>/results.root
```

Replace `cms/<path>` with your experiment and directory. The double slash after the host name is part of the XRootD URL.

> [!NOTE]
>
> **Error about the EOS keytab**
>
> If `xrdfs` or `xrdcp` reports `Secsss (getKeyTab): Unable to open /etc/eos.keytab; permission denied`, it found no valid proxy. Create one with `voms-proxy-init`, or check that `X509_USER_PROXY` points to your proxy file. `voms-proxy-info --all` shows which proxy is used and how long it is valid.

## Get help

For problems with the site, the compute element, or EOS, open a ticket with the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>). Include your experiment, the site name, and the output of `voms-proxy-info --all`. For problems with CRAB, JAliEn, or gbasf2 themselves, use your experiment's support channels.

The `grid` plugin of the [CLIP-HPC agent skills](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>) helps AI assistants with these tasks.
