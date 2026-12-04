---
title: AI tools
description: Overview of the AI services IT provides at the VBC (Abacus AI, Claude, and cortecs.ai) and how to get a seat.
canonical_url: https://docs.vbc.ac.at/campus-services/ai-tools/
markdown_url: https://docs.vbc.ac.at/campus-services/ai-tools/index.md
last_updated: '2026-12-02'
section: Campus services
audience:
- campus-users
- hpc-users
tags:
- request-service
- software
- requires-approval
- reference
status: current
---

# AI tools

IT provides three AI services. Each one needs a seat, which IT assigns to you.

| Service | Use it for | Open |
| --- | --- | --- |
| Abacus AI | Chat with many models, a desktop app, and a command-line coding agent | [VBC Abacus AI platform](<https://vbc-ai.abacus.ai/>) |
| Anthropic Claude | Chat, the Claude desktop app, coding agents, research, and Claude Science | [Claude](<https://claude.ai/>) |
| cortecs.ai | API access to language models for programming and your own tools | [cortecs.ai](<https://cortecs.ai/>) |

## Get a seat

Contact the [IT Servicedesk](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>) to get a seat in each product you want to use. Do not sign up on your own: accounts you create yourself are not covered by the VBC contracts.

> [!NOTE]
>
> **Your data is not used for training**
>
> The VBC contracts with Abacus, Anthropic, and cortecs.ai all include a clause that prohibits using your data to train models.

## How you can use AI

| Mode | What it is | Best for |
| --- | --- | --- |
| Chat | A conversation in the browser or a mobile app | Quick questions, drafting text, brainstorming |
| Desktop app | A native app with access to files on your computer | Daily work with attachments and several projects |
| Agentic | An agent that plans and runs multi-step tasks, such as coding or research agents | Complex work that you would otherwise do step by step |
| Integrated tooling | AI built into your own scripts and applications through an API | Automation and scaling |

## Abacus AI

[Abacus AI](<https://vbc-ai.abacus.ai/>) gives you one place to use models from several providers.

- **Chat in the browser or on mobile:** No installation. It offers chat and agent mode, file uploads, code execution, data analysis, deep research, and image and video generation. Projects and shared agents support teamwork.
- **Abacus AI Desktop:** A native app for macOS, Windows, and Linux. It combines a command-line agent, a code editor, chat, a meeting listener, and CoWork, which runs multi-step tasks on your local files.
- **Command line:** A coding agent for the terminal that also runs without interaction, for scripts and pipelines.

> [!WARNING]
>
> **The desktop app can change your files**
>
> Abacus AI Desktop has full access to local files, including the ability to delete them. Review what an agent plans to do before you let it run, and keep backups of important data.

The command-line agent has a monthly usage limit of 200 USD. For heavy coding work, use Claude Code.

## Anthropic Claude

[Claude](<https://claude.ai/>) is Anthropic's model family. IT provides Claude Team seats in two plans, Standard and Premium. Your seat covers these ways of working:

- **Chat:** In the browser and in the mobile app.
- **Claude Desktop:** The native app for macOS and Windows, for daily use next to your other applications.
- **Claude Code:** A coding agent for your terminal or editor. It plans changes across a codebase, runs tests, and fixes its own errors. It also explains unfamiliar code.
- **Claude Research:** Searches the web and connected sources, writes a structured report, and cites every source. It runs for several minutes while you work on something else.
- **Claude Science:** See the next section.

> [!NOTE]
>
> **Claude Research is pending**
>
> IT has requested Claude Research for the VBC seats. It is not available yet. Check back here or ask the IT Servicedesk.

### Claude Science

Claude Science is a desktop app for scientific work. It combines chat, data analysis, and direct access to a compute cluster, so you can submit jobs from the same session. It reaches the cluster over SSH and submits jobs through Slurm. CBE.next, the VBC cluster, is accessible over SSH and runs Slurm.

To submit jobs on CBE.next, you need a cluster account:

1. Request an account as described in [Research computing](<https://docs.vbc.ac.at/research-computing/index.md>).
2. Set up access as described in [Access CBE.next with SSH](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>).
3. Add CBE.next as compute in Claude Science as described in [Connect Claude Science to CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md>).
4. Read the [CBE.next quick start](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>) to see how jobs are submitted.

## cortecs.ai for API access and programming

[cortecs.ai](<https://cortecs.ai/>) is an AI gateway similar to OpenRouter. It offers one API for models from several providers, and it runs on European infrastructure. It is GDPR compliant and acts as a data processor with data processing agreements for the downstream models. You pay for what you use.

Use cortecs.ai when you call a model from your own code, scripts, or analysis pipelines. All requests go to the base URL `https://api.cortecs.ai/v1` and authenticate with your cortecs.ai API key as a bearer token. The API supports these formats:

| Endpoint | Use it for |
| --- | --- |
| `/responses` | Agent workflows, reasoning, and tool calling, if your client supports the OpenAI Responses API |
| `/chat/completions` | Clients that only support the OpenAI Chat Completions format |
| `/messages` | Clients that use the Anthropic Messages format, such as Claude Code |
| `/models` | Listing the available models and their capabilities |

OpenAI-compatible does not mean that every OpenAI-specific feature is available. Check the [API compatibility page](<https://docs.cortecs.ai/api/api-compatibility>) and the [cortecs.ai documentation](<https://docs.cortecs.ai/>) before you rely on a feature. Ask the IT Servicedesk for your seat first.

## Related

- [Research computing](<https://docs.vbc.ac.at/research-computing/index.md>): CBE.next and how to request a cluster account.
- [IT Servicedesk](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>): Request a seat or ask a question.
