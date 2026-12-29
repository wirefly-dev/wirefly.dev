---
title: Import and export flows
description: Start from a ready-made flow, a pack's example, a flow file or your Node-RED flows; share a flow as a file.
---

Every way below adds a **new tab** to the editor. Nothing runs until you press **Deploy**, so you can read
the flow and change its settings first.

## A template, or a pack's example

<kbd>Ctrl</kbd> <kbd>K</kbd> › *New flow from a template…* lists:

- the **templates** built into Wirefly: website watch, device presence, webhook to notification, MQTT sensor on
  the dashboard, a test…;
- the **example flows of the packs you installed**, tagged with the pack's name and `example`. The AI pack
  brings *Ask AI* and *AI agent*, the voice pack *Voice* and *Voice assistant*.

Pick one to see its description and nodes, then **Create tab**. A template or example that uses nodes from a
pack you have not installed says which ones; install the pack from **Manage palette** first.

This is the easiest way to try a pack: install it, then open its example from here.

## A flow file

A Wirefly flow is a YAML file: each tab of a project is one, in its `flows/` folder, and packs ship theirs in
`examples/`. To bring one into your project — from another project, a pack's repository, or someone who sent
it to you:

1. The import button next to the flow tabs, or <kbd>Ctrl</kbd> <kbd>K</kbd> › *Import flows…*.
2. Paste the file's content, or **Choose file…**, then **Convert**.
3. **Add as a new tab**, then Deploy.

The node ids are made new, so the copy never clashes with a tab you already have. A Function or Template whose
code sits in a file of its own (`code: {$file: …}`) comes in empty when pasted: take such flows from the
templates list above, or copy the folder (below).

## Export a flow

Right-click a flow tab › **Export…**, or <kbd>Ctrl</kbd> <kbd>K</kbd> › *Export this flow or subflow (Wirefly file)…*:
the browser downloads the tab as it is in the editor, deployed or not, as one `.yaml` file — the same
format, so anyone imports it as above.

The file stands alone: the code of Function and Template nodes is written into it, and so is every
**subflow** the tab uses, with the subflows those use in turn. **Passwords and secret variables are left out**
(an MQTT broker's password, the secret rows of an Env node): whoever imports it types their own.

To share a subflow on its own, open it and press the export button of its panel (or <kbd>Ctrl</kbd> <kbd>K</kbd>
› *Export this flow or subflow…* while it is open): the file holds the subflow and those it uses, and no tab.

### When the project already has the subflow

On import, Wirefly looks for each subflow of the file in the project: by its id, then by its name. When it finds
one, the dialog lists what differs (settings, nodes, wires, parameters; the places on the canvas do not count), says
how many nodes use yours, and asks what to do:

- **Use mine**: the imported flow uses the subflow you have. This is the choice made for you when both are the same.
- **Replace mine**: yours becomes the file's, everywhere it is used. The nodes that match keep their ids, and secret
  variables keep their values. A password stays too, unless another setting of its node changed: with a new address,
  it would go to another server, so you type it again.
- **Add a copy**: the file's comes in as a new subflow, and yours is left alone. This is the choice made for you when
  they differ.

Nothing runs before you **Deploy**. A subflow that was renamed and has another id is not recognized: it comes in as a
new one. The flow tab itself is always added as a new tab.

## Node-RED flows

The same dialog takes a Node-RED export (JSON) and converts it: see [Coming from Node-RED](/guides/from-node-red/).

## By copying files

With Wirefly stopped, copy the flow's `.yaml` file (and its folder of code files, if it has one) into the
project's `flows/` folder, then start Wirefly: the tab is loaded with the others. This keeps the node ids as
they are, so do not copy the same flow twice.
