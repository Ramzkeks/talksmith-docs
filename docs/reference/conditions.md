---
title: "Condition catalog"
description: "Built-in core, DarkRP, inventory, and currency conditions."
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

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code>, and <code>currency.has_amount</code> use an explicit provider or an unambiguous auto provider.

Multiple conditions on one option use AND logic. Build separate options or routes for alternatives.
