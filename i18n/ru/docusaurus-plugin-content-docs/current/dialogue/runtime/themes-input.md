---
title: "Темы и управление"
description: "Runtime-темы, typing, звук и фактическое управление."
sidebar_position: 2
---


## Темы

Talksmith Dialogue поставляет темы <code>default</code>, <code>retro</code>, <code>panorama</code> и <code>openframe</code>. Тема хранится в settings документа и проверяется по <code>allowed_themes</code>.

- <code>default</code> использует компактный современный диалоговый блок;
- <code>retro</code> оформляет интерфейс в более игровом классическом стиле;
- <code>panorama</code> размещает полупрозрачные панели ближе к нижней части экрана;
- <code>openframe</code> оставляет текст открытым, без крупных фоновых окон.

## Typing и задержки

Скорость зависит от <code>dialogue_type_interval</code> и пользовательского множителя <code>dialogue_speed</code>. <code>dialogue_post_delay</code> удерживает реплику перед ответами, а <code>dialogue_camera_settle</code> даёт камере стабилизироваться.

## Управление

- мышь выбирает ответы и прокручивает длинный текст;
- цифры 1-6 выбирают видимый вариант при включённых hotkeys;

- Escape завершает разговор.

Remote audio разрешается только по настройке, с ограничением длины URL и allowlist hosts. Локальные sounds проходят отдельный allowlist.
