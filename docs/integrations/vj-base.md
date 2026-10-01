---
title: "VJ Base"
description: "Optional VJ NPC dialogue, spawning, and personal combat."
sidebar_position: 4
---

# VJ Base: dialogue on combat NPCs

The integration is **disabled by default**, even when VJ Base is installed. Enable **VJ Base → Enabled** under Talksmith Dialogue Studio integration settings. The choice is saved in server settings and requires `talksmith.integrations.manage`.

Supported ground NPCs use VJ human/creature bases with modern `SetState`, `ForceSetEnemy`, and `SetRelationshipMemory` APIs. Unsupported movement types and player-controlled NPCs are rejected when binding. Passive behavior is rejected when starting combat. Flying NPCs, vehicles, and custom AI may need a dedicated adapter. Compatibility is checked through actual APIs and behavior, not a class name or a “Hostile” label.

Disabling the integration closes VJ conversations, fails active fights, removes bindings, and restores normal AI control to existing NPCs. Only personal targets spawned by Talksmith Dialogue are removed. Re-enabling allows new bindings; it does not resume old scenes. Ordinary Actor dialogues continue working. Disabled integration actions and new bindings are rejected; saved VJ dialogue documents are retained.

## Bind an existing NPC

1. Spawn a real VJ NPC normally.
2. Save a dialogue in Talksmith Dialogue Studio.
3. Aim at the NPC from less than 256 units away and choose the VJ dialogue binding with peaceful staging in **Actor and scene**.
4. Press `E` on the NPC. The same entity becomes the dialogue speaker and combat target.

Peaceful staging (`staged`) pauses the NPC as soon as it is bound, including hostile variants, and protects it from damage before combat. Native behavior (`native`) pauses AI only during conversation and restores it when the dialogue closes. A hostile NPC in native mode can attack before or after the conversation.

Binding does not change the NPC's model, weapon, health, scale, or collisions. Actor appearance settings and arbitrary dialogue gestures are not applied to VJ NPCs because animation events may trigger attacks. Dialogue text, audio, name, subtitle, theme, and camera use the shared speaker interface.

Bindings last for the lifetime of the entity. Saved **Actor** layouts do not save or recreate VJ NPCs. For persistent map NPCs, bind through trusted server spawn code after creating the NPC. Do not persist an EntIndex as a permanent identity. Unbinding restores AI control. The editor rejects unbinding during a conversation or fight, and for personal targets.

## Start combat

Use this as the only action in the selected response's action list:

```json
{
  "id": "vj.start_combat",
  "params": {
    "result_flag": "contract_result",
    "success_flag": "contract_success",
    "failure_flag": "contract_failed",
    "active_flag": "contract_active",
    "timeout": 300
  }
}
```

`result_flag` is required and stores `active`, `success`, or `failed`. The other flags are optional; all supplied flag names must differ. Starting combat clears success/failure and sets active. Any outcome clears active. Related flags are written together with rollback on failure.

The action closes the dialogue, releases the AI hold, sets the relationship to the owner, and assigns that player as the enemy. It does not replace a regular NPC with a hostile class. Standard VJ/Source enemy selection is restricted to the owner during the attempt. Disabled AI and `ai_ignoreplayers` prevent combat without changing global server settings.

Do not combine this action with rewards or other actions in one list. Combat commits after the list succeeds. Put additional actions in separate nodes. This also prevents the reward transaction journal from repeating a combat transition.

Use `vj.result_is` with `result_flag` and `result` to branch on outcomes. Use `core.flag_is_set` / `core.flag_is_not_set` for the optional boolean flags. Do not check the string result with a boolean flag condition: `failed` is also a nonempty string. Grant rewards separately and guard them with a reward-claimed flag.

## Ownership and outcomes

- Each player has at most one active combat attempt; each NPC has one conversation or fight. VJ conversations are exclusive even if `use_limit` is off.
- Success requires the owner to kill that exact NPC, directly or through a projectile with an explicit owner. Others may help, but another player's finishing blow fails the attempt. Previous damage alone does not grant credit.
- Owner death/disconnect, target removal, and timeout fail the attempt.
- Results belong to the owner's SteamID64, not the NPC class or all players. Attempt records prevent duplicate credit. After a restart, unfinished combat recovers as failure when the player joins. A completed success record reapplies only flags, never rewards.
- A living personal target is removed on failure. VJ handles death and corpses after a kill. An existing bound world NPC stays in the world and returns to its binding mode; health is not reset.
- Closing dialogue before combat does not create or fail a combat attempt. The default combat timeout is 300 seconds.

During conversation, standard enemy detection, following, and attacks are paused. The NPC turns toward its current speaker along the shortest arc with a speed limit. `E` does not enable VJ following. Leaving, dying, disconnecting, changing/deleting the document, and session timeout release the session. `core.open_dialogue` retains the hold across dialogue transitions. Settings and timers are restored; interrupted attacks and movement routes are not replayed, and AI resumes from idle.

## Spawn a personal target at coordinates

`vj.spawn_target` creates a separate NPC with a dialogue for the initiating player. Required parameters are `class`, `dialogue`, `map`, `x`, `y`, and `z`. Optional parameters are `yaw`, `weapon`, and `lifetime`. It must be the only action in its list.

Enter coordinates as numbers for the intended map. The point must be inside the world and unoccupied. The spawner never selects a random replacement position.

The class must be registered in the server's `VJBASE_SPAWNABLE_NPC` and inherit a supported base. Arbitrary entity classes are rejected. Weapon selection uses the NPC registration, defaulting to its first weapon; an explicit weapon must be in that list. `AdminOnly` is respected. `Talksmith.Config.vj_allowed_classes` can restrict classes; an empty array blocks all. The default global personal-target limit is 32, configurable with `Talksmith.Config.vj_max_targets`.

Each player can have one personal target at a time. It waits in staged mode, and only its owner can talk to it. `vj.has_target` checks for that target or an active attempt. Waiting expires after `lifetime` seconds, default 600; combat uses its own `timeout`. Owner death/disconnect removes a waiting target. Combat result flags are not written before combat starts: configure assignment acceptance/failure separately if needed.

NPCs share the same world. A second target cannot spawn at an occupied point; provide a retry path in the dialogue.

### Recruiter → new target

On the recruiter's response, select `vj.spawn_target`. Set the registered NPC class, the already imported target dialogue's ID, map, coordinates, and optional yaw. The new NPC automatically receives staged mode and the current player as owner. Use `vj.start_combat` in the target dialogue to start fighting that player.

If accepting the assignment requires a flag, put `core.set_flag` in the next node's actions and connect the spawning response to it through `next`. That node is reached after successful spawning. If the point is occupied, spawning fails; allow the player to talk to the recruiter again. This is dialogue-triggered spawning, not VJ persistence through the legacy Actor layout. Quest names and Mafia classes are not hardcoded.

## Server API

Call from trusted server code after VJ NPC and Talksmith Dialogue initialization:

```lua
local ok, reason = Talksmith.VJ.Bind(npc, "dialogue_id", { mode = "native" })
Talksmith.VJ.Unbind(npc)

-- Same parameters as the vj.spawn_target action.
-- Returns an entity or nil, reason; validates class, map, and position.
local target, spawnReason = Talksmith.VJ.SpawnTarget(player, params)
```

Hooks:

- `Talksmith.VJTargetCreated(player, npc, dialogueID)`
- `Talksmith.VJCombatStarted(player, npc, resultFlag)`
- `Talksmith.VJCombatEnded(player, npc, result, reason, resultFlag)`

Editor binding requires `talksmith.actors.manage`. Publishing combat/spawn actions requires `talksmith.actions.events`. Dialogue JSON contains registered actions and scalar parameters, never arbitrary executable Lua.

## Shared world and compatibility limits

Combat is not an isolated instance or visibility phase. Everyone sees the NPC, which retains normal collisions and can be blocked by players or props. Other players can damage it during combat. Physgun movement is blocked during conversation and combat. Administrators can reposition a staged NPC while it waits; other addons’ ownership and physgun restrictions still apply. Direct damage from the combat target and projectiles with correct ownership is blocked against unrelated players/NPCs. Props, secondary explosions, fire, chain reactions, and assistance from other NPCs are not isolated.

The adapter intercepts standard VJ methods and known callbacks on the individual entity, not globally on the class. Addons with custom Think logic, external timers, unusual projectile ownership, or API bypasses require separate checks/adapters. Avoid controllers and other AI tools during a scene. Complete suspension of arbitrary custom Lua timers is not guaranteed.

## Existing content and in-game checks

Dialogue schema remains version 3. Old dialogues and Actor layouts gain no required fields. The Actor spawner and layout format remain unchanged. Optional VJ modules load after the core server modules with error handling so an adapter failure does not stop core registration. The single-action restriction applies only to the new VJ actions.

Verify each intended regular and hostile NPC class on a server with two clients:

1. Staged/native binding, approaching, repeated `E`, and exclusion of the second player.
2. Idle/weapon animation, smooth turning across ±180°, moving speakers, and external damage.
3. Closing, distance cancellation, death, disconnect, timeout, and document changes before combat.
4. Combat with the same entity, targeting the owner without switching to a helper.
5. Owner kill, helper finishing blow, owned projectiles, world/prop kills, and NPC removal.
6. Owner death/disconnect in combat, timeout, duplicate death events, and server restart.
7. Coordinate spawning, occupied points, wrong map/class/weapon, and target limits.
8. A supported ground creature-base NPC, and legacy Actor operation without VJ Base.

For example, Sentry's Classic Mafia provides `npc_vj_senirishmobthug` and `npc_vj_senirishmobthugh`. These are examples for checking different relationship setups, not special cases in the integration.

## Step-by-step Studio workflow

### Before you start

Install Talksmith Dialogue, VJ Base, and the addon that supplies your chosen NPC on the server; clients need the corresponding models and materials. VJ Base alone does not supply every third-party NPC class. Open Studio with `talksmith_menu`, go to **Settings → Integrations**, enable VJ Base, and confirm its status is active. You also need permission to edit/publish dialogues, manage Actors, and publish event actions. DarkRP is required only for the optional money reward below.

Create and save two documents, for example `contract_giver` and `contract_target`. These are arbitrary document IDs, not NPC class names. Keep them unique. Importing a document only opens a draft: save it before referring to its ID from another dialogue.

Choose your target workflow:

| Workflow | Setup | Ownership |
| --- | --- | --- |
| Existing world NPC | Aim at a VJ NPC and bind the saved target document from Actor and scene | One shared NPC; exclusive conversation, then combat owned by its initiating player |
| Spawn after an answer | Add `vj.spawn_target` to the giver's response | A new target belongs to the player who selected that answer |
| NPC restored by your map system | Call `Talksmith.VJ.Bind` after your server spawner creates it | Determined by your binding options; not saved by Actor layout |

Place the giver as an ordinary Talksmith Dialogue Actor. Do not also place `contract_target` as a normal Actor when you intend to talk to a VJ target. A normal Actor is not turned into a combat NPC by selecting a VJ action.

### Add the spawn response

Select the giver's node, add a response such as “I accept”, open its action picker, and search for the stable ID `vj.spawn_target`. Fill in the parameters below. The block is an **action fragment**, not a complete importable dialogue.

Use the magnifying glass beside `class` to search eligible VJ NPCs by name or class ID. The server filters supported classes, configured class restrictions, and AdminOnly access. The `weapon` picker lists equipment supported by the selected NPC; changing `class` clears the previous equipment. Class rows can copy their IDs, and parameter fields can insert text from Studio's recent clipboard with Undo support. Manual input remains available; server-side spawn validation still applies.

```json
{
  "id": "vj.spawn_target",
  "params": {
    "class": "npc_vj_senirishmobthug",
    "dialogue": "contract_target",
    "map": "gm_construct",
    "x": 100,
    "y": 200,
    "z": 0,
    "yaw": 90,
    "lifetime": 600
  }
}
```

The class is an example from Sentry's Classic Mafia. Replace it with a registered supported class from your server. The coordinates are illustrative, **not a verified free spawn point**. Use the real map name and a clear point on the floor, with enough room for the NPC's full bounds. X/Y/Z are world position; yaw is horizontal facing. They are not dialogue graph coordinates. Read position/angles using your server's map or entity tools; do not use screenshot pixels or a node's editor position.

Connect this response to a new node, such as `accepted`. In that node's actions, set `contract_assigned` to true and clear old `contract_result`, `contract_success`, `contract_failed`, and `contract_combat_active` flags. Use `core.set_flag` and `core.clear_flag` from the action picker. Keep those actions out of the spawn action's list. This ordering avoids marking the assignment accepted when spawning fails.

### Configure the target and reward

In `contract_target`, add a response such as “Your time is up”. Require `core.flag_is_set` with `key = contract_assigned` and `core.flag_is_not_set` with `key = contract_completed`. Its only action is `vj.start_combat`, using the flags from the combat example above but with `active_flag = contract_combat_active`. Do not use the assignment flag as the combat-active flag: they describe different states.

At the giver, add an “It is done” response with these conditions:

```json
[
  { "id": "vj.result_is", "params": { "result_flag": "contract_result", "result": "success" } },
  { "id": "core.flag_is_not_set", "params": { "key": "contract_reward_claimed" } }
]
```

For DarkRP, give that response the following action list:

```json
[
  { "id": "darkrp.give_money", "params": { "amount": 500 } },
  { "id": "core.set_flag", "params": { "key": "contract_reward_claimed", "value": true } },
  { "id": "core.set_flag", "params": { "key": "contract_completed", "value": true } },
  { "id": "core.set_flag", "params": { "key": "contract_assigned", "value": false } }
]
```

In Sandbox, omit `darkrp.give_money`; keep the completion flags. Do not expect a DarkRP action to import or execute when DarkRP is absent. Hide the initial acceptance response after `contract_completed` or `contract_reward_claimed` is set. For a repeatable contract, design an explicit new-round reset rather than clearing reward protection every time the giver opens.

Add a failure response conditioned on `vj.result_is` with `result = failed`. A retry response can spawn a fresh target and lead to the same `accepted` reset node. Keep a retry route for pre-combat disappearance as well: a waiting target may expire or be removed after owner death before any combat result is recorded. `vj.has_target` reports whether the player still has a target; it does not identify a quest or dialogue. A boolean assignment flag alone is not proof that an NPC exists. Duplicate spawns are rejected, so retrying while an old target remains does not create a second one.

### Flags used by the example

| Flag | Meaning / writer |
| --- | --- |
| `contract_assigned` | Assignment accepted; set by your dialogue |
| `contract_result` | String combat outcome; written by VJ integration |
| `contract_success`, `contract_failed` | Optional boolean outcome flags; written by VJ integration |
| `contract_combat_active` | True only during combat; written by VJ integration |
| `contract_completed` | Assignment turned in; set by your dialogue |
| `contract_reward_claimed` | Prevents a repeated payout; set by your dialogue |

Use a different prefix for each independent quest. Boolean values must be JSON `true` / `false`, not strings. The integration does not automatically invent assignment, completion, or reward flags.

## Minimal node map: build this first

If Studio is new to you, first read [your first dialogue](../getting-started/first-dialogue.md) and [the graph editor](../studio/graph.md). The following map uses the same keys as this guide and a personal spawned target. All conditions listed in a row must pass.

**Do not set `contract_success = true` or `contract_result = success` in the target's lines or responses.** `vj.start_combat` begins an attempt; the integration records success only when the owner actually kills that target. Turning in the assignment and receiving money happen separately at the giver.

| Document / node | Response | Conditions | Actions and destination |
| --- | --- | --- | --- |
| Giver / `greeting` | I accept | `core.flag_is_not_set`: `contract_assigned`, `contract_completed`, `contract_reward_claimed` | Only `vj.spawn_target`; connect to `accepted` |
| Giver / `accepted` | I'll find him | None | Put acceptance/reset actions on this **node**, not this response; end conversation with the response |
| Target / `greeting` | Your time is up | `core.flag_is_set`: `contract_assigned`; `core.flag_is_not_set`: `contract_success`, `contract_failed`, `contract_completed`, `contract_reward_claimed` | Only `vj.start_combat`; end of dialogue |
| Giver / `greeting` | Not yet | `core.flag_is_set`: `contract_assigned`; `core.flag_is_not_set`: `contract_success`, `contract_failed`, `contract_completed` | No actions; end conversation |
| Giver / `greeting` | It is done | `vj.result_is`: `contract_result = success`; `core.flag_is_not_set`: `contract_reward_claimed`, `contract_completed` | Reward/completion list above; end conversation |
| Giver / `greeting` | Let me try again | `core.flag_is_set`: `contract_assigned`; `core.flag_is_not_set`: `contract_success`, `contract_completed`, `contract_reward_claimed` | Only `vj.spawn_target`; connect to `accepted` |

For each comma-separated flag above, add a separate condition in Studio. In the `accepted` node, set `contract_assigned` to boolean true and clear `contract_result`, `contract_success`, `contract_failed`, and `contract_combat_active`. Leave completion/reward flags untouched. Set each document's start node to `greeting`. Use the response's end connection where the table says “end”; the fight action closes the conversation itself.

The retry response also covers a target that expired before combat, without relying on a failure flag that does not yet exist. It can be visible while a target remains, but spawning will safely reject that duplicate. After a successful kill, `contract_success` hides retry until turn-in, preserving the result and pending reward. Use the optional `success_flag` and `failure_flag` parameters in the combat action for this map to work as written.

Save both documents, place only the giver as an ordinary Actor, then test outside Preview: accept → find the spawned NPC → select the combat response → kill it yourself → return to the giver → claim the reward → reopen the giver and confirm that acceptance and reward are hidden. Repeat with death and another player's finishing blow. Sandbox needs no money action. Free coordinates and your installed NPC class still have to be supplied by you.

## Complete parameter reference

### `vj.spawn_target`

| Parameter | Required | Limits / default |
| --- | --- | --- |
| `class` | Yes | Registered supported VJ class, up to 128 characters |
| `dialogue` | Yes | Existing saved document ID, up to 64 characters |
| `map` | Yes | Exact current map name, up to 128 characters |
| `x`, `y`, `z` | Yes | Numbers from -32768 to 32768; valid free world position |
| `yaw` | No | -360 to 360; default 0 |
| `weapon` | No | Up to 128 characters; registered weapon list only; defaults to first registered weapon |
| `lifetime` | No | 30–3600 seconds; default 600, waiting time before combat |

### `vj.start_combat`

| Parameter | Required | Limits / default |
| --- | --- | --- |
| `result_flag` | Yes | Valid flag key, up to 64 characters |
| `success_flag` | No | Boolean flag key, up to 64 characters |
| `failure_flag` | No | Boolean flag key, up to 64 characters |
| `active_flag` | No | Boolean flag key, up to 64 characters |
| `timeout` | No | 10–3600 seconds; default 300, combat time |

All supplied flag keys must be distinct. Combat requires a living bound VJ speaker, a living initiating player, available integration, enabled AI, and no other active attempt for that player. It cannot start combat on a different NPC remotely from the giver's Actor dialogue.

### Conditions

| ID | Parameters | Returns true when |
| --- | --- | --- |
| `vj.result_is` | Required `result_flag` (up to 64 characters), required `result` (`active`, `success`, `failed`) | The player's stored flag exactly matches the selected result |
| `vj.has_target` | None; use `{}` | The player has a living personal target entity or an active attempt |

Neither condition spawns NPCs, starts combat, or grants rewards. An unset result does not match any of the three result strings.

## Troubleshooting and retesting

| Symptom | What to check |
| --- | --- |
| VJ actions unavailable | Server addon installed, integration enabled and active, supported API version, action publication permissions |
| Target does not spawn | Correct map and saved dialogue ID, registered class, weapon list, AdminOnly, free position, existing personal target, global limit |
| `E` does not open dialogue | Target bound and alive, correct owner, no other conversation/fight, interaction distance and line of sight |
| NPC attacks before dialogue | Use staged binding; native mode preserves hostility outside conversation |
| Combat does not start | VJ speaker rather than ordinary Actor, single action in list, valid distinct flag keys, non-passive supported NPC, enabled AI, `ai_ignoreplayers` off |
| Kill does not count | Correct target instance, owner received the kill, no timeout/death/disconnect; a helper's finishing blow fails |
| Success exists but no payout | Giver condition uses the matching result key, payout action available, reward not already claimed |
| Old test cannot be repeated | Completion/reward flags still set, or old target/attempt still exists |

Preview does not execute server actions: it cannot verify actual spawning, AI, combat, or money. Test a published dialogue in the world. Before resetting flags, finish or remove the old target and end the conversation. Reset only this quest's keys through `core.clear_flag` in an administrator-only test dialogue or trusted server code. Clearing flags alone does not cancel a live attempt, and that attempt can write them again. Do not ship unrestricted reset responses to players. No test script installation is required to follow this guide.


For playtesting, use the [Player flags window](../studio/player-flags.md) to inspect and reset this quest’s flags without console commands. End active conversations and combat before editing.
