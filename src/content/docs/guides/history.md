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
