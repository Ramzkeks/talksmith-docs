---
title: "Permissions and security"
description: "Who can edit, publish, test, and place NPCs."
sidebar_position: 2
---

- goals, distances, items, and time are checked by the server;
- the client only asks to take, hand in, or abandon a quest and never reports its own progress;
- quests are validated before they are published;
- rewards are recorded before they are granted, so they are not granted twice;
- spawned objects belong to one quest run, and cleanup does not touch anything else;
- saved files are verified after writing, and the previous copy is kept.

`superadmin` has full access. Under **Settings → Access rights** other groups can be allowed to:

| Right | Allows |
| --- | --- |
| `edit` | Create and change drafts |
| `publish` | Publish quests |
| `test` | Run test quests |
| `placements` | Place quest NPCs and boards |

Quests with the **Server command** action or reward can be saved, published, and tested only by `superadmin`. The server owner can also turn off any built-in action.
