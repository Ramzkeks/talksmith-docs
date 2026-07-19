---
title: "Providers"
description: "Универсальные inventory, currency и другие backend-контракты."
sidebar_position: 3
---


Provider позволяет диалогу использовать общий ID вместо жёсткой привязки к одному addon.

## Универсальные IDs

~~~text
inventory.has_item
inventory.has_space
inventory.give_item
inventory.take_item
inventory.open
inventory.item_count

currency.has_amount
currency.add
currency.take
~~~

## Выбор backend

Параметр <code>provider</code> принимает явный ID или <code>auto</code>. Auto выбирает backend только при одном доступном provider с требуемым методом. Два подходящих inventory дают nil и требуют явного выбора. <code>priority</code> является metadata и не устраняет неоднозначность.

## Inventory contract

~~~lua
{
    get_item_count = function(self, player, itemID) end,
    can_receive = function(self, player, itemID, amount) end,
    give_item = function(self, player, itemID, amount) end,
    take_item = function(self, player, itemID, amount) end,
    open = function(self, player) end,
}
~~~

## Currency contract

Типичный backend реализует <code>get_amount</code>, <code>add</code> и <code>take</code>. Mutating методы должны возвращать false при отказе и проводить native preflight до изменения баланса.
