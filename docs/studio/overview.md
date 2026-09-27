---
title: "Talksmith Studio"
description: "Overview of the visual editor."
sidebar_position: 1
---


Talksmith Studio combines the dialogue library, graph canvas, inspector, Problems, Preview, Actor tools, and server settings.

## Interface areas

| Area | Purpose |
| --- | --- |
| Left panel | Documents, search, presets, and library operations |
| Canvas | Nodes, options, links, selection, pan, and zoom |
| Right panel | Selected node or document properties |
| Toolbar | Create, save, undo, redo, Preview, and utility actions |
| Problems | Errors and warnings with node navigation |

## Opening Studio

Authorized users can open Studio from **Spawnmenu → Utilities → Talksmith → Studio**, by entering <code>!talksmith_menu</code> in chat, or by running <code>talksmith_menu</code> in the client developer console.

## Presets and import

The preset catalog has **Standard**, **Integrations**, and **Test** tabs. **Test** contains three Actor animation checks: single idle, idle list, and fallback idle. Names, descriptions, and dialogue content follow the Studio language. Presets are added as drafts.

Import errors appear in red at the bottom of the window without an additional popup. Hover over the message for the full list; the entered JSON stays available for correction.

## Choosing actions and conditions

The **Add action** and **Add condition** buttons open a searchable, scrollable catalog instead of a long dropdown. Entries are grouped by Talksmith core or integration source and show a localized name, short description, stable ID, and source. Search matches these fields, so large integration catalogs remain practical.

## Live updates

The Studio language changes immediately. Open windows receive fresh configuration after server settings change. Enabling an integration rebuilds the editor catalog, so its actions, conditions, variables, and providers appear without reconnecting.

## Unsaved changes

Studio keeps local undo and redo history. Closing a modified document requires confirmation. Save uses an expected revision, preventing a newer server revision from being overwritten silently.

## Input

Text fields accept normal keyboard input. The canvas, Slider, and most editor operations are mouse-oriented; the Slider value can also be entered through its numeric field. Runtime supports number keys 1-6 when hotkeys are enabled.
