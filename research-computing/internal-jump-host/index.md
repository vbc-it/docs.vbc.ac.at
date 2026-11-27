---
title: Access internal service systems
description: Reach approved internal core-facility service systems through certificate-based SSH access.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/internal-jump-host/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/internal-jump-host/index.md
last_updated: '2026-10-29'
section: Research computing
audience:
- service-owners
tags:
- access
- identity-access
- remote-access
- ssh
status: current
---

# Access internal service systems

## Overview

`ssh.vbc.ac.at` is an internal, forwarding-only SSH jump host. Unlike a regular login host, it does not grant an interactive shell on itself — it only forwards connections (via `ProxyJump` or local port forwarding) to a small set of pre-approved internal targets. Which targets you can reach depends entirely on your group membership; anything not explicitly allowed for your group is rejected.

This jump host is for operators and administrators of specific internal core-facility services who need to reach internal service hosts that are not otherwise directly reachable from their workstation.

> [!NOTE]
>
> **Forwarding only**
>
> You cannot log in interactively to `ssh.vbc.ac.at` itself. Every connection through it must target one of the specific host:port combinations approved for your group.

---

## Prerequisites

Access uses the same certificate-based SSH authentication as the rest of VBC. If you haven't set up `step` and obtained a certificate yet, see [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>) first.

Request a certificate for this jump host:

```bash
step ssh login vbc-jump
```

On an unmanaged or personal machine, add the `VBC_user` provisioner:

```bash
step ssh login --provisioner=VBC_user vbc-jump
```

> [!NOTE]
>
> **Certificate lifetime**
>
> The certificate is valid for 16 hours. Re-run this command once it expires — for example, once per workday before opening a tunnel.

---

## Requesting access

Access is granted per service group, and each group can only reach the hosts and ports assigned to it. Contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) to:

- request that your account be added to the access group for your service, and
- get the exact target hostname(s) and port(s) approved for your group.

This page intentionally does not list specific internal target hostnames — allowed targets are scoped per group and provided by the Servicedesk on request.

---

## Connecting

Once you have a certificate and know your approved target (from the Servicedesk), connect through the jump host with `ProxyJump`. Replace `your-target-host.vbc.ac.at` with the target you were given.

Interactive SSH login to a target host:

```bash
ssh -J ssh.vbc.ac.at your-target-host.vbc.ac.at
```

On a managed device with OpenSSH 9.4 or later (check with `ssh -V`), the VBC SSH configuration has a shortcut for this jump host. Put your VBC user name in front of the target, for example:

```bash
ssh -P vbc-jump-int ada.lovelace@your-target-host.vbc.ac.at
```

If the user name on your Mac differs from your VBC user name, also set it for `ssh.vbc.ac.at` in `~/.ssh/config`, as in [SSH config shortcuts](<#ssh-config-shortcuts>).

Local port forward (for example, to reach a database or admin interface on the target):

```bash
ssh -N -L 3306:your-target-host.vbc.ac.at:3306 ssh.vbc.ac.at
```

Connect directly to `ssh.vbc.ac.at` here — don't add `-J`. The jump host's SSH daemon is what relays the forwarded port to `your-target-host.vbc.ac.at:3306`, so it must be the SSH session endpoint, not a proxy for a second hop. `-N` requests no remote command — use it when you only need the forwarded port, not a shell.

### SSH config shortcuts

Add these to `~/.ssh/config` to avoid retyping the full command every time. Both examples below are written for a user with the VBC user name `ada.lovelace` — replace it with your own VBC user name, and replace `your-target-host.vbc.ac.at` with your approved target.

Interactive access to a target host:

```text
Host your-target-host.vbc.ac.at
    User ada.lovelace
    ProxyJump ada.lovelace@ssh.vbc.ac.at
```

Local port forward, for example to reach a database:

```text
Host db-tunnel
    HostName ssh.vbc.ac.at
    User ada.lovelace
    LocalForward localhost:3306 your-target-host.vbc.ac.at:3306
    ExitOnForwardFailure yes
```

Note that `HostName` here is the jump host itself, not the target — there's no `ProxyJump` in this block. `LocalForward`'s destination (`your-target-host.vbc.ac.at:3306`) is relayed by the jump host's SSH daemon, so the SSH session needs to terminate on `ssh.vbc.ac.at`, not chain through it to a second host.

> [!NOTE]
>
> `-N` has no `ssh_config` equivalent — it's a command-line-only flag. Still run `ssh -N db-tunnel` to open the tunnel without a shell.

> [!WARNING]
>
> **Important**
>
> Only the exact host:port combinations granted to your group will work. Any other target is rejected by the jump host, even if the hostname resolves.

---

## Troubleshooting

- **Connection rejected / "administratively prohibited" when forwarding** — the target host or port most likely isn't in your group's allow-list. Contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) to confirm your approved targets.
- **Certificate, agent, or host-key issues** — see [Troubleshoot SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md>).

If issues persist, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).
