---
title: "Helix"
description: "Dialogues on Helix servers: characters, factions, items, money, and memory."
sidebar_position: 5
---


Talksmith Dialogue works with any Helix schema. The <code>helix</code> integration connects on its own when the server runs Helix. You do not need to enable it, and it cannot be switched off.

## Quick start

1. Install Talksmith Dialogue on a Helix server and choose a character.
2. Open Studio and create a dialogue.
3. In conditions and actions, choose entries named **Helix**.
4. Pick items, factions, classes, and attributes from the list. Studio shows the entries of your schema.
5. Publish the dialogue and place an Actor.

Studio includes a ready example, <code>integration_helix_test</code>. Its <code>water</code> item and <code>citizen</code> faction are samples. Replace them with entries from your schema.

## Character and conversation

Conditions, actions, and variables belong to the current character, not to the player. A conversation cannot start without a character, while tied, or while unconscious.

An open conversation closes for one of these reasons:

| Reason | When |
| --- | --- |
| <code>character_changed</code> | The player chose another character |
| <code>character_removed</code> | The character was deleted |
| <code>restricted</code> | The character was tied |
| <code>fallover</code> | The character fell unconscious |
| <code>respawned</code> | The player respawned |

## Conditions

The [condition catalog](../reference/conditions.md#helix) has the full list with parameters. A faction or class can be given by uniqueID or display name, in any letter case.

- <code>helix.can_join_class</code> checks the schema rules and free slots.
- <code>helix.has_whitelist</code> checks the player's whitelist.
- <code>helix.has_flags</code> requires every listed flag, for example <code>pet</code>.
- <code>helix.has_space</code> takes item size and bags into account.

## Actions

The [action catalog](../reference/actions.md#helix) has the full list with permissions.

- Money amounts range from 1 to 1,000,000. Item amounts range from 1 to 64.
- All actions of one response are checked before anything runs. If money, items, or space are missing, nothing is taken or given.
- Equipped items and bags that are not empty are taken last.
- <code>helix.set_faction</code> requires a whitelist. With <code>whitelist = true</code> the action grants it to the player.
- A class given by a dialogue is saved and returns after a relog or a server restart. It resets when the faction or class changes. If the class is full, it returns on a later join when a slot is free.
- <code>helix.notify</code> shows a notification. Variables work in its text.

### Example: buy water

~~~json
"conditions": [
  { "id": "helix.has_money", "params": { "amount": 10 } }
],
"actions": [
  { "id": "helix.take_money", "params": { "amount": 10 } },
  { "id": "helix.give_item", "params": { "item": "water", "amount": 1 } },
  { "id": "helix.notify", "params": { "message": "{helix.name}, you have {helix.money_text} left" } }
]
~~~

## Character memory

Regular <code>core.set_flag</code> flags are shared by all of a player's characters. Memory is stored separately for each character. Use it for introductions and one-time rewards.

~~~json
"conditions": [
  { "id": "helix.memory_is_not_set", "params": { "key": "met_boris" } }
],
"actions": [
  { "id": "helix.give_money", "params": { "amount": 100 } },
  { "id": "helix.set_memory", "params": { "key": "met_boris", "value": true } }
]
~~~

A value can be a number, true or false, or a string of up to 512 bytes. Memory is deleted together with the character.

## Variables

| Variable | Value |
| --- | --- |
| <code>&#123;helix.name&#125;</code>, <code>&#123;helix.description&#125;</code>, <code>&#123;helix.id&#125;</code> | Character name, description, and ID |
| <code>&#123;helix.faction&#125;</code>, <code>&#123;helix.faction_id&#125;</code> | Faction name and uniqueID |
| <code>&#123;helix.class&#125;</code>, <code>&#123;helix.class_id&#125;</code> | Class name and uniqueID |
| <code>&#123;helix.money&#125;</code>, <code>&#123;helix.money_text&#125;</code> | The number and the amount in the schema currency |
| <code>&#123;helix.flags&#125;</code> | Character flags |
| <code>&#123;helix.item_count:water&#125;</code> | Item count |
| <code>&#123;helix.attribute:str&#125;</code> | Attribute value |
| <code>&#123;helix.memory:met_boris&#125;</code> | A value from character memory |

## Generic inventory and currency actions

Helix registers the <code>character</code>, <code>inventory</code>, and <code>currency</code> [providers](./providers.md). This means <code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>currency.add</code>, and <code>currency.take</code> also work with the character. <code>inventory.open</code> is not supported on Helix. When another inventory or currency integration is enabled, such as PointShop, choose the <code>helix</code> provider in the action. Studio does not save the dialogue until a provider is selected.

## Permissions

Helix actions use the regular [Talksmith Dialogue permissions](../reference/permissions.md). Helix flags do not grant access to Studio.
