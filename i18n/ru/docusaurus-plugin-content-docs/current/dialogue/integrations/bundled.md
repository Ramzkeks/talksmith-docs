---
title: "Встроенные интеграции"
description: "Все 15 встроенных адаптеров и их возможности."
sidebar_position: 2
---


## Каталог

| ID | Поддерживаемый addon | Conditions | Actions | Variables / provider |
| --- | --- | --- | --- | --- |
| <code>helix</code> | [Helix](./helix.md), автоматически | character, faction, class, flags, money, items, attributes, memory | money, items, faction, class, flags, attributes, notification, memory | character data, item_count, attribute, memory, character, inventory, currency |
| <code>vj</code> | [VJ Base](./vj-base.md) | <code>vj.result_is</code>, <code>vj.has_target</code> | <code>vj.start_combat</code>, <code>vj.spawn_target</code> | — |
| <code>pointshop</code> | PointShop 1 | points, items, equipped | points, items, shop | <code>pointshop.points</code>, inventory, currency |
| <code>nmoney2</code> | nMoney2 (Sandbox Currency) | money | give, take | money, wallet, bank, currency |
| <code>finventory</code> | Finventory | item, space, allowlist, full | give, take, open | item_count, free_slots, inventory |
| <code>gws</code> | GWS Inventory System | item, space, policy, weapon, ammo | items, weapons, ammo, open | item_count, free_slots, inventory |
| <code>barney</code> | Barney Inventory 2.0 | item, weight, policy, ammo | items, ammo, open | item_count, free_weight, inventory |
| <code>darkrp_leveling</code> | DarkRP Leveling System | level, XP, can level | XP and level changes | level, xp, max_xp, progression |
| <code>darkrp_multicharacter</code> | DarkRP Multi Character | ready, name, index, job | none | name, index, job, character |
| <code>advanced_character_creator</code> | Advanced Character Creator 1.5.5+ | ready, name, ID, job, faction | none | name, first_name, last_name, id, job, faction, faction_id, character |
| <code>stormfox2</code> | StormFox 2 | day, night, time range, rain, snow, fog, weather, temperature | none | weather, temperature, time, weather_percent, world |
| <code>ulib</code> | ULib | access, usergroup | none | usergroup, permissions |
| <code>ulx</code> | ULX | command access, editor access | none | none |
| <code>sadmin</code> | sAdmin | access, usergroup, editor access | none | usergroup, permissions |
| <code>wiremod</code> | Wiremod | Actor inputs | outputs, pulses, strings, answer forwarding | Actor Wire I/O |

## Точные зарегистрированные IDs

| Integration | Conditions | Actions | Variables | Providers |
| --- | --- | --- | --- | --- |
| <code>helix</code> | <code>helix.ready</code>, <code>helix.name_is</code>, <code>helix.id_is</code>, <code>helix.faction_is</code>, <code>helix.faction_is_not</code>, <code>helix.class_is</code>, <code>helix.can_join_class</code>, <code>helix.has_whitelist</code>, <code>helix.has_flags</code>, <code>helix.does_not_have_flags</code>, <code>helix.has_money</code>, <code>helix.has_item</code>, <code>helix.does_not_have_item</code>, <code>helix.has_space</code>, <code>helix.attribute_at_least</code>, <code>helix.memory_is_set</code>, <code>helix.memory_is_not_set</code>, <code>helix.memory_equals</code> | <code>helix.give_money</code>, <code>helix.take_money</code>, <code>helix.give_item</code>, <code>helix.take_item</code>, <code>helix.set_faction</code>, <code>helix.set_class</code>, <code>helix.give_flags</code>, <code>helix.take_flags</code>, <code>helix.add_attribute</code>, <code>helix.notify</code>, <code>helix.set_memory</code>, <code>helix.clear_memory</code> | <code>helix.name</code>, <code>helix.description</code>, <code>helix.id</code>, <code>helix.faction</code>, <code>helix.faction_id</code>, <code>helix.class</code>, <code>helix.class_id</code>, <code>helix.money</code>, <code>helix.money_text</code>, <code>helix.flags</code>, <code>helix.item_count</code>, <code>helix.attribute</code>, <code>helix.memory</code> | character: <code>helix</code>, inventory: <code>helix</code>, currency: <code>helix</code> |
| <code>vj</code> | <code>vj.result_is</code>, <code>vj.has_target</code> | <code>vj.start_combat</code>, <code>vj.spawn_target</code> | — | — |
| <code>pointshop</code> | <code>pointshop.points_at_least</code>, <code>pointshop.has_item</code>, <code>pointshop.item_equipped</code> | <code>pointshop.add_points</code>, <code>pointshop.take_points</code>, <code>pointshop.give_item</code>, <code>pointshop.take_item</code>, <code>pointshop.open_shop</code> | <code>pointshop.points</code> | inventory: <code>pointshop</code>, currency: <code>pointshop</code> |
| <code>nmoney2</code> | <code>nmoney2.has_money</code> | <code>nmoney2.give_money</code>, <code>nmoney2.take_money</code> | <code>nmoney2.money</code>, <code>nmoney2.wallet</code>, <code>nmoney2.bank</code> | currency: <code>nmoney2</code> |
| <code>finventory</code> | <code>finventory.has_item</code>, <code>finventory.has_space</code>, <code>finventory.item_allowed</code>, <code>finventory.is_full</code> | <code>finventory.give_item</code>, <code>finventory.take_item</code>, <code>finventory.open_inventory</code> | <code>finventory.item_count</code>, <code>finventory.free_slots</code> | inventory: <code>finventory</code> |
| <code>gws</code> | <code>gws.has_item</code>, <code>gws.has_space</code>, <code>gws.item_allowed</code>, <code>gws.has_weapon</code>, <code>gws.has_ammo</code> | <code>gws.give_item</code>, <code>gws.take_item</code>, <code>gws.give_weapon</code>, <code>gws.strip_weapon</code>, <code>gws.give_ammo</code>, <code>gws.take_ammo</code>, <code>gws.open_inventory</code> | <code>gws.item_count</code>, <code>gws.free_slots</code> | inventory: <code>gws</code> |
| <code>barney</code> | <code>barney.has_item</code>, <code>barney.has_free_weight</code>, <code>barney.item_allowed</code>, <code>barney.has_ammo</code> | <code>barney.give_item</code>, <code>barney.take_item</code>, <code>barney.give_ammo</code>, <code>barney.take_ammo</code>, <code>barney.open_inventory</code> | <code>barney.item_count</code>, <code>barney.free_weight</code> | inventory: <code>barney</code> |
| <code>darkrp_leveling</code> | <code>darkrp_leveling.level_at_least</code>, <code>darkrp_leveling.level_at_most</code>, <code>darkrp_leveling.xp_at_least</code>, <code>darkrp_leveling.can_level_up</code> | <code>darkrp_leveling.add_xp</code>, <code>darkrp_leveling.take_xp</code>, <code>darkrp_leveling.add_levels</code>, <code>darkrp_leveling.set_level</code> | <code>darkrp_leveling.level</code>, <code>darkrp_leveling.xp</code>, <code>darkrp_leveling.max_xp</code> | progression: <code>darkrp_leveling</code> |
| <code>darkrp_multicharacter</code> | <code>darkrp_multicharacter.ready</code>, <code>darkrp_multicharacter.name_is</code>, <code>darkrp_multicharacter.index_is</code>, <code>darkrp_multicharacter.job_is</code> | none | <code>darkrp_multicharacter.name</code>, <code>darkrp_multicharacter.index</code>, <code>darkrp_multicharacter.job</code> | character: <code>darkrp_multicharacter</code> |
| <code>advanced_character_creator</code> | <code>advanced_character_creator.ready</code>, <code>advanced_character_creator.name_is</code>, <code>advanced_character_creator.id_is</code>, <code>advanced_character_creator.job_is</code>, <code>advanced_character_creator.faction_is</code> | none | <code>advanced_character_creator.name</code>, <code>advanced_character_creator.first_name</code>, <code>advanced_character_creator.last_name</code>, <code>advanced_character_creator.id</code>, <code>advanced_character_creator.job</code>, <code>advanced_character_creator.faction</code>, <code>advanced_character_creator.faction_id</code> | character: <code>advanced_character_creator</code> |
| <code>stormfox2</code> | <code>stormfox2.is_day</code>, <code>stormfox2.is_night</code>, <code>stormfox2.is_raining</code>, <code>stormfox2.is_snowing</code>, <code>stormfox2.is_foggy</code>, <code>stormfox2.weather_is</code>, <code>stormfox2.temperature_at_least</code>, <code>stormfox2.temperature_at_most</code>, <code>stormfox2.time_between</code> | none | <code>stormfox2.weather</code>, <code>stormfox2.temperature</code>, <code>stormfox2.time</code>, <code>stormfox2.weather_percent</code> | world: <code>stormfox2</code> |
| <code>ulib</code> | <code>ulib.has_access</code>, <code>ulib.usergroup_is</code> | none | <code>ulib.usergroup</code> | permissions: <code>ulib</code> |
| <code>ulx</code> | <code>ulx.has_access</code>, <code>ulx.can_edit_dialogues</code> | none | none | none |
| <code>sadmin</code> | <code>sadmin.has_access</code>, <code>sadmin.usergroup_is</code>, <code>sadmin.can_edit_dialogues</code> | none | <code>sadmin.usergroup</code> | permissions: <code>sadmin</code> |
| <code>wiremod</code> | <code>wiremod.input_equals</code>, <code>wiremod.input_greater</code>, <code>wiremod.input_active</code>, <code>wiremod.input_inactive</code> | <code>wiremod.set_output</code>, <code>wiremod.pulse_output</code>, <code>wiremod.send_string</code>, <code>wiremod.pass_selected_answer</code> | none | none |
Точные params и их bounds Studio получает из server catalog. Включайте adapter только при совместимой версии целевого addon.

## Выходы Wiremod

<code>CustomOutput1–8</code> передают числа на входы <code>NORMAL</code>. Эти порты используются для значений, импульсов и номера выбранного ответа. Действие <code>wiremod.send_string</code> отправляет текст через <code>CustomStringOutput1–8</code> на входы <code>STRING</code>. После обновления переподключите старые строковые провода к новым портам.

## nMoney2

Баланс складывается из кошелька и банка. <code>nmoney2.take_money</code> списывает сначала из кошелька, затем со счёта в банке и отклоняется, если денег не хватает. <code>nmoney2.give_money</code> заполняет кошелёк до лимита сервера, а остаток кладёт на счёт в банке. Если действие стоит в узле и отклоняется, разговор закрывается, поэтому ставьте на ответ условие <code>nmoney2.has_money</code> с той же суммой.

## StormFox 2

Поддерживается только StormFox 2. Первый StormFox нужно выключить: рядом с ним StormFox 2 не запускается, и интеграция остаётся недоступной.

Время в <code>&#123;stormfox2.time&#125;</code> показывается как <code>12:05</code>. Температура указана в градусах Цельсия, сила погоды от 0 до 1. Снег в StormFox 2 это погода <code>Rain</code> при температуре -2 и ниже, для него есть условие <code>stormfox2.is_snowing</code>.

Условие <code>stormfox2.time_between</code> проверяет, что игровое время между <code>from</code> и <code>to</code> в виде <code>ЧЧ:ММ</code>, например с <code>22:00</code> до <code>06:00</code>. Такой промежуток идёт через полночь. Начало входит в промежуток, конец нет.

## DarkRP Multi Character

Активная запись определяется по имени только при одном точном совпадении. Если две записи имеют одинаковое имя, index становится 0 и <code>index_is</code> безопасно возвращает false. Имя и текущая профессия берутся из live player state. Интеграция не угадывает запись по модели или профессии.

## Inventory allowlists

Entity-backed adapters проверяют и native policy аддона, и <code>allowed_inventory_entities</code> Talksmith Dialogue. Документ не может передать произвольный class прямо в <code>ents.Create</code>.

## Permissions systems

ULib, ULX и sAdmin читают access и groups. Они не заменяют серверную проверку Talksmith Dialogue permissions, а дают условия диалога и дополнительные permission backends там, где это предусмотрено.
