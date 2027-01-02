---
title: "Rewards"
description: "What a player can receive and when."
sidebar_position: 4
---

Rewards are granted once, when the quest is completed: health, armor, a weapon, ammo, money, a Helix item, an object in the world, a message, or a server command. In a test run they are skipped.

By default the reward comes right after the last goal. Turn off **Give the reward right after the last goal** on the **Main** tab, and the player will hand the quest in through the journal or to the chosen NPC.

## Money

Money works with DarkRP, Helix, and, in Sandbox, with the nMoney2 addon. With nMoney2 the reward goes to the wallet, and what does not fit goes to the bank account. Another system can be connected with [server hooks](../developers/economy.md). Without any of them a quest with a money reward cannot be published.

## Object in the world

This reward puts an object at a chosen point when the quest is completed: a prop, a weapon, an item such as `item_healthkit`, or an installed entity.

| Setting | What it does |
| --- | --- |
| Name for the player | The name in the message about the reward. Empty: chosen automatically |
| Who can take it | Only the player who finished the quest, or any player |
| Disappears after | Time in seconds, 600 by default. `0`: stays until the map changes |
| Freeze physics | The object stays exactly where you put it |

An object without frozen physics is lifted above the floor if its point is too low, so it does not fall under the map. A player can have up to 16 such objects: a new one replaces the oldest.

![The quest completed notification with the reward](/img/quests/quest-completed.jpg)
