---
title: "Goals"
description: "All 17 goal types and how they are counted."
sidebar_position: 2
---

A step can require all goals, any of them, or a set number.

## Talking

| Goal | ID | How it works |
| --- | --- | --- |
| Talk to an NPC | `talk` | A quest NPC or a Talksmith Dialogue Actor. With an Actor, it counts when the conversation ends, or only through a dialogue action |
| Dialogue answer | `dialogue` | The player chooses a set response in a dialogue. An empty response means any |
| Hand over | `deliver` | Give collected quest items, money, or Helix inventory items to an NPC |

## Places

![A marker shows the way to the warehouse](/img/quests/drive.jpg)

| Goal | ID | How it works |
| --- | --- | --- |
| Reach a point | `reach` | Be inside the area; being there from the start counts |
| Enter an area | `enter` | Cross the border from outside to inside |
| Leave an area | `leave` | Be inside first, then go out |
| Stay in an area | `stay` | Spend the set time inside. On leaving: reset the time, pause it, or fail |

An area is a sphere with a center and a radius. These goals can also require a vehicle: enter its tag, and the player has to arrive in it.

## Combat

| Goal | ID | How it works |
| --- | --- | --- |
| Kill NPCs | `kill` | NPC class or `*` for any, a tag, and "Count only this quest's NPCs" |
| Kill players | `kill_player` | Any player or one team. Suicides do not count |
| Destroy objects | `destroy` | Created objects with the tag and a durability above zero |
| Protect an NPC | `protect` | NPCs with the tag must survive for the set time. Losing one fails the step. Hostile NPCs with the same tag count as attackers |

A quest's own NPC counts for the owner of the quest even if another player or the world killed it.

## Items and the world

![Collecting packages in the warehouse](/img/quests/collect.jpg)

| Goal | ID | How it works |
| --- | --- | --- |
| Collect | `collect` | Picks up quest items placed on the map. Only the quest owner can take them; up to 32. [Several points and hidden items](#several-points-and-hidden-items) |
| Use | `use` | Press `E` on an object of the set class. Holding the key counts once |
| Get into a vehicle | `vehicle` | Take a seat in the created vehicle. Losing it fails the step |
| Escort an NPC | `escort` | Bring all NPCs with the tag to the area. Losing one fails the step |

### Several points and hidden items

By default all items of a **Collect** goal lie next to each other at one point. Under **More points for the items** you can add up to 31 more, with **+ My position** or **+ With crosshair**.

- Items are spread over all points evenly. If there are more points than items, the extra points stay empty.
- **Random points** chooses anew which points get the items each time the step starts. After a reconnect the items stay where they were.
- **Hidden: no markers on the items** removes the markers, so the player has to find the items. Describe where to look in the goal text or in a dialogue.

All points must be on the map of the quest.

## Other

| Goal | ID | How it works |
| --- | --- | --- |
| Wait | `timer` | The set number of seconds since the step started |
| Event | `event` | An event with the same ID. Case and outer spaces are ignored |

An event can come from a dialogue, from the "Trigger a quest event" action, from Lua, from a hook, or from the console. See the [developer guide](../developers/events.md).
