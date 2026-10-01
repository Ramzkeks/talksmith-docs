---
title: "Конфигурация"
description: "Все основные server config keys Talksmith Dialogue."
sidebar_position: 1
---


## Editor и runtime

| Key | Default | Назначение |
| --- | --- | --- |
| <code>editor_enabled</code> | true | Доступность Studio |
| <code>interact_distance</code> | 160 | Базовая дистанция |
| <code>require_line_of_sight</code> | true | Проверка видимости |
| <code>choice_cooldown</code> | 0.35 | Cooldown выбора |
| <code>open_cooldown</code> | 1 | Cooldown открытия |
| <code>session_idle_timeout</code> | 90 | Idle timeout |
| <code>session_max_duration</code> | 600 | Максимум сессии |
| <code>number_hotkeys</code> | true | Клавиши 1-6 |
| <code>dialogue_speed</code> | 1 | Множитель typing |
| <code>dialogue_type_interval</code> | 0.05 | Интервал символов |
| <code>dialogue_post_delay</code> | 0.2 | Задержка после текста |
| <code>dialogue_camera_settle</code> | 0.2 | Стабилизация камеры |

## Actor и overhead

<code>max_actors = 128</code>, <code>autosave_actors = true</code>, <code>show_name = true</code>, <code>show_description = true</code> и <code>show_interaction = true</code>. Три show keys управляют строками независимо.

## Security и allowlists

<code>allowed_models</code>, <code>allowed_weapons</code>, <code>allowed_teams</code>, <code>allowed_darkrp_jobs</code>, <code>allowed_inventory_entities</code>, <code>allowed_sounds</code>, <code>allowed_remote_audio_hosts</code> и <code>allowed_themes</code> ограничивают пользовательские документы.

## Разрешённое оружие

Действия <code>core.give_weapon</code>, <code>core.take_weapon</code> и условия, связанные с оружием, используют активный серверный список разрешений. По умолчанию суперадминистратор управляет им через <strong>Talksmith Dialogue Studio → Настройки → Сервер → Разрешённое оружие</strong>: можно просматривать список, добавлять классы и удалять их без правки файлов.

Изменения применяются сразу и сохраняются в <code>data/talksmith/settings.json</code>. Нужное право — <code>talksmith.settings.manage</code>. Список ограничен 256 уникальными записями; класс содержит не более 64 символов и может использовать строчные <code>a-z</code>, цифры и <code>_</code>.

Если владелец сервера вручную изменил блок <code>allowed_weapons</code> в Lua-конфиге относительно штатного списка, включается переопределение из Lua. Код становится авторитетным источником: Studio показывает фактический список, но блокирует добавление и удаление через меню. Некорректный Lua-список блокирует оружейные действия до исправления.

## Integrations и language

<code>integrations</code> хранит enabled state. <code>language</code> принимает ru или en. Смена языка и catalog передаются открытым Studio без переподключения.
