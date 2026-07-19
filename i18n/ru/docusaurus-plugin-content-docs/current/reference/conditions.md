---
title: "Каталог условий"
description: "Встроенные core, DarkRP, inventory и currency conditions."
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

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code> и <code>currency.has_amount</code> используют явный или однозначный auto provider.

Несколько conditions одного option объединяются логикой AND. Для альтернатив создайте отдельные options или отдельные маршруты.
