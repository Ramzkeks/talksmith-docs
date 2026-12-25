---
title: "События из кода"
description: "Как засчитать цель «Событие» из другого аддона."
sidebar_position: 2
---

Проще всего подключить аддон через цель **Событие**. Задайте ей ID в Studio, например `door_opened`, и сообщите о событии на сервере:

```lua
TalksmithQuests.Event(ply, "door_opened")
TalksmithQuests.Event(ply, "door_opened", "quest_id") -- только для этого квеста
```

Функция возвращает `true`, если засчитана хотя бы одна цель. То же через хук, даже если аддон может быть не установлен:

```lua
hook.Run("TalksmithQuests.TriggerEvent", ply, "door_opened")
```

Для проверки есть консольная команда `talksmith_quest_event door_opened`. Ей нужно право `test`.
