---
title: "Добавление языка"
description: "Как перевести интерфейс."
sidebar_position: 9
---

1. Скопируйте [`_example.lua`](https://github.com/Ramzkeks/talksmith_quests/blob/main/lua/talksmith_quests/languages/_example.lua) и назовите файл по коду языка, например `de.lua`.
2. Укажите код и название в `AddLanguage`.
3. Возьмите список текстов из [`sh_i18n.lua`](https://github.com/Ramzkeks/talksmith_quests/blob/main/lua/talksmith_quests/core/sh_i18n.lua) и переведите правую часть. `%s`, `%d` и `%.1f` должны идти в том же порядке.
4. Перезапустите карту. Язык появится в **Настройках**.

Файл может лежать и в вашем аддоне, в такой же папке `lua/talksmith_quests/languages/`. Непереведённое показывается на английском, а команда `talksmith_quests_language_missing de` выводит список.

В коде самого аддона пишите тексты как `Q.L("Step %s", number)` и добавляйте русский перевод в `sh_i18n.lua`.
