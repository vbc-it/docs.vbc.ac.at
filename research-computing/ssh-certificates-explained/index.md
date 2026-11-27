---
title: How SSH certificates work
description: Understand how VBC SSH certificates, the Step CA, and jump hosts work together when you connect with SSH.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-explained/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-explained/index.md
last_updated: '2026-10-30'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- access
- identity-access
- ssh
- reference
status: current
---

# How SSH certificates work

VBC systems do not accept passwords or regular public keys in `~/.ssh/authorized_keys`. They accept two kinds of credentials: short-lived SSH certificates, and registered hardware security keys (`sk-*` key types such as `ed25519-sk`, for example on a YubiKey or with Touch ID). This page explains how certificates work when you sign in and connect. For hardware keys, see [Use hardware keys for SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md>). For the steps, see [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>).

## Certificates instead of keys

`step ssh login <name>` gets a short-lived SSH certificate from the VBC Step CA and loads it into your `ssh-agent`. A certificate works like a registered public key, but it expires automatically instead of staying valid forever.

`<name>` is a label that becomes the comment of the certificate in your `ssh-agent`. Which name to use, and on unmanaged devices which `--provisioner` value, depends on the system you connect to. The destination guide tells you both.

## Sign-in and connection flow

When you sign in and connect through a jump host, these steps happen:

1. `step ssh login` contacts the VBC Step CA, which opens a Microsoft sign-in page in your browser.
2. You sign in with your Microsoft account. The browser passes an authorization code back to `step`.
3. `step` sends the code to the CA. The CA issues a short-lived certificate, and `step` loads it into your `ssh-agent`.
4. `ssh -J` connects to the jump host and presents the certificate. The jump host accepts it and opens a forwarded channel to the target.
5. Over that channel, your client presents the same certificate to the target. The target accepts it, and the session starts.

The following diagram shows the same flow:

```
sequenceDiagram
    autonumber
    actor Client
    participant CA as VBC Step CA
    participant MSAuth as Microsoft Auth Provider
    participant Jump as SSH Jumphost
    participant Target as SSH Target

    Client->>CA: step ssh login <name>
    CA->>Client: open browser with sign-in URL

    Client->>MSAuth: sign in (OIDC)
    MSAuth->>Client: redirect with auth code

    Client->>CA: submit auth code
    CA->>Client: issue short-lived SSH certificate
    Note over Client: certificate loaded into ssh-agent

    Client->>Jump: ssh -J jumphost target (present certificate)
    Jump->>Client: certificate + principal accepted, forward channel opened

    Client->>Target: SSH auth over forwarded channel (same certificate)
    Target->>Client: certificate accepted
    Note over Client,Target: session established
```

The jump host only forwards a TCP channel. It does not pass your authentication on to the target. Your client authenticates twice with the same certificate: once to the jump host to get the forwarded channel, and once to the target over that channel.

## Host keys

VBC hosts also have certificates, signed by the SSH host CA. When you [trust the VBC SSH CA](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md#trust-the-vbc-ssh-ca>), your client learns to trust every VBC host automatically.

> [!WARNING]
>
> **Never accept a host key prompt**
>
> If everything is set up correctly, SSH never asks you to verify a host key when you connect to a VBC host. If it does, stop. The prompt means a configuration mismatch or an untrusted path, not something to accept. See [Troubleshoot SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md>), or ask in the support channel of your service.

## Certificate lifetime

Certificates are valid for 16 hours by default. The exact validity depends on the target system, and the destination guide gives the details. When a certificate expires, run `step ssh login` again.
