---
title: "Talksmith Dialogue Studio"
description: "Overview of the visual editor."
sidebar_position: 1
---


Talksmith Dialogue Studio combines the dialogue library, graph canvas, inspector, Problems, Preview, Actor tools, and server settings.

## Interface areas

| Area | Purpose |
| --- | --- |
| Left panel | Documents, search, presets, and library operations |
| Canvas | Nodes, options, links, selection, pan, and zoom |
| Right panel | Selected node or document properties |
| Toolbar | Create, save, undo, redo, Preview, and utility actions |
| Problems | Errors and warnings with node navigation |

## Opening Studio

Authorized users can open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, by entering <code>!talksmith_menu</code> in chat, or by running <code>talksmith_menu</code> in the client developer console.

## Presets and import

The preset catalog has **Standard**, **Integrations**, and **Test** tabs. **Test** contains three Actor animation checks: single idle, idle list, and fallback idle. Names, descriptions, and dialogue content follow the Studio language. Presets are added as drafts.

Import errors appear in red at the bottom of the window without an additional popup. Hover over the message for the full list; the entered JSON stays available for correction.

## Choosing actions and conditions

The **Add action** and **Add condition** buttons open a searchable, scrollable catalog instead of a long dropdown. Entries are grouped by Talksmith Dialogue core or integration source and show a localized name, short description, stable ID, and source. Search matches these fields, so large integration catalogs remain practical.

## Class selection and clipboard

The magnifying glass next to a class field opens the familiar catalog with search by name or ID and one-click insertion. Weapon actions and conditions offer classes from the server weapon allowlist. In <code>vj.spawn_target</code>, <code>class</code> offers eligible VJ NPCs subject to server restrictions and AdminOnly; <code>weapon</code> offers equipment supported by the selected NPC. Changing the class through search, clipboard, or manual input clears the previous weapon. Manual input remains available. A copy button in each row copies its class ID.

The **Clipboard** button in the Studio header opens up to 32 recent text entries. History captures game buttons that use <code>SetClipboardText</code>, including spawnmenu class copying and dialogue export, plus Ctrl+C/Ctrl+X in Studio text fields. Clicking an entry copies it; the clipboard button beside a string parameter inserts it with Undo support. History supports searching and clearing.

Add text from another application by pasting with Ctrl+V into the lower field and clicking **Add**. There is no automatic system clipboard reading. History stays in client memory for the current game session, separate from copied graph nodes. Limits are 64 KB per entry and 256 KB total. Notifications use the existing addon theme; Russian and English interfaces update immediately.

## Live updates

The Studio language changes immediately. Open windows receive fresh configuration after server settings change. Enabling an integration rebuilds the editor catalog, so its actions, conditions, variables, and providers appear without reconnecting.

## Unsaved changes

Studio keeps local undo and redo history. Closing a modified document requires confirmation. Save uses an expected revision, preventing a newer server revision from being overwritten silently.

## Input

Text fields accept normal keyboard input. The canvas, Slider, and most editor operations are mouse-oriented; the Slider value can also be entered through its numeric field. Runtime supports number keys 1-6 when hotkeys are enabled.
