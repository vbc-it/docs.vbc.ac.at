---
title: Set up SSH access
description: Set up certificate-based SSH access for VBC systems and choose the appropriate access route.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- access
- identity-access
- remote-access
- ssh
- reference
status: current
---

# Set up SSH access

> [!NOTE]
>
> **Connecting to CBE.next?**
>
> Use [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) instead. It has the complete setup for CBE.next, from start to finish.

Upstream documentation (external): [step CLI](<https://smallstep.com/docs/step-cli/>).

This page sets up SSH for the other VBC systems, such as the [internal service hosts](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/internal-jump-host/index.md>). VBC systems accept only short-lived SSH certificates and registered [hardware keys](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md>), no passwords or keys in `~/.ssh/authorized_keys`. `step ssh login` gets a certificate and puts it into your SSH agent. SSH then uses it automatically. [How SSH certificates work](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-explained/index.md>) explains the details.

> [!WARNING]
>
> **Never accept a host key prompt**
>
> SSH never asks you to verify a host key for a VBC host. If it does, stop and see [Troubleshoot SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md>).

---

## Managed device

The **VBC SSH Certificates** package installs `step`, trusts the VBC SSH CA, starts the SSH agent, and adds the VBC SSH configuration. It is installed automatically for CBE.next users.

To check it, open a new terminal and run `step context current`. If it prints `vbc`, the package is installed. Otherwise install it:

### macOS

[Open VBC SSH Certificates in VBC Self Service](<selfservicecapability://content?action=view&id=452&entity=policy>)

### Windows

[Open VBC SSH Certificates in Company Portal](<companyportal:ApplicationId=ed25bb97-a007-4b55-b2ac-c48a45ed35a2>)

Then open a new terminal.

---

## Personal or unmanaged device

Set up the device once:

### Install the `step` CLI

#### macOS

```bash
brew install step
```

#### Windows

```powershell
winget install Smallstep.step
```

Then open a new terminal.

#### Linux

Follow the [installation instructions for Linux](<https://smallstep.com/docs/step-cli/installation/>).

### Start the SSH agent

`step ssh login` puts the certificate into the SSH agent, so the agent must run.

#### macOS

No action needed: macOS starts the agent automatically.

#### Windows

The **OpenSSH Authentication Agent** service is disabled by default. Open PowerShell **as administrator** and run:

```powershell
Get-Service ssh-agent | Set-Service -StartupType Automatic
Start-Service ssh-agent
```

Use the `ssh` that comes with Windows, in PowerShell or Windows Terminal. The `ssh` in Git Bash does not use this agent.

#### Linux

Most desktop sessions run an agent. If `ssh-add -l` reports `Could not open a connection to your authentication agent`, start one:

```bash
eval "$(ssh-agent -s)"
```

### Trust the VBC SSH CA

Bootstrap `step` for the VBC SSH CA. The fingerprint is the same for every VBC system; never accept a different one.

```bash
step ca bootstrap --ca-url https://sshca.vbc.ac.at --fingerprint a1f185635833661a07d5724bd348e95c641d3cf3c407d57abcee913db0c4b2e5 --context=vbc
```

Then add the VBC SSH host CA to your `known_hosts` file, so that SSH trusts VBC hosts without asking:

#### macOS

```bash
mkdir -p ~/.ssh
echo "@cert-authority *.vbc.ac.at,*.gmi.oeaw.ac.at,*.imba.oeaw.ac.at,*.imp.ac.at ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBIIQtwt8vkYw9jc4cF9F2TxdpEv8Wc68ofDjUp8AOf3/bKfTcN1yaTpPlTEtwNo/1EnR2lOlrukYrKtw8jKW0nA= VBC_SSH_host_CA" >> ~/.ssh/known_hosts
```

#### Windows

In PowerShell (`Add-Content -Encoding ascii`, because `>>` writes UTF-16, which SSH cannot read):

```powershell
New-Item -ItemType Directory -Force "$HOME\.ssh" | Out-Null
Add-Content -Path "$HOME\.ssh\known_hosts" -Encoding ascii -Value "@cert-authority *.vbc.ac.at,*.gmi.oeaw.ac.at,*.imba.oeaw.ac.at,*.imp.ac.at ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBIIQtwt8vkYw9jc4cF9F2TxdpEv8Wc68ofDjUp8AOf3/bKfTcN1yaTpPlTEtwNo/1EnR2lOlrukYrKtw8jKW0nA= VBC_SSH_host_CA"
```

#### Linux

```bash
mkdir -p ~/.ssh
echo "@cert-authority *.vbc.ac.at,*.gmi.oeaw.ac.at,*.imba.oeaw.ac.at,*.imp.ac.at ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBIIQtwt8vkYw9jc4cF9F2TxdpEv8Wc68ofDjUp8AOf3/bKfTcN1yaTpPlTEtwNo/1EnR2lOlrukYrKtw8jKW0nA= VBC_SSH_host_CA" >> ~/.ssh/known_hosts
```

---

## Request a certificate and connect

The name at the end of `step ssh login` labels the certificate in your agent. The guide for your destination gives the name; this example uses `vbc-jump`.

| Your device | Command |
| --- | --- |
| Managed device | `step ssh login vbc-jump` |
| Personal or unmanaged device | `step ssh login --provisioner=VBC_user vbc-jump` |

A successful login ends like this:

```console
✔ CA: https://sshca.vbc.ac.at
✔ SSH Agent: yes
```

![Browser tab showing "Success — OAuth Request Successful. Look for the token on the command line."](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/assets/ssh-step-ca-login-success.png>)

External users enter their user principal name (UPN) `firstname.lastname@services.vbc.ac.at` on the Microsoft sign-in page, not their email address.

The browser page only confirms your Microsoft sign-in. If the two lines above are missing, the CA did not issue a certificate. If a valid certificate is already in your agent, `step` only says that the key `is already present in the SSH agent`.

The certificate is valid for 16 hours. Then connect as the guide for your destination describes:

| Destination | Guide |
| --- | --- |
| CBE.next | [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) |
| An approved internal core-facility service host | [Access internal service systems](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/internal-jump-host/index.md>) |

Jump hosts only forward connections: your VBC account must be in a group that may reach the target, and you get no shell on the jump host itself.

---

## Context switching

If you use `step` for several certificate authorities, for example VBC and MUSICA/ASC, select the one that `step ssh login` uses:

```bash
step context list
step context select vbc
```

---

## Security notes

- Keep security-key PINs and management keys secure.
- Never share private keys, including those in hardware, or commit them to a repository.
- Do not add a `CertificateFile` entry to your SSH configuration. SSH uses the certificate in your agent.
