---
title: "API"
description: "Talksmith Dialogue 2.0.0 public Lua API."
sidebar_position: 1
---


The API is organized into namespaces. Every function below has its own page with realm, signature, params, returns, failure reasons, notes, and an example.

## Namespaces

| Namespace | Purpose |
| --- | --- |
| <code>Talksmith.API</code> | Versions and integration contract |
| <code>Talksmith.Config</code> | Configuration reads |
| <code>Talksmith.Dialogues</code> | Documents, validation, import, and export |
| <code>Talksmith.Actors</code> | Actor queries and server management |
| <code>Talksmith.Actions</code> | Registry and direct trusted execution |
| <code>Talksmith.Conditions</code> | Registry and evaluation |
| <code>Talksmith.Validation</code> | Parameter schemas |
| <code>Talksmith.API.Integrations</code> | Adapter registration API |
| <code>Talksmith.Integrations</code> | Status and variable resolution |
| <code>Talksmith.Providers</code> | Generic backend contracts |
| <code>Talksmith.Utils</code> | Supported ID, UTF-8, and map helpers |

## Realm

<code>Shared</code> loads on both server and client. <code>Server</code> is available only to server Lua. A shared function can still have server-specific behavior when called on the server, as <code>Dialogues.Register</code> does.

:::info
Client editor functions are not public addon API and are intentionally omitted. Use hooks and the server catalog instead of binding to internal panels.
:::

## Defaults and saved content

Use Dialogues.Normalize with DefaultSettings, DefaultNodeFields, and DefaultOptionFields for additive document fields. ValidateParams now returns a validated resolved params table as its third result; ResolveParams alone does not validate. The rules for defaults, selector hints, revisions, rewards, and NPC restoration are covered in [update compatibility](../concepts/backward-compatibility.md).
