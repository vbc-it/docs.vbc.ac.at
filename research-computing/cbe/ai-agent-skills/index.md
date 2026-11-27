---
title: Use AI assistants with CBE.next
description: Use, check, or install the CLIP-HPC agent plugins that teach Claude Code, Codex, and OpenCode how to work on CBE.next and the Vienna Tier-2.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ai-agent-skills/index.md
last_updated: '2026-10-30'
section: Research computing
audience:
- hpc-users
tags:
- installation
- configuration
- compute
- hpc
status: current
---

# Use AI assistants with CBE.next

The [CLIP-HPC skills](<https://github.com/CLIP-HPC/skills>) are agent skills for CBE.next. With them, an AI assistant can help you write Slurm job scripts, find software, move data, diagnose failed jobs, and migrate work from legacy CBE. The skills follow this documentation.

The skills work in Claude Code and Codex. OpenCode can also load them, but the skill maintainers do not test it.

## Available plugins

The skills come in two plugins:

| Plugin | For |
| --- | --- |
| `cbe` | Everyone who uses CBE.next: connecting, Slurm jobs and GPUs, software, data, performance, failed jobs, support tickets, and the migration from legacy CBE. |
| `grid` | The grid experiment groups (ALICE, CMS, and Belle II): grid certificates and proxies, experiment software, EOS and XRootD, and jobs on the [Vienna Tier-2](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/grid/index.md>). Install it together with `cbe`. |

Install whole plugins, not single skills, because the skills refer to each other. The skills in each plugin change between releases; the [skill list in the repository](<https://github.com/CLIP-HPC/skills#skills>) is always current.

The skills need no API key or extra server. To run commands on the cluster, the assistant uses your existing [SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) and a valid certificate.

## Where the plugins are already installed

You do not need to install the `cbe` plugin in these cases:

- **On the CBE.next login nodes.** Claude Code (`claude`) and Codex (`codex`) are installed centrally, and both have the `cbe` plugin enabled for every user. Sign in to your own Claude or OpenAI account the first time you start them.
- **On your own computer with a VBC Claude account.** If you use Claude through the VBC, the VBC installs and enables the `cbe` plugin for you in Claude Code.

The `grid` plugin is not preinstalled anywhere; install it yourself if you need it.

## Check whether the plugins are installed

To check, run:

```bash
claude plugin list
```

The output lists `cbe@clip-hpc` with the status **enabled**. Scope **managed** means the plugin was installed for you, on the login nodes or through your VBC account:

```console
Installed plugins:

  ❯ cbe@clip-hpc
    Scope: managed
    Status: ✔ enabled
```

In Codex, run `codex plugin list` and look for `cbe@clip-hpc` with the status **installed, enabled**.

The output also shows the plugin version. If the plugin is not listed, install it as described below.

## Install the plugins yourself

Install the plugins yourself on your own computer if you use Claude Code with another account, such as an ÖAW account, or if you use Codex or OpenCode there. Install the `grid` plugin yourself wherever you need it, including on the login nodes.

### Claude Code

1. Add the CLIP-HPC marketplace and install the plugins:

   ```bash
   claude plugin marketplace add CLIP-HPC/skills
   claude plugin install cbe@clip-hpc
   claude plugin install grid@clip-hpc    # grid experiment groups only
   ```

   Inside a running Claude Code session, use `/plugin marketplace add CLIP-HPC/skills` and `/plugin install cbe@clip-hpc` instead.
2. Restart Claude Code.
3. Run `claude plugin list` to confirm that `cbe@clip-hpc` is enabled.

To get a newer version later, run:

```bash
claude plugin marketplace update clip-hpc
claude plugin update cbe@clip-hpc
claude plugin update grid@clip-hpc    # if installed
```

### Codex

1. Add the CLIP-HPC marketplace and install the plugins:

   ```bash
   codex plugin marketplace add CLIP-HPC/skills
   codex plugin add cbe@clip-hpc
   codex plugin add grid@clip-hpc    # grid experiment groups only
   ```
2. Run `codex plugin list` to confirm that `cbe@clip-hpc` is installed and enabled.

To get a newer version later, run:

```bash
codex plugin marketplace upgrade clip-hpc
codex plugin add cbe@clip-hpc
codex plugin add grid@clip-hpc    # if installed
```

### OpenCode

OpenCode does not install plugins from the CLIP-HPC marketplace. Instead, link the skill folders into your OpenCode skills directory. The helper script needs Python 3.10 or later.

1. Clone the repository to a place where it can stay:

   ```bash
   git clone https://github.com/CLIP-HPC/skills.git ~/clip-hpc-skills
   ```
2. Link the skills of the `cbe` plugin into your OpenCode skills directory:

   ```bash
   python3 ~/clip-hpc-skills/scripts/install-skills.py --plugin cbe --destination ~/.config/opencode/skills
   ```

   For the grid skills as well, add `--plugin grid`. Without `--plugin`, the script links the skills of all plugins.
3. Restart OpenCode.

The links point into the clone, so keep it at the same path. To update the skills, run `git -C ~/clip-hpc-skills pull`.

> [!NOTE]
>
> **Avoid duplicate skills**
>
> OpenCode also reads skills from `~/.claude/skills` and `~/.agents/skills`. If you have already linked the CLIP-HPC skills into one of these directories, do not link them again.

## Use the skills

Ask for help with a CBE.next task, and the assistant loads the matching skill. For example:

```text
Adapt this sbatch script for CBE.next and request one MIG GPU slice.
```

You can also call a skill directly:

- In Claude Code, type `/cbe:cbe-next`, `/grid:grid-identity`, or another skill name.
- In Codex, type `$` or `/skills` and select a skill.

> [!WARNING]
>
> **Review commands before you run them**
>
> The assistant can make mistakes. Check job scripts and commands before you submit them, especially commands that delete or move data.

## Related

- [CBE.next quick start](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/quick-start/index.md>)
- [Troubleshoot CBE.next and get support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>)
- [Migrate from legacy CBE to CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/migrate-from-cbe/index.md>)
- [Agent access to this documentation](<https://vbc-it.github.io/docs.vbc.ac.at/agent-access/index.md>)
