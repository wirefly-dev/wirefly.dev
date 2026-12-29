---
title: Health of the flows
description: See which nodes fail and when each one last had a message, and be told when a sensor goes silent.
---

## Which node has a problem

Open the **Health** tab of the side panel.

- **To look at** lists the nodes that raised an error, the latest first, with its text and how many there were, and those whose
  status is red. Click one to go to it. **Clear errors** empties the list: what fails again comes back. Deploying a
  corrected node removes its errors too.
- **Last message** lists every node with the time of its last message, in or out, the quietest first. A node that should
  speak every minute and is at the top of the list deserves a look.

Both start from zero when Wirefly starts.

## Be told when a sensor goes silent

A flat battery makes no error: the messages just stop. The **Silence** node tells you.

1. Wire your sensors to a **Silence** node. One is enough for many: it follows each topic apart. For example, an **MQTT in** on
   `zigbee2mqtt/+`.
2. Set **Silent after** to more than twice the time between two messages of your slowest sensor.
3. Wire its first output to a **Notify** node: you get *zigbee2mqtt/cellar has been silent for 2 h*, once.

The second output sends a message when the sensor is back. To watch a sensor that has never sent anything yet, write its
topic in **Expected topics**.

After a restart of Wirefly, each sensor gets the whole delay again before it is told as silent.
