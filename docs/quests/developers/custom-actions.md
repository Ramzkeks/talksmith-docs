---
title: "Custom actions, rewards, and conditions"
description: "Register your own action, reward, or condition."
sidebar_position: 5
---

Register a provider on both the server and the client. `run` is called only on the server.

```lua
TalksmithQuests.RegisterProvider("action", "my_chat", {
    validate = function(params)
        return isstring(params.text) and #params.text <= 128
    end,
    run = function(ply, run, params, effectID)
        ply:ChatPrint(params.text)
        return true
    end,
})
```

The kinds are `action`, `reward`, and `condition`. A condition's `run(ply, run, params)` returns `true` or `false`. An ID uses lowercase Latin letters, digits, `_`, and `-`.

In Studio the action is listed under **Other** by its ID. To give it a form, describe the parameters on both sides:

```lua
TalksmithQuests.FeatureActions.my_chat = {
    title = "Chat message",
    fields = {
        text = { label = "Text", type = "string", default = "Hello!", max = 128 },
    },
}
```

Field types are `string`, `number`, and `boolean`; numbers can have `min` and `max`.

`validate` is called with data from the editor, so check every parameter in it. A failed action does not repeat by itself.
