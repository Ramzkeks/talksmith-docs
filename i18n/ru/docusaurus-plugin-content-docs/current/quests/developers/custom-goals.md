---
title: "Свои цели"
description: "Как зарегистрировать свой тип цели."
sidebar_position: 6
---

Регистрируйте цель и на сервере, и на клиенте. Она появится в списке типов целей Studio вместе со своими параметрами.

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

Затем сообщайте о прогрессе на сервере:

```lua
TalksmithQuests.Runtime.Emit(ply, "crate_opened", { crate = "red", key = "crate_" .. ent:EntIndex() })
```

`key` обозначает один случай, чтобы он не засчитался дважды. Никогда не передавайте сюда прогресс, полученный от клиента. Если свои параметры не нужны, проще взять цель **Событие**.
