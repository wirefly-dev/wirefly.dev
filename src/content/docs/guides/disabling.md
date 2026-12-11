---
title: Disable nodes, wires and flows
description: Keep a node, a wire or a whole flow in the project without running it.
---

A disabled node stays in its flow, with its settings and its wires, but is not started. A message sent
to it stops there: the nodes after it receive nothing from it. Disabling is the way to switch off part of
a flow for a while, without deleting it.

## A node

- Select it, then **Disable** in the Inspector. **Enable** brings it back.
- Several at once: select them, <kbd>Ctrl</kbd> <kbd>K</kbd> › *Disable selected nodes* (or *Enable
  selected nodes*).

The node turns grey with a dashed border, and its status reads *disabled*. Like any change, it takes
effect at the next **Deploy**. Undo works as usual.

Comments, and the input and output ports of a subflow, cannot be disabled. A disabled subflow instance
runs none of the subflow's nodes; a node disabled inside a subflow is disabled in every instance.

## A whole flow

Right-click its tab › **Disable flow**, or <kbd>Ctrl</kbd> <kbd>K</kbd> › *Disable current flow tab*. The
tab is struck through and a banner over the canvas says none of its nodes run, with an **Enable** button.
A Link node sending to a disabled flow reaches nothing there.

## A wire

Right-click a wire › **Disable wire**: it stays drawn, dashed, but carries nothing. **Enable wire** mends
it. Several at once: select them, <kbd>Ctrl</kbd> <kbd>K</kbd> › *Disable selected wires*. Both nodes keep
running, and the node's other wires still send.

## On the dashboard

A widget whose node, or whose flow, is disabled stays on its page and says so.

## In the project files

A disabled node has `disabled: true` in its flow's YAML file, next to its type; a disabled flow has it
at the top of the file. A cut wire stays in `wires` and is listed again in `wires_off`. Nothing is written
for the others.
