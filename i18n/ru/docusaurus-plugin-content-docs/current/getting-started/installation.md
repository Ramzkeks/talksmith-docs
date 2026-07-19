---
title: "Установка"
description: "Установка Talksmith на сервер Garry's Mod."
sidebar_position: 1
---


## Требования

- сервер Garry's Mod с доступом к каталогу <code>garrysmod/addons</code>;
- право перезапустить сервер или обновить Lua;
- группа <code>superadmin</code> для исходной настройки прав;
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

1. Зайдите под <code>superadmin</code>.
2. Откройте developer console и выполните <code>talksmith_editor</code>.
3. Убедитесь, что библиотека диалогов и Settings открываются без Lua errors.
4. Создайте временный диалог, запустите Preview и удалите его.
5. Разместите Actor и проверьте взаимодействие клавишей <code>E</code>.

## Данные сервера

Talksmith создаёт файлы в <code>garrysmod/data/talksmith</code>. Не копируйте туда presets вручную и не редактируйте активные JSON во время работы сервера. Для переноса диалогов используйте Import и Export.

:::warning
Не выдавайте право публикации недоверенным группам. Документ может содержать действия экономики, inventory, профессий и событий, а сервер проверяет их отдельными permission-категориями.
:::

## Обновление

Перед заменой файлов сохраните копию <code>data/talksmith</code>. Замените только файлы аддона, перезапустите сервер и проверьте Problems у важных диалогов. Текущая схема документа: 3. Версия API: 2.0.0.
