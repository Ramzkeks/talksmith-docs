---
title: "Storage and revisions"
description: "Data files, backups, and concurrent edit protection."
sidebar_position: 3
---


## What is persisted

| Data | Purpose |
| --- | --- |
| Dialogues | Published documents and historical backups |
| Settings | Server configuration and integration states |
| Flags | Persistent player values |
| Actor layout | Actors for each map |
| Action journal | Sensitive action sequence state |

## Corrupt data

Storage limits size, validates JSON, and does not silently overwrite a corrupt file. Logs include the path and reason. An administrator should restore a valid copy or remove only the specific damaged file after taking a backup.

## Revision control

Every successful publish increases <code>meta.revision</code>. Studio sends the expected revision. If the server already holds a different revision, save is rejected as a conflict, and the editor must load the current version before applying changes again.

## Cross-dialogue dependency

<code>core.open_dialogue</code> pins the source document to the target revision and fingerprint. If the target changes, the old transition stops until the source is reviewed and published again.
