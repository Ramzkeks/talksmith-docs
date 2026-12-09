---
title: "Graph, nodes, and options"
description: "Working with the canvas and dialogue routing."
sidebar_position: 2
---


## Node

Each node contains an Actor line, optional sound and gesture, entry actions, and up to six options. Editor coordinates and visual notes exist only for Studio.

## Option

An option stores text, a transition, optional random targets, gesture, conditions, and actions. An empty <code>next</code> ends the conversation. Random targets are chosen only from valid references.

## Automatic transitions

Remove all responses from a node and choose a destination in the Responses tab or connect the Automatic transition port to a node on the canvas. Studio stores the destination in <code>auto_next</code>. After showing the line and waiting for its audio, the dialogue moves to that destination or ends if there is none. Preview follows the same route.

## Links

A direct line represents <code>option.next</code>. Random routes are stored separately, and the server chooses one existing target from the list uniformly. The validator rejects missing targets and warns about unreachable sections.

## Canvas operations

- pan through empty space;
- wheel zoom while preserving the cursor anchor;
- rectangle and modifier multi-select;
- move multiple nodes;
- copy and paste with fresh IDs;
- undo and redo structural changes;
- focus a node from Problems.

## Recommendations

Use short stable IDs, keep related branches near each other, and avoid turning one node into a menu of unrelated mechanics. Use <code>core.open_dialogue</code> for large scenarios, but keep the dependent document revision current.
