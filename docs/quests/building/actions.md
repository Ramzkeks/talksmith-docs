---
title: "Actions"
description: "All 36 actions and what is configured in them."
sidebar_position: 3
---

Actions are on the right of the step page. Each one runs at a chosen moment: when the goal starts, on progress, on completion, on leaving, on failure, or on cancel.

## Objects and NPCs

| Action | ID | What is configured |
| --- | --- | --- |
| Create NPC | `spawn_npc` | Class, tag, count, spacing, place, model, weapon, health, attitude to the player, look, when to remove |
| Create entity | `spawn_entity` | A prop or a registered entity, tag, count, place, look, frozen physics, durability |
| Create vehicle | `spawn_vehicle` | A vehicle from the Sandbox list or a registered vehicle class, tag, place, look |
| Create object | `spawn` | The simple older form for basic classes, kept for existing quests |
| NPC movement | `move_npc` | Send a tagged group to a point, or make it follow the player |
| Change NPC attitude | `npc_relationship` | Hostile, friendly, or neutral |
| Remove objects by tag | `remove_entities` | Tag and delay |
| Remove vehicle | `remove_vehicle` | Tag and delay. Passengers get out first |
| Remove created objects | `cleanup` | Removes everything this run has created |

## The player

| Action | ID | What is configured |
| --- | --- | --- |
| Health / Armor | `health`, `armor` | Adds an amount, up to the maximum |
| Set health / Set armor | `set_health`, `set_armor` | Sets an exact value |
| Weapon / Remove weapon | `weapon`, `remove_weapon` | Weapon class |
| Ammo | `ammo` | Ammo type and amount |
| Take all weapons | `strip_weapons` | Can keep the loadout and return it when the quest ends in any way |
| Give back the kept weapons | `restore_weapons` | Returns weapons, magazines, spare ammo, and the active weapon |
| Move player | `teleport` | Place and view direction. The place must have room for a player |
| Respawn point | `respawn_point` | A temporary respawn point for this run |

## Money and items

| Action | ID | What is configured |
| --- | --- | --- |
| Money | `money` | DarkRP, Helix, nMoney2, or a custom economy |
| Take money | `take_money` | Takes what the player has if it is less than the amount |
| Give an item | `give_item` | Helix item and count. What does not fit drops nearby |
| Take an item | `take_item` | Helix item and count. Worn items and filled bags are not touched |

## Presentation

| Action | ID | What is configured |
| --- | --- | --- |
| Message | `notice` | Text for the player |
| Camera | `camera` | Start and end positions, angles, field of view, duration, skipping with Space |
| Stop camera | `stop_camera` | Ends the camera of this run |
| Music | `music` | A sound file or an HTTPS link, volume, repeat |
| Stop music | `stop_music` | Stops the music of this run |
| Show the player to other teams | `track_player` | Teams, caption, and duration. Only those teams receive the position |
| Remove the player's marker | `untrack_player` | Stops the tracking |

## Flow and server

| Action | ID | What is configured |
| --- | --- | --- |
| Add time | `add_time` | Extends the time limit |
| Change timer | `manage_time` | Quest or step timer: add, set, reset, or remove |
| Change quest variable | `set_variable` | Sets or adds a number. Each run has its own variables |
| Trigger a quest event | `quest_event` | Counts the player's "Event" goals, including those in another quest |
| Server command | `console_command` | Command name and separate arguments, with `{steamid64}` and `{userid}`. `superadmin` only |
