---
title: What's new in the documentation
description: Notable changes to this documentation site, newest first.
canonical_url: https://docs.vbc.ac.at/support/documentation-changes/
markdown_url: https://docs.vbc.ac.at/support/documentation-changes/index.md
last_updated: '2026-12-03'
section: Support
audience:
- campus-users
tags:
- reference
- support
status: current
---

# What's new in the documentation

This page lists notable changes to this documentation: new pages, reworked guides, and corrections that change what you do. The newest entries come first. Small fixes such as typos are not listed.

For changes to the CBE.next cluster itself, such as configuration, software, and maintenance outcomes, see the [CBE.next change notes](<https://docs.vbc.ac.at/research-computing/cbe/change-notes/index.md>).

## 2026-12-03

- **Azure Storage links for external transfers:** [Transfer data with an Azure Storage link](<https://docs.vbc.ac.at/data-services/azure-transfer-links/index.md>) shows how you and your external partners use a link from IT in Azure Storage Explorer to upload and download data, without a VBC account. Send external partners the section [Use a link you received](<https://docs.vbc.ac.at/data-services/azure-transfer-links/index.md#use-a-link-you-received>).

## 2026-12-02

- **Claude Science and CBE.next:** [Connect Claude Science to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md>) shows how to add CBE.next as compute on a managed Mac, and what to check when a session times out. Outside the campus network, connect through the jump host or with VPN.

## 2026-12-01

- **Azure archive address corrected:** your group's archive container is named after your group, `<group>archive`, so the address is `https://<group>vbc.blob.core.windows.net/<group>archive`. Earlier today the [Azure archive](<https://docs.vbc.ac.at/data-services/azure-archive/index.md>) guides showed `.../archive`; use the corrected address in AzCopy commands.
- **Azure archive reworked:** [Azure archive](<https://docs.vbc.ac.at/data-services/azure-archive/index.md>) now explains when uploaded files move to the archive tier, what deleting and restoring cost, how to get access, and how to request a restore. [Use AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>) starts with a quick start that ends with comparing your folder with the archive before you delete it, and covers common tasks. You must now run `azcopy login` before a transfer; without it, AzCopy stops with `Autologin not specified`. [Use Azure Storage Explorer](<https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md>) also covers installing it on your own computer.
- **Partition `m` on CBE.next:** [Cluster resources](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#compute-nodes>) now says to use `m` for jobs that need at least 200 GB of memory per node, instead of only for jobs that need more memory than a `c` node has.

## 2026-11-27

- **Markdown for agents:** request a page's Markdown version at `index.md` under its URL, as [Agent access to this documentation](<https://docs.vbc.ac.at/agent-access/index.md#retrieving-markdown>) describes. The site no longer returns Markdown for an `Accept: text/markdown` header, sends no HTTP `Link` headers, and no longer serves Markdown at older URLs that end in `.md`, such as `/data-services/storage.md`. The `index.md` URLs, `llms.txt`, and `llms-full.txt` are unchanged.

## 2026-11-26

- **Long AzCopy transfers:** `salloc` sessions end after at most 4 hours, so [Use AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md#get-a-compute-node-for-a-long-transfer>) now shows how to run longer transfers in a placeholder batch job with the QOS `medium` or `long`, and how to release the compute node afterwards.

## 2026-11-25

- **Open to everyone:** this documentation is now public. You no longer need to sign in to read it, so you can share links with external collaborators and open the pages from any device. Services that the pages describe still need your VBC account.
- **Hugepages on CBE.next:** [Use hugepages](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#use-hugepages>) explains how a job requests transparent hugepages, now that CBE.next gives them only to programs that ask for them, and how to check whether they help.
- **VPN and MFA:** both VPN profiles for private devices, `vpn-vbc-only-secure` and `vpn-vbc-journal`, ask for multi-factor authentication. [Network access and VPN](<https://docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>) now says so.
- **Wi-Fi diagnostics:** [Analyze Wi-Fi performance problems](<https://docs.vbc.ac.at/support/network-diagnostics/index.md#ping-the-wi-fi-gateway>) now tests the air interface by pinging your Wi-Fi gateway, with commands for macOS, Windows, and Linux.

## 2026-11-23

- **RustDesk in the browser:** [Remote access with RustDesk](<https://docs.vbc.ac.at/support/remote-assistance-rustdesk/index.md>) now describes the RustDesk web client. You sign in at `https://rustdesk.vbc.ac.at/web` with your VBC account and pick the computers from the address books; you no longer install a RustDesk client. RustDesk works only on campus or through the VBC VPN.
- **BioOptics computers:** every VBC user can now connect to the BioOptics computers without requesting access. See [Connect to BioOptics computers](<https://docs.vbc.ac.at/support/remote-assistance-rustdesk/index.md#connect-to-biooptics-computers>), now with a screenshot of the BioOptics address book.

## 2026-11-11

- **GPUs on CBE.next:** besides the NVIDIA B200, CBE.next has NVIDIA A100 and Quadro RTX 6000 GPU nodes, and more of them arrive as legacy CBE is retired. [Submit GPU jobs](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-types>) lists every GPU type and when to use it, and [Cluster resources](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#gpus>) the node classes. The pages also correct how the B200 GPUs are split into whole GPUs and MIG slices.
- **Any full GPU on CBE.next:** request a whole GPU of any model, never a MIG slice, with the new Slurm node feature `fullgpu`. [Request any full GPU](<https://docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#request-any-full-gpu>) shows how, and how to combine it with GPU models.
- **External users:** sign in with your user principal name (UPN) `firstname.lastname@services.vbc.ac.at`, not your email address, when `step ssh login` or another Microsoft sign-in page asks for your account. See [Onboarding information for external research computing users](<https://docs.vbc.ac.at/getting-started/external-research-computing-users/index.md#complete-account-setup>) and [Access CBE.next with SSH](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#good-to-know>).
- **External links:** links that lead away from this documentation now show an arrow after the link text, and screen readers announce them as external links. Links that open in a new tab keep their own icon.

## 2026-11-10

- **Slurm REST API:** [Use the Slurm REST API on CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/slurm-rest-api/index.md>) explains how scripts and applications check, submit, and cancel jobs over HTTPS at `https://api.cbe.vbc.ac.at`, with a token from `scontrol token`.
- **MUSICA and VPN:** to reach the ASC projects portal from outside the VBC network, use the VPN profile `vpn-vbc` on a managed device or `vpn-vbc-journal` on a private device. `vpn-vbc-only-secure` does not work. See [Get started with MUSICA](<https://docs.vbc.ac.at/research-computing/musica/index.md#if-you-are-at-an-oeaw-institute>).

## 2026-11-04

- **Keep paths short:** Microsoft Office cannot open files whose full path has 260 characters or more. [Keep files and folders manageable](<https://docs.vbc.ac.at/data-services/storage-best-practices/index.md#keep-paths-short>) now says how long a path should be, how to name folders and files, and how to open a file whose path is already too long.

## 2026-11-03

- **EuroHPC beyond MUSICA:** [Get started with MUSICA](<https://docs.vbc.ac.at/research-computing/musica/index.md#eurohpc-beyond-musica>) now summarizes the EuroHPC access modes for LEONARDO, from Benchmark and Development Access to Regular and Extreme Scale Access, and links to the current calls.

## 2026-10-30

- **Legacy CBE users:** your legacy CBE account is already enabled for CBE.next; you do not need to request access. The [CBE.next quick start](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#account>) says what to do if you cannot sign in.
- **AI assistants on CBE.next:** Claude Code and Codex are installed on the login nodes with the CLIP-HPC `cbe` skills enabled. See [Use AI assistants with CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>), and let an assistant help you [migrate from legacy CBE](<https://docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md#get-help-from-an-ai-assistant>).
- **Slurm submit rules:** the minimum memory for jobs in the partition `m`, the default QOS of `salloc` and `srun`, the GPU rule on `g`, and `--exclusive` changed. See [Submission rules](<https://docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>).
- **Connect to CBE.next with SSH:** [Access CBE.next with SSH](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) now has one path per device type. On a [managed device](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#managed-device>), check or install the VBC SSH Certificates package and connect. On a [personal or unmanaged device](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#personal-or-unmanaged-device>), follow one setup from start to end, including Windows PowerShell commands.
- The [CBE.next quick start](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>) shows all commands in one table, and [Troubleshoot CBE.next and get support](<https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>) starts from a table of symptoms.

## 2026-10-29

- **New documentation portal:** the documentation is organized by what you want to do: getting started, campus services, data services, research computing, business administration, hosting and publishing, and support. Links to the old BookStack pages redirect to the new pages.
- **CBE.next is the default:** [Research computing](<https://docs.vbc.ac.at/research-computing/index.md>) documents CBE.next, from access and Slurm jobs to storage, software, and OpenOnDemand. Legacy CBE pages stay until legacy CBE shuts down; [Migrate from CBE to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>) explains the move.
- **New pages:** [Grid computing and the Vienna Tier-2](<https://docs.vbc.ac.at/research-computing/cbe/grid/index.md>) for the grid experiment groups, [Transfer data to and from CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/transfer-data/index.md>) with the Globus collection **Vienna BioCenter Scratch**, and [Use AI assistants with CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md>).
- **SSH jump host:** the CBE.next SSH configuration for unmanaged devices sets your VBC user name for the jump host `sshjump.vbc.ac.at` as well.
- **Accessibility:** every page is checked against WCAG 2.2 AA, on desktop and mobile widths.
- **For AI agents:** every page is also available as Markdown. See [Agent access](<https://docs.vbc.ac.at/agent-access/index.md>).
