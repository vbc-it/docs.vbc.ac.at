---
title: Agent access to this documentation
description: How AI agents and MCP-enabled tools can consume this site programmatically
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/agent-access/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/agent-access/index.md
last_updated: '2026-11-12'
section: About this site
audience:
- developers
tags:
- reference
- support
status: current
---

# Agent access to this documentation

This site is designed to be consumed by AI agents, coding assistants, and MCP-enabled tools — not just human readers. Every page is available as Markdown, and the site publishes a set of machine-readable discovery signals so agents can find, navigate, and retrieve content automatically.

## Quick start for agents

| What you need | URL |
| --- | --- |
| Page index | [https://vbc-it.github.io/docs.vbc.ac.at/llms.txt](<https://vbc-it.github.io/docs.vbc.ac.at/llms.txt>) |
| Full content (all pages) | [https://vbc-it.github.io/docs.vbc.ac.at/llms-full.txt](<https://vbc-it.github.io/docs.vbc.ac.at/llms-full.txt>) |
| Sitemap | [https://vbc-it.github.io/docs.vbc.ac.at/sitemap.xml](<https://vbc-it.github.io/docs.vbc.ac.at/sitemap.xml>) |
| Agent skill definition | [https://vbc-it.github.io/docs.vbc.ac.at/.well-known/agent-skills/index.json](<https://vbc-it.github.io/docs.vbc.ac.at/.well-known/agent-skills/index.json>) |
| Content permissions | [https://vbc-it.github.io/docs.vbc.ac.at/robots.txt](<https://vbc-it.github.io/docs.vbc.ac.at/robots.txt>) |

No authentication is required. All content is publicly accessible and explicitly marked for AI retrieval and indexing.

## Retrieving Markdown

Every page on this site has a Markdown endpoint. Append `index.md` to the canonical URL:

| Canonical HTML URL | Markdown URL |
| --- | --- |
| `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/` | `https://vbc-it.github.io/docs.vbc.ac.at/research-computing/index.md` |
| `https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/` | `https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md` |

The Markdown is generated from the rendered page, so admonitions, tabs, and other site-specific syntax are converted to plain Markdown. Content tabs become headings, and images keep their alt text and URL. Older URLs of the form `https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage.md` still work.

Each Markdown page starts with YAML front matter that helps an agent choose the right page:

```yaml
---
title: Choose storage and transfer data
description: Place CBE.next data on the right filesystem, restore files from snapshots, and transfer data with rsync, rclone, or Globus.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md
last_updated: '2026-10-16'
section: Research computing
audience:
- hpc-users
- data-stewards
status: current
---
```

`status` is `legacy` for pages about systems that are being retired, such as legacy CBE. In `llms.txt`, each page is listed with its title and description, and `llms-full.txt` starts each page with its source URL and last update.

Alternatively, send an `Accept: text/markdown` header to any canonical URL:

```bash
curl -H "Accept: text/markdown" https://vbc-it.github.io/docs.vbc.ac.at/research-computing/
```

The server responds with `Content-Type: text/markdown; charset=utf-8` and the page's Markdown.

## Discovery signals

The site implements the [agent-readiness specification](<https://specification.website/spec/agent-readiness/>) and [Content Signals](<https://contentsignals.org/>) so agents can discover capabilities automatically.

### HTTP Link headers

Every HTML response includes a `Link` header pointing to the machine-readable surfaces. The header is one line; it is wrapped here for reading:

```text
Link: </llms.txt>; rel="describedby";
        type="text/plain"; title="Site index for LLMs",
      </sitemap.xml>; rel="sitemap"; type="application/xml",
      </.well-known/agent-skills/index.json>;
        rel="agent-skills"; type="application/json"
```

An agent hitting any page can parse these headers to find `llms.txt`, the sitemap, and the agent skills index without prior knowledge of the site structure.

### robots.txt and Content Signals

The `robots.txt` file explicitly permits all crawlers and declares Content Signals:

```text
User-agent: *
Allow: /

Content-Signal: search=yes, ai-input=yes, ai-train=yes
```

The three signals indicate:

- **search=yes** — content may be indexed for search
- **ai-input=yes** — content may be used for live retrieval (RAG)
- **ai-train=yes** — content may be included in training corpora

These signals follow the emerging [Content Signals specification](<https://contentsignals.org/>) from the IETF AI Preferences Working Group and IAB Tech Lab.

### llms.txt

The `/llms.txt` file is generated at build time and lists every page, grouped by section, with its Markdown URL. It is designed for agents that need a quick overview of what content is available without parsing the full sitemap.

### Agent skills

The site publishes an [agent skills](<https://specification.website/spec/agent-readiness/agent-skills-discovery/>) index at `/.well-known/agent-skills/index.json`. This JSON file lists available skill definitions that teach an agent how to navigate and use the documentation. The skill file itself (`SKILL.md`) contains structured instructions for content discovery, section summaries, and content negotiation details.

## Connecting agents with MCP

[Model Context Protocol (MCP)](<https://modelcontextprotocol.io/>) is an open standard for connecting AI agents to external data sources and tools. You can use MCP servers that support web fetching to give your agent direct access to this documentation.

### Using the fetch MCP server

The [reference fetch MCP server](<https://github.com/modelcontextprotocol/servers/tree/main/src/fetch>) can retrieve any URL as Markdown. Once configured, your agent can fetch pages from this site on demand.

**Example MCP server configuration (Claude Desktop, Cursor, or similar):**

```json
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
```

With this configured, an agent can:

1. Fetch `https://vbc-it.github.io/docs.vbc.ac.at/llms.txt` to discover available pages.
2. Fetch individual pages by their Markdown URL for detailed content.
3. Fetch `https://vbc-it.github.io/docs.vbc.ac.at/llms-full.txt` to load all documentation at once.

### Using a custom instructions or system prompt

If your agent or coding assistant supports custom instructions, you can point it at the skill definition directly. Add something like this to your system prompt or agent configuration:

```text
For questions about VBC IT services, research computing, or campus
applications, fetch https://vbc-it.github.io/docs.vbc.ac.at/llms.txt for a page index,
then retrieve individual pages by appending index.md to the canonical URL.
Full content: https://vbc-it.github.io/docs.vbc.ac.at/llms-full.txt
```

### Using the agent skill file

If your tool supports the agent skills specification, point it at:

```text
https://vbc-it.github.io/docs.vbc.ac.at/.well-known/agent-skills/index.json
```

The skill file tells an agent how to navigate the site and how to help a user with a task. See [Guidance for agents that act for users](<#guidance-for-agents-that-act-for-users>).

## Guidance for agents that act for users

When an agent helps a person set something up or fix a problem, it should:

1. **Establish the context**: who the user is, whether the device is managed by VBC IT or personal, the operating system, and whether the task concerns CBE.next or legacy CBE.
2. **Inspect the current state** with read-only commands before changing anything, for example `ssh-add -l`, `squeue --me`, or `quota -s`.
3. **Choose the applicable guide** by its description, audience, and status, and prefer current pages over legacy ones.
4. **Stay within the user's authority.** The user signs in, approves MFA, and enters passwords. The agent never asks for credentials, and asks before deleting, overwriting, or moving data.
5. **Verify the result** with the check the guide describes, and verify a transfer before its source is deleted.
6. **Report with evidence**: what was done, what the commands showed, and which pages were used, with their update dates.

Some CBE.next features are not available yet. Their pages say so in a "Not configured yet" note. An agent should report that a feature is unavailable and offer the documented alternative, not invent settings.

## What agents can find here

The documentation covers seven main areas:

- **Getting started** — accounts, MFA, Wi-Fi, VPN, and onboarding
- **Campus services** — email, Microsoft 365, printing, room booking, phones, hardware
- **Data services** — storage, quotas, archive, and data transfer
- **Research computing** — CBE.next HPC cluster, Slurm, software, OpenOnDemand, legacy CBE
- **Business administration** — SAP and SAGE DPW
- **Hosting and publishing** — webspace, virtual machines, hosted apps, build automation
- **Support** — IT Servicedesk, troubleshooting, and offboarding

## Specifications and standards

This site follows several emerging standards for agent-readable web content:

| Standard | Purpose | Reference |
| --- | --- | --- |
| llms.txt | Curated page index for LLMs | [llmstxt.org](<https://llmstxt.org/>) |
| Content Signals | Declare AI usage permissions in robots.txt | [contentsignals.org](<https://contentsignals.org/>) |
| Agent-readiness | Discovery signals for AI agents | [specification.website](<https://specification.website/spec/agent-readiness/>) |
| Agent Skills | Teach agents to use a site | [specification.website](<https://specification.website/spec/agent-readiness/agent-skills-discovery/>) |
| MCP | Connect agents to external tools and data | [modelcontextprotocol.io](<https://modelcontextprotocol.io/>) |
