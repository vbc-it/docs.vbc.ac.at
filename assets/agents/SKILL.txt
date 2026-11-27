---
name: vbc-docs
description: >-
  Helps an agent answer questions and complete tasks with VBC campus IT
  documentation at https://vbc-it.github.io/docs.vbc.ac.at: getting started (accounts, MFA,
  network access), campus services, data services (storage, transfer),
  research computing (CBE.next, Slurm, software, storage, legacy CBE),
  business administration (SAP, SAGE DPW), hosting and
  publishing, and support. Use it for questions about VBC IT services, Slurm
  jobs, storage, networking, software access, or SAP, and when helping a user
  set something up or fix a problem.
hide:
  - navigation
  - toc
search:
  exclude: true
---

# VBC Documentation — Agent Skill

This skill applies whenever a question concerns VBC campus services, data
services, research computing on CBE.next, business administration, or
hosting and support.

## How to find content

1. Fetch `https://vbc-it.github.io/docs.vbc.ac.at/llms.txt`. It lists every page with its
   title, a one-line description, and its Markdown URL, grouped by section.
2. Fetch only the pages you need. Every page has a Markdown version at
   `index.md` under its canonical URL:
   - Canonical HTML: `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/`
   - Markdown: `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/index.md`
3. Each Markdown page starts with front matter: `title`, `description`,
   `canonical_url`, `last_updated`, `audience`, `tags`, and `status`
   (`current` or `legacy`). Use these to pick the right page.
4. `https://vbc-it.github.io/docs.vbc.ac.at/llms-full.txt` contains every page in one file.
   Use it only when you need broad context; each page in it starts with its
   source URL and last update.

Sending `Accept: text/markdown` to a canonical HTML URL also returns the
Markdown version.

## How to help a user

Work through these steps for any task, not only for questions:

1. **Establish the context.** Find out what applies before you choose a guide:
   - Who: VBC staff, ÖAW or other external research computing user, or a
     service owner.
   - Device: a managed device (set up by VBC IT) or a personal or unmanaged
     device, and its operating system (macOS, Windows, Linux).
   - System: CBE.next or legacy CBE. Pages with `status: legacy` describe the
     old cluster, which is being retired; new work belongs on CBE.next.
   Ask the user when the answer changes the instructions.
2. **Inspect the current state first.** Prefer read-only checks over
   assumptions, for example `ssh-add -l` for SSH certificates, `squeue --me`
   and `sacct -j <job-id>` for Slurm jobs, or `quota -s` and `du -sh` for
   storage. Use the checks the guide names.
3. **Choose the applicable guide.** Match the context against each page's
   `description`, `audience`, `tags`, and `status`. Prefer CBE.next pages over
   legacy CBE pages, and the specific page over a section overview.
4. **Stay within the user's authority and the documented scope.**
   - Never ask for, store, or type passwords, MFA codes, or private keys.
   - Sign-in steps in a browser, MFA approvals, and SSO prompts are done by
     the user. Tell the user what to do and wait.
   - Ask before any action that deletes, overwrites, or moves data, changes
     permissions, or starts large jobs or transfers.
   - Do not work around access controls, quotas, or rate limits.
5. **Verify the result** with the check the guide describes, for example a
   successful `ssh` connection, a job state in `sacct`, or `rsync --dry-run`
   or `rclone check` before the source of a transfer is deleted.
6. **Report with evidence.** Say what you did, what you observed (command
   output, job state), and which pages you used, with their URLs and
   `last_updated` dates. Say clearly when something is not documented.

## Limits to know

- **Features that do not exist yet.** Some CBE.next features are documented
  with a "Not configured yet" note, for example the XRootD and VOMS tools and job
  notifications. Tell the user the feature is not available and offer the
  documented alternative. Do not invent settings. The change notes at
  `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/change-notes/index.md`
  announce changes.
- **Data lifetime.** `/scratch` and `/clustertmp` delete files automatically
  (see the storage pages for the period). Never leave the only copy of
  important data there, and verify a transfer before deleting its source.
- **Shared systems.** Do not run heavy work on login nodes; use Slurm jobs.
  Query Slurm sparingly (no `watch squeue` or tight loops).
- **Containers on CBE.next** use Apptainer.
- **Legacy CBE** is being retired. Point existing users to the migration
  guide at
  `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md`.

## Key sections

- **Getting started** — accounts, MFA, Wi-Fi, VPN, and onboarding.
- **Campus services** — email, Microsoft 365, OneDrive, printing, room booking, phones, hardware.
- **Data services** — storage, quotas, archive, and data transfer.
- **Research computing** — CBE.next access, Slurm jobs, software, storage, OpenOnDemand, and legacy CBE guidance for existing users until its shutdown.
- **Business administration** — SAP purchasing and approval workflows and SAGE DPW.
- **Hosting and publishing** — webspace, virtual machines, hosted apps, build automation.
- **Support** — IT Servicedesk, troubleshooting, and offboarding.

## Getting help

When the documentation does not cover a problem, or a step fails twice,
direct the user to support instead of guessing:

- Research computing: the HPC Servicedesk, linked from
  `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md`.
- Everything else: `https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md`.

## Notes

- All pages are publicly accessible without authentication. Internal-only
  operational details are intentionally excluded.
- When in doubt about a specific page, check `https://vbc-it.github.io/docs.vbc.ac.at/llms.txt` first.
