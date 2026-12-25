---
title: "Overview"
description: "Global table, folders, and when to register your code."
sidebar_position: 1
---

The global table is `TalksmithQuests`. The version is in `TalksmithQuests.API.Version`, and the document format is in `TalksmithQuests.Schema` (2).

```text
lua/autorun/talksmith_quests_init.lua   loads everything
lua/talksmith_quests/core/              shared: schema, validation, actions, languages
lua/talksmith_quests/server/            storage, runtime, network, Helix, Dialogue bridge
lua/talksmith_quests/client/            Studio, journal, HUD, effects
lua/talksmith_quests/studio/            window shared with Talksmith Dialogue
lua/talksmith_quests/languages/         added languages
lua/entities/                           quest NPC, quest board, quest item
```

Put your code in your own addon, so that updating Talksmith Quests does not remove it. The addon loads from `autorun`, so wait for it:

```lua
hook.Add("Initialize", "MyAddon.Quests", function()
    if not TalksmithQuests then return end
    -- register your extensions here
end)
```
