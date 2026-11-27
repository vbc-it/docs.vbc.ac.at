---
title: Webspace hosting
description: Request and manage static or dynamic webspace hosting through IT.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/webspace-hosting/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/hosting-publishing/webspace-hosting/index.md
last_updated: '2026-10-13'
section: Hosting and publishing
audience:
- campus-users
- service-owners
tags:
- request-service
- hosting
- configuration
status: current
---

# Webspace hosting

Use webspace hosting to share data or provide basic HTML sites.

The IT Department provides managed web spaces for intranet-only and internet-accessible use cases.

To request a group or project webspace, open an [IT Servicedesk ticket](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

## Intranet server

Use an intranet server for sensitive data that should only be available within the campus network.

The server is available at `https://<group-name>.static.vbc.ac.at`.

The data directory is mounted on the CBE.next login nodes at:

```text
/appdata/vbc-static-intern/<group-name>
```

The mount is only available on the login nodes, not in batch jobs. Copy results there from a login node after your job finishes.

Only your group has read and write access.

You can also access the directory through File Explorer on `remoteapps.vbc.ac.at`:

```text
\\appdata.vbc.ac.at -> vbc-static-internal -> <group-name>
```

The cluster mount points (`vbc-static-intern`, `vbc-static-extern`) and the share names (`vbc-static-internal`, `vbc-static-external`) differ by design.

## Internet server

Use an internet server for data that you want to publish externally, such as result files.

From the intranet, the server is available at `https://<group-name>.static-extern.vbc.ac.at`. This URL does not route through the internet and is faster from within the campus network than the external URL.

The external URL is group-specific and can use a custom domain for your lab or project.

The data directory is mounted on the CBE.next login nodes at:

```text
/appdata/vbc-static-extern/<group-name>
```

The mount is only available on the login nodes, not in batch jobs. Copy results there from a login node after your job finishes.

Only your group has read and write access.

You can also access the directory through File Explorer on `remoteapps.vbc.ac.at`:

```text
\\appdata.vbc.ac.at -> vbc-static-external -> <group-name>
```
