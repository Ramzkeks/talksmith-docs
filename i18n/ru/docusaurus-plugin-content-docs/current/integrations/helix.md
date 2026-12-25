---
title: "Helix"
description: "Диалоги на серверах Helix: персонажи, фракции, предметы, деньги и память."
sidebar_position: 5
---


Talksmith Dialogue работает на любой схеме Helix. Интеграция <code>helix</code> подключается сама, когда сервер запущен на Helix. Включать её не нужно, выключить нельзя.

## Быстрый старт

1. Установите Talksmith Dialogue на сервер Helix и выберите персонажа.
2. Откройте Studio и создайте диалог.
3. В условиях и действиях выберите пункты с названием **Helix**.
4. Предмет, фракцию, класс и атрибут выбирайте из списка: Studio показывает записи вашей схемы.
5. Опубликуйте диалог и поставьте Actor.

В Studio есть готовый пример <code>integration_helix_test</code>. Предмет <code>water</code> и фракция <code>citizen</code> в нём взяты для образца, замените их на записи своей схемы.

## Персонаж и разговор

Условия, действия и переменные относятся к текущему персонажу, а не к игроку. Разговор не начнётся, если персонаж не выбран, связан или лежит без сознания.

Открытый разговор закрывается с одной из причин:

| Причина | Когда |
| --- | --- |
| <code>character_changed</code> | Игрок выбрал другого персонажа |
| <code>character_removed</code> | Персонажа удалили |
| <code>restricted</code> | Персонажа связали |
| <code>fallover</code> | Персонаж упал без сознания |
| <code>respawned</code> | Игрок возродился |

## Условия

Полный список с параметрами есть в [каталоге условий](../reference/conditions.md#helix). Фракцию и класс можно указать через uniqueID или название, регистр не важен.

- <code>helix.can_join_class</code> проверяет правила схемы и свободные места.
- <code>helix.has_whitelist</code> проверяет whitelist игрока.
- <code>helix.has_flags</code> требует все указанные флаги, например <code>pet</code>.
- <code>helix.has_space</code> учитывает размер предмета и сумки.

## Действия

Полный список с правами есть в [каталоге действий](../reference/actions.md#helix).

- Количество денег: от 1 до 1 000 000. Количество предметов: от 1 до 64.
- Все действия одного ответа проверяются до выполнения. Если не хватает денег, предметов или места, ничего не спишется и не выдастся.
- Надетые предметы и непустые сумки забираются в последнюю очередь.
- <code>helix.set_faction</code> требует whitelist. С <code>whitelist = true</code> действие само выдаст его игроку.
- Класс, выданный диалогом, сохраняется и возвращается после перезахода и перезапуска сервера. Он сбрасывается при смене фракции или класса. Если мест в классе нет, он вернётся при одном из следующих заходов, когда место будет свободно.
- <code>helix.notify</code> показывает уведомление. В тексте работают переменные.

### Пример: купить воду

~~~json
"conditions": [
  { "id": "helix.has_money", "params": { "amount": 10 } }
],
"actions": [
  { "id": "helix.take_money", "params": { "amount": 10 } },
  { "id": "helix.give_item", "params": { "item": "water", "amount": 1 } },
  { "id": "helix.notify", "params": { "message": "{helix.name}, осталось {helix.money_text}" } }
]
~~~

## Память персонажа

Обычные флаги <code>core.set_flag</code> общие для всех персонажей игрока. Память хранится отдельно у каждого персонажа. Используйте её для знакомств и одноразовых наград.

~~~json
"conditions": [
  { "id": "helix.memory_is_not_set", "params": { "key": "met_boris" } }
],
"actions": [
  { "id": "helix.give_money", "params": { "amount": 100 } },
  { "id": "helix.set_memory", "params": { "key": "met_boris", "value": true } }
]
~~~

Значение может быть числом, true или false, либо строкой до 512 байт. Память удаляется вместе с персонажем.

## Переменные

| Переменная | Значение |
| --- | --- |
| <code>&#123;helix.name&#125;</code>, <code>&#123;helix.description&#125;</code>, <code>&#123;helix.id&#125;</code> | Имя, описание и ID персонажа |
| <code>&#123;helix.faction&#125;</code>, <code>&#123;helix.faction_id&#125;</code> | Название и uniqueID фракции |
| <code>&#123;helix.class&#125;</code>, <code>&#123;helix.class_id&#125;</code> | Название и uniqueID класса |
| <code>&#123;helix.money&#125;</code>, <code>&#123;helix.money_text&#125;</code> | Число и сумма с валютой схемы |
| <code>&#123;helix.flags&#125;</code> | Флаги персонажа |
| <code>&#123;helix.item_count:water&#125;</code> | Количество предмета |
| <code>&#123;helix.attribute:str&#125;</code> | Значение атрибута |
| <code>&#123;helix.memory:met_boris&#125;</code> | Значение из памяти персонажа |

## Общие действия инвентаря и валюты

Helix регистрирует [providers](./providers.md) <code>character</code>, <code>inventory</code> и <code>currency</code>. Поэтому <code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>currency.add</code> и <code>currency.take</code> тоже работают с персонажем. <code>inventory.open</code> на Helix не поддерживается. Если рядом включена ещё одна интеграция с инвентарём или валютой, например PointShop, выберите в действии provider <code>helix</code>. Без выбора Studio не сохранит такой диалог.

## Права

Действия Helix используют обычные [права Talksmith Dialogue](../reference/permissions.md). Флаги Helix не дают доступа к Studio.
