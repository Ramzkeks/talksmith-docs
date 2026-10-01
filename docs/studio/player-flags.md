---
title: "Player flags"
description: "Inspect and edit quest state for playtesting."
sidebar_position: 5
---


## Open a player's flags

Click **Player flags** in the Talksmith Dialogue Studio toolbar. Select an online player on the left to see their saved flags, types, and values on the right. In single-player, select yourself. Bots and offline accounts are not listed.

The left search filters names or SteamID64. The right search filters flag names: enter text and press Enter. **Only boolean true** hides other values. Use the arrows to navigate pages of 24 flags. Click **Refresh** to fetch current game state; the list does not update continuously.

## Add, edit, or delete

- **Add**: enter a unique name, type, and value.
- **Edit**: select a row and change its value or type. Existing keys are not renamed.
- **Delete**: select a row and confirm removal.

Supported types: boolean — true or false; number — a finite number; string — literal text without surrounding quotes, up to 256 characters. Names follow the normal Talksmith Dialogue flag-key rules. A deleted flag is absent, which differs from a stored false value. The strings active, success, and failed are not booleans.

A server confirmation appears after a successful save. Failed writes preserve the old value. If a flag changed since the list was loaded, the edit is rejected: refresh before retrying. If a reply times out, refresh and inspect the server state before repeating an edit.

## Permissions

Configure these separately in **Settings → Permissions**:

| Permission | Purpose |
| --- | --- |
| talksmith.flags.view | Inspect online players' flags |
| talksmith.flags.manage | Add, edit, and delete flags; viewing permission is also required |

Both default to superadmin. Studio access is also required. The server checks permissions for every request. Editing can alter other players' quest progress, so grant it only to trusted administrators.

## Retest a quest

End the player's conversation and active combat first: editing is blocked during either. Search for the quest's flag prefix and delete only the keys that should reset, including completion and reward-claimed flags. Then speak to the quest giver again.

Editing flags does not remove NPCs, cancel combat attempts, or refund money/items. Remove a waiting VJ target separately if needed. Clearing a reward-claimed flag may permit another payout. Do not erase unrelated progress to reset one quest.

The window uses Studio's shared theme and modal handling. Closing the flag list closes its child dialogs; closing Studio closes all flag windows. See [VJ Base](../integrations/vj-base.md) for combat quest setup.
