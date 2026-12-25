---
title: "Документ квеста"
description: "Формат JSON квеста."
sidebar_position: 8
---

Studio показывает квест списком шагов. В JSON это граф узлов:

```text
Start → Stage → Stage → Reward → Success
```

| Поле | Содержимое |
| --- | --- |
| `schema`, `id` | Версия формата и ID квеста |
| `meta` | Название, описание, автор, ревизия |
| `settings` | Карта, выдача и сдача, повторы, лимиты, поведение, условия доступа |
| `start` | ID первого узла |
| `nodes` | Узлы по ID: тип, цели, события и переходы `edges` |

Типы узлов: `Start`, `Stage`, `Condition`, `Choice`, `Wait`, `Dialogue`, `Action`, `Reward`, `Success`, `Fail`, `Comment`, `Group`. Studio создаёт линейные квесты, а ветвления задаются в шагах. Документ с графом, собранным вручную, сохраняется, но в Studio у него доступны только основные настройки.

Небольшой квест целиком: [`first_steps.json`](https://github.com/Ramzkeks/talksmith_quests/blob/main/data_static/talksmith_quests/examples/first_steps.json).

Лимиты: 48 КБ на документ, 256 квестов, 32 созданных объекта на прохождение, 256 переходов подряд. По умолчанию у игрока может быть 5 активных квестов, это меняется в **Настройки → Лимиты**.
