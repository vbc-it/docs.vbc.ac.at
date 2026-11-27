---
title: Custom software projects
description: Request custom software development and project support from the IT Department.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/support/custom-software-projects/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/support/custom-software-projects/index.md
last_updated: '2026-06-19'
section: Support
audience:
- campus-users
- service-owners
tags:
- request-service
- software
- support
status: current
---

# Custom software projects

## Minimum requirements for new software projects

- Software must be containerized and run as a non-root user.
- Software logs must be written to the container's standard output.
- Secrets and passwords must be injected as environment variables into the container.
- Major functionality settings must be configurable through environment variables, such as database host and email user.
- Application data, such as uploaded files, must be stored in a separate non-code directory within the container.
- Software and Dockerfiles must be delivered as a Git repository. Use an institutional GitHub account, such as `vienna-bio-center` or `Gregor-Mendel-Institute`, or a suitable per-group GitHub account.
- Emails must be sent with a special authenticated service account, which is available on request.

If you are new to software development, IT can help you get your local development environment up and running.

## Software from scientific groups

We are aware that scientific projects are often developed under time pressure and by people who are not experienced in software development. Therefore, we want to keep the servers as isolated from our remaining infrastructure as possible.

- No NFS mount points on scientific storage. You can have an isolated NFS share for larger data sets.
- No dependencies on servers from other groups.

## Software from service facilities and administrative groups

For software from facilities and administrative groups, IT expects higher standards because these applications often have a lifetime longer than 10 years.

> [!WARNING]
>
> **Contact IT first**
>
> Contact IT before you start a new software project.

- Authentication and authorization must use the central OIDC/SAML servers.
- Software must have reasonable automated tests.
- NFS mounts on scientific storage (`/groups`, `/resources`) require exceptionally good reasons.
- No outgoing SSH connections to other servers.
- Keep the architecture reasonably simple.
- Use a standard development framework, such as Flask, Django, or Laravel.
- Do not develop on production servers.
- Database modifications must be done by code, such as database migrations.

## Best practices

IT encourages scientific groups to write software that follows best practices, even when these practices are not mandatory. Consider these points before starting a project:

- If this is your first project and you are learning programming, use Python 3.
- Use a well-supported and documented development framework. Look for MVC (Model-View-Controller) frameworks in your preferred programming language.
- Use only the minimum required external libraries and pin library versions for each release.
- Set up a local development environment with the same containers you want to run in production. Keep the environment configuration in your Git repository, for example with Docker Compose. Avoid host-level virtual environments where possible.
- Add a `README.md` file to your Git repository that describes how to start the container locally.
- Write tests for your code when possible so others can modify it safely later.
- Contact the IT Department for help with your initial setup.

## Review process

IT reviews your code before it is deployed on IT infrastructure and may reject it if necessary.
