---
title: "Reading and starting quests"
description: "Look up and start quests from server code."
sidebar_position: 7
---

Server only:

```lua
local Q = TalksmithQuests

local definition = Q.Store.Published["quest_id"]              -- published quest or nil
local available, reason = Q.Runtime.Available(ply, definition) -- can the player take it
local ok, why = Q.Runtime.Start(ply, "quest_id")               -- take it with the normal checks
local run = Q.Progress.GetRecord(ply, "quest_id")              -- current run or nil
```

Treat the returned tables as read-only: change progress through goals and events. These internal functions may change in later versions.
