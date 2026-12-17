---
title: Scripts and build machines
description: Run the command line from build scripts and continuous integration on Windows and Linux — a nightly job file, build steps that stop on errors, regression checks against approved maps, schedules, and a server kept warm.
sidebar_position: 3
---

A build machine runs `sstmf` the way a person does, and reads its exit code to know whether to go on. These recipes show the pieces: a job file for the work, a script around it that stops on failure, reports a build server reads, and a schedule. How exit codes, standard output and `--json` work is under [Command line](../../reference/command-line.md#output).

A machine with no one signed in to Steam runs on a studio licence (see [Studio licences](../../reference/studio-pipeline.md#studio-licences)); `sstmf licence` on it says which one it found.

## A nightly build in one job file {#nightly-job-file}

`nightly.json`, beside the project:

```json
{
  "jobs": [
    ["check", "Rocks.sstmfproj", "--evaluate", "--report", "reports/check.xml"],
    ["bake", "Rocks.sstmfproj"],
    ["export", "Rocks.sstmfproj", "--engine", "unreal", "--out", "maps", "--manifest", "maps/manifest.json", "--skip-unchanged"],
    ["contact-sheet", "Rocks.sstmfproj", "--out", "reports/review.png"]
  ]
}
```

```sh
sstmf jobs nightly.json --log reports/nightly.log
```

The check fails the build on a missing file or a material that will not evaluate; the bake makes any Model Bake maps that are out of date, for the export after it, without saving them into the project; the export writes only what changed since last night; the contact sheet is a picture for the morning. Every job runs even when one fails, and the run's exit code is the worst of theirs — or add `--stop-on-error` to stop at the first.

## A build step on Windows {#windows-build-step}

`build-maps.ps1`:

```powershell
# Stop the build when a command fails: sstmf says so in its exit code, not as a PowerShell error.
function Invoke-Sstmf {
    sstmf @args
    if ($LASTEXITCODE -ne 0) {
        Write-Error "sstmf $($args[0]) ended with exit code $LASTEXITCODE"
        exit $LASTEXITCODE
    }
}

Invoke-Sstmf check Rocks.sstmfproj --evaluate --report reports/check.xml --quiet
Invoke-Sstmf export Rocks.sstmfproj --engine unreal --resolution 2048 --out maps --quiet
Invoke-Sstmf compare approved maps --mean 0.002 --percentile 99.9:0.02 --diff reports/diffs --report reports/compare.xml
```

`sstmf` is a program, not a PowerShell command, so `$ErrorActionPreference` does not stop the script when it fails: test `$LASTEXITCODE` after each run, as `Invoke-Sstmf` does. From Command Prompt, the same test is `if errorlevel 1 exit /b %errorlevel%`.

## A build step on Linux {#linux-build-step}

`build-maps.sh`:

```bash
#!/bin/sh
set -e   # stop at the first command that fails: a non-zero exit code

sstmf check Rocks.sstmfproj --evaluate --report reports/check.xml --quiet
sstmf export Rocks.sstmfproj --engine unreal --resolution 2048 --out maps --quiet
sstmf compare approved maps --mean 0.002 --percentile 99.9:0.02 --diff reports/diffs --report reports/compare.xml
```

A Linux build machine needs a GPU with a Vulkan driver, and no display (see [A Linux node](../../reference/studio-pipeline.md#render-nodes)). To go on after a failure and decide later, keep the code: `sstmf check Rocks.sstmfproj || status=$?`.

## Failing a build on a regression {#regression-gate}

Keep a folder of approved maps beside the project. Each build exports afresh and holds the new maps against them:

```sh
sstmf export Rocks.sstmfproj --engine unreal --out maps
sstmf compare approved maps --mean 0.002 --percentile 99.9:0.02 --diff reports/diffs --scale 10 --report reports/compare.xml
```

`compare` exits 1 when any map is past its tolerances, or is in one folder only, and writes a brightened difference image of each such map into `reports/diffs`. Both `check` and `compare` write JUnit XML reports with `--report`, which continuous integration servers show as test results: a failed map is a failed test, named after its file. When a change is meant, copy the new maps over the approved ones.

What a pixel's difference means, and the tolerances, are under [compare](../../reference/commands/check-and-compare.md#compare). `sstmf diff approved/Rocks.sstmfproj Rocks.sstmfproj` says what changed in the project itself.

## Running it on a schedule {#on-a-schedule}

On Windows, a task that runs the nightly job file at two in the morning, from Command Prompt or PowerShell (put your own folders in):

```bat
schtasks /Create /SC DAILY /ST 02:00 /TN "Nightly maps" /TR "\"<application folder>\sstmf.cmd\" jobs \"D:\Projects\Rocks\nightly.json\" --log \"D:\Projects\Rocks\nightly.log\""
```

On Linux, a line in your crontab (`crontab -e`):

```text
0 2 * * * "<application folder>/sstmf" jobs /home/me/projects/rocks/nightly.json --log /home/me/projects/rocks/nightly.log
```

Folders a command writes into are made as needed. Paths in a job file are read from its own folder, so the schedule does not need to start in the project's folder. A scheduled run on a machine where Steam is not running ends with exit code 6: give it a studio licence, or schedule it only while you are signed in. `--log` keeps what it said, as nobody sees the terminal.

## Many commands from a script, kept warm {#kept-warm}

Each `sstmf` command starts the application and its GPU. A script sending hundreds — a tool exporting one asset at a time as artists submit them — keeps a server running instead, and each command starts at once:

```sh
sstmf serve --listen assets
```

```bash
# bash, in another terminal or another program
for seed in $(seq 1 100); do
    sstmf export Rocks.sstmfproj --set "Seed=$seed" --out "rocks/$seed" --server assets --quiet || exit $?
done
```

From Python, the client shipped with the application starts a server of its own and reads each result as data:

```python
import sstmf

app = sstmf.App()
with app.serve() as server:
    for seed in range(1, 101):
        result = server.run("export", "Rocks.sstmfproj", "--set", f"Seed={seed}", "--out", f"rocks/{seed}").check()
        print(seed, sum(len(m["files"]) for m in result.data["materials"]), "files")
```

See [The server](../../reference/studio-pipeline.md#the-server) and [Python](../../reference/studio-pipeline.md#python).
