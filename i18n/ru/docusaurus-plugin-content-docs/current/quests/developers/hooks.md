---
title: "Хуки Talksmith Quests"
sidebar_label: "Хуки"
description: "Хуки, которые аддон вызывает и слушает."
sidebar_position: 4
---

| Хук | Сторона | Аргументы | Назначение |
| --- | --- | --- | --- |
| `TalksmithQuests.Permission` | Сервер | `ply, right` | Верните `true` или `false`, чтобы самому решить вопрос доступа. Права: `edit`, `publish`, `test`, `placements` |
| `TalksmithQuests.Finished` | Сервер | `ply, runID, status` | Прохождение закончилось: `completed`, `failed`, `abandoned`, `cancelled` или `expired` |
| `TalksmithQuests.TriggerEvent` | Сервер | `ply, event, questID` | Вызовите, чтобы засчитать цель **Событие** |
| `TalksmithQuests.GetMoney`, `GiveMoney`, `TakeMoney` | Сервер | см. выше | Своя экономика |
| `TalksmithQuests.StyleChanged` | Клиент | `style` | Изменилось оформление сервера |
| `TalksmithQuests.LanguageChanged` | Клиент | `code` | Изменился язык интерфейса |
