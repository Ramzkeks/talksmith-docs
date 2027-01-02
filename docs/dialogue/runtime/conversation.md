---
title: "Conversation lifecycle"
description: "Authoritative server runtime from open to completion."
sidebar_position: 1
---


## Opening

Pressing <code>E</code> invokes the Actor's server-side <code>ENT:Use</code>. The server validates cooldown, the Actor, document, distance, line of sight, the permission hook, and busy state. A player can have one active session.

## Entering a node

The server executes node actions, resolves variables, evaluates visible options, and sends a prepared payload to the client. The client never receives hidden options and does not choose transitions by itself.

A node authored without responses follows <code>auto_next</code> after displaying the line and waiting for its audio. If no destination is set, the session ends. If a node has responses and conditions hide all of them, the player sees the line without responses, and then the conversation ends with <code>no_options</code>. If such a node has no text, it ends at once. A player with access to Studio gets a chat hint that names the dialogue and the line.

## Selection

The client sends a visible index. The server maps it back to the source option, repeats validation, executes the action sequence, and chooses a direct or random target. It then enters the next node or ends the session.

## Timeouts and stopping

Sessions have an idle timeout and maximum duration. They stop when the Actor is removed, a supported character system switches characters, the player disconnects, the document becomes invalid, the player closes the UI, or <code>core.close_dialogue</code> executes.

## Duplicate reward protection

Important action sequences receive a journal key tied to player, dialogue, revision, and scope. A <code>running</code> record blocks automatic replay after an uncertain failure. This is fail-closed behavior: requiring a new revision or manual intervention is safer than granting a reward twice.
