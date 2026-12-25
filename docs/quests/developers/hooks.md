---
title: "Talksmith Quests hooks"
sidebar_label: "Hooks"
description: "Hooks the addon calls and listens to."
sidebar_position: 4
---

| Hook | Side | Arguments | Purpose |
| --- | --- | --- | --- |
| `TalksmithQuests.Permission` | Server | `ply, right` | Return `true` or `false` to decide the access yourself. Rights: `edit`, `publish`, `test`, `placements` |
| `TalksmithQuests.Finished` | Server | `ply, runID, status` | A run has ended: `completed`, `failed`, `abandoned`, `cancelled`, or `expired` |
| `TalksmithQuests.TriggerEvent` | Server | `ply, event, questID` | Run it to count an **Event** goal |
| `TalksmithQuests.GetMoney`, `GiveMoney`, `TakeMoney` | Server | see above | Custom economy |
| `TalksmithQuests.StyleChanged` | Client | `style` | The server style has changed |
| `TalksmithQuests.LanguageChanged` | Client | `code` | The interface language has changed |
