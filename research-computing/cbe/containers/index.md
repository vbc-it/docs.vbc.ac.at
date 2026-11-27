---
title: Use containers on CBE.next
description: Run software in containers on CBE.next with Apptainer, from Galaxy BioContainers, the CERN image mirror, and public registries.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md
last_updated: '2026-10-23'
section: Research computing
audience:
- hpc-users
tags:
- software
- configuration
- hpc
status: current
---

# Use containers on CBE.next

CBE.next runs containers with Apptainer. The `singularity` command is an alias for the same Apptainer binary, and `apptainer --version` shows the installed version. Use containers for software that is not available as an environment module or that needs a fixed, portable environment.

Upstream documentation (external): [Apptainer](<https://apptainer.org/docs/user/latest/>), [BioContainers](<https://biocontainers.pro/>).

Pull an image, run a command in it, and open a shell:

```bash
apptainer pull docker://docker.io/library/python:3.13-slim
apptainer exec python_3.13-slim.sif python --version
apptainer shell python_3.13-slim.sif
```

Run containers inside Slurm jobs, not on the login node:

```bash
srun --time=00:10:00 --cpus-per-task=2 --mem=4G \
  apptainer exec python_3.13-slim.sif python --version
```

## Galaxy BioContainers

Each Bioconda tool version is available as a ready-to-run Apptainer image in `/cvmfs/singularity.galaxyproject.org/all/`. Image names follow the pattern `<tool>:<version>--<build>`:

```bash
ls /cvmfs/singularity.galaxyproject.org/all/ | grep '^samtools:'
apptainer exec /cvmfs/singularity.galaxyproject.org/all/<tool>:<version>--<build> <command> --version
```

The images run directly from CVMFS. You do not need to pull or convert them, and they do not use your scratch or home quota.

## Container images from public registries

`/cvmfs/unpacked.cern.ch` mirrors selected images from public registries as unpacked directory trees. Apptainer runs them like an image file:

```bash
ls /cvmfs/unpacked.cern.ch/
apptainer exec /cvmfs/unpacked.cern.ch/registry.hub.docker.com/<namespace>/<image>:<tag> <command>
```

Only images that are on CERN's mirror list are available. If the image you need is missing, pull it from the registry as described in [Pull an image from a registry](<#pull-an-image-from-a-registry>).

## Cache and build on scratch

Apptainer caches image layers and builds in temporary directories. These can grow large and exhaust your home directory quota. Point both to `/scratch`:

```bash
export APPTAINER_CACHEDIR="${SCRATCHDIR}/apptainer-cache"
export APPTAINER_TMPDIR="${SCRATCHDIR}/apptainer-tmp"
mkdir -p "${APPTAINER_CACHEDIR}" "${APPTAINER_TMPDIR}"
```

Set these variables in your job scripts. Inside a job, you can also point `APPTAINER_TMPDIR` to the per-job `$TMPDIR`, which Slurm deletes when the job ends. Files on `/scratch` are deleted after 28 days, so keep the image files you need long term in your home or group directory and pull them again when the cache expires.

## Bind mounts and GPUs

Apptainer mounts your home directory and the current working directory by default. Mount other storage explicitly:

```bash
apptainer exec --bind /scratch/users/${USER} image.sif <command>
```

To use a GPU, add `--nv` and request the GPU in Slurm:

```bash
apptainer exec --nv image.sif nvidia-smi
```

> [!WARNING]
>
> **Do not use `--cleanenv` on GPU nodes**
>
> The option removes `CUDA_VISIBLE_DEVICES` from the container. See [GPU jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md>) for details and the workaround.

## Use your own image

To run your own software in a container, build the image on CBE.next from a definition file, or pull an image that you built elsewhere from a registry.

### Build from a definition file

An Apptainer [definition file](<https://apptainer.org/docs/user/latest/definition_files.html>) (external) names a base image and lists the commands that install your software in its `%post` section. For example, save this as `my-tool.def`:

```text
Bootstrap: docker
From: debian:trixie-slim

%post
    apt-get update && apt-get install -y --no-install-recommends jq
```

Set the cache and build directories as described in [Cache and build on scratch](<#cache-and-build-on-scratch>), then build the image:

```bash
apptainer build my-tool.sif my-tool.def
```

You build without root privileges, so Apptainer runs the `%post` section under `fakeroot`, a tool that makes the commands believe they run as root. This tool needs glibc 2.38 or newer in the base image.

The base image matters only for the `%post` section. Definition files without `%post` work with any base image. With `%post`, use at least these distribution versions:

| Distribution | Minimum version | Example base image |
| --- | --- | --- |
| Debian | 13 | `debian:trixie` |
| Ubuntu | 24.04 | `ubuntu:24.04` |
| RHEL, AlmaLinux, Rocky Linux | 10 | `almalinux:10` |

> [!NOTE]
>
> **Alpine images**
>
> Alpine and other musl-based images do not work with `%post`.

CUDA and ROCm images, such as `nvidia/cuda`, name their distribution in the tag, for example `ubuntu24.04`. To check the glibc version of any base image, run:

```bash
apptainer exec docker://<image> ldd --version
```

#### Build on a base image with an older glibc

On a base image with a glibc older than 2.38, the build fails in `%post`. An earlier line of the output reports `version 'GLIBC_2.38' not found`, and the build ends with:

```console
fakeroot: error while starting the `faked' daemon.
FATAL:   While performing build: while running engine: while running %post section: exit status 1
```

To build on such an image, you need an Apptainer installation with a `fakeroot` that works with older glibc versions. Upstream describes how to set one up without root privileges in [Install unprivileged from pre-built binaries](<https://apptainer.org/docs/admin/latest/installation.html#install-unprivileged-from-pre-built-binaries>) (external), using the [`install-unprivileged.sh` script](<https://github.com/apptainer/apptainer/blob/main/tools/install-unprivileged.sh>) (external). Otherwise, build the image on another computer and pull it, as described in [Pull an image from a registry](<#pull-an-image-from-a-registry>).

> [!WARNING]
>
> **Do not use `--ignore-fakeroot-command`**
>
> With this option, package installs in `%post` fail without stopping the build. The build can still report success, but the packages are missing from the image.

#### Limits of builds without root

These builds do not work on CBE.next:

- Alpine and other musl-based base images.
- `%post` steps that run statically linked programs that need real root privileges.
- `%post` steps that need several real user IDs.
- `Bootstrap: yum`, `Bootstrap: dnf`, or `Bootstrap: debootstrap`, which build an image from scratch. Use `Bootstrap: docker` with a base image instead.
- `--network` options during the build.

For these cases, build the image on another computer and pull it, as described in the next section, or follow the upstream approach that [runs `fakeroot` inside the definition file](<https://apptainer.org/docs/user/latest/fakeroot.html>) (external).

### Pull an image from a registry

Apptainer runs images from any OCI registry, such as Docker Hub, GitHub, or Quay. Build the image on another computer, push it to a registry, and pull it with Apptainer:

```bash
apptainer pull my-tool_1.0.sif docker://<registry>/<namespace>/my-tool:1.0
```

IT can build images for you from a Git repository. See [Singularity image builds](<https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/singularity-image-builds/index.md>) and [Docker image builds](<https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/docker-image-builds/index.md>).
