---
title: "Каталог переменных"
description: "Все поставляемые placeholders Talksmith Dialogue."
sidebar_position: 4
---


## Синтаксис

<code>&#123;id&#125;</code> вызывает resolver без argument. <code>&#123;id:argument&#125;</code> передаёт ограниченную строку argument.

## Поставляемые variables

| Integration | IDs |
| --- | --- |
| Generic inventory | <code>inventory.item_count:itemID</code> |
| Helix | <code>helix.name</code>, <code>helix.description</code>, <code>helix.id</code>, <code>helix.faction</code>, <code>helix.faction_id</code>, <code>helix.class</code>, <code>helix.class_id</code>, <code>helix.money</code>, <code>helix.money_text</code>, <code>helix.flags</code>, <code>helix.item_count:itemID</code>, <code>helix.attribute:attributeID</code>, <code>helix.memory:key</code> |
| PointShop 1 | <code>pointshop.points</code> |
| nMoney2 | <code>nmoney2.money</code>, <code>nmoney2.wallet</code>, <code>nmoney2.bank</code> |
| Finventory | <code>finventory.item_count:itemID</code>, <code>finventory.free_slots</code> |
| GWS | <code>gws.item_count:itemID</code>, <code>gws.free_slots</code> |
| Barney | <code>barney.item_count:itemID</code>, <code>barney.free_weight</code> |
| DarkRP Leveling | <code>darkrp_leveling.level</code>, <code>darkrp_leveling.xp</code>, <code>darkrp_leveling.max_xp</code> |
| DarkRP Multi Character | <code>darkrp_multicharacter.name</code>, <code>darkrp_multicharacter.index</code>, <code>darkrp_multicharacter.job</code> |
| Advanced Character Creator | <code>advanced_character_creator.name</code>, <code>advanced_character_creator.first_name</code>, <code>advanced_character_creator.last_name</code>, <code>advanced_character_creator.id</code>, <code>advanced_character_creator.job</code>, <code>advanced_character_creator.faction</code>, <code>advanced_character_creator.faction_id</code> |
| StormFox 2 | <code>stormfox2.weather</code>, <code>stormfox2.temperature</code>, <code>stormfox2.time</code>, <code>stormfox2.weather_percent</code> |
| ULib | <code>ulib.usergroup</code> |
| sAdmin | <code>sadmin.usergroup</code> |

Неизвестная или disabled variable остаётся в тексте как placeholder. Resolver error и nil превращаются в пустую строку. Результат каждого resolver ограничен 512 Unicode-символами.
