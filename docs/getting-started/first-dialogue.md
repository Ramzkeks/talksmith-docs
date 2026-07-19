---
title: "First dialogue"
description: "A detailed first branching conversation."
sidebar_position: 3
---


## Scenario

Create a medic that grants treatment once until the persistent flag is cleared by server code or another action.

## Nodes

| ID | Actor line | Options |
| --- | --- | --- |
| <code>greeting</code> | Hello. What seems to be the problem? | Two conditional Examination options, Leave |
| <code>treatment</code> | I treated your wounds. | Thank you |
| <code>already_helped</code> | I already helped you before. | Understood |

Create two separate options with the same Examination text:

- when <code>medic_helped</code> is not set, go to <code>treatment</code>;
- when the flag is set, go to <code>already_helped</code>.

Add <code>core.give_health</code> with amount <code>25</code> and <code>core.set_flag</code> with key <code>medic_helped</code> and value <code>true</code> to <code>treatment</code>.

## Why order matters

Conditions first hide options that do not apply. After selection the server validates the option again, runs preflight for the full sequence, and only then executes actions in order. If an action grants a reward, do not place an unrelated mutation before it when that would make a retry unsafe.

## Verification

Preview shows branching but does not grant health or write the flag. Use a test Actor for full runtime verification. Complete the conversation twice and confirm that the second run reaches <code>already_helped</code>.
