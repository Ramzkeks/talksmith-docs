---
title: "Talksmith Dialogue"
description: "What Talksmith Dialogue is and how this documentation is organized."
sidebar_position: 1
slug: /dialogue
---


Talksmith Dialogue is a complete nonlinear NPC dialogue system for Garry's Mod servers. Dialogues are authored in the visual Talksmith Dialogue Studio editor, validated by the server, and played through Actors in the game world.

## What the system includes

- a graph of Actor lines and player options;
- direct and randomized transitions;
- option visibility conditions;
- actions that change game state;
- persistent player flags;
- dynamic text variables;
- Actor model, skin, bodygroups, idle animations, gestures, audio, and themes;
- safe Preview without reward execution;
- import, export, presets, and revision control;
- separate rights for Studio, publishing, Actors, settings, and sensitive actions;
- 15 bundled integrations, including [Helix](integrations/helix.md), and generic providers.

## Where to begin

| Goal | Start here |
| --- | --- |
| Install the addon | [Installation](./getting-started/installation.md) |
| Create a first conversation | [First dialogue](./getting-started/first-dialogue.md) |
| Learn the editor | [Talksmith Dialogue Studio](./studio/overview.md) |
| Understand runtime | [Conversation lifecycle](./runtime/conversation.md) |
| Enable a bundled adapter | [Integrations](./integrations/overview.md) |
| Build a Lua adapter | [Building an integration](./developers/integration-guide.md) |
| Find an exact function | [API](./api/overview.md) |

## Core principle

The client owns editing and presentation. The server remains authoritative: it validates permissions, documents, distance, line of sight, visible options, action parameters, and session state. JSON describes data but never stores executable Lua.

:::tip
If Talksmith Dialogue is new to you, follow Installation, Quick start, and First dialogue in order. Developers can move directly to Architecture and the full developer guide.
:::
