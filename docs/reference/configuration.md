---
title: "Configuration"
description: "All primary Talksmith server configuration keys."
sidebar_position: 1
---


## Editor and runtime

| Key | Default | Purpose |
| --- | --- | --- |
| <code>editor_enabled</code> | true | Studio availability |
| <code>interact_distance</code> | 160 | Base interaction distance |
| <code>require_line_of_sight</code> | true | Visibility check |
| <code>choice_cooldown</code> | 0.35 | Selection cooldown |
| <code>open_cooldown</code> | 1 | Open cooldown |
| <code>session_idle_timeout</code> | 90 | Idle timeout |
| <code>session_max_duration</code> | 600 | Maximum session duration |
| <code>number_hotkeys</code> | true | Keys 1-6 |
| <code>dialogue_speed</code> | 1 | Typing multiplier |
| <code>dialogue_type_interval</code> | 0.05 | Character interval |
| <code>dialogue_post_delay</code> | 0.2 | Delay after text |
| <code>dialogue_camera_settle</code> | 0.2 | Camera settle time |

## Actor and overhead

<code>max_actors = 128</code>, <code>autosave_actors = true</code>, <code>show_name = true</code>, <code>show_description = true</code>, and <code>show_interaction = true</code>. The three show keys control each line independently.

## Security and allowlists

<code>allowed_models</code>, <code>allowed_weapons</code>, <code>allowed_teams</code>, <code>allowed_darkrp_jobs</code>, <code>allowed_inventory_entities</code>, <code>allowed_sounds</code>, <code>allowed_remote_audio_hosts</code>, and <code>allowed_themes</code> constrain user-authored documents.

## Integrations and language

<code>integrations</code> stores enabled state. <code>language</code> accepts ru or en. Language and catalog changes propagate to open Studio windows without reconnecting.
