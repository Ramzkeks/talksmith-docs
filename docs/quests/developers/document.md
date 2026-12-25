---
title: "Quest document"
description: "The JSON format of a quest."
sidebar_position: 8
---

Studio shows a quest as a list of steps. In JSON it is a graph of nodes:

```text
Start → Stage → Stage → Reward → Success
```

| Field | Contents |
| --- | --- |
| `schema`, `id` | Format version and quest ID |
| `meta` | Title, description, author, revision |
| `settings` | Map, giver and hand-in, repeats, limits, behavior, access conditions |
| `start` | ID of the first node |
| `nodes` | Nodes by ID: type, goals, events, and `edges` to other nodes |

Node types: `Start`, `Stage`, `Condition`, `Choice`, `Wait`, `Dialogue`, `Action`, `Reward`, `Success`, `Fail`, `Comment`, `Group`. Studio creates linear quests with branches set on the steps. A document with a hand-made graph is kept, but only its basic settings can be edited there.

A complete small quest is in [`first_steps.json`](https://github.com/Ramzkeks/talksmith_quests/blob/main/data_static/talksmith_quests/examples/first_steps.json).

Limits: 48 KB per document, 256 quests, 32 created objects per run, 256 transitions in a row. By default a player can have 5 active quests; this is changed in **Settings → Limits**.
