---
title: Use software on CBE.next
description: Find and load scientific software on CBE.next with environment modules, SBGrid, and CVMFS repositories, and record it reproducibly.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md
last_updated: '2026-10-22'
section: Research computing
audience:
- hpc-users
tags:
- configuration
- software
- hpc
status: current
---

# Use software on CBE.next

CBE.next offers software in several ways:

Upstream documentation (external): [EESSI](<https://www.eessi.io/docs/>), [Lmod](<https://lmod.readthedocs.io/en/latest/>), [EasyBuild](<https://docs.easybuild.io/>), [CernVM-FS](<https://cvmfs.readthedocs.io/en/stable/>), [SBGrid](<https://sbgrid.org/>).

- **Environment modules:** compiled scientific software from the European Environment for Scientific Software Installations (EESSI) and the CBE site stack. You load it with the `module` command of Lmod.
- **Software collections:** SBGrid and repositories in CVMFS, available on all nodes.
- **[Containers](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>):** images that you run with Apptainer.
- **[Python and conda environments](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md>):** environments with packages that you install yourself.

On this page, *module* always means an Lmod environment module, not a Python module or a conda package.

## Software sources

Environment modules from EESSI and the CBE site stack are one way to get software on CBE.next. The cluster also mounts these read-only software and data collections on all nodes:

| Source | Path | What it provides |
| --- | --- | --- |
| EESSI and CBE environment modules | `module avail` | Compiled scientific software, loaded with `module load`. |
| SBGrid | `/programs` | Structural biology software collection. |
| Galaxy BioContainers | `/cvmfs/singularity.galaxyproject.org` | Apptainer images for more than 100,000 Bioconda tool versions. See [Galaxy BioContainers](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md#galaxy-biocontainers>). |
| Galaxy reference data | `/cvmfs/data.galaxyproject.org` | Reference genomes and prebuilt indexes for common aligners. |
| Refgenie reference genomes | `/cvmfs/refgenomes-databio.galaxyproject.org` | Reference genome assets managed with Refgenie. |
| CERN unpacked images | `/cvmfs/unpacked.cern.ch` | Container images mirrored from Docker Hub, GitHub, Quay, NVIDIA, and other registries. See [Container images from public registries](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md#container-images-from-public-registries>). |
| Grid experiment repositories | `/cvmfs/<repository>` | Software and conditions data of grid experiments, for example `alice.cern.ch`, `atlas.cern.ch`, `belle.cern.ch`, `cms.cern.ch`, `lhcb.cern.ch`, and `sft.cern.ch`. |

CernVM-FS (CVMFS) mounts a repository the first time you access it, so `ls /cvmfs` can show fewer repositories than are available. List the repository path directly, for example `ls /cvmfs/singularity.galaxyproject.org`.

### SBGrid

Load the SBGrid environment in your shell or job script before you run SBGrid programs:

```bash
source /programs/sbgrid.shrc
```

Use `/programs/sbgrid.cshrc` if your shell is `csh` or `tcsh`.

### Galaxy reference data

`/cvmfs/data.galaxyproject.org` and `/cvmfs/refgenomes-databio.galaxyproject.org` hold reference genomes and indexes, for example for `hg19`, `dm6`, Bowtie 2, and BWA-MEM. Use them directly from CVMFS instead of downloading your own copies. The [Galaxy reference data repository documentation](<https://galaxyproject.org/admin/reference-data-repo/>) describes the directory layout.

### Grid experiment software

The grid experiments publish their software stacks and conditions data in CVMFS repositories under `/cvmfs`. Follow your experiment's documentation for the setup scripts. Grid jobs run in the partition `grid`, which only the grid experiment groups can use; see [Grid, EOS, XRootD, and VOMS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md#grid-eos-xrootd-and-voms>).

## Environment modules (Lmod)

Environment modules set up the paths for an application and its dependencies, so you can select software without hardcoding installation paths. Lmod provides the `module` command.

Two module stacks are active by default at sign-in: `EESSI/2025.06` (the community stack) and `CBE/2025.06` (the site stack, built with EasyBuild for the AMD Zen 5 nodes). Both are *sticky*, so `module purge` keeps them loaded. See [Opt out of EESSI](<#opt-out-of-eessi>) if you need a bare environment.

### Find modules

```bash
module avail
module spider <software-name>
```

`module avail` lists modules currently visible in your environment. `module spider` searches the full module hierarchy and can show prerequisite modules.

### Load and inspect a module

```bash
module load <software-name>/<version>
module list
which <executable>
<executable> --version
```

Use the exact module name and version reported by CBE.next. Some modules require a compiler or toolchain module first; follow the instructions from `module spider`.

Reset the module environment before testing another stack:

```bash
module purge
```

> [!WARNING]
>
> **Do not reuse the legacy software tree**
>
> Legacy CBE `/software` paths, module names, and saved module collections are not portable to CBE.next. Search for current modules and validate representative output before moving a workflow to production.

### Use modules in Slurm jobs

Load modules inside the submission script so the job does not depend on an interactive shell state:

```bash
#!/usr/bin/env bash
#SBATCH --time=00:10:00
#SBATCH --cpus-per-task=1
#SBATCH --mem=1G

set -euo pipefail
module purge
module load <software-name>/<version>
module list
srun <executable> <arguments>
```

Avoid loading application modules in `.bashrc`; that can make logins and jobs depend on hidden state.

### Save module collections

A module collection is a saved list of modules that you restore with one command. Use collections instead of loading modules in `.bashrc`.

```bash
module load <software-name>/<version>
module save <collection-name>
module restore <collection-name>
module savelist
module describe <collection-name>
```

- `module savelist` lists your collections and `module describe` prints the modules in one.
- Collections are stored in `~/.lmod.d`.

The sticky `EESSI` and `CBE` modules stay loaded when you restore a collection. To unload a sticky module deliberately, add `--force`:

```bash
module --force unload EESSI
```

Check that a restored collection still resolves after the stacks are updated. See the [Lmod user collections documentation](<https://lmod.readthedocs.io/en/latest/010_user.html#user-collections>).

### Opt out of EESSI

The EESSI and CBE environment is initialized at sign-in by a system script. To skip it, create an empty `~/.noeessi` file:

```bash
touch ~/.noeessi
```

Start a new login shell afterwards. Without the stack, no modules from EESSI or the CBE site stack are available, and you manage all paths yourself. Remove the file to return to the default environment:

```bash
rm ~/.noeessi
```

## Make the environment reproducible

Record:

- the exact environment module names and versions;
- output from the application's version command;
- environment files or lock files for uv, conda, R, or similar tools (see [Export and re-create an environment](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md#export-and-re-create-an-environment>));
- the container image reference and digest, when using a container; and
- the date on which the workflow was validated.

Do not mix compiler or MPI toolchains unless the application documentation explicitly supports it.

## Software is unavailable

Search spelling and versions with `module spider`, then check whether prerequisite modules are required. If the software remains unavailable, open an [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) and include the application, version, workflow, resource needs, and any license restrictions.

For concepts and upstream behavior, see the [EESSI documentation](<https://www.eessi.io/docs/>). CBE.next-specific availability and policy take precedence over upstream examples.
