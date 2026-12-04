---
title: External research computing resources
description: Find authoritative upstream documentation for common research computing tools and workflows.
canonical_url: https://docs.vbc.ac.at/research-computing/external-resources/
markdown_url: https://docs.vbc.ac.at/research-computing/external-resources/index.md
last_updated: '2026-12-02'
section: Research computing
audience:
- hpc-users
tags:
- reference
- compute
- software
- hpc
- external-service
status: current
---

# External research computing resources

Use these upstream resources for tool concepts, command references, and portable workflow guidance. Local cluster documentation takes precedence for access methods, available software, storage paths, partitions, resource limits, and support procedures.

## Cluster software and jobs

- [EESSI documentation](<https://www.eessi.io/docs/>): Use scientific software from the shared EESSI stack and understand its compatibility and software layers.
- [Slurm documentation](<https://slurm.schedmd.com/documentation.html>): Look up workload-manager commands, job submission options, environment variables, and job states.
- [Slurm REST API reference](<https://slurm.schedmd.com/rest_api.html>): Look up the `slurmrestd` endpoints, request bodies, and responses for each API version.
- [EasyBuild documentation](<https://docs.easybuild.io/>): Build and maintain reproducible scientific software installations with EasyBuild and easyconfig files.
- [Lmod documentation](<https://lmod.readthedocs.io/en/latest/>): Learn how hierarchical environment modules change the shell environment and how to find, load, and manage modules.
- [Apptainer user guide](<https://apptainer.org/docs/user/latest/>): Run, pull, and build containers, bind directories, and use GPUs in containers.
- [CernVM-FS documentation](<https://cvmfs.readthedocs.io/en/stable/>): Understand how CVMFS repositories are mounted on demand and cached.
- [Open OnDemand documentation](<https://osc.github.io/ood-documentation/latest/>): Use the web portal and develop your own interactive applications.
- [Bonsai and Bonsai-scout](<https://github.com/dhdegroot/Bonsai-data-representation>): Reconstruct cell trees from single-cell data and browse them in Bonsai-scout.

## Python and conda

- [uv documentation](<https://docs.astral.sh/uv/>): Create Python virtual environments and manage packages and projects.
- [conda documentation](<https://docs.conda.io/projects/conda/en/latest/>): Create, export, and share conda environments.
- [Miniforge](<https://github.com/conda-forge/miniforge>): The conda installer that uses conda-forge.
- [conda-forge documentation](<https://conda-forge.org/docs/>): Find and use community-maintained conda packages.
- [Bioconda](<https://bioconda.github.io/>): Install bioinformatics software as conda packages.

## Workflows and development

- [Nextflow documentation](<https://docs.seqera.io/nextflow>): Develop and run portable data-analysis workflows, including execution through batch schedulers.
- [Claude Science remote compute clusters](<https://claude.com/docs/claude-science/remote-compute-clusters>): Add an SSH host as compute in Claude Science. See also [Connect Claude Science to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md>).

## Grid computing and data transfer

- [HTCondor-CE documentation](<https://htcondor.github.io/htcondor-ce/>): Understand the compute element that routes grid pilot jobs to the Vienna Tier-2.
- [CMS CRAB documentation](<https://cmscrab.docs.cern.ch/>): Submit CMS analysis jobs to grid sites.
- [ALICE JAliEn documentation](<https://jalien.docs.cern.ch/>): Use the ALICE grid middleware.
- [Belle II gbasf2 documentation](<https://software.belle2.org/development/sphinx/online_book/computing/gbasf2.html>): Submit Belle II grid jobs through DIRAC.
- [VOMS documentation](<https://italiangrid.github.io/voms/documentation.html>): Create and inspect VOMS proxies.
- [rclone documentation](<https://rclone.org/docs/>): Copy and synchronize data with cloud and remote storage.
- [Globus documentation](<https://docs.globus.org/>): Transfer large datasets between institutions.
- [EOS documentation](<https://eos-docs.web.cern.ch/>): Understand the CERN EOS storage system and its access protocols, including xrootd, HTTP/WebDAV, and FUSE-based mounts.
- [XRootD documentation](<https://xrootd.org/docs.html>): Look up `xrdcp` and `xrdfs` client usage for copying and browsing files on xrootd-based storage such as EOS.
- [GFAL2 documentation](<https://dmc-docs.web.cern.ch/dmc-docs/gfal2-util.html>): Use the `gfal2-util` command-line tools (`gfal-copy`, `gfal-ls`, `gfal-rm`, and related commands) for protocol-agnostic data transfer across grid and cloud storage systems.

## Platform-specific guidance

- [ASC user documentation](<https://docs.asc.ac.at/>): Follow the platform operator's instructions for MUSICA access, jobs, software, and storage.
- [Get started with MUSICA](<https://docs.vbc.ac.at/research-computing/musica/index.md>): Identify the correct project onboarding path and keep ASC and VBC SSH certificate contexts separate.
- [EuroHPC access modes](<https://docs.vbc.ac.at/research-computing/musica/index.md#eurohpc-beyond-musica>): Apply for time on LEONARDO through EuroHPC when a project outgrows MUSICA.
- [CBE software environment](<https://docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>): Follow local guidance for using EESSI on CBE.next.

> [!NOTE]
>
> **Check local policy first**
>
> Upstream examples cannot account for a cluster's partitions, quality-of-service settings, software versions, or acceptable-use policy. Check the documentation for the platform where the workload will run before adapting an example.
