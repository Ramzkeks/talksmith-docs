---
title: "Схема документа"
description: "Полная структура JSON диалога схемы 3."
sidebar_position: 1
---


## Корень

~~~json
{
  "schema": 3,
  "id": "city_medic",
  "meta": {},
  "settings": {},
  "start": "greeting",
  "nodes": {}
}
~~~

## Meta

<code>title</code> и <code>author</code> видимы в Studio. <code>created</code>, <code>modified</code> и <code>revision</code> управляют историей. <code>open_dialogue_revisions</code> и <code>open_dialogue_fingerprints</code> фиксируют зависимости между документами.

## Settings

Settings описывают Actor, interaction distance, внешний вид, idle-анимации, runtime-тему, use limit и random starts. Все строки, числа, массивы и ресурсы имеют ограничения.

## Node

~~~json
{
  "editor": {"x": 180, "y": 160},
  "text": "Hello, {pointshop.points} points are available.",
  "sound": "",
  "gesture": "",
  "actions": [],
  "options": []
}
~~~

## Option

~~~json
{
  "text": "Treat me",
  "next": "treatment",
  "next_random": [],
  "gesture": "",
  "conditions": [],
  "actions": []
}
~~~

## Condition и action entry

~~~json
{"id": "core.health_below", "params": {"value": 80}}
~~~

JSON хранит только зарегистрированный ID и скалярные params. Callback остаётся в доверенном серверном Lua.
