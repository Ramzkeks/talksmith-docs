---
title: "Общее окно Studio"
description: "Как добавить свою вкладку в общее окно."
sidebar_position: 10
---

Talksmith Quests и Talksmith Dialogue делят одно окно через `TalksmithStudio`, контракт 1. Другой аддон может добавить вкладку на клиенте:

```lua
TalksmithStudio.Register("my_tool", {
    contract = 1,
    title = "My tool",
    allowed = function() return LocalPlayer():IsSuperAdmin() end,
    mount = function(parent) return vgui.Create("DPanel", parent) end,
})
TalksmithStudio.Open("my_tool")
```

`allowed` лишь не даёт открыть вкладку. Права обязательно проверяйте и на сервере.
