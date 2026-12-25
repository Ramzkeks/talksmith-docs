---
title: "Installing Talksmith Dialogue"
description: "Installing Talksmith Dialogue on a Garry's Mod server."
sidebar_position: 1
sidebar_label: "Installation"
---


## Requirements

- a Garry's Mod server with access to <code>garrysmod/addons</code>;
- permission to restart the server or refresh Lua;
- a native <code>superadmin</code> or server-console/RCON access for initial permission setup;
- third-party addons only for their matching integrations.

## Placement

Subscribe on [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499) or download the [source from GitHub](https://github.com/Ramzkeks/talksmith_dialogue). The code is available under the [MIT License](https://github.com/Ramzkeks/talksmith_dialogue/blob/main/LICENSE).

For manual installation, place the source folder at <code>garrysmod/addons/talksmith_dialogue</code>.

~~~text
garrysmod/
└─ addons/
   └─ talksmith_dialogue/
      ├─ data_static/
      ├─ lua/
      ├─ materials/
      └─ resource/
~~~

Restart the server. The autorun file loads shared modules and server handlers, then sends client files to players. Manrope fonts and UI icons are added as resources automatically.

## First verification

1. Join as a native <code>superadmin</code>. If that is not possible, run <code>talksmith_superadmin_add "SteamID"</code> from the server console or RCON.
2. Open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, with <code>!talksmith_menu</code> in chat, or with <code>talksmith_menu</code> in the client developer console.
3. Confirm that the dialogue library and Settings open without Lua errors.
4. Create a temporary dialogue, run Preview, and delete it.
5. Place an Actor and test interaction with <code>E</code>.

An individual entry grants every permission inside Talksmith Dialogue only and does not change the player's real group. See [Permissions](../reference/permissions.md) for removal, status, and clear commands.

## Server data

Talksmith Dialogue creates files under <code>garrysmod/data/talksmith</code>. The individual list and other server settings are stored in <code>settings.json</code>. Do not edit active JSON while the server is running; use Settings, the server console, or RCON. Use Import and Export to move dialogues.

:::warning
Do not grant publishing rights to untrusted groups. Documents can contain economy, inventory, job, and event actions, and the server checks them through separate permission categories.
:::

## Updating

Back up <code>data/talksmith</code> before replacing addon files. Replace only the addon, restart, and inspect Problems for important dialogues. Current document schema: 3. API version: 2.0.0.
