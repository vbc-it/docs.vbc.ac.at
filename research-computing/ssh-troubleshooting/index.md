---
title: Troubleshoot SSH access
description: Fix common problems with certificate-based SSH access, such as expired certificates, agent issues, and blocked jump host connections.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md
last_updated: '2026-10-30'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- troubleshooting
- access
- remote-access
- ssh
status: current
---

# Troubleshoot SSH access

This page helps when SSH access with a VBC certificate fails. For the setup, see [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>).

## Certificate expired or missing

If SSH authentication suddenly fails with no configuration change on your side, check this first: certificates are short-lived (16 hours by default), and re-running `step ssh login` resolves the large majority of sudden, unexplained auth failures.

To check whether a certificate is still valid rather than guessing, inspect it directly:

```bash
ssh-add -L | ssh-keygen -L -f -
```

Look at the `Valid:` line in the output. Once the end of that window has passed, the certificate is expired — run `step ssh login` again to get a fresh one. A line such as `(stdin):1 is not a certificate` is expected: the agent also holds the plain key that belongs to the certificate.

## Connection hangs or times out through a jump host

Repeated failed login attempts through a jump host — for example, retrying with an expired or missing certificate — can trigger a temporary network-level block that is separate from the plain SSH authentication failure. When this happens, the visible symptom changes over time: what started as an authentication failure can turn into a connection that hangs, times out, or is refused outright, even after you have renewed your certificate.

If you suspect this has happened:

- **Stop retrying.** Repeated attempts while blocked only prolong the problem.
- Wait a few minutes, then try again with a freshly renewed certificate.
- If it still does not work after a wait, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) — the block may need to be lifted on the network side, separately from renewing your certificate.

## `ssh-agent` is not running

`step ssh login` needs a running SSH agent to load the certificate into. Without one, its output does not end with `✔ SSH Agent: yes`, and `ssh-add -l` reports that it cannot connect to the agent.

### macOS

macOS starts the agent automatically with your login session. If `ssh-add -l` still cannot connect, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

### Windows

On Windows, `ssh-add -l` reports `Error connecting to agent` when the **OpenSSH Authentication Agent** service is not running. The service is disabled by default.

- **Managed device:** install the VBC SSH Certificates package, which starts the service. See [Managed device](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md#managed-device>). You do not have the administrator rights to start the service yourself.
- **Personal or unmanaged device:** open PowerShell as administrator and run:

  ```powershell
  Get-Service ssh-agent | Set-Service -StartupType Automatic
  Start-Service ssh-agent
  ```

Then rerun `step ssh login`.

### Linux

Start an agent in your shell, then rerun `step ssh login`:

```bash
eval "$(ssh-agent -s)"
```

## `ssh-add -l` shows no identities after `step ssh login`

- Check the end of the `step ssh login` output for the `✔ CA` and `✔ SSH Agent: yes` lines. The sign-in in the browser can succeed while the CA still refuses to issue a certificate, for example because your account is not in the required group. The output of a failed and a successful attempt looks similar, so a missing checkmark is easy to overlook. In that case, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).
- Ensure you ran `step ssh login` in the same session/environment where the agent is running.
- Desktop environments may run a different agent — confirm you are using the same one (multiple agents can cause confusion).
- On Windows, use the OpenSSH client that comes with Windows (`ssh` and `ssh-add` in PowerShell or Windows Terminal). Git Bash has its own `ssh` and `ssh-add`, which do not use the Windows agent and ignore the VBC SSH configuration on managed devices.

## Bootstrap or network errors

- Verify you can reach the CA URL from your machine.
- Confirm the bootstrap command and fingerprint are copied exactly.

## SSH still prompting for a certificate file or host key verification

- Confirm `ssh-add -l` shows the expected certificate entry and that your SSH session is using the same agent.
- If host key verification is requested, stop — a host key prompt indicates a configuration mismatch or an untrusted path. Ask in your service's support channel (see the specific page for your target system) before continuing.

## Inspect what SSH uses

- `ssh-add -l` shows only the fingerprint and comment of each identity in the agent. If you have more than one identity loaded, filter by name (the `<name>` you gave `step ssh login`) before inspecting the full certificate — principals, expiry, and permissions:

  ```bash
  ssh-add -L | grep <name> | ssh-keygen -L -f -
  ```

Omit `grep <name>` to inspect every loaded identity at once.

- To check which identity file and security key provider SSH will actually use for a given host (useful when you have multiple `Host`/`Match` blocks in your config), run:

  ```bash
  ssh -G <host> | grep -Ei 'identityfile|securitykey'
  ```
- If a connection through a jump host hangs with no error, a verbose connection attempt shows exactly where it stalls — for example, waiting on the jump host itself vs. waiting on the target:

  ```bash
  ssh -v -J <jump-host> <target-host>
  ```

## Get help

If the problem persists, contact the support channel of the system you connect to, or the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).
