---
title: Docker image builds
description: Build Docker images with the campus build automation workflow.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/docker-image-builds/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/build-automation/docker-image-builds/index.md
last_updated: '2026-06-19'
section: Hosting and publishing
audience:
- campus-users
- service-owners
tags:
- workflow
- software
- developers
status: current
---

# Docker image builds

This CI component builds and optionally tests one or more Docker images. For examples, see the [VBC CI/CD examples repository](<https://github.com/Gregor-Mendel-Institute/vbc-cicd-examples>).

## Minimal example: Jenkinsfile

```groovy
buildDockerImage([imageName: "myImage"])
```

## Default behavior

The following steps will demonstrate, how manual steps on the shell map to the build automation. Assuming we are building an image "myImage"

The `Dockerfile`in the repository root will be built (with the repo root as build context), the equivalent of

```dockerfile
docker build .
```

On the branch `develop`, the image will be pushed like

```bash
docker tag <image_id> myImage:develop
docker push myImage:develop docker.artifactory.imp.ac.at/it/myImage:develop
```

Now, When building a Git tag `v1.2.3`, the manual steps would be

```bash
docker tag <image_id> myImage:v1.2.3
docker push myImage:v1.2.3 docker.artifactory.imp.ac.at/it/myImage:v1.2.3
docker push myImage:v1.2.3 docker.artifactory.imp.ac.at/it/myImage:latest
```

i.e.

- builds from branch develop (or defined in parameter "pushBranches") will be pushed using the name of the branch as docker tag (never "latest").
- builds form tags will use the git tag also as the docker tag. additionally the docker image will be pushed tagged as "latest"

### Additional metadata

all pushed images will contain multiple metadata labels with information about the Jenkins build and the git repo information that was used for the build, see the `vbc.*` labels below. These labels will be added automatically by the buildsystem. They contain information about the git repo the build was triggered from, and about Jenkins and the build host, to help identify problems, once the application is deployed.

```bash
docker inspect docker.artifactory.imp.ac.at/it/orgt:develop | jq .[0].Config.Labels
{  "architecture": "x86_64",  "authoritative-source-url": "registry.access.redhat.com",[snip]  "vbc.git.branch": "develop",  "vbc.git.commit": "53d90a63f4a54403e2d1508137c06c503d765f05",  "vbc.git.tag": "false",  "vbc.git.url": "ssh://git@bitbucket.imp.ac.at:7991/VBC/orgt.vbc.ac.at.git",  "vbc.jenkins.buildnumber": "23",  "vbc.jenkins.buildtag": "jenkins-SD-VBC-orgt.vbc.ac.at-develop-23",  "vbc.jenkins.buildurl": "https://jenkins-impimba-1.imp.ac.at/job/SD/job/VBC/job/orgt.vbc.ac.at/job/develop/23/",  "vbc.jenkins.node": "it-builder-2.vbc.ac.at",  "vcs-ref": "4fdc108189b0b4eb06b7c61b270409218e25d81a",  "vcs-type": "git",  "vendor": "Red Hat, Inc.",  "version": "1"}
```

## Available parameters

This is what a minimal Jenkinsfile would look like:

```java
// Jenkinsfile: this is actually Groovy code
buildDockerImage([
  imageName: "myImage",
  pushRegistry: "docker.artifactory.imp.ac.at",
  pushRegistryNamespace: "<your_group>",
  pushBranches: ["main", "develop"]
])
```

Pushing to external registries is possible, but requires additional setup. Contact IT for help.

### Full list of parameters

| parameter | type | default | description |
| --- | --- | --- | --- |
| imageName | string |  | name for the container image built from ./Dockerfile with the docker build context in the root of the repository (i.e. "docker build ." in repo root) |
| dockerFile | string | Dockerfile | (relative) path to the Dockerfile, default is "Dockerfile" in the repo root director |
| dockerContext | string | "." | build context for docker (relative path, default is "." i.e. repo root directory) |
| extraBuildArgs | string | "" | extra (arbitrary) arguments to be added to the "docker build" command |
| pullRegistry | string | "[registry.redhat.io](<http://registry.redhat.io/>)" |  |
| pullRegistryCredentials | string | "redhat-registry-service-account" | Jenkins Credentials ID for the pull registry (that might require authentication) |
| pushBranches | List | `["develop"]` | which branches should also be pushed (the docker image is tagged with the name of the branch) |
| pushRegistry | string | docker.artifactory.imp.ac.at | i.e. a tag will be pushed to {pushRegistry}/{pushRegistryNamespace}/{imageName}:latest |
| pushRegistryNamespace | string | it |  |
| pushRegistryCredentials | string |  | required for external registries |
| pushBranches | List | `["develop"]` | which branches should also be pushed (the docker image is tagged with the name of the branch) |
| containerImages | List of Maps | `[]` | Additional Dockerfiles that should be built as images. The per-image config can also override push and pull registry configs. See the implementation for [all imageConfig parameters](<https://bitbucket.imp.ac.at/projects/IAB/repos/vbc-cicd/browse/vars/buildDockerImage.groovy#72>). |
| test | Closure | null | Test implementation as closure (see section below). |

Example additional image configuration:

```java
containerImages = [
    [
        imageName: "my-extra-img",
        dockerFile: "relative/to/Dockerfile",
        dockerContext: "relative/to/context"
    ],
    [
        imageName: "third-extra-img",
        dockerFile: "relative/third/Dockerfile",
        dockerContext: "relative/third/context"
    ]
]
```

This corresponds to the following Docker build command:

```bash
docker build --tag "$imageName:the_tag" --file "$dockerFile" "$dockerContext"
```

`the_tag` is determined by the git tag or branch name.

## Testing

- optional, for all containers (1 test block for all images)
- Closure
- explain entryPoint: allBuilds Map
- convenience function testScript(script.sh, pattern)

Test implementation as closure (see section below). Convenience function: testScript('./test.sh', '\*\*/TEST\*.xml') will return a closure that calls ./test.sh within default container image, and collect tests from \**/TEST*.xml

### Testing example

```java
buildDockerImage([  imageName: "myImage",  test: testScript('./test.sh', '**/TEST*.xml'),  pushBranches: ["develop"]])
```

## Examples

### Push registry settings

i.e. a tag will be pushed to

- `{pushRegistry}/{pushRegistryNamespace}/{imageName}:latest`
- `{pushRegistry}/{pushRegistryNamespace}/{imageName}:<gitTag>`

a branch will be pushed to the registry, if it is in the list of the `pushBranches` parameter

- `{pushRegistry}/{pushRegistryNamespace}/{imageName}:<branchName>`
- all branches other will be built when discovered in the repository, but not pushed to the registry. This is for testing / verification purposes
