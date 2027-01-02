---
title: "Frequently asked questions"
description: "Short answers to common questions."
sidebar_position: 5
---

## Do I need to program to make a quest?

No. Goals, actions, branches, rewards, and NPCs are all configured in Studio.

## Is Talksmith Dialogue required?

No. Only goals that refer to a dialogue need it.

## Is DarkRP or Helix required?

No. They add money, items, jobs, and factions. In Sandbox, money can come from the nMoney2 addon.

## Can several players do the same quest at once?

Yes. Each player has their own progress, NPCs, and items.

## What happens when a player disconnects or the map changes?

By default the quest is paused and continues when the player returns. On another map it waits, and the journal shows which map is needed.

## Why can a failed quest not be taken again?

The pause between repeats also counts after a failure. The player sees in how long the quest can be taken again. Set the pause to `0` to allow it at once. See [Access to a quest](../building/access.md#repeats-and-limits).

## Why does a dialogue not open its line when the quest is ready?

"In progress" stops being true as soon as the goals are done: then the quest is "ready to hand in". Use `quest.can_turn_in` for that line, or `quest.taken` for both states. See [Quest states in dialogues](../integrations/dialogue.md#quest-states).

## Can players change published quests?

No. Ordinary players cannot open Studio or receive quest drafts.

## How should I report a problem?

Open an [issue](https://github.com/Ramzkeks/talksmith_quests/issues) with reproduction steps, console or server errors, the map, and the game mode. If the problem affects one quest, attach its exported JSON.
