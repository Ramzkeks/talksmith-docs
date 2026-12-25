---
title: "Providers"
description: "Generic inventory, currency, and other backend contracts."
sidebar_position: 3
---


A provider lets a dialogue use a generic ID instead of binding directly to one addon.

## Generic IDs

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

## Backend selection

The <code>provider</code> parameter accepts an explicit ID or <code>auto</code>. Auto selects a backend only when exactly one available provider implements the required method. Two matching inventories produce nil and require an explicit choice. <code>priority</code> is metadata and does not resolve ambiguity.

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

A typical backend implements <code>get_amount</code>, <code>add</code>, and <code>take</code>. Mutating methods must return false on rejection and perform native preflight before changing the balance.
