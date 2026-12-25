---
title: "Каталог действий"
description: "Встроенные core, DarkRP, Helix, inventory и currency actions."
sidebar_position: 2
---


## Core

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>core.set_flag</code> | key, value | safe |
| <code>core.clear_flag</code> | key | safe |
| <code>core.give_weapon</code> | class | talksmith.actions.inventory |
| <code>core.take_weapon</code> | class | talksmith.actions.inventory |
| <code>core.give_health</code> | amount | talksmith.actions.inventory |
| <code>core.give_armor</code> | amount | talksmith.actions.inventory |
| <code>core.play_sound</code> | sound | safe, allowlist |
| <code>core.change_team</code> | team | talksmith.actions.jobs |
| <code>core.emit_event</code> | event, data | talksmith.actions.events, dangerous |
| <code>core.close_dialogue</code> | none | safe |
| <code>core.open_dialogue</code> | dialogue | safe, dependency preflight |

Оружейные действия выполняются, только если класс есть в активном списке разрешений, описанном на [странице конфигурации](configuration.md). Предпросмотр показывает действие, но не выдаёт и не забирает настоящее оружие.

## DarkRP

Регистрируются только после загрузки DarkRP.

| ID | Params | Permission |
| --- | --- | --- |
| <code>darkrp.change_job</code> | job command | talksmith.actions.jobs, dangerous |
| <code>darkrp.give_money</code> | amount | talksmith.actions.economy |
| <code>darkrp.take_money</code> | amount | talksmith.actions.economy, dangerous |

## Helix

Работают только на сервере с Helix. Подробности на [странице Helix](../integrations/helix.md).

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>helix.give_money</code> | amount | talksmith.actions.economy |
| <code>helix.take_money</code> | amount | talksmith.actions.economy, dangerous |
| <code>helix.give_item</code> | item, amount | talksmith.actions.inventory |
| <code>helix.take_item</code> | item, amount | talksmith.actions.inventory, dangerous |
| <code>helix.set_faction</code> | faction, whitelist | talksmith.actions.jobs, dangerous |
| <code>helix.set_class</code> | class | talksmith.actions.jobs, dangerous |
| <code>helix.give_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.take_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.add_attribute</code> | attribute, amount | talksmith.actions.progression |
| <code>helix.notify</code> | message | safe |
| <code>helix.set_memory</code> | key, value | safe |
| <code>helix.clear_memory</code> | key | safe |

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code> и <code>currency.take</code> маршрутизируются через выбранный provider.

Integration-specific IDs перечислены в [каталоге интеграций](../integrations/bundled.md). Их точные params показываются в Studio из server catalog.
