---
title: "Установка"
description: "Установка Talksmith Dialogue на сервер Garry's Mod."
sidebar_position: 1
---


## Требования

- сервер Garry's Mod с доступом к каталогу <code>garrysmod/addons</code>;
- право перезапустить сервер или обновить Lua;
- native <code>superadmin</code> или доступ к серверной консоли/RCON для исходной настройки прав;
- дополнительные аддоны нужны только для соответствующих интеграций.

## Размещение

Поместите каталог <code>talksmith_dialogue_addon_dev_name</code> в <code>garrysmod/addons</code>. Внутри него должны находиться <code>addon.json</code>, <code>lua</code>, <code>materials</code> и <code>resource</code>.

~~~text
garrysmod/
└─ addons/
   └─ talksmith_dialogue_addon_dev_name/
      ├─ addon.json
      ├─ lua/
      ├─ materials/
      └─ resource/
~~~

Перезапустите сервер. Autorun-файл загрузит shared-модули, серверные обработчики и отправит клиентские файлы игрокам. Шрифты Manrope и UI-иконки добавляются в ресурсы автоматически.

## Первая проверка

1. Зайдите под native <code>superadmin</code>. Если это невозможно, выполните <code>talksmith_superadmin_add "SteamID"</code> в серверной консоли или RCON.
2. Откройте Studio через **Spawnmenu → Утилиты → Talksmith Dialogue → Talksmith Dialogue Studio**, командой <code>!talksmith_menu</code> в чате или <code>talksmith_menu</code> в клиентской developer console.
3. Убедитесь, что библиотека диалогов и Settings открываются без Lua errors.
4. Создайте временный диалог, запустите Preview и удалите его.
5. Разместите Actor и проверьте взаимодействие клавишей <code>E</code>.

Индивидуальная запись выдаёт все права только внутри Talksmith Dialogue и не меняет настоящую группу игрока. Подробности и команды удаления, просмотра и очистки приведены на странице [Права](../reference/permissions.md).

## Данные сервера

Talksmith Dialogue создаёт файлы в <code>garrysmod/data/talksmith</code>. Индивидуальный список и остальные серверные настройки сохраняются в <code>settings.json</code>. Не редактируйте активные JSON во время работы сервера; используйте Settings, серверную консоль или RCON. Для переноса диалогов используйте Import и Export.

:::warning
Не выдавайте право публикации недоверенным группам. Документ может содержать действия экономики, inventory, профессий и событий, а сервер проверяет их отдельными permission-категориями.
:::

## Обновление

Перед заменой файлов сохраните копию <code>data/talksmith</code>. Замените только файлы аддона, перезапустите сервер и проверьте Problems у важных диалогов. Текущая схема документа: 3. Версия API: 2.0.0.
