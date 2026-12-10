---
title: Pack checks
description: Every check Wirefly makes before installing a pack, what each one asks of the pack, and how to run them while you write it.
---

Before it installs or updates a pack, **Manage palette** clones the repository and checks it. Each check
ends in one of four states:

- **✓ passed**
- **⚠ warning** — installable, but read it: something will not work as you may expect.
- **✗ failed** — not installable. The **Install** button stays off, and the line under it names the problem.
- **– skipped** — it needs something that failed before it (most checks need a valid manifest).

This page lists the checks in the order the preview shows them, with what makes each one fail and how to
fix it. In the preview, **How to fix it** under a check that failed or warned opens its section here.

## Check a pack while you write it

`wirefly pack check` runs the same checks, with the same code, as Manage palette, on the Wirefly version
and the system it runs on:

```bash
cd my-pack
wirefly pack check            # the working tree, as you would commit it
wirefly pack check --head     # the last commit only: what an install from git sees
wirefly pack check --json     # the whole preview, for scripts
```

By default it checks the files you would commit: the tracked files with their changes, and the new files
git does not ignore. Manage palette installs a commit, so run it with `--head` (or after committing) before
you push.

It prints every check, every problem of the node files (warnings too, such as a missing docstring), and
for what failed, the section of this page that explains it:

```text
Pack docker 0.1.0 — the working tree, uncommitted changes included
/home/ann/wirefly-docker · Wirefly 0.12.0

  ✓ Manifest wirefly-pack.toml
  ✓ Name "docker" is free
  ✓ Runs on this Wirefly
  ✓ Runs on Linux
  ✓ No symbolic links
  ✗ Node files (3 files, 10 nodes)
      docker_nodes.py: DockerLogs.Config: default of 'container' breaks its own rule — required
  ✓ Python package wirefly_docker
  ✓ Python dependencies (1)
      installed in the preview
  ✓ Widgets (1)
  ✓ Example flows (1)
  ✓ Test flows

Not installable: 1 check failed
Rules: https://wirefly.dev/nodes/pack-checks/#nodes
```

The exit code is `0` when the pack is installable (warnings allowed), `1` when a check failed, and `2` when
the folder could not be checked (not a folder, or `--head` outside a git repository). The dependencies are
installed for real, in a temporary folder, so the first run needs network and can take a minute.

In a pack's own development environment, where Wirefly is a dependency, run it with
`uv run wirefly pack check`.

### In continuous integration

Run it on every push, against the newest Wirefly release: a pack that a new Wirefly breaks shows up at
once, not when someone tries to install it. A GitHub Actions job, for a pack whose `pyproject.toml` takes
Wirefly from `../wirefly/backend`:

```yaml
- uses: actions/checkout@v4
  with: { path: pack }
- name: Newest Wirefly release
  run: echo "TAG=$(gh release view --repo wirefly-dev/wirefly --json tagName -q .tagName)" >> "$GITHUB_ENV"
  env: { GH_TOKEN: "${{ github.token }}" }
- uses: actions/checkout@v4
  with: { repository: wirefly-dev/wirefly, ref: "${{ env.TAG }}", path: wirefly }
- uses: astral-sh/setup-uv@v6
- run: uv run wirefly pack check --head
  working-directory: pack
```

The official packs run this job, then their tests.

## The checks

<a id="manifest"></a>

### Manifest wirefly-pack.toml

The repository has a [`wirefly-pack.toml`](/nodes/packs/#make-a-pack) at its root, and it is valid. Every
problem is listed, with its line for a TOML syntax error. It fails when:

- the file is missing, is a symbolic link, is not UTF-8 text, or is larger than 64 KiB;
- it is not valid TOML;
- a key is unknown (a typo is refused, not ignored) or a required key is missing: `[pack]` needs `name`,
  `version`, `description`, `license` and `wirefly`, and `[nodes]` needs `files`;
- a value breaks its rule:
  - `name`: lowercase letters, digits, `-` and `_`, starting with a letter, at most 64 characters;
  - `title` (at most 60 characters) and `description` (at most 200): one line, not empty;
  - `version`: a PEP 440 version, such as `1.2.0`;
  - `license`: an SPDX expression, such as `MIT` or `GPL-3.0-or-later`;
  - `homepage`: an `http://` or `https://` address;
  - `wirefly`: a version specifier, such as `>=0.11`;
  - `platforms`: at least one of `linux`, `macos`, `windows`, each once;
  - `[python].package`: lowercase letters, digits and `_`, starting with a letter, and not also a node file;
  - `[python].requires`: package names with versions only, each once (no `-r`, `-e`, options, URLs or paths);
  - `[nodes].files`: node files at the root, named like `my_node.py` (lowercase letters, digits and `_`),
    each once;
  - `[[system]]`: `binary` is a command name without a path; `library` is a library name as the linker
    knows it (`portaudio` for `libportaudio.so.2`), without `lib`, extension or path;
  - `[examples].flows` end with `.yaml`; paths stay inside the repository.

Without a valid manifest, the name, version, platform and node file checks are skipped.

<a id="name"></a>

### Name is free

The pack's `name` is its identity: its folder (`nodes/packs/<name>/`) and its widgets (`<name>/<widget>`).
It fails when:

- a pack of that name is already installed in the project (update that one, or remove it first);
- the name is `wirefly` (or `bluenode`, its former name), kept for Wirefly's own widgets;
- during an update, the name changed: remove the pack and install it again.

<a id="wirefly"></a>

### Runs on this Wirefly

The running Wirefly's version matches `wirefly` in the manifest. It fails on an older Wirefly: update
Wirefly, or loosen the specifier if the pack really runs there. Declare the lowest version that has what
the pack uses (a palette category of its own needs `>=0.11`, for instance).

<a id="platform"></a>

### Runs on this computer

The server's system (Linux, macOS or Windows) is in `platforms`. All three are assumed when the key is
left out.

<a id="links"></a>

### No symbolic links

No file of the repository is a symbolic link, anywhere: a link could make the server load or serve one of
its own files. Replace each link with the file itself.

<a id="package"></a>

### Python package

Shown when the manifest has `[python].package`. The package is a folder at the root of the repository,
with an `__init__.py`. It fails when:

- the folder or its `__init__.py` is missing, or the folder is a symbolic link;
- another root folder is a Python package too: a pack ships one package, the one it names (the root of
  the pack is put on Python's path, so any other package there would be importable as well);
- the name is already taken by an installed module (Wirefly's dependencies, another pack's package): rename
  it, for instance with a `wirefly_` prefix.

<a id="requires"></a>

### Python dependencies

Shown when the manifest lists `[python].requires`. The packages are installed in the preview, into a
temporary folder, the way the install will do it: as ready-made binaries only (wheels), so nothing of a
package runs while it installs, and with the versions Wirefly and the other installed packs already use. It
fails when one cannot be installed: no wheel for this system and Python, a version that clashes with
Wirefly's own packages or another pack's, or no network. The message is the installer's.

It warns when the repository has a `requirements.txt`: that file is ignored, list the packages in
`[python].requires`.

<a id="nodes"></a>

### Node files

Each file of `[nodes].files` is loaded in an isolated process, the way the Node Studio checks a file, with
the pack's package and dependencies importable. Every error of every file is listed. It fails when:

- a listed file is missing, or is a symbolic link;
- a file does not load: a syntax error, or an exception when it is imported (a missing import, a
  dependency not in `requires`);
- a file has no `Node` subclass, or a class has no `type` (a class without one is taken for a helper, with
  a warning, when another class of the file has one);
- two classes use the same `type`, in one file or across the pack's files, or a `type` is already used by a
  Wirefly node or a plugin: pick another, prefixed with the pack's name (`docker-logs`);
- a `category` is not lowercase words joined by `-` (`docker`, `home-lab`), or is longer than 32 characters;
- a field of `Config` has no default: every field needs one, so that a node dropped on the canvas is valid;
- **a default breaks its own field's rule**: a field with `check="required"` and an empty default, a
  default outside `ge`/`le`, one that does not match its `regex`. Give the field a default that passes, such
  as a placeholder the user replaces (`"my-app"`, `"localhost:1883"`), or drop the rule;
- the node's `describe()` raises (a broken `Config` schema, for instance).

It warns, and the pack still installs, when:

- a node class has no docstring: it becomes the node's help in the editor;
- a node class has no `label`: the palette shows its `type`;
- a `*.py` file at the root is not in `[nodes].files`: it is not loaded. List it, or move it into the
  package.

[Testing nodes](/nodes/testing/) covers the tests a node file should pass on top of these.

<a id="widgets"></a>

### Widgets

Shown when the repository has a `widgets/` folder of [custom widgets](/nodes/widgets/) (`*.html`). It fails
when a widget's name is not lowercase letters, digits, `-` and `_`, starting with a letter, at most 64
characters, or when a widget file is larger than 2 MB.

<a id="system"></a>

### Needs on this computer

Shown when the manifest has `[[system]]` needs for this system. Each one is looked for on the server: a
`binary` on the `PATH`, a `library` where the system's linker finds it. It warns when one is missing, with
the command that installs it (from `install`); the pack installs, and the nodes that need it fail until it
is there. A need with neither `binary` nor `library` shows its install command only.

<a id="examples"></a>

### Example flows

Shown when the manifest lists `[examples].flows`. Each file exists in the repository and is not a symbolic
link.

<a id="tests"></a>

### Test flows

Shown when the manifest has `[tests]`. The folder it names exists, is not a symbolic link, and holds a
Wirefly project (`wirefly.yaml`). Every pack should ship test flows: see `[tests]` in
[Make a pack](/nodes/packs/#make-a-pack).
