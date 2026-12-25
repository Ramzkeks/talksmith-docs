---
title: "Saved data"
description: "Files, backups, and moving quests between servers."
sidebar_position: 3
---

Everything is stored in `garrysmod/data/talksmith/quests/v2/`: drafts, published versions, player progress, NPC placement, access rights, and style. Back up this folder before large changes.

A deleted quest is moved to the `deleted` folder and can be restored by hand. Quests can be moved between servers with JSON export and import. An imported quest opens as a draft.

## Files

Everything is in `garrysmod/data/talksmith/quests/v2/`:

| Path | Contents |
| --- | --- |
| `drafts/<id>.json` | Editable draft with its revision |
| `published/<id>.json` | Current published version |
| `published/<id>/<revision>.json` | Published snapshots |
| `deleted/<id>_<time>.json` | Quests deleted in Studio |
| `players/<SteamID64>.json` | Active runs and history |
| `players/<SteamID64>_helix<character>.json` | The same for a Helix character |
| `maps/<map>.json` | Quest NPCs and boards |
| `access.json` | Access groups, limits, disabled actions |
| `style.json` | Colors, HUD, notifications, sounds |

- A run keeps a snapshot of its quest, so publishing a new version does not break it.
- A write is read back and compared. The previous copy stays next to the file as `.bak.txt`.
- A damaged file is not silently overwritten.
- Before external effects such as money, a `pending` mark is saved, then `done` or `failed`. After a crash in between, the effect is not repeated: a missing reward is safer than a double one. Such a case is reported as `effect_requires_review`.

To restore a backup, stop the server first.
