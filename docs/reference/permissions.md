---
title: "Permissions"
description: "All permission IDs and their purpose."
sidebar_position: 5
---


| Permission | Purpose |
| --- | --- |
| <code>talksmith.editor.open</code> | Open Studio |
| <code>talksmith.dialogues.create</code> | Create documents |
| <code>talksmith.dialogues.edit</code> | Edit existing documents |
| <code>talksmith.dialogues.delete</code> | Delete documents |
| <code>talksmith.dialogues.publish</code> | Publish a revision |
| <code>talksmith.actors.manage</code> | Create and move Actors |
| <code>talksmith.settings.manage</code> | Change server settings |
| <code>talksmith.integrations.manage</code> | Enable integrations |
| <code>talksmith.diagnostics.view</code> | View diagnostics |
| <code>talksmith.actions.dangerous</code> | Publish dangerous actions |
| <code>talksmith.actions.economy</code> | Economy |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams and jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

Every permission defaults to <code>superadmin</code>. Talksmith registers CAMI privileges and can consult supported permission systems. Publishing permission does not replace action permission: a document with an economy operation requires both categories.
