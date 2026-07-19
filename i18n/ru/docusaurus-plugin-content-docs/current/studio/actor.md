---
title: "Actor и внешний вид"
description: "Модель, подписи, анимации и размещение Actor."
sidebar_position: 3
---


Actor - серверная сущность <code>talksmith_actor</code>, связанная с опубликованным dialogue ID.

## Настройки документа

| Поле | Назначение |
| --- | --- |
| <code>actor_name</code> | Имя над Actor и в runtime |
| <code>actor_subtitle</code> | Описание над Actor и в runtime |
| <code>actor_model</code> | Модель из allowlist |
| <code>actor_scale</code> | Масштаб 0.25-4 |
| <code>actor_skin</code> | Skin 0-255 |
| <code>actor_bodygroups</code> | Значения bodygroups |
| <code>name_offset</code> | Высота overhead-текста |
| <code>idle_sequence</code> | Одна idle-анимация |
| <code>idle_sequences</code> | Список idle-анимаций |
| <code>theme</code> | Runtime-тема |
| <code>use_limit</code> | Блокировка Actor на одну сессию |

Серверные настройки отдельно включают имя, описание и подсказку взаимодействия над Actor. Небольшие интервалы между строками сохраняют читаемость.

## Размещение и сохранение

Actor, размещённый из Studio, входит в layout текущей карты. При включённом autosave перемещение физганом сохраняет позицию после отпускания. Actor, созданный через <code>Talksmith.Actors.Create(table)</code>, является code-configured и в layout не записывается.

## Правило уникальности

На сервере используется один Actor на один dialogue ID. Размещение или создание нового Actor того же диалога удаляет предыдущий. Это делает обновление внешнего вида и состояния однозначным.
