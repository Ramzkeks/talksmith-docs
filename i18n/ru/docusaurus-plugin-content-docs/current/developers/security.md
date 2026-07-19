---
title: "Безопасность"
description: "Permission model, allowlists, validation и action safety."
sidebar_position: 4
---


## Серверный авторитет

Любое важное решение повторяется на сервере. Не доверяйте client-selected ID, index, params, model, sound, URL или entity. Используйте существующие validators и registries.

## Parameter schemas

Разрешены только boolean, конечный number и string. Unknown keys и tables отклоняются. Для чисел задавайте min, max и integer, для строк max в байтах, для перечислений options.

## Allowlists

Модели, weapons, teams, DarkRP jobs, sounds, remote audio hosts и inventory entities ограничены Config. Native addon policy не отменяет Talksmith allowlist.

## Action sequences

1. Все IDs и params повторно валидируются.
2. Считается и проверяется общий cost.
3. Выполняются все preflight.
4. Создаётся или проверяется journal record.
5. Actions выполняются по порядку.
6. Первый отказ останавливает sequence.

Общего rollback callback нет. Если одно action делает несколько мутаций, оно само компенсирует уже сделанные изменения до возврата false.

## Network

Используйте текущие net endpoints и rate limits. Не добавляйте универсальный remote Lua executor или arbitrary hook runner. Новый сетевой путь должен иметь size bound, permission, entity validation и server-side schema.
