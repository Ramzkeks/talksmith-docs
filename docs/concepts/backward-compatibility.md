---
title: "Update compatibility"
description: "Adding fields and parameters while preserving older dialogues, rewards, and NPCs."
sidebar_position: 4
---


## Schema 3 documents

A new optional setting should not require resaving every older quest. [Dialogues.Normalize](../api/dialogues/normalize.mdx) copies a document and fills only absent values from shared defaults:

| Area | Defaults source |
| --- | --- |
| Document settings | [DefaultSettings](../api/dialogues/default-settings.mdx) |
| Fields of each node | [DefaultNodeFields](../api/dialogues/default-node-fields.mdx) |
| Fields of each option | [DefaultOptionFields](../api/dialogues/default-option-fields.mdx) |

If settings is absent entirely, an empty table is filled with defaults. An absent meta.revision becomes 0. Explicit false, 0, and empty strings are preserved. Malformed supplied values remain for validation to reject. Missing IDs, text, start nodes, and a complete graph are not invented.

Disk loading, API Register, import, presets, document creation, and saving use shared defaults. Full validation checks a normalized copy without mutating the source object. When maintaining core, add a compatible field to the appropriate defaults factory; Studio and New use the same factories.

## A new action or condition parameter

For a compatible parameter addition, provide a valid default that reproduces the previous behavior:

~~~lua
local rules = {
    amount = {type = "number", required = true, min = 1, max = 64},
    enabled = {type = "boolean", required = true, default = false},
}
local oldParams = {amount = 5}
local ok, reason, resolved = Talksmith.Validation.ValidateParams(rules, oldParams)
if not ok then return false, reason end
print(resolved.enabled) -- false
print(oldParams.enabled) -- nil
~~~

[ValidateParams](../api/validation/validate-params.mdx) returns a validated separate table as its third result. Defaults pass the same type, bounds, and options checks. Required parameters without defaults still require a value. [ResolveParams](../api/validation/resolve-params.mdx) only fills a table and does not replace validation.

Runtime passes resolved params to conditions, preflight, action cost calculation, and run. Direct Actions.Execute and Conditions.Evaluate also use resolved params. Serialized JSON params and reward sequence journal keys remain unchanged: a new default does not turn a previously completed or failed action into a new operation.

## Class selector hints

A string parameter rule may provide picker. This is Studio metadata; JSON still stores an ordinary class string.

~~~lua
params = {
    class = {type = "string", required = true, max = 64, picker = "weapon"},
}
~~~

| picker | Catalog |
| --- | --- |
| weapon | Server weapon class allowlist |
| npc | Registered ordinary server NPCs |
| vj_npc | Eligible VJ NPCs, including class restrictions and AdminOnly |
| vj_weapon | Equipment supported by the NPC in the same action's params.class |

Picker does not enforce security or add allowed classes. The action must recheck allowlists, permissions, and restrictions on the server. Built-in weapon actions and conditions use weapon; vj.spawn_target uses vj_npc and vj_weapon. Changing the NPC clears previous equipment.

## Revisions, links, and NPCs

Filling defaults in memory does not write JSON or increment revisions. An unchanged loaded document retains its historical fingerprint for core.open_dialogue; subsequent content edits or publication are still detected. Backups preserve the unchanged document's original representation. Missing legacy dependency snapshots are completed after targets load; existing expected revisions are not replaced with current ones.

Saved Actors and configured autospawns receive normalized documents. Missing model, name, and subtitle in an old record fall back to dialogue settings. A single spawn failure does not stop subsequent records; failed layout records stay deferred. Missing target dialogues and disallowed models still require correction. A corrupt layout is not replaced with an empty file.

## Compatibility boundaries

Document schema remains 3; addon API is 2.0.0 and the integration contract is 1. Normalize does not convert other schema versions. Removing an action ID, changing a parameter's meaning, narrowing an allowlist, or changing structure incompatibly requires an explicit migration. A defaults factory cannot make an arbitrary change compatible.

Verify an update on copies of real dialogues: loading, option selection, rewards, journals, cross-dialogue transitions, layout restoration, and repeated autospawn. Then verify physics, UI, and external integrations inside Garry's Mod.
