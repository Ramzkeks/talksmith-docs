---
title: "Game modes"
description: "What works on Sandbox, DarkRP, and Helix."
sidebar_position: 1
---

The game mode is detected automatically.

| | Sandbox | DarkRP | Helix |
| --- | --- | --- | --- |
| Goals, actions, and rewards | Yes | Yes | Yes |
| Money | nMoney2 or hooks | Yes | Yes, character money |
| Inventory items | No | No | Yes |
| Who can take a quest | Teams | Jobs | Factions and classes |
| Whose progress is saved | Player | Player | Character |

On Helix every character has their own quests and history. Switching characters works like leaving the server: the quest continues when the character returns.

In Sandbox the nMoney2 addon is found automatically: quests can give, take, and check its money. The wallet and the bank account count together, and money is taken from the wallet first. This does not depend on the nMoney2 switch in Talksmith Dialogue.

A custom economy can be connected with [three server hooks](../developers/economy.md).
