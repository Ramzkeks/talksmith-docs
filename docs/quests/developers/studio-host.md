---
title: "Studio host"
description: "Add your own tab to the shared window."
sidebar_position: 10
---

Talksmith Quests and Talksmith Dialogue share one window through `TalksmithStudio`, contract 1. Another addon can add a tab on the client:

```lua
TalksmithStudio.Register("my_tool", {
    contract = 1,
    title = "My tool",
    allowed = function() return LocalPlayer():IsSuperAdmin() end,
    mount = function(parent) return vgui.Create("DPanel", parent) end,
})
TalksmithStudio.Open("my_tool")
```

`allowed` only stops the tab from opening. Check the rights on the server as well.
