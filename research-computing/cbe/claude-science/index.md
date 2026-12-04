---
title: Connect Claude Science to CBE.next
description: Add CBE.next as compute in Claude Science on a managed Mac, on the campus network and from outside, and fix sessions that time out.
canonical_url: https://docs.vbc.ac.at/research-computing/cbe/claude-science/
markdown_url: https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md
last_updated: '2026-12-03'
section: Research computing
audience:
- hpc-users
tags:
- access
- configuration
- compute
- ssh
- macos
status: current
---

# Connect Claude Science to CBE.next

[Claude Science](<https://docs.vbc.ac.at/campus-services/ai-tools/index.md#claude-science>) reaches the cluster over SSH and submits jobs through Slurm. This page shows how to add CBE.next as compute in Claude Science on a managed Mac. For other devices, ask in the CBE.next MS Teams channel.

Upstream documentation (external): [Claude Science remote compute clusters](<https://claude.com/docs/claude-science/remote-compute-clusters>)

## Before you start

- You have a CBE.next [account](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#account>).
- SSH access is set up as described in [Managed device](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#managed-device>), and `ssh cbe.next` connects in a terminal.
- You are on the campus network. From elsewhere, see [Outside the campus network](<#outside-the-campus-network>).

## Add CBE.next as compute

1. Get a certificate:

   ```bash
   step ssh login vbc-cbe
   ```
2. Add a `Host cbe.next` line at the end of your SSH configuration file `~/.ssh/config`. The end of the file then looks like this:

   ```text
   # ... your existing entries, if any ...

   Host cbe.next
   ```

   To append the line from a terminal, run:

   ```bash
   printf '\nHost cbe.next\n' >> ~/.ssh/config
   ```

   This line is the current workaround for a limit of Claude Science. Claude Science does not read the SSH configuration the way OpenSSH does. The managed entry for `cbe.next` is in `/etc/ssh/ssh_config.d/vbc_campus.conf`, and Claude Science also needs the alias in your own file.
3. In Claude Science, open **Customize** \> **Compute** and add `cbe.next` as the host. Use the alias with the dot.

Claude Science shows the cluster as connected, and a session can run commands on CBE.next.

## Outside the campus network

Outside the campus network, Claude Science connects to CBE.next through the jump host `sshjump.vbc.ac.at`. Claude Science takes the address, user, port, and any `ProxyJump` for a host from your file `~/.ssh/config`, not from the managed file `/etc/ssh/ssh_config.d/vbc_campus.conf`. Put the jump host into your own entry:

1. Replace the line `Host cbe.next` at the end of `~/.ssh/config` with these lines:

   ```text
   Host cbe.next
       HostName cbenext.vbc.ac.at
       ProxyJump sshjump.vbc.ac.at
   ```
2. If your Mac account name is not your VBC username, also add the `User` entry from [Managed device](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#managed-device>).

With these lines, `ssh cbe.next` in a terminal also goes through the jump host, on the campus network too. To go back, replace them with the single line `Host cbe.next`.

Alternatively, connect with [VPN](<https://docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>) before you start a session, and keep the single line `Host cbe.next`.

## The session times out

Claude Science shows CBE.next as connected under **Customize** \> **Compute**, but a session times out. Do these checks in a terminal:

1. Show your SSH configuration:

   ```bash
   cat ~/.ssh/config
   ```

   The file must contain the line `Host cbe.next`, or the entry with `ProxyJump` from [Outside the campus network](<#outside-the-campus-network>). If it does not, add it as described in [Add CBE.next as compute](<#add-cbenext-as-compute>).
2. Show the settings that SSH uses for the alias:

   ```bash
   ssh -G cbe.next
   ```

   The output must contain this line:

   ```console
   hostname cbenext.vbc.ac.at
   ```
3. If you are outside the campus network, check that your entry has the `ProxyJump` line from [Outside the campus network](<#outside-the-campus-network>), or connect with VPN.
4. If the certificate is older than 16 hours, get a new one with `step ssh login vbc-cbe`.

If the session still times out, see [SSH access fails](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#ssh-access-fails>), or ask in the CBE.next MS Teams channel.
