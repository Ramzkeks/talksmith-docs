---
title: "Action catalog"
description: "Built-in core, DarkRP, Helix, inventory, and currency actions."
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

## Helix

These run only on a Helix server. See the [Helix page](../integrations/helix.md) for details.

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>helix.give_money</code> | amount | talksmith.actions.economy |
| <code>helix.take_money</code> | amount | talksmith.actions.economy, dangerous |
| <code>helix.give_item</code> | item, amount | talksmith.actions.inventory |
| <code>helix.take_item</code> | item, amount | talksmith.actions.inventory, dangerous |
| <code>helix.set_faction</code> | faction, whitelist | talksmith.actions.jobs, dangerous |
| <code>helix.set_class</code> | class | talksmith.actions.jobs, dangerous |
| <code>helix.give_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.take_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.add_attribute</code> | attribute, amount | talksmith.actions.progression |
| <code>helix.notify</code> | message | safe |
| <code>helix.set_memory</code> | key, value | safe |
| <code>helix.clear_memory</code> | key | safe |

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code>, and <code>currency.take</code> route through the selected provider.

Integration-specific IDs are listed in the [integration catalog](../integrations/bundled.md). Studio displays their exact parameters from the server catalog.
