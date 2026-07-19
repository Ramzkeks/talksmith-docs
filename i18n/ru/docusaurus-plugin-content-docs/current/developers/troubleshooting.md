---
title: "Диагностика"
description: "Частые причины ошибок Studio, runtime и интеграций."
sidebar_position: 5
---


## Интеграция disabled

Откройте Settings - Integrations, проверьте право <code>talksmith.integrations.manage</code> и включите точный adapter. После изменения catalog должен обновиться в открытом Studio.

## Интеграция unavailable

Проверьте установленную версию целевого addon и функции, которые требует detect. Похожее имя или fork не гарантирует совместимость API.

## Action не выполняется

Проверьте Problems, permission action, allowlist, preflight, native API return и server log. Journal-блокировка логирует ключ записи и состояние. Другие ошибки sequence могут быть общими и не гарантируют индекс или ID action.

## Journal блокирует sequence

Это fail-closed защита после неопределённого выполнения. Автоматического reset нет. Безопасные варианты: опубликовать проверенную новую revision или вручную удалить только конкретную journal entry после анализа server log и фактического состояния награды.

## Revision conflict

Другой редактор уже опубликовал документ. Экспортируйте локальную версию при необходимости, загрузите свежую server revision и перенесите изменения вручную.

## Studio перестало принимать input после Alt+Tab

Актуальная версия восстанавливает keyboard и mouse input при возвращении focus. Если проблема повторилась, приложите Lua errors, ОС, fullscreen mode и точные шаги. Не закрывайте процесс игры до сохранения диагностических данных.
