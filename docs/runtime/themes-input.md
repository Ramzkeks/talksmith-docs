---
title: "Themes and input"
description: "Runtime themes, typing, audio, and actual input controls."
sidebar_position: 2
---


## Themes

Talksmith Dialogue ships <code>default</code>, <code>retro</code>, <code>panorama</code>, and <code>openframe</code>. The theme is stored in document settings and checked against <code>allowed_themes</code>.

- <code>default</code> uses a compact modern dialogue surface;
- <code>retro</code> has a more classic game presentation;
- <code>panorama</code> places translucent panels near the lower part of the screen;
- <code>openframe</code> leaves text open without large background panels.

## Typing and delays

Typing depends on <code>dialogue_type_interval</code> and the user <code>dialogue_speed</code> multiplier. <code>dialogue_post_delay</code> holds the line before options appear and <code>dialogue_camera_settle</code> lets the camera stabilize.

## Input

- mouse selects options and scrolls long content;
- number keys 1-6 select a visible option when hotkeys are enabled;

- Escape ends the conversation.

Remote audio requires the feature setting, URL length validation, and a host allowlist. Local sounds use a separate allowlist.
