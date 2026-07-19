---
title: "Права"
description: "Все permission IDs и их назначение."
sidebar_position: 5
---


| Permission | Назначение |
| --- | --- |
| <code>talksmith.editor.open</code> | Открыть Studio |
| <code>talksmith.dialogues.create</code> | Создавать документы |
| <code>talksmith.dialogues.edit</code> | Редактировать существующие |
| <code>talksmith.dialogues.delete</code> | Удалять документы |
| <code>talksmith.dialogues.publish</code> | Публиковать revision |
| <code>talksmith.actors.manage</code> | Создавать и перемещать Actor |
| <code>talksmith.settings.manage</code> | Менять server settings |
| <code>talksmith.integrations.manage</code> | Включать integrations |
| <code>talksmith.diagnostics.view</code> | Смотреть diagnostics |
| <code>talksmith.actions.dangerous</code> | Публиковать dangerous actions |
| <code>talksmith.actions.economy</code> | Экономика |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams и jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

По умолчанию все права назначены <code>superadmin</code>. Talksmith регистрирует CAMI privileges и умеет сверяться с поддерживаемыми permission systems. Право публикации не заменяет action permission: документ с экономической операцией требует обе категории.
