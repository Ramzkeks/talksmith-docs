---
title: "Talksmith Quests"
description: "What Talksmith Quests is and where to start."
sidebar_position: 1
slug: /quests
---

Talksmith Quests is a complete quest system for Garry's Mod servers: an in-game editor for authors, and a journal, HUD tracker, and world markers for players.

A single quest can combine:

- steps with one or several goals at once;
- 17 goal types, from talking to an NPC to escorting, defending, and PvP;
- 36 actions: spawn NPCs and vehicles, move the camera, play music, teleport the player, and more;
- branches: by condition, at random, or to a chosen step;
- rewards: health, armor, weapons, ammo, money, Helix items, and server commands;
- access rules: earlier quests, jobs, factions, cooldowns, and time limits;
- quest NPCs and quest boards placed on the map.

The addon works on its own. **Sandbox, DarkRP, and Helix** are supported out of the box, and with [Talksmith Dialogue](../dialogue/intro.md) installed, quests and dialogues can refer to each other.

![A fight goal: the player and two enemies in an alley](/img/quests/fight.jpg)

## Where to begin

| Goal | Start here |
| --- | --- |
| Install the addon | [Installation](./getting-started/installation.md) |
| Make a first quest | [Quick start](./getting-started/quick-start.md) |
| Learn the editor | [Talksmith Quests Studio](./studio.md) |
| Choose goals and actions | [Goals](./building/goals.md) and [Actions](./building/actions.md) |
| See ready recipes | [Worked examples](./building/examples.md) |
| Connect quests and dialogues | [Talksmith Dialogue](./integrations/dialogue.md) |
| Extend the addon with Lua | [For developers](./developers/overview.md) |

This documentation describes version 0.3.0. The source code is on [GitHub](https://github.com/Ramzkeks/talksmith_quests).

## How a quest is made

1. Create a quest and choose its first goal.
2. Add steps and goals.
3. Add actions: who appears, what happens, and when.
4. Choose the reward.
5. Decide where the quest is taken: the journal, an NPC, or a quest board.
6. Check it and play a test run.
7. Publish it for the players.

```text
The player takes a quest
          ↓
A step starts and its actions run
          ↓
The player completes the goals
          ↓
Next step, branch, or finish
          ↓
The reward is granted once
```

## Main features

| Feature | What it provides |
| --- | --- |
| In-game editor | Create, check, test, and publish quests without leaving the server |
| Step-based goals | Several goals in one step: all of them, any of them, or a set number |
| Points on the map | Pick places with your crosshair or your own position instead of typing coordinates |
| Quest objects | Spawned NPCs, props, and vehicles belong to one player's quest and are removed when it ends |
| Safe test run | Play your draft yourself before publishing; quest rewards are not granted |
| Ready-made examples | Patrol, supply run, two waves, defense, daily quest, and an NPC job |
| Journal and HUD | Available, active, and finished quests, a tracker, markers, and notifications with sounds |
| Server style | Colors, HUD side and size, notifications, and sounds for all players |
| Several editors | A save or publish made from an outdated copy never silently overwrites newer work |
| Separate permissions | Editing, publishing, testing, and NPC placement are allowed separately |
