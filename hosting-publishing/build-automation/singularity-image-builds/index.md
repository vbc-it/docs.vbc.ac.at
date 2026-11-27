---
title: Singularity image builds
description: Build Singularity images for research computing environments.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/singularity-image-builds/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/singularity-image-builds/index.md
last_updated: '2026-10-09'
section: Hosting and publishing
audience:
- campus-users
- service-owners
tags:
- workflow
- software
- hpc
- developers
status: current
---

# Singularity image builds

For an example, see the [singularity-demo repository](<https://github.com/CLIP-HPC/singularity-demo>). For upstream usage details, see the [Singularity user guide](<https://sylabs.io/guides/3.5/user-guide/>).

## Synopsis

The [Jenkins build server](<https://jenkins.vbc.ac.at/>) monitors a Git repository, builds a Singularity image according to descriptor file `Jenkinsfile` and pushes it to the [VBC Singularity registry](<https://singularity.vbc.ac.at/>).

All branches and tags in git are scanned for the presence of a`Jenkinsfile`build descriptor.

## Prerequisites

1. Git repository (Github)
2. Setup of buildpipeline for group: → via ticket at [Jira](<https://jira.vbc.ac.at/>)
3. create repository with Singularity recipe + Jenkinsfile
4. ✨

## Jenkinsfile

The Jenkinsfile is a configuration descriptor for the build system. It MUST be in the root of the repository, and it MUST be named "Jenkinsfile".

```java
// build Singularity imagebuildSingularityImage([    recipeFile: 'my-recipe.def',    imageName: 'my-image-name',    pushRegistry: 'singularity.vbc.ac.at',    pushRegistryNamespace: 'demo', // i.e. singularity hub collection    pushRegistryCredentials: 'demo-creds-singularity',    pushBranches: ['develop', 'master', 'my_feature']])
```

> [!WARNING]
>
> The path components (`imageName`, `pushRegistryNamespace` i.e. the collection, tags/branches) of a Singularity image must be lowercase, otherwise the push will fail with: "Unable to push image to library: malformed image path"

### Supported parameters

| Parameter | Description |
| --- | --- |
| `recipeFile` | name/path of the Singularity recipe file in the repository |
| `signKeyCredentials` | (currently not supported) credentials id for PGP key to sign the Singularity image with |
| `imageName` | name of the Singularity image as it will be pushed to the registry |
| `pushRegistry` | (host) name of the Singularity registry to push to, i.e. [singularity.vbc.ac.at](<https://singularity.vbc.ac.at/>), [cloud.sylabs.io](<https://cloud.sylabs.io/>), [singularity-hub.org](<https://singularity-hub.org/>) |
| `pushRegistryNamespace` | the "collection" of the registry to push the container image to |
| `pushRegistryCredentials` | credentials (user name and token) have to be provided to IT, they will be injected into the job from a secure secrets database - not required for VBC registry |
| `pushBranches` | names of branches that should be pushed to the registry |
| `runTest` | execute "test" stage, default: true |

## What does it do?

Jenkins will discover all branches that contain a Jenkinsfile and build an image from them. If the branch is listed in pushBranches the images will be pushed to the registry with the branch name as tag.

If a commit is tagged in git and pushed to the repository, it will always be built and pushed to the registry.

## Examples

| in git | build? | push? | how to pull from registry | reason |
| --- | --- | --- | --- | --- |
| push commits to branch 'develop' | yes | yes | `singularity pull library://singularity.vbc.ac.at/demo/my-image-name:develop` | branch name in `pushBranches` |
| push commits to branch 'my\_feature' | yes | yes | `singularity pull library://singularity.vbc.ac.at/demo/my-image-name:my_feature` | branch name in `pushBranches` |
| push commits to branch 'some\_other' | yes | no | \- | branch name **NOT** in `pushBranches` |
| git tag 'v0.1.0' &amp;&amp; git push --tags | yes | no | `singularity pull library://singularity.vbc.ac.at/demo/my-image-name:v0.1.0` | git tags will always build &amp; push to registry |

## Tips and Tricks

- smaller images will build, push and pull faster. Try to use minimal base images, such as debian-slim or alpine
- [Singularity base images](<https://cloud.sylabs.io/library/library/default>)
- [Docker Debian image](<https://hub.docker.com/_/debian>)
- [Docker Alpine image](<https://hub.docker.com/_/alpine>)
- use the %test scriptlet to have the image automatically verified after the build step
- exit code 0 means OK, other exit code for failed tests
