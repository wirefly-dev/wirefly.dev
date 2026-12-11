---
title: Groups
description: Frame related nodes with a titled, coloured box, and move them together.
---

A **group** is a frame drawn around some nodes of a flow, with a title: *Heating*, *Alarm*, *Lights*. It
makes a busy flow easier to read. It changes nothing to how the nodes run.

## Make one

Select the nodes, then <kbd>Ctrl</kbd> <kbd>G</kbd> (or <kbd>Ctrl</kbd> <kbd>K</kbd> › *Group selected
nodes*). The frame fits its nodes and follows them as they move.

## Use it

- **Move the whole group**: drag its title.
- **Rename**: double-click the title.
- **Right-click the title** for the menu: rename, choose a colour, select its nodes, or **Ungroup** (the
  nodes stay).
- **Take nodes out**: select them, <kbd>Ctrl</kbd> <kbd>K</kbd> › *Remove selected nodes from their
  group*. A group left empty is gone.

Undo works for all of it. Groups are saved at the next **Deploy**, at the top of the flow's YAML file:

```yaml
groups:
- {id: group-k2f9, label: Heating, color: '#e5604f', nodes: [thermo, boiler, schedule]}
```

Groups from Node-RED are imported with their name and colour; a group inside a group stays one, and the
outer one frames its nodes too.
