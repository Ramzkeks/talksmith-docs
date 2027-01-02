---
title: "Безопасность"
description: "Permission model, allowlists, validation и action safety."
sidebar_position: 4
---


## Серверный авторитет

Любое важное решение повторяется на сервере. Не доверяйте client-selected ID, index, params, model, sound, URL или entity. Используйте существующие validators и registries.

## Parameter schemas

Разрешены только boolean, конечный number и string. Unknown keys и tables отклоняются. Для чисел задавайте min, max и integer, для строк max в байтах, для перечислений options.

Правило может задавать <code>default</code> для отсутствующего параметра. Значение по умолчанию проверяется по required, типу, границам и options; явно заданные false, 0 и пустые строки сохраняют смысл. Runtime использует проверенную таблицу resolved params для условий, preflight, стоимости и выполнения без изменения сохранённых params и ключей журнала наград. <code>picker</code> только предлагает Studio выбор класса и не отменяет права или allowlists.

## Allowlists

Модели, weapons, teams, DarkRP jobs, sounds, remote audio hosts и inventory entities ограничены Config. Native addon policy не отменяет Talksmith Dialogue allowlist.

Списком разрешённого оружия можно управлять через <strong>Talksmith Dialogue Studio → Настройки → Сервер → Разрешённое оружие</strong>. Операция требует права <code>talksmith.settings.manage</code>, проверяется на сервере и сохраняется в <code>data/talksmith/settings.json</code>. Если блок <code>allowed_weapons</code> изменён в Lua-конфиге, он имеет приоритет, а меню переходит в режим просмотра.

## Action sequences

1. Все IDs и params повторно валидируются.
2. Считается и проверяется общий cost.
3. Выполняются все preflight. Вместе с <code>false</code> функция может вернуть строку с причиной: она попадёт в лог и в подсказку автору.
4. Создаётся или проверяется journal record.
5. Actions выполняются по порядку.
6. Первый отказ останавливает sequence.

Общего rollback callback нет. Если одно action делает несколько мутаций, оно само компенсирует уже сделанные изменения до возврата false.

## Network

Используйте текущие net endpoints и rate limits. Не добавляйте универсальный remote Lua executor или arbitrary hook runner. Новый сетевой путь должен иметь size bound, permission, entity validation и server-side schema.
