---
title: "Events from code"
description: "Count an Event goal from another addon."
sidebar_position: 2
---

The simplest way to connect an addon is the **Event** goal. Give it an ID in Studio, for example `door_opened`, and report the event on the server:

```lua
TalksmithQuests.Event(ply, "door_opened")
TalksmithQuests.Event(ply, "door_opened", "quest_id") -- only for this quest
```

It returns `true` if at least one goal was counted. The same through a hook, without depending on the addon being installed:

```lua
hook.Run("TalksmithQuests.TriggerEvent", ply, "door_opened")
```

For testing, use the console command `talksmith_quest_event door_opened`. It needs the `test` right.
