---
title: "Каталог действий"
description: "Встроенные core, DarkRP, inventory и currency actions."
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

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code> и <code>currency.take</code> маршрутизируются через выбранный provider.

Integration-specific IDs перечислены в [каталоге интеграций](../integrations/bundled.md). Их точные params показываются в Studio из server catalog.
