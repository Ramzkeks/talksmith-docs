---
title: "Установка Talksmith Quests"
sidebar_label: "Установка"
description: "Как установить и обновить Talksmith Quests."
sidebar_position: 1
---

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

Замените папку аддона и перезапустите сервер. Квесты и прогресс лежат отдельно, в `garrysmod/data`, и сохраняются.

Дальше: [Быстрый старт](./quick-start.md).
