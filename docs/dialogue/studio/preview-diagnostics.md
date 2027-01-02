---
title: "Preview and Problems"
description: "Safe graph testing and error diagnostics."
sidebar_position: 4
---


## Problems

The validator returns <code>error</code> and <code>warning</code> issues. Known issue codes are localized on the client, while the English <code>message</code> remains for compatibility and logs.

Errors block save and Preview. Warnings identify suspicious but valid state. Selecting an issue focuses its node when the <code>node</code> field is available.

## What is checked

- schema, ID, and metadata;
- settings size and structure;
- start nodes and random starts;
- node and option counts;
- text, references, resources, and editor data;
- registered condition and action IDs;
- scalar parameters and limits;
- action security and permissions;
- <code>open_dialogue</code> dependencies;
- conditions that are never true together, such as "flag is set" and "flag is not set" with the same key. This is a warning, and the dialogue can still be saved.

## Hints in the game

When conditions hide every response during a conversation, or an action does not run, the reason appears in chat with the <code>[Talksmith]</code> label. Only players with access to Studio see it. A rejected action is also written to the server log with its ID.

## Preview

Preview uses the current unsaved document and the real runtime UI but does not execute server rewards or mutations. It shows every option, marks conditional options with a flag, does not evaluate server conditions, and does not resolve server variables.

:::warning
Preview cannot prove third-party addon API availability, permissions, inventory capacity, or action journal behavior. Test these paths on a test server with a real Actor.
:::
