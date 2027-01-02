---
title: "Условия, действия и переменные"
description: "Три механизма связи диалога с игровым состоянием."
sidebar_position: 2
---


## Conditions

Условие читает состояние и возвращает boolean. Все условия ответа должны пройти одновременно, чтобы ответ стал видимым. Так же работают стартовые реплики по условиям: правила проверяются сверху вниз, и разговор начинается с первого правила, у которого верны все условия. Чтобы получить «или», добавьте ещё одно правило с тем же узлом или ещё один ответ. Conditions обязаны быть read-only.

## Actions

Action изменяет состояние после входа в узел или выбора ответа. Определение содержит схему params, callback run и security classification. Последовательность сначала полностью проверяется и проходит preflight.

| Классификация | Назначение |
| --- | --- |
| <code>safe = true</code> | Не требует отдельного action permission при публикации |
| <code>permission = "..."</code> | Мутация конкретной категории |
| <code>dangerous = true</code> | Явно чувствительная операция |

## Variables

Variable заменяет <code>&#123;id&#125;</code> или <code>&#123;id:argument&#125;</code> серверным значением. Resolver read-only, получает context и ограниченный argument. Результат приводится к строке и ограничивается по длине.

## Context

Обычно callback получает <code>player</code>, <code>actor</code>, <code>session</code>, <code>dialogue_id</code>, <code>node_id</code>, <code>action_scope</code> и для ответа <code>option_index</code>. Не храните session как постоянное состояние.
