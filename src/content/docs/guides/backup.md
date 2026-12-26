---
title: Backup and restore
description: The whole project in one zip, made by hand or every night, and put back on the same machine or a new one.
---

A backup is one zip that brings a project back as it was: flows, dashboard, your nodes, the packs, and what the
nodes keep (context, charts). Admins make and restore them in **Settings › Backup**.

## Make a backup

**Download** gives the zip. Type a passphrase of 8 characters or more to include the private files: secrets, accounts,
the deploy history, notification keys, the project's `.ssh` folder, and whatever else the project keeps out of git.
They are encrypted with it.

Without a passphrase they are **left out**, never written in clear.

:::caution
A lost passphrase cannot be recovered. The rest of the backup can still be restored without it.
:::

From the command line:

```bash
wirefly backup [PROJECT] [-o FILE] [--without-secrets]
```

The passphrase is asked for, or read from `WIREFLY_BACKUP_PASSPHRASE`. With Docker:
`docker exec -it <container> wirefly backup /data -o /data/backups/mine.zip`.

## Every night

Turn on **Back up every night**: at 3:00, or at the next start if Wirefly was stopped, a zip is written to the project's
`backups/` folder. The last 7 are kept.

- To include the private files, set `WIREFLY_BACKUP_PASSPHRASE` on the server.
- **Copy them elsewhere**: a backup on the same disk is lost with it. Wirefly does not send them anywhere.

## Restore

Choose the zip in **Settings › Backup**, give its passphrase, then restart Wirefly. The zip is checked whole first;
the project is only replaced at the restart. From the command line, also on a new machine with an empty folder:

```bash
wirefly restore FILE [PROJECT]
```

- What it replaces is kept in the project, in `.before-restore-<date>/`. Delete it once all is well: it holds secrets.
- A backup without the private files leaves those of the project in place.
- The packs' dependencies are installed again at the start when they are missing, which needs the internet.
- A backup made by a newer Wirefly is refused: update Wirefly first.

## What it does not hold

- Data outside the project: a database, files your flows write elsewhere, environment variables.
- The accounts, when `WIREFLY_AUTH_FILE` keeps them outside the project.
- Folders that are links to somewhere else.
- More than 2 GB.
