---
title: "Architecture"
description: "Talksmith Dialogue modules, load order, and trust boundaries."
sidebar_position: 1
---


## Layers

| Layer | Responsibility |
| --- | --- |
| <code>core</code> | config, UTF-8 utilities, registries, schema, validation, i18n, examples |
| <code>api</code> | stable dialogue and version wrappers |
| <code>server</code> | permissions, storage, sessions, actions, Actors, network |
| <code>integrations</code> | lifecycle, providers, and 13 adapters |
| <code>client/editor</code> | Studio, canvas, inspector, Problems, Preview, settings |
| <code>client/runtime</code> | game themes, typing, audio, input, and camera |

## Load order

Autorun first creates namespaces and version fields. Shared files load in both realms. The server includes server modules and integration adapters while sending client files through AddCSLuaFile. The client loads runtime and editor after shared modules.

## Trust boundary

The editor is not authoritative. The server revalidates every document and runtime request. Dialogue JSON can reference only registered IDs and scalar params. Network payloads have size limits, rate limits, and permission checks.

## Public contract

Supported extension points live under <code>Talksmith.API</code>, <code>Talksmith.Dialogues</code>, <code>Talksmith.Actors</code>, <code>Talksmith.Actions</code>, <code>Talksmith.Conditions</code>, <code>Talksmith.API.Integrations</code>, <code>Talksmith.Providers</code>, and documented hooks. Editor helpers are internal and may change.
