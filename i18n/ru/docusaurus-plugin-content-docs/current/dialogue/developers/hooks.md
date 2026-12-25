---
title: "Хуки Talksmith Dialogue"
description: "Серверные и клиентские события Talksmith Dialogue."
sidebar_position: 3
sidebar_label: "Hooks"
---


## Сервер

| Hook | Arguments | Назначение |
| --- | --- | --- |
| <code>Talksmith.CanStartDialogue</code> | player, actor, dialogueID | Верните false для veto |
| <code>Talksmith.DialogueStartRejected</code> | player, actor, dialogueID, reason | Отказ busy |
| <code>Talksmith.DialogueStarted</code> | player, actor, dialogueID | Сессия создана |
| <code>Talksmith.NodeEntered</code> | player, actor, dialogueID, nodeID | Вход в узел |
| <code>Talksmith.OptionSelected</code> | player, actor, visibleIndex | Ответ принят |
| <code>Talksmith.ActionExecuted</code> | player, actionID | Action завершён |
| <code>Talksmith.DialogueEnded</code> | player, actor, reason | Сессия завершена |
| <code>Talksmith.DialogueSaved</code> | dialogueID, revision, author | Документ опубликован |
| <code>Talksmith.DialogueDeleted</code> | dialogueID | Документ удалён |
| <code>Talksmith.ActorCreated</code> | actor, data | Actor создан |
| <code>Talksmith.Event</code> | event, player, actor, data | Выполнен core.emit_event |
| <code>Talksmith.IntegrationStatusChanged</code> | id, status, reason | Status обновлён |
| <code>Talksmith.IntegrationLoaded</code> | id, manifest | Integration available |
| <code>Talksmith.IntegrationsReady</code> | registry | Первичная проверка завершена |
| <code>Talksmith.IntegrationSettingChanged</code> | id, enabled, status, reason | Настройка integration сохранена |
| <code>Talksmith.ConfigChanged</code> | key, value, previous | Настройка Config сохранена |
| <code>Talksmith.PermissionSettingChanged</code> | right, groups, actor | Группы permission сохранены |
| <code>Talksmith.SuperAdminChanged</code> | steamID64, allowed, actor or nil | Индивидуальный доступ изменён |
| <code>Talksmith.AdminGroupsChanged</code> | backend | Список admin groups изменился |

[Пример Talksmith.Event с сообщением в чат и переключением сирены](./complete-guide.md#пример-talksmith-event)

## Клиент

| Hook | Arguments | Назначение |
| --- | --- | --- |
| <code>Talksmith.ClientNodeShown</code> | data | Показан runtime node |
| <code>Talksmith.ClientOptionSelected</code> | index, data | Локальный выбор |
| <code>Talksmith.ClientStateChanged</code> | previous, current, data | Смена UI state |
| <code>Talksmith.ClientAudioStarted</code> | url, data | Remote audio запущен |
| <code>Talksmith.ClientAudioError</code> | url, errorID, errorName, data | Ошибка audio |
| <code>Talksmith.RuntimeSettingsChanged</code> | speed, showName, showDescription, showInteraction | Runtime settings обновлены |
| <code>Talksmith.EditorCatalogChanged</code> | none | Server catalog обновлён |
| <code>Talksmith.EditorSettingChanged</code> | key, value | Локальная настройка Studio изменена |
| <code>Talksmith.ExampleDraftAdded</code> | id, document, exampleID | Добавлен draft примера |

Клиентские hooks являются сигналами представления. Награды и состояние сервера из них не изменяют.
