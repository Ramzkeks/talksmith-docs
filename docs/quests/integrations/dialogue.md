---
title: "Connecting quests and dialogues"
sidebar_label: "Talksmith Dialogue"
description: "How quests and dialogues refer to each other."
sidebar_position: 2
---

[Talksmith Dialogue](../../dialogue/intro.md) is optional. When both addons are installed, the integration turns on by itself:

- a Dialogue Actor can give a quest, accept it, or be the target of a goal;
- a dialogue response can start a quest, count a goal, hand the quest in, or fail it;
- responses can be shown depending on the quest state;
- lines can contain live quest data, for example `{quest.goal:ID}`;
- both editors share one Studio window.

The integration uses public hooks and the integration registry of Dialogue, and turns on by itself. Dialogue files are not changed. All other quest features work without Dialogue.

## NPC references

The fields for the giver, the hand-in NPC, and goal NPCs accept either a quest NPC ID (`giver1`) or a Dialogue Actor: `dialogue:<ID of the Actor's usual dialogue>`. In Studio both are chosen from a list or with the crosshair.

## From a quest to a dialogue

- The `talk` goal counts when the conversation with the Actor ends normally. With its own dialogue set, the Actor opens that dialogue for this step. With `confirm`, only the `quest.confirm` action counts it.
- The `dialogue` goal counts the chosen response in the chosen line.
- If the hand-in NPC is an Actor, a ready quest is handed in when the conversation with it ends. It can be narrowed down to one dialogue, line, and response.

## From a dialogue to a quest

| Action | Parameters | Result |
| --- | --- | --- |
| `quest.start` | `quest` | Gives the quest if it is available to the player |
| `quest.confirm` | `quest`, `objective` (optional) | Counts a goal; without an ID, the conversation with this Actor |
| `quest.emit_event` | `event`, `quest` (optional) | Counts **Event** goals |
| `quest.turn_in` | `quest` | Hands in a ready quest |
| `quest.fail` | `quest`, `text` (optional) | Fails the quest. The text is shown to the player under "QUEST FAILED" and in the journal; empty: the usual text. Up to 200 bytes |
| `quest.offers` | none | Closes the conversation and opens this NPC's journal |

If `quest.start` or `quest.turn_in` cannot run, the conversation closes and the player sees the reason, for example how long the pause between repeats still lasts.

The Dialogue action `core.emit_event` also counts **Event** goals.

| Condition | True when |
| --- | --- |
| `quest.can_start` | The player can take the quest |
| `quest.not_started` | The quest is not active and was never completed |
| `quest.taken` | The quest is taken: in progress or ready to hand in |
| `quest.active` | The quest is in progress and its goals are not done yet |
| `quest.can_turn_in` | The goals are done and the quest is ready to hand in |
| `quest.completed` | The quest was completed, not counting test runs |
| `quest.objective` | The goal with the given ID is active now |

### Quest states in dialogues {#quest-states}

A quest goes through these states, and at most one of them is true at a time:

| State | Condition |
| --- | --- |
| Can be taken | `quest.can_start` |
| In progress | `quest.active` |
| Ready to hand in | `quest.can_turn_in` |

All conditions of one response or one starting rule must be true at once, so "in progress" together with "ready to hand in" never works. Use `quest.taken` for both, or make two rules. Studio warns about such pairs.

### Variables

| Variable | Text |
| --- | --- |
| `{quest.title:ID}` | Quest title |
| `{quest.status:ID}` | State |
| `{quest.goal:ID}` | Current goal with progress |
| `{quest.time:ID}` | Time left |
