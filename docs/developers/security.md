---
title: "Security"
description: "Permission model, allowlists, validation, and action safety."
sidebar_position: 4
---


## Server authority

Every important decision is repeated on the server. Never trust a client-selected ID, index, params, model, sound, URL, or entity. Use existing validators and registries.

## Parameter schemas

Only boolean, finite number, and string are allowed. Unknown keys and tables are rejected. Use min, max, and integer for numbers, byte-based max for strings, and options for enumerations.

## Allowlists

Models, weapons, teams, DarkRP jobs, sounds, remote audio hosts, and inventory entities are constrained by Config. Native addon policy does not replace the Talksmith allowlist.

## Action sequences

1. Revalidate every ID and parameter set.
2. Calculate and enforce total cost.
3. Run every preflight.
4. Create or check the journal record.
5. Execute actions in order.
6. Stop on the first rejection.

There is no generic rollback callback. If one action performs several mutations, it must compensate completed mutations before returning false.

## Network

Use the existing net endpoints and rate limits. Do not add a generic remote Lua executor or arbitrary hook runner. Any new network path needs a size bound, permission, entity validation, and server-side schema.
