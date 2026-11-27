---
title: Use the Slurm REST API on CBE.next
description: Query and submit CBE.next Slurm jobs over HTTPS with the Slurm REST API (slurmrestd) and a token from scontrol token.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-rest-api/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-rest-api/index.md
last_updated: '2026-11-10'
section: Research computing
audience:
- hpc-users
tags:
- workflow
- compute
- hpc
status: current
---

# Use the Slurm REST API on CBE.next

The Slurm REST API lets scripts, web applications, and workflow tools talk to the CBE.next scheduler over HTTPS instead of running `sbatch`, `squeue`, or `sacct` on a login node. Use it when a program on your computer or a VBC server needs to check or submit jobs automatically. For everyday work on the cluster, the Slurm commands in [Submit and manage Slurm jobs](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md>) are simpler.

Upstream documentation (external): [slurmrestd](<https://slurm.schedmd.com/slurmrestd.html>), [Slurm REST API reference](<https://slurm.schedmd.com/rest_api.html>), [Slurm JSON Web Token authentication](<https://slurm.schedmd.com/jwt.html>).

## Access URL

| Item | Value |
| --- | --- |
| Base URL | `https://api.cbe.vbc.ac.at` |
| Network | VBC network only; from elsewhere, connect to the [VPN](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>) first. The CBE.next login and compute nodes cannot reach this URL. |
| Authentication | A token from `scontrol token` in the `X-SLURM-USER-TOKEN` header |
| API paths | `/slurm/<version>/` for the scheduler, `/slurmdb/<version>/` for accounting |
| API versions | `v0.0.42` to `v0.0.45` (Slurm 26.05) |

Every request runs as the user the token belongs to, and the same [submit rules](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md>) apply as for `sbatch`.

## Get a token

Create a token on a CBE.next login node. Any CBE.next user can create a token for their own account:

```bash
scontrol token lifespan=3600
```

```console
SLURM_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

`lifespan` is the validity in seconds. Without it, the token is valid for 30 minutes. Request a new token when it expires; a script can do this over SSH.

To use the token on your computer, copy it into an environment variable there. This command runs `scontrol token` on the login node and keeps only the token:

```bash
export SLURM_JWT=$(ssh cbe.next scontrol token lifespan=3600 | sed -n 's/^SLURM_JWT=//p')
```

The command uses the `cbe.next` SSH configuration from [Connect to CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>).

> [!WARNING]
>
> **Keep tokens secret**
>
> Anyone who has your token can submit and cancel jobs as you until the token expires. Do not put tokens in scripts, notebooks, or Git repositories, and do not request longer lifespans than you need. Read the token from an environment variable instead.

## Check the API version

The API path contains a version. Each Slurm release supports a few versions, and older versions are removed when Slurm is upgraded. List the versions the CBE.next scheduler offers:

```bash
curl -s -H "X-SLURM-USER-TOKEN: $SLURM_JWT" \
  https://api.cbe.vbc.ac.at/openapi/v3 | jq -r '.paths | keys[]' | grep -o '/slurm/v[0-9.]*/' | sort -u
```

```console
/slurm/v0.0.42/
/slurm/v0.0.43/
/slurm/v0.0.44/
/slurm/v0.0.45/
```

Use the newest version and pin it in your own code, so that an upgrade does not change the response format without notice. Watch the [change notes](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/change-notes/index.md>) for Slurm upgrades.

## Examples

The examples set the URL and version once:

```bash
API=https://api.cbe.vbc.ac.at
V=v0.0.45
```

Check that the scheduler answers:

```bash
curl -s -H "X-SLURM-USER-TOKEN: $SLURM_JWT" "$API/slurm/$V/ping" | jq -c '.pings'
```

```console
[{"hostname":"cbe-control","responding":true,"latency":1039,"primary":true,"status":"No error"}]
```

`ping` answers even when the token is not valid. To check your token, list your jobs instead.

List your jobs. The API returns the jobs of all users, like `squeue`, so filter by your user name:

```bash
curl -s -H "X-SLURM-USER-TOKEN: $SLURM_JWT" "$API/slurm/$V/jobs" \
  | jq -r --arg u "<username>" '.jobs[] | select(.user_name == $u) | [.job_id, .name, .job_state[0]] | @tsv'
```

```console
1382101  my-analysis  RUNNING
1382102  my-analysis  PENDING
```

Submit a batch job. The script must start with `#!`, and `current_working_directory` must be a directory you can write to, for example your scratch directory:

```bash
curl -s -X POST "$API/slurm/$V/job/submit" \
  -H "X-SLURM-USER-TOKEN: $SLURM_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "job": {
      "name": "rest-test",
      "partition": "c",
      "time_limit": 10,
      "current_working_directory": "/scratch/users/<username>",
      "environment": ["PATH=/usr/bin:/bin"],
      "script": "#!/bin/bash\nhostname"
    }
  }' | jq -c '{job_id, errors}'
```

```console
{"job_id":1519865,"errors":[]}
```

The job runs with the `short` QOS of the partition, like an `sbatch` job without `--qos`. Its output goes to `slurm-<job-id>.out` in `current_working_directory`.

Cancel a job. An empty `errors` list means Slurm accepted the request:

```bash
curl -s -X DELETE -H "X-SLURM-USER-TOKEN: $SLURM_JWT" "$API/slurm/$V/job/<job-id>" | jq -c '.errors'
```

```console
[]
```

## Responses can be up to 5 minutes old

The API server keeps successful responses in a cache for up to 5 minutes, separately for each URL and token. A job you just submitted or cancelled can therefore look unchanged for a few minutes. The `X-Cache-Status` response header shows `HIT` when the answer came from the cache.

To get a fresh answer, for example when your script waits for a job to finish, send `Cache-Control: no-cache`:

```bash
curl -s -H "X-SLURM-USER-TOKEN: $SLURM_JWT" -H "Cache-Control: no-cache" \
  "$API/slurm/$V/job/<job-id>" | jq -r '.jobs[0].job_state[0]'
```

Do not poll faster than once a minute.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| `Authentication failure` (HTTP 401) | The `X-SLURM-USER-TOKEN` header is missing or empty. Check the header name and that `$SLURM_JWT` is set. |
| `Protocol authentication error` (HTTP 511) | The token is not valid or has expired. [Get a new token](<#get-a-token>). |
| HTTP 404 for every path of one version | The scheduler does not support that API version, for example after a Slurm upgrade. [Check the API version](<#check-the-api-version>). |
| `Could not resolve host` or a timeout | You are outside the VBC network or on a CBE.next node. Connect to the [VPN](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>), or use the Slurm commands on the cluster. |
| A job's state does not change | The response came from the cache. Send `Cache-Control: no-cache`. |

If a request still fails, open an [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>) request with the URL you called (without the token), the time, and the error message.
