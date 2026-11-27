---
title: Get started with MUSICA
description: Sign up for MUSICA, create or join a project, set up ASC SSH access alongside VBC SSH access, and find EuroHPC access modes such as LEONARDO for larger projects.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/musica/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/musica/index.md
last_updated: '2026-11-10'
section: Research computing
audience:
- hpc-users
tags:
- access
- request-service
- account-management
- storage
- hpc
- external-service
status: current
---

# Get started with MUSICA

[MUSICA](<https://docs.asc.ac.at/musica/index.html>) is a multi-site HPC cluster operated by the Austrian Scientific Computing (ASC) team, with sites in Vienna, Linz, and Innsbruck. MUSICA moved from its test phase into regular operation on 4 May 2026. ASC documentation is the authoritative source for account creation, access, resource requests, login methods, jobs, software, and storage.

## Overview

Getting access to MUSICA takes a few steps, in this order:

1. [Sign up for an ASC account](<#sign-up-for-an-asc-account>). Required for everyone, whether you will manage a project or only join one.
2. [Create or join a project](<#create-or-join-a-project>). Most CLIP users create a project under the shared OEAW parent project and then wait for a short OEAW check before ASC grants resources; otherwise, join an existing project through an invitation from its manager.
3. [Set up multi-factor authentication](<#set-up-multi-factor-authentication>) on your first login.
4. [Set up SSH access](<#set-up-ssh-access>) and start using [MUSICA storage](<#storage-across-musica-sites>).

## Sign up for an ASC account

Everyone who uses MUSICA needs an ASC account first, regardless of whether you will manage a project or only join one. Follow [ASC account creation](<https://docs.asc.ac.at/musica/signup.html>) and sign in through **ACOnet Identity Federation** with your institutional credentials, or create a **Local Account** if your institution isn't listed.

## Create or join a project

MUSICA access is project-based. ASC distinguishes between project managers, who create a project and request resources, and project members, who join through an invitation from their project manager.

### If you are at an OEAW institute

Most CLIP users create a project this way, using a shared allocation the ÖAW Presidium funds for 2026. After you've signed up:

1. Go to the [ASC projects portal](<https://projects.asc.ac.at>) and create a new project. The portal is reachable only from an institution's network, over VPN, or through ASC's WireGuard access. From outside the VBC network, connect with the VPN profile [`vpn-vbc`](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md#vpn-profile-vpn-vbc>) on a managed device or [`vpn-vbc-journal`](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md#vpn-profile-vpn-vbc-journal>) on a private device. The profile `vpn-vbc-only-secure` does not reach the portal.
2. When asked for a parent project, select **MUSICA\_OEAW\_2026**.
3. Fill in the MUSICA OEAW project application form — available as [PDF](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/assets/musica_oeaw_project_application_2026.pdf>) (1.4 MB) or [Word document](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/assets/musica_oeaw_project_application_2026.docx>) (2.1 MB) — with your project details and abstract, and upload the completed form as part of the project application.

> [!NOTE]
>
> **Wait for the OEAW check**
>
> New projects under the OEAW parent project go through a short OEAW check confirming your institute's affiliation before ASC performs its technical review and grants resources. You'll be notified once your project is approved and resourced.

Once your project has resources, invite team members from the project's "Users &amp; Groups" tab using their username, name, or institutional email address.

### If you are not at an OEAW institute

Ask the person responsible for computing allocations in your research group or institute which active MUSICA project you should join, and have that project's manager invite you using your institutional email address; if no suitable project exists yet, its manager instead follows ASC's regular project-creation and resource-request workflow (without selecting the OEAW parent project) through the [ASC projects portal](<https://projects.asc.ac.at>). Either way, confirm your account is a member of an active project with granted compute resources before trying to log in.

> [!WARNING]
>
> **Do not create a separate project unless you manage one**
>
> ASC instructs regular project members to join through their project manager's invitation rather than creating their own project.

## Set up multi-factor authentication

On your first login, ASC requires you to set up multi-factor authentication (MFA). MUSICA does not offer SMS verification; choose one of:

- **TOTP** (time-based one-time password): use an authenticator app or your password manager's TOTP support.
- **WebAuthn** or passkeys: use a browser, operating system integration (for example Windows Hello or Apple Passwords), or your password manager's browser extension. Existing YubiKeys work only if they support FIDO2/WebAuthn (Series 5 and later).

See the [ASC signup and MFA guide](<https://docs.asc.ac.at/musica/signup.html>) for setup steps.

## Set up SSH access

After your ASC account belongs to an active project, follow the current [ASC MUSICA login guide](<https://docs.asc.ac.at/musica/login/index.html>). ASC documents both device-authentication and `step` certificate login methods across all three MUSICA sites.

If you use `step` for both VBC systems and MUSICA, configure a separate context for each certificate authority. Follow ASC's [MUSICA `step` SSH instructions](<https://docs.asc.ac.at/musica/login/step_ssh.html>) and use their documented `asc` context. Select the appropriate context before requesting a certificate:

```bash
step context select asc
step ssh login
```

To return to VBC certificate operations:

```bash
step context select vbc
```

See [context switching in the VBC SSH guide](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md#context-switching>) for how to list and select contexts. For CBE.next-specific login and troubleshooting, see [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>).

> [!CAUTION]
>
> **Keep the certificate authorities separate**
>
> VBC and ASC use different SSH certificate authorities and publish different trust information. Use the CA URL, fingerprint, and host-CA entry from the operator's current instructions. Do not reuse VBC trust values for MUSICA or ASC trust values for VBC systems.

## Storage across MUSICA sites

- Every user gets a home directory at each of the three sites. Home directories belong to you, not to a project, and stay accessible as long as you remain a member of a project that grants login access.
- Your initial home directory capacity is derived from your project's default site; other sites start with a smaller allocation. Request more through the ASC project resource workflow if you need it.
- Use project-specific DATA and SCRATCH storage for real workloads instead of your home directory. SCRATCH (backed by WEKA) also gives a performance advantage.
- MUSICA does not yet provide an automated cross-site transfer tool. Move data between sites with `scp` or `rsync` for now.
- Back up anything you need before you lose project access; home directories are not retained afterward. Copy data you want to keep to [VBC storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>) or another location you control, and see the [ASC storage documentation](<https://docs.asc.ac.at/musica/storage.html>) for the current storage retention policy.

## EuroHPC (beyond MUSICA)

When a project needs more compute than MUSICA can give, for example thousands of GPU node hours or runs across a large part of a supercomputer, apply for time on LEONARDO through the calls of the EuroHPC Joint Undertaking (EuroHPC JU). These calls are open to researchers at European research organizations; access is for research and development only.

Upstream documentation (external): [Access LEONARDO HPC resources](<https://leonardo-supercomputer.cineca.eu/access-leonardo-hpc-resources/>), [EuroHPC access policy and FAQ](<https://eurohpc-ju.europa.eu/access-our-supercomputers/access-policy-and-faq_en>)

### LEONARDO access modes

[LEONARDO](<https://leonardo-supercomputer.cineca.eu/>), a EuroHPC pre-exascale system hosted by CINECA in Bologna, Italy, lists these routes to its resources:

| Access mode | Use it for | Allocation |
| --- | --- | --- |
| [Benchmark Access](<https://eurohpc-ju.europa.eu/eurohpc-ju-call-proposals-benchmark-access_en>) | Scalability tests of a code or AI application, with results for a later Regular or Extreme Scale proposal | Few node hours, up to 3 months |
| [Development Access](<https://eurohpc-ju.europa.eu/eurohpc-ju-call-proposals-development-access_en>) | Developing, testing, and optimizing codes, algorithms, and AI methods | Few node hours, 1 year |
| [Regular Access](<https://eurohpc-ju.europa.eu/eurohpc-ju-call-proposals-regular-access-mode_en>) | Research projects that need large allocations of compute time, storage, and support | 1 year, peer reviewed |
| [Extreme Scale Access](<https://eurohpc-ju.europa.eu/eurohpc-ju-call-proposals-extreme-scale-access-mode_en>) | High-impact research that can use extremely large allocations | 1 year, peer reviewed |
| [AI and Data-Intensive Applications Access](<https://eurohpc-ju.europa.eu/eurohpc-ju-access-call-ai-and-data-intensive-applications_en>) | AI, machine learning, and data-intensive work, such as foundation models; aimed at industry, SMEs, startups, and the public sector | 1 year |

All EuroHPC calls are continuously open, with cut-off dates that start the evaluation of the proposals received so far. Benchmark and Development Access have monthly cut-offs and award proposals first come, first served; Regular and Extreme Scale Access have two cut-offs a year. Check the current cut-off dates on the call page before you plan: the LEONARDO page does not always list the latest ones.

### Before you apply

- Select LEONARDO in your application. Each call page lists the node hours LEONARDO offers in that call. Start with Benchmark or Development Access if you have no scaling data on LEONARDO yet.
- Read the eligibility criteria and terms of reference in the call text. Hosting sites can add their own restrictions on who may use their system, so check the LEONARDO access page as well.
- If you are unsure whether LEONARDO, MUSICA, or CBE.next fits your workload, ask through the [HPC Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

## Get help

- For MUSICA account, project, login, scheduler, software, or storage questions, use the support route in the [ASC MUSICA documentation](<https://docs.asc.ac.at/musica/index.html#support>), or email [support@asc.ac.at](<mailto:support@asc.ac.at>) for operational issues.
- If you do not know who manages your institute's expected MUSICA allocation or whether your institute participates in the OEAW parent project, ask through the [HPC Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).
- For VBC or CBE.next SSH setup, follow [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>) or open an HPC Servicedesk ticket.
