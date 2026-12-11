---
title: On a phone
description: What Wirefly does on a phone's screen — the dashboard in two columns, the editor for watching and adjusting, the Studio to read code.
---

On a screen 720 px wide or less — a phone, or a window as narrow — Wirefly changes how it shows itself.
The top bar keeps only icons: Flows, Dashboard, Studio, theme, settings and **Deploy**.

## The dashboard

A page shows two columns built from its desktop layout. A widget a quarter of the page wide or less
takes one column, next to another small one when there is one; a wider widget takes both. Heights follow
the narrower width. The layout itself is arranged on a wider screen: **Edit layout** is not shown on a
phone. On a computer, the phone button next to **Edit layout** previews this layout.

## The editor: watch and adjust

On a phone the editor is made to watch the flows and adjust a setting, not to build them.

- **The canvas** moves with one finger and zooms with two. The nodes stay where they are and wires
  cannot be drawn, so a gesture never changes a flow by mistake. The zoom and fit buttons are in the
  bottom-left corner.
- **The flows** are in the menu at the top, instead of tabs.
- **Tap a node** to open its settings in a panel rising from the bottom; the node moves above the panel.
  Change a field, then **Deploy**. An Inject node has an **Inject now** button there; **Messages** shows
  only the node's messages in the console.
- **Code** — a Function node's, a template — is shown read-only, so a tap on it does not bring up the
  keyboard. **Edit code** under the field makes it editable.
- **Add after** in a node's panel adds a node after it: pick a type in the list, and the new node is placed
  to the right, wired from the first output, and opened. **Disable** works as on a computer.
- **The console** opens from the button in the bottom-right corner, its unread count on it. Its filters
  and search work as on a computer.
- Tap the canvas, or the button at the right of the panel's tabs, to close the panel.

Deleting, moving and wiring nodes by hand, new flows and imports are for a wider screen.

## The Studio

The Studio shows the code of your nodes and widgets, read-only: pick a file in the menu at the top.
Writing them is for a computer.
