---
title: Build automation
description: Overview of build automation services for container, Docker, and Singularity image builds.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/index.md
last_updated: '2026-10-14'
section: Hosting and publishing
audience:
- campus-users
- service-owners
tags:
- reference
- software
- developers
status: current
---

# Build automation

IT supports automated builds of Docker and Singularity container images. The builds use:

- Git repositories on [GitHub](<https://github.com/>)
- Build pipelines on [VBC Jenkins](<https://jenkins.vbc.ac.at/>)

## How it works

Your repository needs a `Jenkinsfile` with the build configuration. This is typically only a few lines of code.

IT sets up the build automation for you or your group. After the initial setup, you have full control of your builds, and new repositories are discovered automatically.

The build system picks up new branches and Git tags from your repositories and builds them. If you develop an application, you can also trigger automated deployments. Tell IT if you intend to use this feature.

## Build guides

- [Docker image builds](<https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/docker-image-builds/index.md>)
- [Singularity image builds](<https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/singularity-image-builds/index.md>)
