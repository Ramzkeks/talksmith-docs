---
title: "Talksmith Dialogue quick start"
description: "The short path from an empty server to a working Actor."
sidebar_position: 2
sidebar_label: "Quick start"
---


## Working path

1. Open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, enter <code>!talksmith_menu</code> in chat, or run <code>talksmith_menu</code> in the developer console.
2. Create a dialogue and assign a safe ID such as <code>city_medic</code>.
3. Select the <code>greeting</code> start node.
4. Enter the Actor line.
5. Add two player options.
6. Create a second node and connect one option to it.
7. Leave the second option as an ending.
8. Open Preview and follow both branches.
9. Resolve errors in Problems.
10. Save the document and place its Actor.

## Minimal structure

~~~text
greeting
├─ "I need help" -> help
└─ "Goodbye" -> END

help
└─ "Thank you" -> END
~~~

## What saving does

Studio sends the document to the server. The server checks permissions, JSON size, revision, and every schema rule. On success the revision increases, the registry refreshes, matching Actors receive new settings, and open Studio windows receive the current catalog.

## What happens in game

The player approaches the Actor and presses <code>E</code>. The server validates distance, line of sight, busy state, and the document. It then creates a session, evaluates visible options, and sends only the current node payload to the client.
