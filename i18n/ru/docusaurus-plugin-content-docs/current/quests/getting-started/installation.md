---
title: "Установка Talksmith Quests"
sidebar_label: "Установка"
description: "Как установить и обновить Talksmith Quests."
sidebar_position: 1
---

## Из Steam Workshop

Подпишитесь на [Talksmith Quests в Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3863252702). Для одиночной игры и игры, которую вы создаёте сами, этого достаточно.

Для выделенного сервера:

1. Добавьте аддон в коллекцию Workshop сервера.
2. Чтобы игроки тоже скачали иконки, шрифты и звуки, добавьте строку в серверный Lua-файл, например `garrysmod/lua/autorun/server/workshop.lua`:

```lua
resource.AddWorkshop("3863252702")
```

3. Полностью перезапустите сервер.

## С GitHub

Склонируйте или распакуйте репозиторий в папку аддонов:

```text
cd garrysmod/addons
git clone https://github.com/Ramzkeks/talksmith_quests.git
```

Должен получиться такой путь:

```text
garrysmod/addons/talksmith_quests/lua/autorun/talksmith_quests_init.lua
```

Полностью перезапустите сервер. База данных и сторонние библиотеки не нужны. Шрифты, иконки и звуки аддон отдаёт клиентам сам; на выделенном сервере настройте FastDL или разрешите загрузку файлов.

## Обновление

Версия из Workshop обновляется сама при перезапуске сервера. При ручной установке замените папку аддона и перезапустите сервер. Квесты и прогресс лежат отдельно, в `garrysmod/data`, и сохраняются.

Дальше: [Быстрый старт](./quick-start.md).
