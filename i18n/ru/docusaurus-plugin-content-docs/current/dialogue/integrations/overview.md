---
title: "Интеграции"
description: "Lifecycle, доступность и editor catalog интеграций."
sidebar_position: 1
---


Интеграция адаптирует доверенный API другого аддона к actions, conditions, variables или provider-контракту Talksmith Dialogue.

## Lifecycle

| Status | Значение |
| --- | --- |
| <code>disabled</code> | Ручная интеграция выключена |
| <code>loading</code> | Целевой addon ещё загружает данные |
| <code>available</code> | detect прошёл, callbacks могут работать |
| <code>unavailable</code> | Точный API не обнаружен |
| <code>error</code> | detect завершился Lua error |

Все 15 поставляемых интеграций имеют строгий detect. [Helix](./helix.md) подключается автоматически, когда сервер работает на Helix, и выключить её нельзя. Остальные 14 выключены по умолчанию. Включение находится в Settings - Integrations и требует <code>talksmith.integrations.manage</code>.

## Почему определения не исчезают

Actions и conditions остаются в catalog даже при disabled status. Существующий документ не теряет ID, но callback возвращает false, пока интеграция недоступна. После изменения настройки сервер сразу отправляет свежий status и catalog в открытое Studio.

## Четыре возможности

- condition читает состояние;
- action изменяет состояние;
- variable подставляет значение в текст;
- provider реализует общий backend-контракт.

Не включайте интеграцию, если установлен другой addon с похожим именем, но несовместимым API. Status unavailable в таком случае является безопасным результатом.

## Квесты

[Talksmith Quests](../../quests/intro.md) - отдельный аддон с редактором квестов. Если он установлен, связка включается сама: ответ в диалоге может выдать, засчитать или сдать квест. Все действия, условия и переменные описаны на странице [связки с диалогами](../../quests/integrations/dialogue.md).

## Создание своего adapter

[Пошаговое руководство по интеграциям](../developers/integration-guide.md) разбирает расположение файла, manifest detect, conditions, actions, variables, permissions, preflight, Lua refresh и проверку результата.
