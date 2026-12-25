---
title: "Worked examples"
description: "Escort, defense, drive, and a story with a choice."
sidebar_position: 7
---

## Escort

![Escorting a witness to the hotel](/img/quests/escort.jpg)

1. Add the goal **Escort an NPC**: tag `guide`, and the destination area.
2. When the goal starts, add **Create NPC**: `npc_citizen`, tag `guide`, attitude **Friendly**, health 200, removed when the quest ends.
3. Leave **The NPC follows the player** on.

The player leads the NPC to the area. If the NPC dies, the step fails.

## Defense

1. Add the goal **Protect an NPC**: tag `medic`, 60 seconds.
2. When the goal starts, create a friendly NPC with the tag `medic`.
3. Add another **Create NPC** with a hostile class and the tag `raiders`.

## Drive

1. When the goal starts, add **Create vehicle**: Sandbox list, `Jeep`, tag `car`, removed when the quest ends.
2. Add the goal **Get into a vehicle**, tag `car`.
3. In the next step add **Reach a point** and enter `car` as the required vehicle.

## A story that remembers a choice

1. When an optional task is completed, add 1 to the variable `helped`.
2. In a later step choose **What next → By a condition** and compare `helped` with 1.
3. Pick a step for each result. The variable is kept after reconnecting.
