---
title: "Лимиты"
description: "Стандартные защитные лимиты документов и runtime."
sidebar_position: 6
---


| Key | Default |
| --- | ---: |
| <code>max_nodes</code> | 256 |
| <code>max_options</code> | 6 на узел |
| <code>max_document_bytes</code> | 524288 |
| <code>max_actor_layout_bytes</code> | 1048576 |
| <code>max_flag_file_bytes</code> | 131072 |
| <code>max_flags_per_player</code> | 256 |
| <code>max_action_entries</code> | 16 на sequence |
| <code>max_condition_entries</code> | 32 на option |
| <code>max_action_cost</code> | 64 |
| <code>max_random_targets</code> | 64 |
| <code>max_variable_resolutions</code> | 64 |
| <code>max_validation_issues</code> | 256 |
| <code>max_actors</code> | 128 |
| <code>backups</code> | 5 |
| <code>max_remote_audio_url_length</code> | 2048 bytes |

Пользовательский текст ограничивается по Unicode-символам. ID, URL, hashes и JSON size считаются в байтах. Не повышайте лимиты без измерения network payload, памяти и времени валидации на реальном максимальном документе.
