---
title: Python and conda environments on CBE.next
description: Create Python environments with uv and conda environments with Miniforge on CBE.next, use them in jobs, and export and re-create them.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/python-and-conda/index.md
last_updated: '2026-10-23'
section: Research computing
audience:
- hpc-users
tags:
- software
- configuration
- hpc
status: current
---

# Python and conda environments on CBE.next

CBE.next provides `uv` for Python environments and a global Miniforge installation with conda. Use `uv` for projects that need only Python packages. For software with non-Python dependencies, such as R or bioinformatics tools, use conda or a [container](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/containers/index.md>). For environment modules, see [Use software on CBE.next](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/software-environment-eessi/index.md>).

Upstream documentation (external): [uv](<https://docs.astral.sh/uv/>), [conda](<https://docs.conda.io/projects/conda/en/latest/>), [Miniforge](<https://github.com/conda-forge/miniforge>), [mamba](<https://mamba.readthedocs.io/en/latest/>), [conda-forge](<https://conda-forge.org/docs/>), [Bioconda](<https://bioconda.github.io/>).

## Python environments with uv

Create and use a virtual environment:

```bash
uv venv ~/venvs/my-analysis
source ~/venvs/my-analysis/bin/activate
uv pip install numpy pandas
python -c "import numpy; print(numpy.__version__)"
```

Run a script with dependencies declared on the command line, without creating an environment manually:

```bash
uv run --with numpy python my_script.py
```

Create environments in your home or group directory, not on `/scratch`, because scratch files are deleted after 28 days. For a reproducible record, export your packages with `uv pip freeze > requirements.txt`. To use an environment as a Jupyter kernel, see [OpenOnDemand web applications](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/openondemand-web-applications/index.md#add-a-custom-jupyter-kernel>).

## Conda environments

A global Miniforge installation provides `conda` and `mamba`. The `CBE` module, which loads at sign-in, puts both on your `PATH`. Packages come from the [conda-forge](<https://conda-forge.org/>) (external) channel. The Anaconda `defaults` channel is not configured.

> [!CAUTION]
>
> **Do not use Anaconda, Miniconda, or the `defaults` channel**
>
> Packages from the Anaconda Repository, which conda calls the `defaults` channel, need a paid license for organizations with more than 200 employees or contractors, unless the organization qualifies under Anaconda's academic or non-profit and research policies. Miniconda downloads from this repository by default. Use without a required license can lead to license claims against your institute.
>
> - Do not install Anaconda or Miniconda. Use the Miniforge that CBE.next provides.
> - Do not add the `defaults`, `main`, `r`, `msys2`, or `anaconda` channels to your environments or your `~/.condarc`.
> - conda-forge and community channels such as Bioconda are not affected.
>
> Sources: Anaconda's [Terms of Service](<https://www.anaconda.com/legal/terms/terms-of-service>) (external), [Academic Policy](<https://www.anaconda.com/legal/terms/academic>) (external), [Non-Profit and Research Policy](<https://www.anaconda.com/legal/terms/non-profit-research>) (external), and the FAQ on the [Anaconda legal page](<https://www.anaconda.com/legal>) (external).

> [!WARNING]
>
> **Use `conda`, not `mamba`**
>
> `mamba create -n <name>` and `mamba install -n <name>` look for environments only in the shared installation and fail with `Permission denied` or `No prefix found`. `conda` creates environments in your home directory and uses the same fast solver as `mamba`.
>
> If you prefer `mamba`, give the full path of the environment with `-p`. `conda activate` still finds it by name:
>
> ```bash
> mamba create -p ~/.conda/envs/my-analysis python=3.12 numpy
> mamba install -p ~/.conda/envs/my-analysis pandas
> conda activate my-analysis
> ```

Conda environments are separate from environment modules. Do not load environment modules for tools that the active conda environment also provides, such as Python or R, because the first one on your `PATH` wins.

### Create and activate an environment

```bash
conda create -n my-analysis python=3.12 numpy pandas
eval "$(conda shell.bash hook)"
conda activate my-analysis
```

To install tools from [Bioconda](<https://bioconda.github.io/>) (external), add the channels when you create the environment:

```bash
conda create -n my-tools -c conda-forge -c bioconda samtools bcftools
```

Do not run `conda init`. It changes your `~/.bashrc` and activates the `base` environment at every sign-in, which can hide modules. Run `eval "$(conda shell.bash hook)"` in the shell or script where you need `conda activate`.

### Where environments are stored

- Environments go to `~/.conda/envs`, and downloaded packages to `~/.conda/pkgs`. Run `conda clean --all` to remove cached packages you no longer need.
- For an environment the whole group uses, create it in group storage and activate it by path:

  ```bash
  conda create -p /groups/<group>/envs/my-analysis python=3.12 numpy
  conda activate /groups/<group>/envs/my-analysis
  ```
- Do not create environments on `/scratch`, because scratch files are deleted after 28 days.

### Use an environment in a Slurm job

```bash
#!/usr/bin/env bash
#SBATCH --job-name=conda-example
#SBATCH --time=00:30:00
#SBATCH --cpus-per-task=2
#SBATCH --mem=4G

eval "$(conda shell.bash hook)"
conda activate my-analysis
python my_script.py
```

For a single command, `conda run -n my-analysis python my_script.py` works without activating the environment.

### Export and re-create an environment

An environment directory cannot be copied to another path or system, because conda writes its location into the installed files. Export a description of the environment instead, and create a new environment from it. Keep the exported file with your project.

Choose the export that fits your goal:

- **Portable environment file:** lists only the packages you asked for. Conda solves the versions again when you re-create it, so it also works on other systems and with newer package versions.

  ```bash
  conda export -n my-analysis --from-history --file environment.yml
  conda env create -n my-analysis -f environment.yml
  ```
- **Environment file with all versions:** lists every installed package with its version, but not the exact build. Use it to re-create the same versions on another Linux system.

  ```bash
  conda export -n my-analysis --no-builds --file environment.yml
  conda env create -n my-analysis -f environment.yml
  ```
- **Exact copy:** lists the download URL of every package. Conda installs exactly these files without solving again. It only works on the same platform (`linux-64`).

  ```bash
  conda export -n my-analysis --file explicit.txt
  conda create -n my-analysis --file explicit.txt
  ```

The environment files contain a `prefix:` line with the path of your environment. Delete it before you share a file with others.

On systems with an older conda that has no `conda export` command, such as legacy CBE, use these equivalents:

```bash
conda env export -n my-analysis --from-history > environment.yml
conda list -n my-analysis --explicit > explicit.txt
```

If an exported file lists the `defaults` channel, replace it with `conda-forge` before you create the environment on CBE.next. See the warning in [Conda environments](<#conda-environments>).
