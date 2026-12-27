---
title: Record and replay
description: Keep the real messages of a flow, and send them again after a change to see what comes out.
---

Waiting for a sensor to speak again is a slow way to try a change. Record its messages once, then replay them as often as
you like.

## Record

1. Select one or more nodes, and open the **Recordings** tab of the side panel.
2. **Record**. Wirefly keeps the messages that **reach** these nodes.
3. **Stop recording**.

A recording stops by itself at 500 messages or 5 MB. To record what a node without an input sends, such as an Inject or an
MQTT in, record the node after it.

## Replay

Change the flow, **Deploy**, then **Replay** the recording, or open it and replay a single message. A replay uses the flow
the server runs, not the changes still in the editor.

**Hold real actions** is ticked: the replay runs in a copy of your flows, and what shows, sends or writes is only listed,
with what it would have received. That is every node but the built-in ones that work on messages (Switch, Change, Function,
Delay, Join…), so every node of a pack is held too.

- The copy starts with the context values of the real flows, and leaves these unchanged.
- A held node answers nothing: the flow after an HTTP request does not run.
- A **Function** node runs its code. If this code writes a file or calls a service, it does so for real.
- A replay ends when every node is done, or after 10 seconds in which nothing happens: a longer Delay is not waited for.

Untick it to send the messages into the running flow: the lights, the e-mails and the files are then real.

## Where they are

Recordings are in the project's `recordings/` folder, kept out of git, as real messages may be private. A
[backup](/guides/backup/) includes them only with a passphrase. Bytes and dates are kept as they are; a value that cannot
be, such as an open connection, is kept as text and marked.
