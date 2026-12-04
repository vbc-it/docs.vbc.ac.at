---
title: Troubleshoot CBE.next and get support
description: Diagnose common CBE.next access, scheduling, software, and storage problems and prepare a useful support request.
canonical_url: https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/
markdown_url: https://docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md
last_updated: '2026-12-02'
section: Research computing
audience:
- hpc-users
tags:
- troubleshooting
- support
- compute
- hpc
status: current
---

# Troubleshoot CBE.next and get support

Use the checks below before contacting support. Preserve exact error messages and job IDs.

## SSH access fails

1. Renew the 16-hour certificate: `step ssh login vbc-cbe`, or on a personal or unmanaged device `step ssh login --provisioner=VBC_user vbc-cbe`.
2. Check that `ssh-add -l` lists the `vbc-cbe` credential.
3. Run the command you normally connect with and add `-v`, for example `ssh -v cbe.next`. Keep the last lines of the output for support.

Then look up what you see:

| Symptom | Cause | What to do |
| --- | --- | --- |
| `Could not resolve hostname cbe.next` | The device has no CBE.next SSH configuration. | Managed device: install the [VBC SSH Certificates package](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#managed-device>). Personal or unmanaged device: add the [SSH configuration](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#add-the-cbenext-ssh-configuration>). |
| `Could not resolve hostname cbenext.vbc.ac.at` on a managed device | You are outside the campus network. The login node's name only resolves inside it. | Connect through the jump host with `ssh -P vbc-jump-ext cbe.next`. |
| `Permission denied (publickey)` | Wrong user name, an expired certificate, or no CBE.next access yet. | In the `-v` output, the line `Authenticating to <host>:22 as '<name>'` shows the user name for each host. If it is not your VBC user name, add the `User` entry from [Access CBE.next with SSH](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>). Otherwise renew the certificate (step 1) or check your [account](<https://docs.vbc.ac.at/research-computing/cbe/quick-start/index.md#account>). |
| `step ssh login` does not end with `✔ SSH Agent: yes`, or `ssh-add -l` cannot connect to the agent. | The SSH agent is not running. | See [`ssh-agent` is not running](<https://docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md#ssh-agent-is-not-running>). |
| The connection hangs after several failed attempts. | The jump host blocks your address for a while. | Stop retrying. See [Connection hangs or times out through a jump host](<https://docs.vbc.ac.at/research-computing/ssh-troubleshooting/index.md#connection-hangs-or-times-out-through-a-jump-host>). |
| SSH asks you to accept a host key. | A configuration mismatch or an untrusted path. | **Do not accept it.** Ask in the CBE.next MS Teams channel. |
| Claude Science shows CBE.next as connected under **Customize** \> **Compute**, but a session times out. | Claude Science does not read the SSH configuration the way OpenSSH does. | See [The session times out](<https://docs.vbc.ac.at/research-computing/cbe/claude-science/index.md#the-session-times-out>). |

### Windows with WSL

A WSL terminal counts as a personal or unmanaged device, also on a managed Windows computer. Set it up inside WSL as described in [Personal or unmanaged device](<https://docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#personal-or-unmanaged-device>), and start an agent there: a certificate in the Windows agent is not visible inside WSL. Or connect from PowerShell or Windows Terminal instead, where the managed configuration applies.

## A job remains pending

```bash
squeue -j <job-id> -o "%.18i %.9T %.30R"
scontrol show job <job-id>
```

The reason in the last column tells you what the job waits for. [Submit and manage Slurm jobs](<https://docs.vbc.ac.at/research-computing/cbe/slurm-jobs/index.md#understand-why-a-job-is-pending>) explains each reason and the commands to inspect it. Do not repeatedly resubmit identical jobs.

## A job fails

Check the output and error files, then inspect accounting data:

```bash
sacct -j <job-id> --format=JobID,State,ExitCode,Elapsed,AllocCPUS,MaxRSS
```

Confirm input paths, module versions, executable, memory request, and time limit. Reproduce the problem with a small input when possible.

For a combined view of a job, run `jobinfo <job-id>`. To find out whether you requested too much or too little, run `jobeff <job-id>` and compare used CPU and memory with your request. Files that a job writes to `/dev/shm` count against its memory request, so move large temporary files to `/tmp` (`$TMPDIR`).

### Graphical applications

Do not run graphical applications with X11 forwarding in batch jobs. Use [OpenOnDemand](<https://docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md>) instead: the Remote Desktop for graphical applications, or Jupyter, RStudio Server, and VS Code in the browser.

## Inspect a running job on its node

If a job runs much longer than expected, seems to hang, or uses unexpected resources, look at it on the compute node while it runs. You can connect with SSH to a compute node only while you have a job running on it. Slurm adds your SSH session to that job, so the session counts against the job's resources.

### Connect to the node

Find the node that runs your job, then connect from the login node:

```bash
squeue -j <job-id> -o "%N"
ssh <node-name>
```

For a job that runs on several nodes, `scontrol show hostnames <node-list>` prints the individual node names. Alternatively, open a shell inside the job's allocation:

```bash
srun --jobid=<job-id> --overlap --pty bash
```

Keep the session short and light, because it can count against the resources of your job. Log out when you are done.

### Find the processes of your job

Several jobs, from you and from other users, can run on the same node at the same time. Do not identify your job's processes by name or by their position in `top`.

On the node, ask Slurm for the process IDs of your job:

```bash
SLURMD_NODENAME=$(hostname -s) scontrol listpids <job-id>
```

Set `SLURMD_NODENAME` as shown. The compute nodes' host names are longer than their Slurm node names, and without the variable `scontrol listpids` reports `JobId=<job-id> does not exist on node (null)`.

The output lists each process with its job step, for example `batch` for the batch script and `0` for the first `srun` step. Use these process IDs for all further checks. To list only one step, add the step ID, for example `<job-id>.0`. Processes in the step `extern` belong to your SSH sessions on the node.

#### Use the job's cgroup

Slurm also places every job in its own control group (cgroup), which isolates its CPUs and memory. The cgroup is an alternative way to check that a process belongs to your job, and it reports the job's memory and CPU use.

Check which cgroup a process belongs to:

```bash
cat /proc/<pid>/cgroup
```

The output is one line, for example:

```text
0::/system.slice/slurmstepd.scope/s4BNM63YQ8WD00/step_batch/user/task_0
```

The directory after `slurmstepd.scope/`, here `s4BNM63YQ8WD00`, is the job's cgroup. Its name is an internal identifier, not the job ID, so take it from a process that `scontrol listpids` lists for your job. Two processes belong to the same job if their paths match up to `/step_`. Below the job, the cgroup has one subdirectory per job step, for example `step_batch` for the batch script, `step_0` for the first `srun` step, and `step_extern` for SSH sessions.

Get the job's cgroup directory, which you need for the memory and CPU checks below, from one of its process IDs:

```bash
jobdir=/sys/fs/cgroup$(cut -d: -f3 /proc/<pid>/cgroup | sed 's#/step_.*##')
echo "$jobdir"
```

### Check how the job uses its resources

Show CPU, memory, and state of the job's processes, and take three samples of their threads:

```bash
ps -o pid,stat,pcpu,pmem,rss,nlwp,etime,args -p <pid>,<pid>
top -b -n 3 -d 5 -H -p <pid>
```

Read the memory use, the memory limit, and out-of-memory events from the job's cgroup directory:

```bash
cat "$jobdir"/memory.current
cat "$jobdir"/memory.max
cat "$jobdir"/memory.events
cat "$jobdir"/cpuset.cpus.effective
```

For GPU jobs, list the processes that use a GPU and compare their process IDs with the output of `scontrol listpids`:

```bash
nvidia-smi --query-compute-apps=pid,used_memory --format=csv
```

The following table lists common observations and what they usually mean:

| Observation | Usual meaning |
| --- | --- |
| Fewer busy threads than allocated CPUs | The program uses fewer threads than requested, or has a serial bottleneck. |
| More running threads than CPUs in `cpuset.cpus.effective` | The program starts more threads than you requested CPUs. |
| `memory.current` close to `memory.max`, or a rising `oom_kill` count in `memory.events` | The job is about to run out of memory. |
| Processes in state `D` for a long time | The program waits for storage or network I/O. |
| Low CPU use and no I/O | The program waits for a lock, a network service, or a license server, or it is deadlocked. |
| GPU memory in use but low GPU utilization | Input loading or CPU work cannot keep the GPU busy. |

> [!WARNING]
>
> **Observe, do not interfere**
>
> Do not send signals to the job's processes, change their priority, or attach debuggers or tracers such as `gdb`, `strace`, or `perf` unless you accept that the job can slow down, stop, or crash. Never act on processes outside your job's cgroup.

## Software is missing or behaves differently

```bash
module purge
module spider <software-name>
module load <software-name>/<version>
module list
```

Record the complete module list. Do not reuse legacy `/software` paths or assume a legacy module name exists on CBE.next. See [Use software on CBE.next](<https://docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>).

## Storage or transfer fails

Check that the destination exists, is writable, and has enough capacity. Record the path and operation, exact error, job ID, approximate data size and file count, and whether a small test file succeeds. Do not send sensitive data or credentials.

## Contact support

Use the CBE.next MS Teams channel for current operational guidance, or open an [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>). ÖAW users can also write to [contact@clip.science](<mailto:contact@clip.science>).

Include what you expected and what happened, date and time, job ID, commands, concise log excerpts, module versions, and affected paths without confidential file contents. Never include a password, private key, SSH certificate, access token, or complete sensitive dataset.
