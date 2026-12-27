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

## Make a test

Open a recording, and click **Make a test** on a message. A new tab opens, not deployed yet, with the message, a copy of
the node and an **Assert** for what it gave: its payload, and the other properties it set. Read it, deploy, and run it in
the **Tests** tab.

- What the node gives **now** is taken as right: check it before you rely on the test.
- The test holds a **copy** of the node. When you change the real one, change the copy too, or make the test again.
- Wirefly runs the test once, apart from your flows, before showing it. A value that is not the same twice, such as the
  time, is checked by its type only.
- The variables the node uses come along in an Env node. A node that uses a secret one is refused, as the test would write
  its result in the flow, readable.
- Only the built-in nodes that work on messages can be tested this way: not one that acts or asks something outside, nor a
  subflow. A Function runs its code each time the test runs.

## Where they are

Recordings are in the project's `recordings/` folder, kept out of git, as real messages may be private. A
[backup](/guides/backup/) includes them only with a passphrase. Bytes and dates are kept as they are; a value that cannot
be, such as an open connection, is kept as text and marked.
