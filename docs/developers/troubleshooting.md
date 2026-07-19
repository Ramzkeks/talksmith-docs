---
title: "Troubleshooting"
description: "Common Studio, runtime, and integration failures."
sidebar_position: 5
---


## Integration is disabled

Open Settings - Integrations, verify <code>talksmith.integrations.manage</code>, and enable the exact adapter. The catalog should refresh in an already open Studio window.

## Integration is unavailable

Check the installed target addon version and the exact functions required by detection. A similar name or fork does not guarantee API compatibility.

## Action does not run

Inspect Problems, action permission, allowlist, preflight, native API return, and server log. Journal blocks log the record key and state. Other sequence failures may be generic and do not guarantee an action index or ID.

## Journal blocks a sequence

This is fail-closed protection after uncertain execution. There is no automatic reset. Safe options are publishing a reviewed new revision or manually removing only the specific journal entry after checking the server log and actual reward state.

## Revision conflict

Another editor already published the document. Export the local version if needed, load the current server revision, and reapply changes manually.

## Studio stops accepting input after Alt+Tab

The current build restores keyboard and mouse input when focus returns. If it repeats, collect Lua errors, OS, fullscreen mode, and exact steps. Preserve diagnostics before terminating the game process.
