---
title: "Document schema"
description: "Complete schema 3 dialogue JSON structure."
sidebar_position: 1
---


## Root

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

## Metadata

<code>title</code> and <code>author</code> are visible in Studio. <code>created</code>, <code>modified</code>, and <code>revision</code> control history. <code>open_dialogue_revisions</code> and <code>open_dialogue_fingerprints</code> pin cross-document dependencies.

## Settings

Settings describe the Actor, interaction distance, appearance, idle animations, runtime theme, use limit, and random starts. Every string, number, array, and resource is bounded.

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

## Condition and action entry

~~~json
{"id": "core.health_below", "params": {"value": 80}}
~~~

JSON stores only a registered ID and scalar params. The callback remains in trusted server Lua.

## Older document compatibility

The current schema remains <code>3</code>. <code>Talksmith.Dialogues.Normalize</code> fills only absent settings, node fields, and option fields without mutating the source table. Full validation checks the normalized copy; malformed supplied values are not silently repaired. See [update compatibility](backward-compatibility.md) for rules on adding fields and parameters.
