---
title: "API"
description: "Публичный Lua API Talksmith Dialogue 2.0.0."
sidebar_position: 1
---


API организован по namespaces. Каждая функция ниже имеет отдельную страницу с realm, сигнатурой, params, returns, failure reasons, notes и примером.

## Namespaces

| Namespace | Назначение |
| --- | --- |
| <code>Talksmith.API</code> | Версии и integration contract |
| <code>Talksmith.Config</code> | Чтение конфигурации |
| <code>Talksmith.Dialogues</code> | Документы, validation, import и export |
| <code>Talksmith.Actors</code> | Actor queries и server management |
| <code>Talksmith.Actions</code> | Реестр и прямой trusted execution |
| <code>Talksmith.Conditions</code> | Реестр и evaluation |
| <code>Talksmith.Validation</code> | Parameter schemas |
| <code>Talksmith.API.Integrations</code> | Registration API адаптеров |
| <code>Talksmith.Integrations</code> | Status и variable resolution |
| <code>Talksmith.Providers</code> | Общие backend-контракты |
| <code>Talksmith.Utils</code> | Поддерживаемые helpers IDs, UTF-8 и maps |

## Realm

<code>Shared</code> загружено на сервере и клиенте. <code>Server</code> доступно только серверному Lua. Даже shared-функция может иметь серверное поведение при вызове на сервере, как <code>Dialogues.Register</code>.

:::info
Client editor functions не являются публичным addon API и намеренно не перечислены. Используйте hooks и server catalog вместо привязки к внутренним panels.
:::

## Defaults и сохранённые данные

Используйте Dialogues.Normalize вместе с DefaultSettings, DefaultNodeFields и DefaultOptionFields для совместимых новых полей документа. ValidateParams возвращает проверенную таблицу resolved params третьим результатом; ResolveParams сам по себе не валидирует. Правила defaults, выбора классов, ревизий, наград и восстановления NPC описаны в [совместимости обновлений](../concepts/backward-compatibility.md).
