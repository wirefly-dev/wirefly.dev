---
title: Deploy history
description: Every deploy is kept. Compare one with what runs, and deploy it again in one click.
---

Each **Deploy** keeps a copy of the flows as they were deployed, with the time, the account, and how many
nodes it added, removed and changed. The last 30 are kept. When something stopped working after a change,
go back to the flows of yesterday evening.

## Open it

<kbd>Ctrl</kbd> <kbd>K</kbd> › *Deploy history…*

The list, newest first: the one on top is what runs now. Pick one to see what deploying it again would
change, compared with what runs: the tabs added, removed or renamed, and each node removed (−), changed
(~, with the settings that differ, *wires*, *disabled*) or added (+). A node only moved on the canvas is
not a change.

**Restore and deploy** deploys it at once. It is itself a deploy: it goes on top of the history, noted
*restored the deploy of …*, so a restore can be undone the same way. When the editor has changes not
deployed, it asks first: they are lost.

## What is kept

- Every deploy from the editor, from an AI client through `/mcp`, and from a restore.
- The flows as Wirefly started, when they differ from the last kept: a change made by hand in the YAML
  files, or a `git pull`, is kept too.
- A deploy identical to the last one is not kept again.

The copies are in the project's `history/` folder, one JSON file each, kept out of git. They hold the
nodes' settings as they are, secrets included: the files can only be read by Wirefly's own user.

## With git

To keep the project in a git repository too, on GitHub, GitLab or your own server:
<kbd>Ctrl</kbd> <kbd>K</kbd> › *Version control: commit, push, pull…*. Passwords, accounts and the key below
are never committed.

A remote over `https://` works as git does on the server. For one over SSH (`git@host:…` or `ssh://…`), the
project has a **deploy key** of its own:

1. Set the remote, then **Create a key**.
2. **Copy** the public key and add it to the repository, **with write access** (GitHub: *Settings › Deploy
   keys*; GitLab: *Settings › Repository › Deploy keys*).
3. Push.

The key is in the project's `.ssh/` folder, kept out of git. The Docker image comes with `ssh`; elsewhere, it
must be installed on the server.

### See the changes on the canvas

In *Version control*, **See them on the canvas** draws what a commit would hold, one picture per tab and subflow
that differs: what was added is green, what changed is orange, what was removed is red and still in its place. Click a
node to read its settings before and after, its code line by line. The other files that changed, such as the dashboard,
are listed by name.

**See what's new**, next to *Pull*, asks the remote for its new commits and draws them the same way. Nothing of the
project changes until you press **Pull and deploy**.

Passwords and secret variables are not in git, so a new password does not show there. Changes not deployed yet
are not in the files: deploy first to see them.
