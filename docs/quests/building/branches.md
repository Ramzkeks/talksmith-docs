---
title: "Branches and conditions"
description: "How a quest continues after a step."
sidebar_position: 5
---

The **What next** block of a step decides how the quest continues:

| Option | Result |
| --- | --- |
| Next in order | The step below |
| Go to a step | The chosen step |
| Random step | One of several, by weight. A weight of 3 is three times as likely as 1 |
| By a condition | Different steps for "yes" and "no" |
| Finish the quest | Straight to the reward |

| Condition | ID |
| --- | --- |
| Another quest is completed | `completed` |
| Player's team | `team` |
| Quest variable: equal, not equal, greater, less, at least, at most | `variable` |
| Has a weapon | `has_weapon` |
| Quest items collected | `has_item` |
| Has money | `has_money` |
| Has an inventory item (Helix) | `has_game_item` |
| Job, faction, or class | `job` |

A loop needs a visit limit on one of its steps. A quest with an endless loop, a missing target step, or invalid weights cannot be published.
