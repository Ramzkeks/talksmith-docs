---
title: "Actor and appearance"
description: "Actor model, labels, animation, and placement."
sidebar_position: 3
---


An Actor is a server <code>talksmith_actor</code> entity linked to a published dialogue ID.

## Document settings

| Field | Purpose |
| --- | --- |
| <code>actor_name</code> | Overhead and runtime name |
| <code>actor_subtitle</code> | Overhead and runtime description |
| <code>actor_model</code> | Model from the allowlist |
| <code>actor_scale</code> | Scale from 0.25 to 4 |
| <code>actor_skin</code> | Skin from 0 to 255 |
| <code>actor_bodygroups</code> | Bodygroup values |
| <code>name_offset</code> | Overhead text height |
| <code>idle_sequence</code> | Single idle animation |
| <code>idle_sequences</code> | Idle animation list |
| <code>idle_layers</code> | Optional: up to 4 permanent layers <code>&#123; sequence, weight &#125;</code>, weight from 0.05 to 1 |
| <code>theme</code> | Runtime theme |
| <code>use_limit</code> | Lock Actor to one active session |

Server settings separately control the overhead name, description, and interaction prompt. Small gaps between the lines keep them readable.

## Animations

Node and response gestures play to completion, then the Actor returns to idle. A final response gesture continues after the conversation closes if the Actor model stays the same. A new gesture replaces the current one; an empty or unknown name does not interrupt it.

An idle list randomly selects its next sequence when the current one ends. Duration depends on the model, and the same sequence can be selected again. An unavailable idle uses a fallback if the model provides one. Use the **Test** presets for visual checks.

### Layers

Some animations move only a part of the body, such as <code>gesture_wave</code> on player models or <code>g_wave</code> on citizens. The Studio animation list marks them "layer". Such a gesture plays over the current pose, and one chosen as an idle is laid over the model's normal idle. Other animations take the whole body as before.

**Layers over the idle animation** in Actor settings add up to four permanent motions, each with its own strength. They are hidden while a full-body gesture plays and return afterwards. An animation the model does not have is skipped. The Studio preview cannot show layers: they appear on the Actor after saving. Layers are not applied to [VJ Base NPCs](../integrations/vj-base.md).

An Actor with facial animation keeps its eyes open and blinks. A face posed with an in-game tool is kept until the model changes.

These changes require no migration or resaving of schema 3 dialogues. Saved Actor and automatic spawning formats remain unchanged.

## Placement and persistence

An Actor placed from Studio belongs to the current map layout. With autosave enabled, moving it with the physgun persists its position after drop. An Actor created through <code>Talksmith.Actors.Create(table)</code> is code-configured and is not written to the layout.

## Uniqueness rule

The server keeps one Actor per dialogue ID. Placing or creating another Actor for the same dialogue removes the previous one. This keeps appearance and state updates unambiguous.
