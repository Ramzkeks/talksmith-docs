---
title: "Talksmith Dialogue hooks"
description: "Talksmith Dialogue server and client events."
sidebar_position: 3
sidebar_label: "Hooks"
---


## Server

| Hook | Arguments | Purpose |
| --- | --- | --- |
| <code>Talksmith.CanStartDialogue</code> | player, actor, dialogueID | Return false to veto |
| <code>Talksmith.DialogueStartRejected</code> | player, actor, dialogueID, reason | Busy rejection |
| <code>Talksmith.DialogueStarted</code> | player, actor, dialogueID | Session created |
| <code>Talksmith.NodeEntered</code> | player, actor, dialogueID, nodeID | Node entry |
| <code>Talksmith.OptionSelected</code> | player, actor, visibleIndex | Option accepted |
| <code>Talksmith.ActionExecuted</code> | player, actionID | Action completed |
| <code>Talksmith.DialogueEnded</code> | player, actor, reason | Session ended |
| <code>Talksmith.DialogueSaved</code> | dialogueID, revision, author | Document published |
| <code>Talksmith.DialogueDeleted</code> | dialogueID | Document deleted |
| <code>Talksmith.ActorCreated</code> | actor, data | Actor created |
| <code>Talksmith.Event</code> | event, player, actor, data | core.emit_event executed |
| <code>Talksmith.IntegrationStatusChanged</code> | id, status, reason | Status refreshed |
| <code>Talksmith.IntegrationLoaded</code> | id, manifest | Integration available |
| <code>Talksmith.IntegrationsReady</code> | registry | Initial detection completed |
| <code>Talksmith.IntegrationSettingChanged</code> | id, enabled, status, reason | Integration setting saved |
| <code>Talksmith.ConfigChanged</code> | key, value, previous | Config setting saved |
| <code>Talksmith.PermissionSettingChanged</code> | right, groups, actor | Permission groups saved |
| <code>Talksmith.SuperAdminChanged</code> | steamID64, allowed, actor or nil | Individual access changed |
| <code>Talksmith.AdminGroupsChanged</code> | backend | Admin group list changed |

[Talksmith.Event example for chat messages and siren toggles](./complete-guide.md#talksmith-event-example)

## Client

| Hook | Arguments | Purpose |
| --- | --- | --- |
| <code>Talksmith.ClientNodeShown</code> | data | Runtime node shown |
| <code>Talksmith.ClientOptionSelected</code> | index, data | Local selection |
| <code>Talksmith.ClientStateChanged</code> | previous, current, data | UI state change |
| <code>Talksmith.ClientAudioStarted</code> | url, data | Remote audio started |
| <code>Talksmith.ClientAudioError</code> | url, errorID, errorName, data | Audio failure |
| <code>Talksmith.RuntimeSettingsChanged</code> | speed, showName, showDescription, showInteraction | Runtime settings updated |
| <code>Talksmith.EditorCatalogChanged</code> | none | Server catalog updated |
| <code>Talksmith.EditorSettingChanged</code> | key, value | Local Studio setting changed |
| <code>Talksmith.ExampleDraftAdded</code> | id, document, exampleID | Example draft added |

Client hooks are presentation signals. Never grant rewards or mutate server state from them.
