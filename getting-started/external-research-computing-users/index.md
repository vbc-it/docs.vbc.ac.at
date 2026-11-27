---
title: Onboarding information for external research computing users
description: Set up identity, MFA, and CBE.next access as an external research computing user.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/external-research-computing-users/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/external-research-computing-users/index.md
last_updated: '2026-11-11'
section: Getting started
audience:
- hpc-users
tags:
- access
- account-management
- hpc
status: current
---

# Onboarding information for external research computing users

> [!NOTE]
>
> **External users only**
>
> This page applies to research computing users who are not members of GMI, IMBA, IMP, or VBCF.

## Complete account setup

Use the account details and secure initial-password process provided during onboarding. Change the initial password immediately as described in [Your account](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/accounts-and-identity/index.md>) and complete the [MFA setup guide](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md>).

Do not copy usernames or domains from documentation examples. Use the account identifier in your onboarding message.

> [!NOTE]
>
> **Sign in with your user principal name (UPN), not your email address**
>
> Your UPN has the form `firstname.lastname@services.vbc.ac.at`. Enter it, not the email address of your home institute, whenever a Microsoft sign-in page asks for your account: when you change your password, set up [MFA](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md>), or run `step ssh login` for [SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>).

## Request or confirm CBE.next access

Your account must be enabled for CBE.next. If you have an account on legacy CBE, it already is, and you do not need to request access. Otherwise, if access was not included in the onboarding request, open an [HPC Servicedesk ticket](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) and include the sponsoring group and intended workflow.

## Configure SSH access

CBE.next uses short-lived SSH certificates. Follow [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) for unmanaged devices, including installation of the `step` client, certificate-authority bootstrap, and SSH configuration.

> [!WARNING]
>
> **Verify the trust bootstrap**
>
> Confirm the SSH certificate-authority fingerprint through the documented trusted channel. Do not accept an unexpected host key prompt.

## Run your first job

Follow the [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>). It covers connection, scheduler discovery, a small Slurm job, monitoring, and cancellation.

Never run resource-intensive or long-running work on a login node. Use Slurm or an [OpenOnDemand](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) application so the work runs on allocated compute resources.

## Plan storage and software

- Use [CBE.next storage and data guidance](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>) before copying a large dataset. Legacy paths such as `/scratch-cbe` are not current instructions.
- Use [CBE.next software guidance](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>) to find modules and record exact versions. Do not reuse legacy `/software` paths or module collections.

## Get help

See [CBE.next troubleshooting and support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>). Include reproducible commands, timestamps, job IDs, and concise logs, but never send passwords, private keys, certificates, or access tokens.

## Related pages

- [CBE.next workflow](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/workflow/index.md>)
- [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>)
- [Network access and VPN](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>)
- [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>)
