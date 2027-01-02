---
title: "Conditions, actions, and variables"
description: "Three mechanisms that connect dialogue to game state."
sidebar_position: 2
---


## Conditions

A condition reads state and returns a boolean. All conditions on an option must pass at the same time before the option becomes visible. Conditional starting lines work the same way: rules are checked from top to bottom, and the conversation starts with the first rule whose conditions all pass. For "or", add another rule with the same node or another option. Conditions must be read-only.

## Actions

An action changes state after entering a node or selecting an option. Its definition includes a parameter schema, run callback, and security classification. A sequence is fully validated and preflighted before mutation begins.

| Classification | Purpose |
| --- | --- |
| <code>safe = true</code> | Requires no additional action permission when publishing |
| <code>permission = "..."</code> | Mutation in a specific category |
| <code>dangerous = true</code> | Explicitly sensitive operation |

## Variables

A variable replaces <code>&#123;id&#125;</code> or <code>&#123;id:argument&#125;</code> with a server value. The resolver is read-only and receives context plus a bounded argument. Output is converted to text and length-limited.

## Context

Callbacks commonly receive <code>player</code>, <code>actor</code>, <code>session</code>, <code>dialogue_id</code>, <code>node_id</code>, <code>action_scope</code>, and <code>option_index</code> for option actions. Do not retain the session as permanent state.
