---
title: "Чтение и запуск квестов"
description: "Как найти и запустить квест из серверного кода."
sidebar_position: 7
---

Только на сервере:

```lua
local Q = TalksmithQuests

local definition = Q.Store.Published["quest_id"]              -- опубликованный квест или nil
local available, reason = Q.Runtime.Available(ply, definition) -- может ли игрок его взять
local ok, why = Q.Runtime.Start(ply, "quest_id")               -- взять с обычными проверками
local run = Q.Progress.GetRecord(ply, "quest_id")              -- текущее прохождение или nil
```

Полученные таблицы только читайте: прогресс меняйте через цели и события. Это внутренние функции, в следующих версиях они могут измениться.
