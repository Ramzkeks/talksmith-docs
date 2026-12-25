---
title: "Condition catalog"
description: "Built-in core, DarkRP, Helix, inventory, and currency conditions."
sidebar_position: 3
---


## Core

| ID | Params | Check |
| --- | --- | --- |
| <code>core.flag_is_set</code> | key | Flag is truthy |
| <code>core.flag_is_not_set</code> | key | Flag is absent or false |
| <code>core.has_weapon</code> | class | Allowlisted weapon exists |
| <code>core.does_not_have_weapon</code> | class | Allowlisted weapon is absent |
| <code>core.team_is</code> | team | Exact Team ID |
| <code>core.team_is_not</code> | team | Different Team ID |
| <code>core.health_above</code> | value | Health is above value |
| <code>core.health_below</code> | value | Health is below value |
| <code>core.random_chance</code> | chance 0-1 | One cached roll |
| <code>core.is_admin</code> | none | Player:IsAdmin() |

## DarkRP

<code>darkrp.is_job</code>, <code>darkrp.has_money</code>, and <code>darkrp.is_cp</code> appear when DarkRP is available.

## Helix

These run only on a Helix server. See the [Helix page](../integrations/helix.md) for details.

| ID | Params | Check |
| --- | --- | --- |
| <code>helix.ready</code> | none | A character is selected |
| <code>helix.name_is</code> | name | The character name matches exactly |
| <code>helix.id_is</code> | id | The character ID |
| <code>helix.faction_is</code> | faction | The character is in the faction |
| <code>helix.faction_is_not</code> | faction | The character is in another faction |
| <code>helix.class_is</code> | class | The current class |
| <code>helix.can_join_class</code> | class | The class is open and not current |
| <code>helix.has_whitelist</code> | faction | The player has the faction whitelist |
| <code>helix.has_flags</code> | flags | Has every listed Helix flag |
| <code>helix.does_not_have_flags</code> | flags | At least one listed flag is missing |
| <code>helix.has_money</code> | amount | Has at least amount money |
| <code>helix.has_item</code> | item, amount | Has at least amount of the item |
| <code>helix.does_not_have_item</code> | item | Does not have the item |
| <code>helix.has_space</code> | item, amount | The items fit, bags included |
| <code>helix.attribute_at_least</code> | attribute, amount | The attribute is at least amount |
| <code>helix.memory_is_set</code> | key | Character memory holds a truthy value |
| <code>helix.memory_is_not_set</code> | key | The memory value is absent or false |
| <code>helix.memory_equals</code> | key, value | The memory value equals value |

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code>, and <code>currency.has_amount</code> use an explicit provider or an unambiguous auto provider.

Multiple conditions on one option use AND logic. Build separate options or routes for alternatives.
