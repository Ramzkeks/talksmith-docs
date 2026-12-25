---
title: "Свои действия, награды и условия"
description: "Как зарегистрировать своё действие, награду или условие."
sidebar_position: 5
---

Регистрируйте их и на сервере, и на клиенте. `run` вызывается только на сервере.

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

Виды: `action` (действие), `reward` (награда) и `condition` (условие). У условия `run(ply, run, params)` возвращает `true` или `false`. В ID допустимы строчные латинские буквы, цифры, `_` и `-`.

В Studio действие появится в группе **Другое** под своим ID. Чтобы у него была форма, опишите параметры на обеих сторонах:

```lua
TalksmithQuests.FeatureActions.my_chat = {
    title = "Chat message",
    fields = {
        text = { label = "Text", type = "string", default = "Hello!", max = 128 },
    },
}
```

Типы полей: `string`, `number` и `boolean`; для чисел можно указать `min` и `max`.

`validate` получает данные из редактора, поэтому проверяйте в ней каждый параметр. Неудавшееся действие само не повторяется.
