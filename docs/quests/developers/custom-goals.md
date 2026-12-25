---
title: "Custom goals"
description: "Register your own goal type."
sidebar_position: 6
---

Register a goal on both the server and the client. It appears in the list of goal types in Studio, together with its parameters.

```lua
TalksmithQuests.Objectives.Register("open_crate", {
    title = "Open a crate",
    event = "crate_opened",
    params = {
        crate = { label = "Crate", type = "string", default = "red", max = 32 },
    },
    match = function(params, payload, ply, questID, runID)
        return payload.crate == params.crate
    end,
})
```

Then report progress on the server:

```lua
TalksmithQuests.Runtime.Emit(ply, "crate_opened", { crate = "red", key = "crate_" .. ent:EntIndex() })
```

`key` identifies one occurrence, so the same one is not counted twice. Never pass a progress value received from a client. If you do not need your own parameters, the **Event** goal is simpler.
