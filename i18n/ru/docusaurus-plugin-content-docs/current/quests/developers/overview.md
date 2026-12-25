---
title: "Обзор"
description: "Глобальная таблица, папки и когда регистрировать свой код."
sidebar_position: 1
---

Глобальная таблица — `TalksmithQuests`. Версия лежит в `TalksmithQuests.API.Version`, формат документа — в `TalksmithQuests.Schema` (2).

```text
lua/autorun/talksmith_quests_init.lua   загрузка
lua/talksmith_quests/core/              общее: схема, проверка, действия, языки
lua/talksmith_quests/server/            хранение, выполнение, сеть, Helix, связка с Dialogue
lua/talksmith_quests/client/            Studio, журнал, HUD, эффекты
lua/talksmith_quests/studio/            окно, общее с Talksmith Dialogue
lua/talksmith_quests/languages/         добавленные языки
lua/entities/                           квестовый NPC, доска, предмет
```

Держите свой код в своём аддоне, чтобы обновление Talksmith Quests его не удалило. Аддон загружается из `autorun`, поэтому дождитесь его:

```lua
hook.Add("Initialize", "MyAddon.Quests", function()
    if not TalksmithQuests then return end
    -- здесь регистрируйте свои расширения
end)
```
