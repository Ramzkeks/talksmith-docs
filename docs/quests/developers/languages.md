---
title: "Adding a language"
description: "Translate the interface."
sidebar_position: 9
---

1. Copy [`_example.lua`](https://github.com/Ramzkeks/talksmith_quests/blob/main/lua/talksmith_quests/languages/_example.lua) and name it after the language, for example `de.lua`.
2. Set the code and the name in `AddLanguage`.
3. Take the list of texts from [`sh_i18n.lua`](https://github.com/Ramzkeks/talksmith_quests/blob/main/lua/talksmith_quests/core/sh_i18n.lua) and translate the right side. Keep `%s`, `%d`, and `%.1f` in the same order.
4. Restart the map. The language appears in **Settings**.

The file can also be in your own addon, in the same `lua/talksmith_quests/languages/` folder. Untranslated texts are shown in English, and `talksmith_quests_language_missing de` lists them.

In the addon's own code write texts as `Q.L("Step %s", number)` and add the Russian translation to `sh_i18n.lua`.
