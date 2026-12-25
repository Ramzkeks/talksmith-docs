---
title: "Integrations"
description: "Integration lifecycle, availability, and editor catalog."
sidebar_position: 1
---


An integration adapts another addon's trusted API into Talksmith Dialogue actions, conditions, variables, or a provider contract.

## Lifecycle

| Status | Meaning |
| --- | --- |
| <code>disabled</code> | Manual integration is off |
| <code>loading</code> | Target addon is still loading data |
| <code>available</code> | Detection passed and callbacks can run |
| <code>unavailable</code> | The exact API was not found |
| <code>error</code> | Detection raised a Lua error |

All 15 bundled integrations use strict detection. [Helix](./helix.md) connects automatically when the server runs Helix and cannot be switched off. The other 14 are off by default. Enable them in Settings - Integrations with <code>talksmith.integrations.manage</code>.

## Why definitions remain visible

Actions and conditions remain catalogued even while status is disabled. Existing documents keep their IDs, but callbacks return false until the integration becomes available. After a setting changes, the server immediately sends refreshed status and catalog data to open Studio windows.

## Four capability types

- a condition reads state;
- an action changes state;
- a variable inserts a value into text;
- a provider implements a common backend contract.

Do not enable an integration for a different addon with a similar name but incompatible API. An unavailable status is the safe outcome.

## Quests

[Talksmith Quests](../../quests/intro.md) is a separate addon with a quest editor. When it is installed, the link turns on by itself: a dialogue response can give a quest, count a goal, or hand the quest in. All actions, conditions, and variables are listed on the [Talksmith Dialogue page of the quest documentation](../../quests/integrations/dialogue.md).

## Building an adapter

The [step-by-step integration guide](../developers/integration-guide.md) explains file placement, manifest detection, conditions, actions, variables, permissions, preflight, Lua refresh, and verification.
