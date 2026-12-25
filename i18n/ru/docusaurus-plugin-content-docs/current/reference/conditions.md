---
title: "Каталог условий"
description: "Встроенные core, DarkRP, Helix, inventory и currency conditions."
sidebar_position: 3
---


## Core

| ID | Params | Проверка |
| --- | --- | --- |
| <code>core.flag_is_set</code> | key | Флаг truthy |
| <code>core.flag_is_not_set</code> | key | Флаг отсутствует или false |
| <code>core.has_weapon</code> | class | Weapon из allowlist есть |
| <code>core.does_not_have_weapon</code> | class | Weapon из allowlist отсутствует |
| <code>core.team_is</code> | team | Точный Team ID |
| <code>core.team_is_not</code> | team | Другой Team ID |
| <code>core.health_above</code> | value | Health больше value |
| <code>core.health_below</code> | value | Health меньше value |
| <code>core.random_chance</code> | chance 0-1 | Один cached roll |
| <code>core.is_admin</code> | none | Player:IsAdmin() |

## DarkRP

<code>darkrp.is_job</code>, <code>darkrp.has_money</code> и <code>darkrp.is_cp</code> появляются при доступном DarkRP.

## Helix

Работают только на сервере с Helix. Подробности на [странице Helix](../integrations/helix.md).

| ID | Params | Проверка |
| --- | --- | --- |
| <code>helix.ready</code> | none | Персонаж выбран |
| <code>helix.name_is</code> | name | Имя персонажа совпадает полностью |
| <code>helix.id_is</code> | id | ID персонажа |
| <code>helix.faction_is</code> | faction | Персонаж во фракции |
| <code>helix.faction_is_not</code> | faction | Персонаж в другой фракции |
| <code>helix.class_is</code> | class | Текущий класс |
| <code>helix.can_join_class</code> | class | Класс доступен и ещё не выбран |
| <code>helix.has_whitelist</code> | faction | У игрока есть whitelist фракции |
| <code>helix.has_flags</code> | flags | Есть все указанные флаги Helix |
| <code>helix.does_not_have_flags</code> | flags | Нет хотя бы одного из указанных флагов |
| <code>helix.has_money</code> | amount | Денег не меньше amount |
| <code>helix.has_item</code> | item, amount | Предметов не меньше amount |
| <code>helix.does_not_have_item</code> | item | Предмета нет |
| <code>helix.has_space</code> | item, amount | Предметы поместятся, сумки учитываются |
| <code>helix.attribute_at_least</code> | attribute, amount | Атрибут не меньше amount |
| <code>helix.memory_is_set</code> | key | Память персонажа содержит truthy-значение |
| <code>helix.memory_is_not_set</code> | key | Значения в памяти нет или оно false |
| <code>helix.memory_equals</code> | key, value | Значение в памяти равно value |

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code> и <code>currency.has_amount</code> используют явный или однозначный auto provider.

Несколько conditions одного option объединяются логикой AND. Для альтернатив создайте отдельные options или отдельные маршруты.
