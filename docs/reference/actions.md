---
title: "Action catalog"
description: "Built-in core, DarkRP, inventory, and currency actions."
sidebar_position: 2
---


## Core

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>core.set_flag</code> | key, value | safe |
| <code>core.clear_flag</code> | key | safe |
| <code>core.give_weapon</code> | class | talksmith.actions.inventory |
| <code>core.take_weapon</code> | class | talksmith.actions.inventory |
| <code>core.give_health</code> | amount | talksmith.actions.inventory |
| <code>core.give_armor</code> | amount | talksmith.actions.inventory |
| <code>core.play_sound</code> | sound | safe, allowlist |
| <code>core.change_team</code> | team | talksmith.actions.jobs |
| <code>core.emit_event</code> | event, data | talksmith.actions.events, dangerous |
| <code>core.close_dialogue</code> | none | safe |
| <code>core.open_dialogue</code> | dialogue | safe, dependency preflight |

Weapon actions are accepted only when their class is present in the active allowlist described on the [configuration page](configuration.md). Preview reports the action but does not grant or remove a real weapon.

## DarkRP

These register only after DarkRP loads.

| ID | Params | Permission |
| --- | --- | --- |
| <code>darkrp.change_job</code> | job command | talksmith.actions.jobs, dangerous |
| <code>darkrp.give_money</code> | amount | talksmith.actions.economy |
| <code>darkrp.take_money</code> | amount | talksmith.actions.economy, dangerous |

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code>, and <code>currency.take</code> route through the selected provider.

Integration-specific IDs are listed in the [integration catalog](../integrations/bundled.md). Studio displays their exact parameters from the server catalog.
