---
title: "Installing Talksmith Quests"
sidebar_label: "Installation"
description: "How to install and update Talksmith Quests."
sidebar_position: 1
---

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

Replace the addon folder and restart the server. Quests and progress are stored separately in `garrysmod/data`, so they are kept.

Next: [Quick start](./quick-start.md).
