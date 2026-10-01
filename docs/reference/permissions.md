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
| <code>talksmith.flags.view</code> | View online players’ flags |
| <code>talksmith.flags.manage</code> | Edit player flags; also requires flags.view |
| <code>talksmith.actions.dangerous</code> | Publish dangerous actions |
| <code>talksmith.actions.economy</code> | Economy |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams and jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

## How access sources are combined

Every permission has a default minimum group of <code>superadmin</code>. Access is granted when at least one condition succeeds:

- Garry's Mod reports the player as a native <code>superadmin</code>;
- the player's SteamID64 is in Talksmith Dialogue's individual list;
- the player's group meets the configured minimum for that specific permission.

Group permissions are read from sAdmin, ULX/ULib, or a CAMI-compatible admin mod. If several backends are available, Talksmith Dialogue uses them in this order: sAdmin, ULX/ULib, CAMI. Groups continue to work alongside the individual list.

A group member receives only the operations allowed for that level. An individual entry grants every Talksmith Dialogue permission, but does not change the player's real group or grant anything outside the addon. After an entry is removed, the player may still retain separate rights through their group.

:::warning
A user with <code>talksmith.settings.manage</code> can change the individual list and therefore delegate every Talksmith Dialogue permission. Treat this permission as full access management.
:::

## Individual superadmins

Up to 16 accounts can be added by SteamID or SteamID64 on <strong>Settings → Permissions</strong>. The same list is available from the server console and RCON:

~~~text
talksmith_superadmin_add "STEAM_0:1:12345678"
talksmith_superadmin_remove "STEAM_0:1:12345678"
talksmith_superadmin_status
talksmith_superadmin_clear
~~~

<code>talksmith_superadmin_status</code> prints the entire list and marks players as online or offline. The commands work only from the server console or RCON; a client console cannot use them.

## Convar and storage

The protected archived convar replaces the entire list:

~~~text
talksmith_superadmin "STEAM_0:1:12345678,76561198000000000"
~~~

SteamIDs are comma-separated, and an empty value clears the list. Unlike <code>talksmith_superadmin_add</code>, the convar does not append entries; it replaces all of them.

Talksmith Dialogue normalizes values to SteamID64 and stores the <code>superadmins</code> field in <code>data/talksmith/settings.json</code>. The list becomes active only after the JSON write succeeds; the previous version remains active if saving fails. Invalid, duplicate, or over-limit values are rejected.

Publishing permission does not replace action permission: a document with an economy operation requires both categories.
