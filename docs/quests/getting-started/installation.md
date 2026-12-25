---
title: "Installing Talksmith Quests"
sidebar_label: "Installation"
description: "How to install and update Talksmith Quests."
sidebar_position: 1
---

## From Steam Workshop

Subscribe to [Talksmith Quests on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3863252702). This is enough for single player and for a game you host yourself.

For a dedicated server:

1. Add the addon to the server's Workshop collection.
2. So that players also download the icons, fonts, and sounds, add this line to a server Lua file, for example `garrysmod/lua/autorun/server/workshop.lua`:

```lua
resource.AddWorkshop("3863252702")
```

3. Restart the server completely.

## From GitHub

Clone or unpack the repository into the addons folder:

```text
cd garrysmod/addons
git clone https://github.com/Ramzkeks/talksmith_quests.git
```

The result must contain:

```text
garrysmod/addons/talksmith_quests/lua/autorun/talksmith_quests_init.lua
```

Restart the server completely. No database or third-party library is required. Fonts, icons, and sounds are sent to clients by the addon; on a dedicated server, set up FastDL or allow downloads.

## Updating

The Workshop version updates by itself when the server restarts. For a manual installation, replace the addon folder and restart the server. Quests and progress are stored separately in `garrysmod/data`, so they are kept.

Next: [Quick start](./quick-start.md).
