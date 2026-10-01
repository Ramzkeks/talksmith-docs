---
title: "Архитектура"
description: "Модули, загрузка и границы доверия Talksmith Dialogue."
sidebar_position: 1
---


## Слои

| Слой | Ответственность |
| --- | --- |
| <code>core</code> | config, UTF-8 utilities, registries, schema, validation, i18n, examples |
| <code>api</code> | стабильные wrappers диалогов и версии |
| <code>server</code> | permissions, storage, sessions, actions, Actor, network |
| <code>integrations</code> | lifecycle, providers и 13 adapters |
| <code>client/editor</code> | Studio, canvas, inspector, Problems, Preview, settings |
| <code>client/runtime</code> | игровые темы, typing, audio, input и camera |

## Порядок загрузки

Autorun сначала создаёт namespaces и версии. Затем shared-файлы включаются на обеих сторонах. Сервер включает server и integration adapters, а client-файлы отправляет через AddCSLuaFile. Клиент после shared загружает runtime и editor.

## Граница доверия

Редактор не авторитетен. Сервер повторно проверяет любой документ и runtime-запрос. Dialogue JSON может сослаться только на зарегистрированные IDs и скалярные params. Network payload имеет size limits, rate limits и permission checks.

## Публичный контракт

Поддерживаемые точки расширения находятся в <code>Talksmith.API</code>, <code>Talksmith.Dialogues</code>, <code>Talksmith.Actors</code>, <code>Talksmith.Actions</code>, <code>Talksmith.Conditions</code>, <code>Talksmith.API.Integrations</code>, <code>Talksmith.Providers</code> и документированных hooks. Editor helpers являются внутренними и могут меняться.
