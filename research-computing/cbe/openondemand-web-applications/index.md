---
title: OpenOnDemand web applications
description: Access CBE.next web applications, shell sessions, and filesystem tools through OpenOnDemand.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md
last_updated: '2026-11-11'
section: Research computing
audience:
- hpc-users
tags:
- access
- compute
- hpc
- web
status: current
---

# OpenOnDemand web applications

OpenOnDemand replaces JupyterHub and the other web-based applications of the legacy CBE cluster. It also provides web-based shell and filesystem access.

Upstream documentation (external): [Open OnDemand](<https://osc.github.io/ood-documentation/latest/>), [JupyterLab](<https://jupyterlab.readthedocs.io/en/latest/>), [RStudio](<https://docs.posit.co/ide/user/>), [code-server](<https://coder.com/docs/code-server>), [Bonsai](<https://github.com/dhdegroot/Bonsai-data-representation>).

Open [OpenOnDemand for CBE.next](<https://ood.cbenext.vbc.ac.at/>) in your browser to access available applications.

## Choose OpenOnDemand or SSH

Use OpenOnDemand for browser-based file access, a shell, notebooks, RStudio, VS Code, and a remote desktop in the browser. Use [SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md>) for scripted command-line work, file-transfer tools, and terminal workflows that do not need a browser.

## Available applications

| Application | Use it for |
| --- | --- |
| Jupyter | JupyterLab or classic Jupyter Notebook with Python |
| RStudio Server | R development in the RStudio IDE |
| code-server | VS Code in the browser for editing and running code on the cluster |
| Remote Desktop | A Linux desktop in the browser for graphical applications |
| ABA | The AI Bioinformatics Agent, for enrolled lab groups only |
| Bonsai-scout | Browsing Bonsai tree reconstructions of single-cell data |

### Jupyter

The form asks for:

- **Jupyter version:** the Jupyter module from the software stack.
- **Mode:** JupyterLab (default) or Jupyter Notebook.
- **Extra Jupyter arguments:** optional command-line arguments for the Jupyter server.
- **Root Directory:** the project directory where Jupyter starts. It defaults to your home directory.
- **Partition:** `c` for CPU, `g` for GPU, or `m` for high memory; see [partitions](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#partitions-time-limits-and-qos>).
- **Number of hours** and **Number of cores:** the runtime and CPU count of the Slurm job.
- **Resources:** `None` for no GPU, `Any gpu`, or one [GPU type](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/gpu-jobs/index.md#gpu-types>), such as `nvidia_b200` for a whole B200 or `nvidia_b200_1g.23gb` for a B200 MIG slice (23 GB). Each entry shows the largest count per node and the partitions that have it. `Any gpu` takes whichever GPU is free first, which can be a MIG slice. Set **Resource count** to the number of devices.
- **Node name:** optional; leave it empty so Slurm picks the next available node.

[![Resource fields of the Jupyter launch form: partition, hours, cores, resources, resource count, and node name, and a Launch button](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-jupyter-form-resources.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-jupyter-form.png>)

The resource fields of the Jupyter launch form with their default values. Select the image to see the full form.

### RStudio Server

The form asks for the RStudio Server module, the partition (`c` for CPU or `g` for GPU), optional extra modules to load, the number of cores, memory, and runtime.

### code-server

The form asks for the partition, runtime, code-server module, number of cores, and memory.

### Remote Desktop

Use the remote desktop for graphical applications that have no web interface, for example image viewers or visualization tools. The desktop runs as a Slurm job on a compute node, and you work with it in a browser tab. It replaces XPRA from legacy CBE.

### ABA

ABA, the AI Bioinformatics Agent, is a web application that runs on a compute node. Only lab groups enrolled for ABA can use it; the **Lab** field lists your enrolled groups. If your group is missing, ask the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>). The form asks for the lab, the instance size (cores and memory), and the time limit. After the session starts, connect your own Anthropic subscription or API key in the application under **Settings** \> **Agent**.

The session keeps its cores and memory until the time limit, even when you are not connected, and has no idle timeout. Delete the session when you are done.

### Bonsai-scout

Bonsai-scout shows a tree reconstructed with Bonsai and lets you explore it interactively. The form asks for the runtime, the number of cores, and the Bonsai results folder. You can also select optional cell annotations, such as cell types, and a cell-to-cellstate map for trees reconstructed from cellstates output. The session always gets 16 GB of memory; 4 cores suit most trees.

## Start an application

After you sign in, the dashboard shows the available applications as tiles:

[![OpenOnDemand dashboard with six application tiles: Remote Desktop, Jupyter Notebook, RStudio, Code Server, ABA, and Bonsai-scout](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-dashboard.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-dashboard.png>)

The OpenOnDemand dashboard with the available applications

1. Sign in to OpenOnDemand with your CBE.next-enabled account.
2. Choose an application from the portal.
3. Select resources suitable for the workload, such as runtime, CPU, memory, and accelerator requirements.
4. Submit the session and wait for Slurm to allocate resources.
5. Open the application only after the session card shows **Running** and a **Connect** button.
6. Save required results to persistent storage and end the session when finished.

[![Running Jupyter session card showing the job ID, host, creation time, remaining time, session ID, a Delete button, and a Connect to Jupyter button](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-jupyter-session.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-jupyter-session.png>)

A running Jupyter session in My Interactive Sessions

Available applications and resource choices can change. Use the values presented by the portal rather than settings copied from legacy JupyterHub, RStudio, or XPRA pages.

> [!NOTE]
>
> **Email notifications are not available**
>
> The email option on some forms has no effect, because CBE.next sends no email. Watch the session card in the portal instead.

OpenOnDemand submits every session to the [interactive QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>) and, on partitions `c` and `g`, to the [interactive reservation](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-reservation>). Sessions start quickly because the QOS has the highest priority on the cluster, but together with your `salloc` sessions you can run at most 5 sessions, 48 CPUs, 2 GPUs, and 1,000 GB memory at a time, each for up to 12 hours. Sessions on the partition `m` need at least 128 GB memory; see [Submission rules](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#submission-rules>).

> [!WARNING]
>
> **Interactive sessions consume cluster resources**
>
> Close finished applications and delete their sessions. Closing only the browser tab might leave a Slurm job running.

## Files and working directories

The file browser and applications can expose only storage available to the CBE.next environment and your account. Choose a working directory according to [CBE.next storage guidance](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/storage-and-data/index.md>); do not treat temporary storage as the only copy of important data.

## Add a custom Jupyter kernel

A *kernel* is the interpreter that runs the code in a notebook. To use your own Python packages in Jupyter, create a virtual environment with `uv`, install `ipykernel`, and register the environment as a kernel. Run these commands in an SSH session or in the OpenOnDemand shell.

1. Create and activate the environment:

   ```bash
   uv venv ~/venvs/my-analysis
   source ~/venvs/my-analysis/bin/activate
   ```
2. Install `ipykernel` and the packages you need:

   ```bash
   uv pip install ipykernel numpy pandas
   ```
3. Register the environment as a kernel:

   ```bash
   python -m ipykernel install --user --name my-analysis --display-name "Python (my-analysis)"
   ```
4. Start a new Jupyter session. The kernel *Python (my-analysis)* appears in the launcher and the kernel menu.

The command writes the kernel specification to `~/.local/share/jupyter/kernels/my-analysis/`. To remove the kernel, delete that directory. See the [upstream IPython kernel documentation](<https://ipython.readthedocs.io/en/latest/install/kernel_install.html#kernels-for-different-environments>) for details.

Keep the virtual environment in your home or group directory. Files on `/scratch` are deleted after 28 days and would break the kernel.

### Use a conda environment as a kernel

Install `ipykernel` into the [conda environment](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md#conda-environments>) and register it the same way:

```bash
conda install -n my-analysis ipykernel
conda run -n my-analysis python -m ipykernel install --user --name my-analysis --display-name "Python (my-analysis)"
```

### Use a container as a kernel

To run a notebook inside a container, create a kernel specification that starts the kernel with Apptainer. Create `~/.local/share/jupyter/kernels/my-container/kernel.json`:

```json
{
  "display_name": "Python (my-container)",
  "language": "python",
  "argv": [
    "apptainer", "exec", "/path/to/image.sif",
    "python", "-m", "ipykernel_launcher", "-f", "{connection_file}"
  ]
}
```

The image must contain `ipykernel`. Add `--nv` after `exec` for GPU sessions. See [Containers](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>).

## Develop your own applications

You can build your own interactive applications for OpenOnDemand, for example for a web-based tool that the portal does not offer yet. An interactive application is a directory with a few files:

| File | Purpose |
| --- | --- |
| `manifest.yml` | Name, description, and category shown in the portal. |
| `form.yml` or `form.yml.erb` | The form fields, such as cores, memory, and runtime. |
| `submit.yml.erb` | How the form values become Slurm options. |
| `template/script.sh.erb` | The script that starts the application inside the Slurm job. |
| `view.html.erb` | The button that connects your browser to the running application. |

### Start with a sandbox application

App development is enabled for every CBE.next account. You do not need to request it.

1. Create the directory for your applications, one subdirectory per application. Start from a working example instead of an empty directory:

   ```bash
   mkdir -p ~/ondemand/dev
   cd ~/ondemand/dev
   git clone https://github.com/OSC/bc_example_jupyter.git my-app
   ```
2. Adapt `my-app/form.yml` to CBE.next, because the example does not work as cloned. Set `cluster` to `cbe` and `modules` to `JupyterNotebook`; the example loads a `python` module, which does not exist on CBE.next. Remove `bc_num_slots` and `bc_email_on_started` from the `form:` list: with Slurm, `bc_num_slots` sets the number of nodes, not cores, and CBE.next sends no email. The changed lines look like this:

   ```yaml
   cluster: "cbe"
   attributes:
     modules: "JupyterNotebook"
     extra_jupyter_args: ""
   form:
     - modules
     - extra_jupyter_args
     - bc_account
     - bc_queue
     - bc_num_hours
   ```

   For a complete CBE.next application to compare with, see the source of the portal's own [Jupyter application](<https://github.com/CLIP-HPC/bc_osc_jupyter/tree/cbe>) (branch `cbe`).
3. Reload the portal. The **Develop** menu appears in the top bar as soon as `~/ondemand/dev` exists. It shows only a `</>` icon, without a label. Open **Develop** \> **My Sandbox Apps (Development)** and launch your application.

   [![Open Develop menu, shown as a code icon in the top bar, with the items Restart Web Server, Developer Documentation, and My Sandbox Apps (Development)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-develop-menu.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/assets/openondemand/ood-develop-menu.png>)

   The Develop menu in the top bar of the portal
4. Change the files, then reload the form to test the change. If you add a new application directory or change `manifest.yml` and the portal does not show it, select **Develop** \> **Restart Web Server**. The portal caches the list of applications for up to 6 hours.

Every launch submits a real Slurm job, so test with small resource requests. Sandbox sessions run in the same [interactive QOS](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/cluster-resources/index.md#interactive-qos>) as the built-in applications and count towards the same limits.

To tell your sessions apart in job accounting, set a job name and a `--wckey` in `submit.yml.erb`, as the built-in applications do:

```yaml
script:
  job_name: "ood-my-app"
  native:
    - "--wckey=ood_my-app"
```

Sandbox applications are visible only to you.

### Share an application with others

To offer an application to all CBE.next users, keep it in a Git repository and send the link to the [HPC Servicedesk](<https://vbc.atlassian.net/servicedesk/customer/portal/5/group/6>). IT reviews the application and installs it in the portal for everyone.

### Upstream documentation

The OpenOnDemand documentation covers every file and option in detail:

- [Enabling app development](<https://osc.github.io/ood-documentation/latest/how-tos/app-development/enabling-development-mode.html>) (external)
- [Interactive apps](<https://osc.github.io/ood-documentation/latest/how-tos/app-development/interactive.html>): reference for the form, submit, template, and view files (external)
- [Tutorial: interactive apps](<https://osc.github.io/ood-documentation/latest/tutorials/tutorials-interactive-apps.html>): build a Jupyter application step by step (external)

## A session does not start

- Check whether the session is queued and note the Slurm job ID.
- Review the session log shown by OpenOnDemand.
- Try a smaller resource request when that still satisfies the application.
- Confirm that the selected working directory exists and is writable.
- End failed sessions before retrying.

If the log does not explain the problem, follow [CBE.next troubleshooting and support](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/troubleshooting-and-support/index.md>).
