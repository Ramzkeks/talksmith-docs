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

## Write confirmation

Garry's Mod normally returns a boolean from <code>file.Write</code>. If the server environment or another addon returns an ambiguous value after the data was actually written, Talksmith Dialogue reads the target file back. The operation succeeds only when the contents match exactly. Live settings and the dialogue registry therefore update immediately, while a genuine write failure still returns an error.

## Revision control

Every successful publish increases <code>meta.revision</code>. Studio sends the expected revision. If the server already holds a different revision, save is rejected as a conflict, and the editor must load the current version before applying changes again.

## Cross-dialogue dependency

<code>core.open_dialogue</code> pins the source document to the target revision and fingerprint. If the target changes, the old transition stops until the source is reviewed and published again.

Applying missing defaults during loading is not a publish operation: JSON, revisions, and historical dependency fingerprints remain unchanged. Backups of unchanged loaded documents preserve their original serialized form, so restoring an old backup also restores its historical fingerprint. Legacy dependency snapshots are completed in memory only after all target documents load; recorded target revisions are retained.

Actor layout restoration and configured autospawns use normalized documents. Missing layout model/name/subtitle values fall back to document settings. A failed spawn does not stop subsequent records; unspawnable layout records remain deferred. See [update compatibility](backward-compatibility.md).
