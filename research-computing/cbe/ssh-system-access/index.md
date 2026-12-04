---
title: Access CBE.next with SSH
description: Set up SSH on a managed or personal device and connect to CBE.next, on the campus network and from anywhere else.
canonical_url: https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/
markdown_url: https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md
last_updated: '2026-12-02'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- access
- identity-access
- remote-access
- hpc
- ssh
status: current
---

# Access CBE.next with SSH

Upstream documentation (external): [step CLI](<https://smallstep.com/docs/step-cli/>).

CBE.next accepts only short-lived SSH certificates and registered [hardware keys](<https://docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md>), no passwords or keys in `~/.ssh/authorized_keys`. `step ssh login` gets a certificate that is valid for 16 hours and puts it into your SSH agent. SSH then uses it automatically.

Follow the section for your device: [Managed device](<#managed-device>) (set up by VBC IT) or [Personal or unmanaged device](<#personal-or-unmanaged-device>).

> [!WARNING]
>
> **Never accept a host key prompt**
>
> SSH never asks you to verify a host key for CBE.next. If it does, stop and ask in the CBE.next MS Teams channel.

---

## Managed device

The **VBC SSH Certificates** package installs `step`, trusts the VBC SSH CA, starts the SSH agent, and adds the VBC SSH configuration. It is installed automatically for CBE.next users.

To check it, open a new terminal and run `step context current`. If it prints `vbc`, the package is installed. Otherwise install it:

### macOS

[Open VBC SSH Certificates in VBC Self Service](<selfservicecapability://content?action=view&id=452&entity=policy>)

### Windows

[Open VBC SSH Certificates in Company Portal](<companyportal:ApplicationId=ed25bb97-a007-4b55-b2ac-c48a45ed35a2>)

Then open a new terminal.

Then get a certificate:

```bash
step ssh login vbc-cbe
```

And connect:

| Where you are | Command |
| --- | --- |
| On the campus network | `ssh cbe.next` |
| Anywhere else | `ssh -P vbc-jump-ext cbe.next` (through the jump host `sshjump.vbc.ac.at`) |

On Windows, the package also sets your VBC username for these connections. On a Mac whose account name differs from your VBC username, add it to `~/.ssh/config`. Replace all of `<your-vbc-username>`, the angle brackets too, with your VBC username, so the line reads `User clipster`, not `User <clipster>`:

```text
Host sshjump.vbc.ac.at cbe.next
    User <your-vbc-username>
```

---

## Personal or unmanaged device

Set up the device once (steps below), then connect. Personal and unmanaged devices always connect through the jump host `sshjump.vbc.ac.at`, also on the campus network.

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

### Add the CBE.next SSH configuration

Add the CBE.next entries to your SSH configuration file. In the first line, replace all of `<your-vbc-username>`, the angle brackets too, with your VBC username and keep the quotes: `u="clipster"`, not `u="<clipster>"`. Then run the rest unchanged:

#### macOS

```bash
u="<your-vbc-username>"
cat >> ~/.ssh/config <<EOF
Host sshjump.vbc.ac.at cbe.next
    User $u

Host cbe.next
    HostName cbenext.vbc.ac.at
    ProxyJump sshjump.vbc.ac.at
EOF
```

#### Windows

In PowerShell. Do not create the file with Notepad: it saves it as `config.txt`, which SSH ignores.

```powershell
$u = "<your-vbc-username>"
Add-Content -Path "$HOME\.ssh\config" -Encoding ascii -Value @"
Host sshjump.vbc.ac.at cbe.next
    User $u

Host cbe.next
    HostName cbenext.vbc.ac.at
    ProxyJump sshjump.vbc.ac.at
"@
```

#### Linux

```bash
u="<your-vbc-username>"
cat >> ~/.ssh/config <<EOF
Host sshjump.vbc.ac.at cbe.next
    User $u

Host cbe.next
    HostName cbenext.vbc.ac.at
    ProxyJump sshjump.vbc.ac.at
EOF
```

Check the result with `ssh -G cbe.next`: it must show `user` with your VBC username and no angle brackets, `hostname cbenext.vbc.ac.at`, and `proxyjump sshjump.vbc.ac.at`. If `user` is wrong, correct the `User` line in the file instead of running the command again, because SSH uses the first entry it finds. Open the file with `open -e ~/.ssh/config` (macOS), `notepad "$HOME\.ssh\config"` (Windows; the file exists now, so Notepad keeps its name), or `nano ~/.ssh/config` (Linux).

### Connect

```bash
step ssh login --provisioner=VBC_user vbc-cbe
ssh cbe.next
```

---

## Good to know

- **External users:** when `step ssh login` opens the Microsoft sign-in page, enter your user principal name (UPN) `firstname.lastname@services.vbc.ac.at`, not your email address. See [Onboarding information for external research computing users](<https://docs.vbc.ac.at/getting-started/external-research-computing-users/index.md>).
- **Did it work?** A successful `step ssh login` ends with `✔ CA` and `✔ SSH Agent: yes`. The browser page only confirms your Microsoft sign-in. If a valid certificate is already in your agent, `step` only says that the key `is already present in the SSH agent`.
- **Renew:** run `step ssh login` again when the certificate expires after 16 hours. `ssh-add -l` lists it with the comment `vbc-cbe`.
- **Graphical applications:** add `-Y`, for example `ssh -Y cbe.next`.
- **Hardware keys:** to register one, ask in the CBE.next MS Teams channel or open a support ticket. See [Use hardware keys for SSH](<https://docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md>).
- **Other clusters:** if you also use `step` for MUSICA/ASC, switch between them as described in [Context switching](<https://docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md#context-switching>).
- **Claude Science:** to use CBE.next as compute in Claude Science, see [Connect Claude Science to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md>).
- **Problems:** see [SSH access fails](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md#ssh-access-fails>).

Next: run your first job with the [CBE.next quick start](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#2-inspect-the-scheduler-and-software>).
