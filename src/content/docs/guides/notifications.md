---
title: Notifications
description: Push notifications to your phone or browser, sent by a Notify node, with no outside service.
---

A **Notify** node sends a notification to the phones and browsers that asked for them: the door opened,
the freezer is too warm, the washing is done. It arrives even when Wirefly is closed, like any app's.

No account anywhere, no token to copy: Wirefly encrypts each notification for the device and hands it to
the device's own push service (Apple's, Google's or Mozilla's), which only relays the encrypted bytes.

## Turn them on, on a device

1. Open Wirefly on the device, over **HTTPS** (browsers refuse notifications to a plain `http://` site,
   except `localhost`).
2. **On an iPhone or iPad**: add Wirefly to the Home Screen first (Share › *Add to Home Screen*), then
   open it from its icon. iOS only gives notifications to Home Screen apps.
3. **Settings › Notifications**, give the device a name (*Kitchen tablet*), **Turn on notifications**,
   and allow them when the browser asks.
4. **Test** sends one right away.

Every account can turn them on for its own devices, a dashboard account too. An admin sees and can remove
every device; the others see their own.

## Send one from a flow

Wire a **Notify** node after what should alert you:

- **Title** and **Text** are templates filled with the message: `{{ payload }}`, `{{ topic }}`…
- **To**: all devices, or some, by **account or device name** (`alice, kitchen tablet`).
- **Open**: the page a tap opens: `/` (the dashboard), a dashboard page, or any URL.
- **Replace earlier**: a tag; a new notification with the same tag replaces the one still on screen.
- **Urgent**: delivered at once, even when the phone saves battery.

A message can set `msg.title`, `msg.url` and `msg.to` itself. After sending, the message goes on with
`msg.push` = `{sent, failed, removed, id}`.

## Buttons that answer

**Buttons** puts up to two buttons on the notification, comma-separated: `Open the gate, Ignore`. A tap
on one is sent back to Wirefly, without opening it, and comes out of the Notify node's second output,
**Button**:

- `msg.payload`: the button's text (`Open the gate`);
- `msg.topic`: the notification's tag, or its title;
- `msg.by`: the account that tapped it (when signed in), `msg.device`: the device's name;
- `msg.notification`: `{id, title, body, url, tag}`.

Wire a **Switch** on `msg.payload` after it, and the gate opens from the lock screen. `msg.buttons` (a
list) replaces the node's buttons for one message.

Buttons show on Android and in Chrome and Edge on a computer. An iPhone or iPad, and Firefox, show the
notification without them: a tap opens it as usual. Each notification carries its own secret, sent only
to its devices: no one else can answer it.

## On the dashboard

The bell at the top of the dashboard lists the last 100 notifications, newest first, with a dot count
for those not seen yet, and who tapped which button. Each account sees those sent to its devices (an
admin sees them all). A tap on one opens its **Open** page.

A device that was unsubscribed, or whose app was removed, is forgotten the first time its push service
says so.

## Where it is kept

In the project's `push/` folder, kept out of git: `vapid.pem`, the project's private signing key, made the
first time; `devices.json`, the subscribed devices; `sent.json`, the last notifications sent. Copy the project with them and the devices keep
working; lose `vapid.pem` and each device must turn notifications on again.
