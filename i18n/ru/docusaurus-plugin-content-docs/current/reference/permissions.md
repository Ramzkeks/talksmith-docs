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
| <code>talksmith.flags.view</code> | Смотреть флаги игроков онлайн |
| <code>talksmith.flags.manage</code> | Менять флаги игроков; также нужно flags.view |
| <code>talksmith.actions.dangerous</code> | Публиковать dangerous actions |
| <code>talksmith.actions.economy</code> | Экономика |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams и jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

## Как объединяются источники доступа

По умолчанию минимальная группа для каждого права — <code>superadmin</code>. Доступ выдаётся, если выполняется хотя бы одно условие:

- Garry's Mod считает игрока native <code>superadmin</code>;
- SteamID64 игрока находится в индивидуальном списке Talksmith Dialogue;
- группа игрока достигает настроенного минимума для конкретного permission.

Групповые права читаются из sAdmin, ULX/ULib или CAMI-совместимого админ-мода. Если доступно несколько backend, Talksmith Dialogue использует их в порядке sAdmin, ULX/ULib, CAMI. Группы продолжают действовать параллельно с индивидуальным списком.

Участник группы получает только разрешённые для его уровня операции. Индивидуальная запись выдаёт все permissions Talksmith Dialogue, но не меняет настоящую группу игрока и ничего не разрешает за пределами аддона. После удаления записи игрок всё ещё может сохранить отдельные права через свою группу.

:::warning
Пользователь с <code>talksmith.settings.manage</code> может изменять индивидуальный список и тем самым делегировать все права Talksmith Dialogue. Считайте это permission правом полного управления доступом.
:::

## Индивидуальные superadmin

На странице <strong>Settings → Permissions</strong> можно добавить до 16 аккаунтов по SteamID или SteamID64. Тот же список доступен из серверной консоли и RCON:

~~~text
talksmith_superadmin_add "STEAM_0:1:12345678"
talksmith_superadmin_remove "STEAM_0:1:12345678"
talksmith_superadmin_status
talksmith_superadmin_clear
~~~

Команда <code>talksmith_superadmin_status</code> выводит весь список и отмечает online/offline игроков. Команды работают только из серверной консоли или RCON; клиентская консоль не может ими воспользоваться.

## Convar и хранение

Защищённый архивируемый convar заменяет весь список:

~~~text
talksmith_superadmin "STEAM_0:1:12345678,76561198000000000"
~~~

SteamID разделяются запятыми, а пустое значение очищает список. В отличие от <code>talksmith_superadmin_add</code>, convar не добавляет записи к текущим, а полностью их заменяет.

Talksmith Dialogue нормализует значения в SteamID64 и сохраняет поле <code>superadmins</code> в <code>data/talksmith/settings.json</code>. Список активируется только после успешной записи JSON; при ошибке остаётся предыдущая версия. Некорректные, повторяющиеся и превышающие лимит значения отклоняются.

Право публикации не заменяет action permission: документ с экономической операцией требует обе категории.
