---
title: Virtual machine hosting
description: Request and manage IT-hosted virtual machines for campus services and projects.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/virtual-machine-hosting/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/virtual-machine-hosting/index.md
last_updated: '2026-06-19'
section: Hosting and publishing
audience:
- campus-users
- service-owners
tags:
- request-service
- hosting
- requires-approval
status: current
---

# Virtual machine hosting

The IT Department runs a VM cluster to host scientific and administrative applications for groups.

Servers are set up with Red Hat Enterprise Linux 8 and are fully managed by the IT Department. Virtual machines are intended to run applications only. Users do not receive SSH access. For test and development systems, run a local Docker environment instead.

Standard applications are deployed and managed directly by the IT Department. Custom applications are deployed through a CI/CD pipeline, so the application owner can update the application on a managed system.

To request an application, open an [IT Servicedesk hosting ticket](<https://jira.vbc.ac.at/servicedesk/customer/portal/1/create/17>) and include the following information:

- Group that owns the application.
- Application name, version, and homepage link.
- Hardware requirements, including CPU, memory, and disk space.
- Special backup requirements. Basic backups run daily by default.
- Whether the server should be reachable from the internet, including the requested external address, such as `https://app.example.ac.at/`.

IT will contact you when provisioning is finished.
