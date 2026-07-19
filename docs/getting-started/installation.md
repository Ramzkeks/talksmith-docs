---
title: "Installation"
description: "Installing Talksmith on a Garry's Mod server."
sidebar_position: 1
---


## Requirements

- a Garry's Mod server with access to <code>garrysmod/addons</code>;
- permission to restart the server or refresh Lua;
- the <code>superadmin</code> group for initial permission setup;
- third-party addons only for their matching integrations.

## Placement

Place <code>talksmith_dialogue_addon_dev_name</code> under <code>garrysmod/addons</code>. It must contain <code>addon.json</code>, <code>lua</code>, <code>materials</code>, and <code>resource</code>.

~~~text
garrysmod/
└─ addons/
   └─ talksmith_dialogue_addon_dev_name/
      ├─ addon.json
      ├─ lua/
      ├─ materials/
      └─ resource/
~~~

Restart the server. The autorun file loads shared modules and server handlers, then sends client files to players. Manrope fonts and UI icons are added as resources automatically.

## First verification

1. Join as <code>superadmin</code>.
2. Open the developer console and run <code>talksmith_editor</code>.
3. Confirm that the dialogue library and Settings open without Lua errors.
4. Create a temporary dialogue, run Preview, and delete it.
5. Place an Actor and test interaction with <code>E</code>.

## Server data

Talksmith creates files under <code>garrysmod/data/talksmith</code>. Do not copy presets there manually or edit active JSON while the server is running. Use Import and Export to move dialogues.

:::warning
Do not grant publishing rights to untrusted groups. Documents can contain economy, inventory, job, and event actions, and the server checks them through separate permission categories.
:::

## Updating

Back up <code>data/talksmith</code> before replacing addon files. Replace only the addon, restart, and inspect Problems for important dialogues. Current document schema: 3. API version: 2.0.0.
