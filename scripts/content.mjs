const T = (ru, en) => ({ru, en});

export const pages = [
  {
    path: 'intro.md', position: 1, slug: '/dialogue',
    title: T('Talksmith Dialogue', 'Talksmith Dialogue'),
    description: T('Что такое Talksmith Dialogue и как устроена документация.', 'What Talksmith Dialogue is and how this documentation is organized.'),
    content: T(String.raw`
Talksmith Dialogue - полноценная система нелинейных NPC-диалогов для серверов Garry's Mod. Диалоги создаются в визуальном редакторе Talksmith Dialogue Studio, проверяются сервером и проигрываются через Actor в игровом мире.

## Что входит в систему

- граф реплик Actor и ответов игрока;
- обычные и случайные переходы;
- условия видимости вариантов ответа;
- действия, которые меняют игровое состояние;
- постоянные флаги игрока;
- динамические переменные в тексте;
- модель, skin, bodygroups, idle-анимации, жесты, звук и темы Actor;
- безопасный Preview без выдачи наград;
- импорт, экспорт, presets и revision-контроль;
- права для редактора, публикации, Actor, настроек и опасных действий;
- 15 встроенных интеграций, включая [Helix](integrations/helix.md), и универсальные providers.

## Кому предназначены разделы

| Задача | Начните здесь |
| --- | --- |
| Установить аддон | [Установка](./getting-started/installation.md) |
| Создать первый разговор | [Первый диалог](./getting-started/first-dialogue.md) |
| Освоить редактор | [Talksmith Dialogue Studio](./studio/overview.md) |
| Понять runtime | [Жизненный цикл разговора](./runtime/conversation.md) |
| Включить готовую интеграцию | [Интеграции](./integrations/overview.md) |
| Написать Lua-адаптер | [Создание интеграции](./developers/integration-guide.md) |
| Найти точную функцию | [API](./api/overview.md) |

## Главный принцип

Клиент отвечает за редактор и отображение. Сервер остаётся авторитетом: он проверяет права, документ, дистанцию, line of sight, доступные ответы, параметры действий и состояние сессии. JSON описывает данные, но не выполняемый Lua-код.

:::tip
Если вы впервые открыли Talksmith Dialogue, пройдите установку, быстрый старт и первый диалог по порядку. Для разработки сразу откройте архитектуру и полный developer guide.
:::
`, String.raw`
Talksmith Dialogue is a complete nonlinear NPC dialogue system for Garry's Mod servers. Dialogues are authored in the visual Talksmith Dialogue Studio editor, validated by the server, and played through Actors in the game world.

## What the system includes

- a graph of Actor lines and player options;
- direct and randomized transitions;
- option visibility conditions;
- actions that change game state;
- persistent player flags;
- dynamic text variables;
- Actor model, skin, bodygroups, idle animations, gestures, audio, and themes;
- safe Preview without reward execution;
- import, export, presets, and revision control;
- separate rights for Studio, publishing, Actors, settings, and sensitive actions;
- 15 bundled integrations, including [Helix](integrations/helix.md), and generic providers.

## Where to begin

| Goal | Start here |
| --- | --- |
| Install the addon | [Installation](./getting-started/installation.md) |
| Create a first conversation | [First dialogue](./getting-started/first-dialogue.md) |
| Learn the editor | [Talksmith Dialogue Studio](./studio/overview.md) |
| Understand runtime | [Conversation lifecycle](./runtime/conversation.md) |
| Enable a bundled adapter | [Integrations](./integrations/overview.md) |
| Build a Lua adapter | [Building an integration](./developers/integration-guide.md) |
| Find an exact function | [API](./api/overview.md) |

## Core principle

The client owns editing and presentation. The server remains authoritative: it validates permissions, documents, distance, line of sight, visible options, action parameters, and session state. JSON describes data but never stores executable Lua.

:::tip
If Talksmith Dialogue is new to you, follow Installation, Quick start, and First dialogue in order. Developers can move directly to Architecture and the full developer guide.
:::
`),
  },
  {
    path: 'getting-started/installation.md', position: 1,
    title: T('Установка Talksmith Dialogue', 'Installing Talksmith Dialogue'),
    label: T('Установка', 'Installation'),
    description: T('Установка Talksmith Dialogue на сервер Garry\'s Mod.', 'Installing Talksmith Dialogue on a Garry\'s Mod server.'),
    content: T(String.raw`
## Требования

- сервер Garry's Mod с доступом к каталогу <code>garrysmod/addons</code>;
- право перезапустить сервер или обновить Lua;
- native <code>superadmin</code> или доступ к серверной консоли/RCON для исходной настройки прав;
- дополнительные аддоны нужны только для соответствующих интеграций.

## Размещение

Подпишитесь на аддон в [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499) или скачайте [исходники на GitHub](https://github.com/Ramzkeks/talksmith_dialogue). Код распространяется по [лицензии MIT](https://github.com/Ramzkeks/talksmith_dialogue/blob/main/LICENSE).

Для ручной установки поместите папку с исходниками в <code>garrysmod/addons/talksmith_dialogue</code>.

~~~text
garrysmod/
└─ addons/
   └─ talksmith_dialogue/
      ├─ data_static/
      ├─ lua/
      ├─ materials/
      └─ resource/
~~~

Перезапустите сервер. Autorun-файл загрузит shared-модули, серверные обработчики и отправит клиентские файлы игрокам. Шрифты Manrope и UI-иконки добавляются в ресурсы автоматически.

## Первая проверка

1. Зайдите под native <code>superadmin</code>. Если это невозможно, выполните <code>talksmith_superadmin_add "SteamID"</code> в серверной консоли или RCON.
2. Откройте Studio через **Spawnmenu → Утилиты → Talksmith Dialogue → Talksmith Dialogue Studio**, командой <code>!talksmith_menu</code> в чате или <code>talksmith_menu</code> в клиентской developer console.
3. Убедитесь, что библиотека диалогов и Settings открываются без Lua errors.
4. Создайте временный диалог, запустите Preview и удалите его.
5. Разместите Actor и проверьте взаимодействие клавишей <code>E</code>.

Индивидуальная запись выдаёт все права только внутри Talksmith Dialogue и не меняет настоящую группу игрока. Подробности и команды удаления, просмотра и очистки приведены на странице [Права](../reference/permissions.md).

## Данные сервера

Talksmith Dialogue создаёт файлы в <code>garrysmod/data/talksmith</code>. Индивидуальный список и остальные серверные настройки сохраняются в <code>settings.json</code>. Не редактируйте активные JSON во время работы сервера; используйте Settings, серверную консоль или RCON. Для переноса диалогов используйте Import и Export.

:::warning
Не выдавайте право публикации недоверенным группам. Документ может содержать действия экономики, inventory, профессий и событий, а сервер проверяет их отдельными permission-категориями.
:::

## Обновление

Перед заменой файлов сохраните копию <code>data/talksmith</code>. Замените только файлы аддона, перезапустите сервер и проверьте Problems у важных диалогов. Текущая схема документа: 3. Версия API: 2.0.0.
`, String.raw`
## Requirements

- a Garry's Mod server with access to <code>garrysmod/addons</code>;
- permission to restart the server or refresh Lua;
- a native <code>superadmin</code> or server-console/RCON access for initial permission setup;
- third-party addons only for their matching integrations.

## Placement

Subscribe on [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499) or download the [source from GitHub](https://github.com/Ramzkeks/talksmith_dialogue). The code is available under the [MIT License](https://github.com/Ramzkeks/talksmith_dialogue/blob/main/LICENSE).

For manual installation, place the source folder at <code>garrysmod/addons/talksmith_dialogue</code>.

~~~text
garrysmod/
└─ addons/
   └─ talksmith_dialogue/
      ├─ data_static/
      ├─ lua/
      ├─ materials/
      └─ resource/
~~~

Restart the server. The autorun file loads shared modules and server handlers, then sends client files to players. Manrope fonts and UI icons are added as resources automatically.

## First verification

1. Join as a native <code>superadmin</code>. If that is not possible, run <code>talksmith_superadmin_add "SteamID"</code> from the server console or RCON.
2. Open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, with <code>!talksmith_menu</code> in chat, or with <code>talksmith_menu</code> in the client developer console.
3. Confirm that the dialogue library and Settings open without Lua errors.
4. Create a temporary dialogue, run Preview, and delete it.
5. Place an Actor and test interaction with <code>E</code>.

An individual entry grants every permission inside Talksmith Dialogue only and does not change the player's real group. See [Permissions](../reference/permissions.md) for removal, status, and clear commands.

## Server data

Talksmith Dialogue creates files under <code>garrysmod/data/talksmith</code>. The individual list and other server settings are stored in <code>settings.json</code>. Do not edit active JSON while the server is running; use Settings, the server console, or RCON. Use Import and Export to move dialogues.

:::warning
Do not grant publishing rights to untrusted groups. Documents can contain economy, inventory, job, and event actions, and the server checks them through separate permission categories.
:::

## Updating

Back up <code>data/talksmith</code> before replacing addon files. Replace only the addon, restart, and inspect Problems for important dialogues. Current document schema: 3. API version: 2.0.0.
`),
  },
  {
    path: 'getting-started/quick-start.md', position: 2,
    title: T('Быстрый старт Talksmith Dialogue', 'Talksmith Dialogue quick start'),
    label: T('Быстрый старт', 'Quick start'),
    description: T('Короткий путь от пустого сервера до работающего Actor.', 'The short path from an empty server to a working Actor.'),
    content: T(String.raw`
## Рабочий маршрут

1. Откройте Studio через **Spawnmenu → Утилиты → Talksmith Dialogue → Talksmith Dialogue Studio**, введите <code>!talksmith_menu</code> в чат или выполните <code>talksmith_menu</code> в developer console.
2. Нажмите создание диалога и задайте безопасный ID, например <code>city_medic</code>.
3. Выберите стартовый узел <code>greeting</code>.
4. Введите реплику Actor.
5. Добавьте два варианта ответа.
6. Создайте второй узел и соедините с ним один ответ.
7. Второй ответ оставьте завершающим.
8. Откройте Preview и пройдите обе ветки.
9. Исправьте ошибки в Problems.
10. Сохраните документ и разместите Actor.

## Минимальная структура

~~~text
greeting
├─ "Мне нужна помощь" -> help
└─ "До свидания" -> END

help
└─ "Спасибо" -> END
~~~

## Что происходит при сохранении

Studio отправляет документ на сервер. Сервер проверяет права, размер JSON, revision и все правила схемы. При успехе revision увеличивается, реестр обновляется, Actor этого диалога получает новые настройки, а открытые Studio получают актуальный catalog.

## Что происходит в игре

Игрок подходит к Actor и нажимает <code>E</code>. Сервер проверяет дистанцию, line of sight, занятость и документ. Затем создаётся сессия, вычисляются доступные ответы и клиент получает только данные текущего узла.
`, String.raw`
## Working path

1. Open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, enter <code>!talksmith_menu</code> in chat, or run <code>talksmith_menu</code> in the developer console.
2. Create a dialogue and assign a safe ID such as <code>city_medic</code>.
3. Select the <code>greeting</code> start node.
4. Enter the Actor line.
5. Add two player options.
6. Create a second node and connect one option to it.
7. Leave the second option as an ending.
8. Open Preview and follow both branches.
9. Resolve errors in Problems.
10. Save the document and place its Actor.

## Minimal structure

~~~text
greeting
├─ "I need help" -> help
└─ "Goodbye" -> END

help
└─ "Thank you" -> END
~~~

## What saving does

Studio sends the document to the server. The server checks permissions, JSON size, revision, and every schema rule. On success the revision increases, the registry refreshes, matching Actors receive new settings, and open Studio windows receive the current catalog.

## What happens in game

The player approaches the Actor and presses <code>E</code>. The server validates distance, line of sight, busy state, and the document. It then creates a session, evaluates visible options, and sends only the current node payload to the client.
`),
  },
  {
    path: 'getting-started/first-dialogue.md', position: 3,
    title: T('Первый диалог', 'First dialogue'),
    description: T('Подробный пример первого ветвящегося разговора.', 'A detailed first branching conversation.'),
    content: T(String.raw`
## Сценарий

Создадим медика, который один раз выдаёт лечение, пока постоянный флаг не будет очищен серверным кодом или другим действием.

## Узлы

| ID | Реплика | Ответы |
| --- | --- | --- |
| <code>greeting</code> | Здравствуйте. Что вас беспокоит? | Два условных ответа "Осмотр", Уйти |
| <code>treatment</code> | Я обработал ваши раны. | Спасибо |
| <code>already_helped</code> | Я уже помог вам раньше. | Понятно |

Создайте два отдельных ответа с одинаковым текстом "Осмотр":

- если <code>medic_helped</code> не установлен, переход к <code>treatment</code>;
- если флаг установлен, переход к <code>already_helped</code>.

В <code>treatment</code> добавьте <code>core.give_health</code> с amount <code>25</code> и <code>core.set_flag</code> с key <code>medic_helped</code> и value <code>true</code>.

## Почему порядок важен

Сначала условия скрывают неподходящие ответы. После выбора сервер ещё раз проверяет option, запускает preflight всей последовательности и только затем выполняет действия по порядку. Если действие выдаёт награду, не ставьте перед ним мутацию, которая может сделать повтор опасным.

## Проверка

Preview показывает ветвление, но не выдаёт здоровье и не пишет флаг. Полную игровую проверку выполняйте на тестовом Actor. Пройдите разговор дважды и убедитесь, что второй запуск попадает в <code>already_helped</code>.
`, String.raw`
## Scenario

Create a medic that grants treatment once until the persistent flag is cleared by server code or another action.

## Nodes

| ID | Actor line | Options |
| --- | --- | --- |
| <code>greeting</code> | Hello. What seems to be the problem? | Two conditional Examination options, Leave |
| <code>treatment</code> | I treated your wounds. | Thank you |
| <code>already_helped</code> | I already helped you before. | Understood |

Create two separate options with the same Examination text:

- when <code>medic_helped</code> is not set, go to <code>treatment</code>;
- when the flag is set, go to <code>already_helped</code>.

Add <code>core.give_health</code> with amount <code>25</code> and <code>core.set_flag</code> with key <code>medic_helped</code> and value <code>true</code> to <code>treatment</code>.

## Why order matters

Conditions first hide options that do not apply. After selection the server validates the option again, runs preflight for the full sequence, and only then executes actions in order. If an action grants a reward, do not place an unrelated mutation before it when that would make a retry unsafe.

## Verification

Preview shows branching but does not grant health or write the flag. Use a test Actor for full runtime verification. Complete the conversation twice and confirm that the second run reaches <code>already_helped</code>.
`),
  },
  {
    path: 'studio/overview.md', position: 1,
    title: T('Talksmith Dialogue Studio', 'Talksmith Dialogue Studio'),
    description: T('Обзор интерфейса визуального редактора.', 'Overview of the visual editor.'),
    content: T(String.raw`
Talksmith Dialogue Studio объединяет библиотеку диалогов, граф, inspector, Problems, Preview, Actor tools и настройки сервера.

## Области интерфейса

| Область | Назначение |
| --- | --- |
| Левая панель | Документы, поиск, presets и операции библиотеки |
| Canvas | Узлы, ответы, связи, выделение, pan и zoom |
| Правая панель | Свойства выбранного узла или документа |
| Toolbar | Создание, сохранение, undo, redo, Preview и служебные действия |
| Problems | Ошибки и предупреждения с переходом к узлу |

## Открытие Studio

Пользователь с нужными правами может открыть Studio через **Spawnmenu → Утилиты → Talksmith Dialogue → Talksmith Dialogue Studio**, командой <code>!talksmith_menu</code> в чате или командой <code>talksmith_menu</code> в клиентской developer console.

## Пресеты и импорт

Каталог пресетов содержит вкладки **Стандартные**, **Интеграции** и **Тесты**. Во вкладке **Тесты** доступны три проверки анимаций Actor: одиночный idle, список idle и запасной idle. Названия, описания и содержимое диалогов выбираются по языку Studio. Пресет добавляется как черновик.

Ошибки импорта показываются красным внизу окна без дополнительного всплывающего окна. Полный список доступен в подсказке при наведении на сообщение; введённый JSON сохраняется для исправления.

## Выбор действий и условий

Кнопки **Добавить действие** и **Добавить условие** открывают каталог с поиском и прокруткой вместо длинного выпадающего списка. Записи сгруппированы по встроенным возможностям Talksmith Dialogue и источникам интеграций; для каждой показаны локализованное название, краткое описание, стабильный ID и источник. Поиск учитывает все эти поля, поэтому каталог остаётся удобным даже при большом количестве интеграций.

## Выбор классов и клипборд

Лупа рядом с полем класса открывает знакомый каталог с поиском по названию и ID и вставкой одним нажатием. У действий и условий с оружием показываются классы из серверного списка разрешённого оружия. В <code>vj.spawn_target</code> поле <code>class</code> предлагает подходящих VJ NPC с учётом ограничений сервера и AdminOnly; поле <code>weapon</code> — оборудование выбранного NPC. Смена класса через поиск, клипборд или ручной ввод сбрасывает прежнее оружие. Ручной ввод остаётся доступен. Кнопка копирования в строке сохраняет ID в буфер обмена.

Кнопка **Клипборд** в шапке Studio открывает до 32 недавних текстовых записей. История учитывает игровые кнопки с <code>SetClipboardText</code>, включая копирование классов в spawnmenu и экспорт диалогов, а также Ctrl+C/Ctrl+X в текстовых полях Studio. Нажатие на запись копирует её; кнопка клипборда рядом со строковым параметром вставляет её в поле с поддержкой Undo. История поддерживает поиск и очистку.

Текст из другой программы добавляется через Ctrl+V в нижнее поле и кнопку **Добавить**. Автоматического чтения системного буфера нет. История живёт только в памяти клиента за текущую игровую сессию, отдельно от скопированных узлов графа. Ограничения: 64 КБ на запись и 256 КБ суммарно. Уведомления используют существующую тему аддона; русский и английский интерфейсы обновляются сразу.

## Живые обновления

Язык Studio меняется сразу. После изменения серверных настроек открытое окно получает свежую конфигурацию. При включении интеграции сервер пересобирает editor catalog, поэтому её действия, условия, переменные и providers появляются без перезахода.

## Несохранённые изменения

Studio хранит локальную историю undo и redo. Закрытие изменённого документа требует подтверждения. Сохранение использует expected revision, поэтому более новая серверная версия не затирается молча.

## Ввод

Текстовые поля принимают обычный keyboard input. Canvas, Slider и большинство редакторских операций рассчитаны на мышь; числовое значение Slider можно ввести через его поле. В runtime при включённых hotkeys доступны цифры 1-6.
`, String.raw`
Talksmith Dialogue Studio combines the dialogue library, graph canvas, inspector, Problems, Preview, Actor tools, and server settings.

## Interface areas

| Area | Purpose |
| --- | --- |
| Left panel | Documents, search, presets, and library operations |
| Canvas | Nodes, options, links, selection, pan, and zoom |
| Right panel | Selected node or document properties |
| Toolbar | Create, save, undo, redo, Preview, and utility actions |
| Problems | Errors and warnings with node navigation |

## Opening Studio

Authorized users can open Studio from **Spawnmenu → Utilities → Talksmith Dialogue → Talksmith Dialogue Studio**, by entering <code>!talksmith_menu</code> in chat, or by running <code>talksmith_menu</code> in the client developer console.

## Presets and import

The preset catalog has **Standard**, **Integrations**, and **Test** tabs. **Test** contains three Actor animation checks: single idle, idle list, and fallback idle. Names, descriptions, and dialogue content follow the Studio language. Presets are added as drafts.

Import errors appear in red at the bottom of the window without an additional popup. Hover over the message for the full list; the entered JSON stays available for correction.

## Choosing actions and conditions

The **Add action** and **Add condition** buttons open a searchable, scrollable catalog instead of a long dropdown. Entries are grouped by Talksmith Dialogue core or integration source and show a localized name, short description, stable ID, and source. Search matches these fields, so large integration catalogs remain practical.

## Class selection and clipboard

The magnifying glass next to a class field opens the familiar catalog with search by name or ID and one-click insertion. Weapon actions and conditions offer classes from the server weapon allowlist. In <code>vj.spawn_target</code>, <code>class</code> offers eligible VJ NPCs subject to server restrictions and AdminOnly; <code>weapon</code> offers equipment supported by the selected NPC. Changing the class through search, clipboard, or manual input clears the previous weapon. Manual input remains available. A copy button in each row copies its class ID.

The **Clipboard** button in the Studio header opens up to 32 recent text entries. History captures game buttons that use <code>SetClipboardText</code>, including spawnmenu class copying and dialogue export, plus Ctrl+C/Ctrl+X in Studio text fields. Clicking an entry copies it; the clipboard button beside a string parameter inserts it with Undo support. History supports searching and clearing.

Add text from another application by pasting with Ctrl+V into the lower field and clicking **Add**. There is no automatic system clipboard reading. History stays in client memory for the current game session, separate from copied graph nodes. Limits are 64 KB per entry and 256 KB total. Notifications use the existing addon theme; Russian and English interfaces update immediately.

## Live updates

The Studio language changes immediately. Open windows receive fresh configuration after server settings change. Enabling an integration rebuilds the editor catalog, so its actions, conditions, variables, and providers appear without reconnecting.

## Unsaved changes

Studio keeps local undo and redo history. Closing a modified document requires confirmation. Save uses an expected revision, preventing a newer server revision from being overwritten silently.

## Input

Text fields accept normal keyboard input. The canvas, Slider, and most editor operations are mouse-oriented; the Slider value can also be entered through its numeric field. Runtime supports number keys 1-6 when hotkeys are enabled.
`),
  },
  {
    path: 'studio/graph.md', position: 2,
    title: T('Граф, узлы и ответы', 'Graph, nodes, and options'),
    description: T('Работа с canvas и маршрутизацией диалога.', 'Working with the canvas and dialogue routing.'),
    content: T(String.raw`
## Узел

Каждый узел содержит реплику Actor, необязательные sound и gesture, действия входа и до шести ответов. Editor-координаты и визуальная заметка относятся только к Studio.

## Ответ

Ответ хранит текст, переход, необязательные random targets, gesture, условия и действия. Пустой <code>next</code> завершает разговор. Random targets выбираются только из валидных ссылок.

## Автопереход

Удалите все ответы у узла и выберите цель во вкладке «Ответы» или соедините порт «Автопереход» с нужным узлом на холсте. Studio сохраняет цель в поле <code>auto_next</code>. После показа реплики и ожидания озвучки разговор перейдёт к цели либо завершится, если цель не задана. Preview поддерживает тот же маршрут.

## Связи

Прямая линия соответствует <code>option.next</code>. Случайные маршруты хранятся отдельно; сервер равновероятно выбирает одну существующую цель из списка. Валидатор отклоняет ссылки на отсутствующие узлы и предупреждает о недостижимых участках.

## Операции canvas

- pan свободной областью;
- zoom колесом с сохранением точки под курсором;
- multi-select рамкой и модификаторами;
- перемещение нескольких узлов;
- copy и paste с новыми ID;
- undo и redo структурных изменений;
- фокус на узле из Problems.

## Рекомендации

Используйте короткие стабильные ID, группируйте логические ветки рядом и не превращайте один узел в меню из несвязанных механик. Для больших сценариев применяйте <code>core.open_dialogue</code>, но следите за revision зависимого документа.
`, String.raw`
## Node

Each node contains an Actor line, optional sound and gesture, entry actions, and up to six options. Editor coordinates and visual notes exist only for Studio.

## Option

An option stores text, a transition, optional random targets, gesture, conditions, and actions. An empty <code>next</code> ends the conversation. Random targets are chosen only from valid references.

## Automatic transitions

Remove all responses from a node and choose a destination in the Responses tab or connect the Automatic transition port to a node on the canvas. Studio stores the destination in <code>auto_next</code>. After showing the line and waiting for its audio, the dialogue moves to that destination or ends if there is none. Preview follows the same route.

## Links

A direct line represents <code>option.next</code>. Random routes are stored separately, and the server chooses one existing target from the list uniformly. The validator rejects missing targets and warns about unreachable sections.

## Canvas operations

- pan through empty space;
- wheel zoom while preserving the cursor anchor;
- rectangle and modifier multi-select;
- move multiple nodes;
- copy and paste with fresh IDs;
- undo and redo structural changes;
- focus a node from Problems.

## Recommendations

Use short stable IDs, keep related branches near each other, and avoid turning one node into a menu of unrelated mechanics. Use <code>core.open_dialogue</code> for large scenarios, but keep the dependent document revision current.
`),
  },
  {
    path: 'studio/actor.md', position: 3,
    title: T('Actor и внешний вид', 'Actor and appearance'),
    description: T('Модель, подписи, анимации и размещение Actor.', 'Actor model, labels, animation, and placement.'),
    content: T(String.raw`
Actor - серверная сущность <code>talksmith_actor</code>, связанная с опубликованным dialogue ID.

## Настройки документа

| Поле | Назначение |
| --- | --- |
| <code>actor_name</code> | Имя над Actor и в runtime |
| <code>actor_subtitle</code> | Описание над Actor и в runtime |
| <code>actor_model</code> | Модель из allowlist |
| <code>actor_scale</code> | Масштаб 0.25-4 |
| <code>actor_skin</code> | Skin 0-255 |
| <code>actor_bodygroups</code> | Значения bodygroups |
| <code>name_offset</code> | Высота overhead-текста |
| <code>idle_sequence</code> | Одна idle-анимация |
| <code>idle_sequences</code> | Список idle-анимаций |
| <code>idle_layers</code> | Необязательно: до 4 постоянных слоёв <code>&#123; sequence, weight &#125;</code>, weight от 0.05 до 1 |
| <code>theme</code> | Runtime-тема |
| <code>use_limit</code> | Блокировка Actor на одну сессию |

Серверные настройки отдельно включают имя, описание и подсказку взаимодействия над Actor. Небольшие интервалы между строками сохраняют читаемость.

## Анимации

Жесты из реплик и ответов проигрываются до конца, затем Actor возвращается к idle. Жест последнего ответа продолжает проигрываться после закрытия разговора, если модель Actor не изменилась. Новый жест заменяет текущий; пустое или неизвестное имя не прерывает анимацию.

В списке idle следующая последовательность выбирается случайно по окончании текущей. Длительность зависит от модели, а одна и та же последовательность может выпасть повторно. При недоступном idle используется запасной вариант, если модель его предоставляет. Для визуальной проверки используйте пресеты во вкладке **Тесты**.

### Слои

Часть анимаций двигает только часть тела, например <code>gesture_wave</code> у моделей игроков или <code>g_wave</code> у граждан. В списке анимаций Studio они помечены словом «слой». Такой жест проигрывается поверх текущей позы, а выбранный как idle накладывается на обычный idle модели. Остальные анимации, как и раньше, занимают всё тело.

**Слои поверх анимации покоя** в настройках Actor добавляют до четырёх постоянных движений с собственной силой. На время жеста, который занимает всё тело, они скрываются и затем возвращаются. Анимация, которой нет у модели, пропускается. Предпросмотр Studio слои не показывает: они появляются на Actor после сохранения. На [NPC VJ Base](../integrations/vj-base.md) слои не применяются.

Actor с мимикой держит глаза открытыми и моргает. Лицо, настроенное игровым инструментом, сохраняется до смены модели.

Эти изменения не требуют миграции или пересохранения диалогов schema 3. Форматы сохранённых Actor и автоспавна не изменены.

## Размещение и сохранение

Actor, размещённый из Studio, входит в layout текущей карты. При включённом autosave перемещение физганом сохраняет позицию после отпускания. Actor, созданный через <code>Talksmith.Actors.Create(table)</code>, является code-configured и в layout не записывается.

## Правило уникальности

На сервере используется один Actor на один dialogue ID. Размещение или создание нового Actor того же диалога удаляет предыдущий. Это делает обновление внешнего вида и состояния однозначным.
`, String.raw`
An Actor is a server <code>talksmith_actor</code> entity linked to a published dialogue ID.

## Document settings

| Field | Purpose |
| --- | --- |
| <code>actor_name</code> | Overhead and runtime name |
| <code>actor_subtitle</code> | Overhead and runtime description |
| <code>actor_model</code> | Model from the allowlist |
| <code>actor_scale</code> | Scale from 0.25 to 4 |
| <code>actor_skin</code> | Skin from 0 to 255 |
| <code>actor_bodygroups</code> | Bodygroup values |
| <code>name_offset</code> | Overhead text height |
| <code>idle_sequence</code> | Single idle animation |
| <code>idle_sequences</code> | Idle animation list |
| <code>idle_layers</code> | Optional: up to 4 permanent layers <code>&#123; sequence, weight &#125;</code>, weight from 0.05 to 1 |
| <code>theme</code> | Runtime theme |
| <code>use_limit</code> | Lock Actor to one active session |

Server settings separately control the overhead name, description, and interaction prompt. Small gaps between the lines keep them readable.

## Animations

Node and response gestures play to completion, then the Actor returns to idle. A final response gesture continues after the conversation closes if the Actor model stays the same. A new gesture replaces the current one; an empty or unknown name does not interrupt it.

An idle list randomly selects its next sequence when the current one ends. Duration depends on the model, and the same sequence can be selected again. An unavailable idle uses a fallback if the model provides one. Use the **Test** presets for visual checks.

### Layers

Some animations move only a part of the body, such as <code>gesture_wave</code> on player models or <code>g_wave</code> on citizens. The Studio animation list marks them "layer". Such a gesture plays over the current pose, and one chosen as an idle is laid over the model's normal idle. Other animations take the whole body as before.

**Layers over the idle animation** in Actor settings add up to four permanent motions, each with its own strength. They are hidden while a full-body gesture plays and return afterwards. An animation the model does not have is skipped. The Studio preview cannot show layers: they appear on the Actor after saving. Layers are not applied to [VJ Base NPCs](../integrations/vj-base.md).

An Actor with facial animation keeps its eyes open and blinks. A face posed with an in-game tool is kept until the model changes.

These changes require no migration or resaving of schema 3 dialogues. Saved Actor and automatic spawning formats remain unchanged.

## Placement and persistence

An Actor placed from Studio belongs to the current map layout. With autosave enabled, moving it with the physgun persists its position after drop. An Actor created through <code>Talksmith.Actors.Create(table)</code> is code-configured and is not written to the layout.

## Uniqueness rule

The server keeps one Actor per dialogue ID. Placing or creating another Actor for the same dialogue removes the previous one. This keeps appearance and state updates unambiguous.
`),
  },
  {
    path: 'studio/preview-diagnostics.md', position: 4,
    title: T('Preview и Problems', 'Preview and Problems'),
    description: T('Безопасная проверка графа и диагностика ошибок.', 'Safe graph testing and error diagnostics.'),
    content: T(String.raw`
## Problems

Валидатор возвращает issues уровня <code>error</code> и <code>warning</code>. Известные issue codes локализуются на клиенте, а английский <code>message</code> сохраняется для совместимости и логов.

Ошибки блокируют сохранение и Preview. Предупреждения показывают подозрительное, но допустимое состояние. Нажатие issue выбирает связанный узел, если поле <code>node</code> присутствует.

## Что проверяется

- schema, ID и meta;
- размер и структура settings;
- стартовые узлы и random starts;
- число узлов и ответов;
- текст, ссылки, ресурсы и editor-данные;
- зарегистрированные condition и action IDs;
- скалярные параметры и лимиты;
- безопасность действий и permissions;
- зависимости <code>open_dialogue</code>;
- условия, которые не бывают верны одновременно, например «флаг установлен» и «флаг не установлен» с одним ключом. Это предупреждение, сохранить диалог можно.

## Подсказки в игре

Если во время разговора условия скрыли все ответы или действие не выполнилось, причина приходит в чат с пометкой <code>[Talksmith]</code>. Её видят только те, у кого есть доступ к Studio. Отказ действия также записывается в лог сервера с его ID.

## Preview

Preview использует текущий несохранённый документ и реальный runtime UI, но не выполняет серверные награды и мутации. Он показывает все ответы, отмечает ответы с условиями флагом, не вычисляет server conditions и не разрешает server variables.

:::warning
Preview не доказывает работоспособность внешнего addon API, permission, инвентарной вместимости или action journal. Такие сценарии проверяйте на тестовом сервере с настоящим Actor.
:::
`, String.raw`
## Problems

The validator returns <code>error</code> and <code>warning</code> issues. Known issue codes are localized on the client, while the English <code>message</code> remains for compatibility and logs.

Errors block save and Preview. Warnings identify suspicious but valid state. Selecting an issue focuses its node when the <code>node</code> field is available.

## What is checked

- schema, ID, and metadata;
- settings size and structure;
- start nodes and random starts;
- node and option counts;
- text, references, resources, and editor data;
- registered condition and action IDs;
- scalar parameters and limits;
- action security and permissions;
- <code>open_dialogue</code> dependencies;
- conditions that are never true together, such as "flag is set" and "flag is not set" with the same key. This is a warning, and the dialogue can still be saved.

## Hints in the game

When conditions hide every response during a conversation, or an action does not run, the reason appears in chat with the <code>[Talksmith]</code> label. Only players with access to Studio see it. A rejected action is also written to the server log with its ID.

## Preview

Preview uses the current unsaved document and the real runtime UI but does not execute server rewards or mutations. It shows every option, marks conditional options with a flag, does not evaluate server conditions, and does not resolve server variables.

:::warning
Preview cannot prove third-party addon API availability, permissions, inventory capacity, or action journal behavior. Test these paths on a test server with a real Actor.
:::
`),
  },
  {
    path: 'runtime/conversation.md', position: 1,
    title: T('Жизненный цикл разговора', 'Conversation lifecycle'),
    description: T('Авторитетный серверный runtime от открытия до завершения.', 'Authoritative server runtime from open to completion.'),
    content: T(String.raw`
## Открытие

Нажатие <code>E</code> вызывает серверный <code>ENT:Use</code> Actor. Сервер проверяет cooldown, Actor, документ, расстояние, line of sight, permission hook и занятость. У одного игрока одновременно одна сессия.

## Вход в узел

Сервер выполняет actions узла, разрешает variables, вычисляет видимые options и отправляет клиенту подготовленный payload. Клиент не получает скрытые ответы и не выбирает переход самостоятельно.

Узел без авторских ответов автоматически переходит к <code>auto_next</code> после реплики и ожидания озвучки. Если цель не задана, разговор завершается. Если у узла есть ответы, но все скрыты условиями, игрок видит реплику без ответов, а затем разговор завершается с причиной <code>no_options</code>. Если у такого узла нет текста, разговор завершается сразу. Игроку с доступом к Studio в чат приходит подсказка, в каком диалоге и на какой реплике это случилось.

## Выбор

Клиент отправляет видимый индекс. Сервер сопоставляет его с исходным option, повторяет проверки, выполняет action sequence и выбирает direct или random target. Затем открывает следующий узел или завершает сессию.

## Таймауты и остановка

Сессия ограничена idle timeout и maximum duration. Она завершается при удалении Actor, смене персонажа поддерживаемой системой, отключении игрока, недействительном документе, ручном закрытии или action <code>core.close_dialogue</code>.

## Защита от повторных наград

Последовательности важных действий получают journal key, связанный с игроком, dialogue, revision и scope. Состояние <code>running</code> блокирует автоматический повтор после неопределённого сбоя. Это fail-closed поведение: лучше потребовать смену revision или ручное вмешательство, чем выдать награду дважды.
`, String.raw`
## Opening

Pressing <code>E</code> invokes the Actor's server-side <code>ENT:Use</code>. The server validates cooldown, the Actor, document, distance, line of sight, the permission hook, and busy state. A player can have one active session.

## Entering a node

The server executes node actions, resolves variables, evaluates visible options, and sends a prepared payload to the client. The client never receives hidden options and does not choose transitions by itself.

A node authored without responses follows <code>auto_next</code> after displaying the line and waiting for its audio. If no destination is set, the session ends. If a node has responses and conditions hide all of them, the player sees the line without responses, and then the conversation ends with <code>no_options</code>. If such a node has no text, it ends at once. A player with access to Studio gets a chat hint that names the dialogue and the line.

## Selection

The client sends a visible index. The server maps it back to the source option, repeats validation, executes the action sequence, and chooses a direct or random target. It then enters the next node or ends the session.

## Timeouts and stopping

Sessions have an idle timeout and maximum duration. They stop when the Actor is removed, a supported character system switches characters, the player disconnects, the document becomes invalid, the player closes the UI, or <code>core.close_dialogue</code> executes.

## Duplicate reward protection

Important action sequences receive a journal key tied to player, dialogue, revision, and scope. A <code>running</code> record blocks automatic replay after an uncertain failure. This is fail-closed behavior: requiring a new revision or manual intervention is safer than granting a reward twice.
`),
  },
  {
    path: 'runtime/themes-input.md', position: 2,
    title: T('Темы и управление', 'Themes and input'),
    description: T('Runtime-темы, typing, звук и фактическое управление.', 'Runtime themes, typing, audio, and actual input controls.'),
    content: T(String.raw`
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
`, String.raw`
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
`),
  },
  {
    path: 'concepts/document-schema.md', position: 1,
    title: T('Схема документа', 'Document schema'),
    description: T('Полная структура JSON диалога схемы 3.', 'Complete schema 3 dialogue JSON structure.'),
    content: T(String.raw`
## Корень

~~~json
{
  "schema": 3,
  "id": "city_medic",
  "meta": {},
  "settings": {},
  "start": "greeting",
  "nodes": {}
}
~~~

## Meta

<code>title</code> и <code>author</code> видимы в Studio. <code>created</code>, <code>modified</code> и <code>revision</code> управляют историей. <code>open_dialogue_revisions</code> и <code>open_dialogue_fingerprints</code> фиксируют зависимости между документами.

## Settings

Settings описывают Actor, interaction distance, внешний вид, idle-анимации, runtime-тему, use limit и random starts. Все строки, числа, массивы и ресурсы имеют ограничения.

## Node

~~~json
{
  "editor": {"x": 180, "y": 160},
  "text": "Hello, {pointshop.points} points are available.",
  "sound": "",
  "gesture": "",
  "actions": [],
  "options": []
}
~~~

## Option

~~~json
{
  "text": "Treat me",
  "next": "treatment",
  "next_random": [],
  "gesture": "",
  "conditions": [],
  "actions": []
}
~~~

## Condition и action entry

~~~json
{"id": "core.health_below", "params": {"value": 80}}
~~~

JSON хранит только зарегистрированный ID и скалярные params. Callback остаётся в доверенном серверном Lua.

## Совместимость старых документов

Текущая схема остаётся <code>3</code>. <code>Talksmith.Dialogues.Normalize</code> дополняет только отсутствующие настройки, поля узлов и ответов, не изменяя исходную таблицу. Полная валидация проверяет нормализованную копию; неправильные заданные значения не исправляются молча. Правила добавления новых полей и параметров описаны в [совместимости обновлений](backward-compatibility.md).
`, String.raw`
## Root

~~~json
{
  "schema": 3,
  "id": "city_medic",
  "meta": {},
  "settings": {},
  "start": "greeting",
  "nodes": {}
}
~~~

## Metadata

<code>title</code> and <code>author</code> are visible in Studio. <code>created</code>, <code>modified</code>, and <code>revision</code> control history. <code>open_dialogue_revisions</code> and <code>open_dialogue_fingerprints</code> pin cross-document dependencies.

## Settings

Settings describe the Actor, interaction distance, appearance, idle animations, runtime theme, use limit, and random starts. Every string, number, array, and resource is bounded.

## Node

~~~json
{
  "editor": {"x": 180, "y": 160},
  "text": "Hello, {pointshop.points} points are available.",
  "sound": "",
  "gesture": "",
  "actions": [],
  "options": []
}
~~~

## Option

~~~json
{
  "text": "Treat me",
  "next": "treatment",
  "next_random": [],
  "gesture": "",
  "conditions": [],
  "actions": []
}
~~~

## Condition and action entry

~~~json
{"id": "core.health_below", "params": {"value": 80}}
~~~

JSON stores only a registered ID and scalar params. The callback remains in trusted server Lua.

## Older document compatibility

The current schema remains <code>3</code>. <code>Talksmith.Dialogues.Normalize</code> fills only absent settings, node fields, and option fields without mutating the source table. Full validation checks the normalized copy; malformed supplied values are not silently repaired. See [update compatibility](backward-compatibility.md) for rules on adding fields and parameters.
`),
  },
  {
    path: 'concepts/logic.md', position: 2,
    title: T('Условия, действия и переменные', 'Conditions, actions, and variables'),
    description: T('Три механизма связи диалога с игровым состоянием.', 'Three mechanisms that connect dialogue to game state.'),
    content: T(String.raw`
## Conditions

Условие читает состояние и возвращает boolean. Все условия ответа должны пройти одновременно, чтобы ответ стал видимым. Так же работают стартовые реплики по условиям: правила проверяются сверху вниз, и разговор начинается с первого правила, у которого верны все условия. Чтобы получить «или», добавьте ещё одно правило с тем же узлом или ещё один ответ. Conditions обязаны быть read-only.

## Actions

Action изменяет состояние после входа в узел или выбора ответа. Определение содержит схему params, callback run и security classification. Последовательность сначала полностью проверяется и проходит preflight.

| Классификация | Назначение |
| --- | --- |
| <code>safe = true</code> | Не требует отдельного action permission при публикации |
| <code>permission = "..."</code> | Мутация конкретной категории |
| <code>dangerous = true</code> | Явно чувствительная операция |

## Variables

Variable заменяет <code>&#123;id&#125;</code> или <code>&#123;id:argument&#125;</code> серверным значением. Resolver read-only, получает context и ограниченный argument. Результат приводится к строке и ограничивается по длине.

## Context

Обычно callback получает <code>player</code>, <code>actor</code>, <code>session</code>, <code>dialogue_id</code>, <code>node_id</code>, <code>action_scope</code> и для ответа <code>option_index</code>. Не храните session как постоянное состояние.
`, String.raw`
## Conditions

A condition reads state and returns a boolean. All conditions on an option must pass at the same time before the option becomes visible. Conditional starting lines work the same way: rules are checked from top to bottom, and the conversation starts with the first rule whose conditions all pass. For "or", add another rule with the same node or another option. Conditions must be read-only.

## Actions

An action changes state after entering a node or selecting an option. Its definition includes a parameter schema, run callback, and security classification. A sequence is fully validated and preflighted before mutation begins.

| Classification | Purpose |
| --- | --- |
| <code>safe = true</code> | Requires no additional action permission when publishing |
| <code>permission = "..."</code> | Mutation in a specific category |
| <code>dangerous = true</code> | Explicitly sensitive operation |

## Variables

A variable replaces <code>&#123;id&#125;</code> or <code>&#123;id:argument&#125;</code> with a server value. The resolver is read-only and receives context plus a bounded argument. Output is converted to text and length-limited.

## Context

Callbacks commonly receive <code>player</code>, <code>actor</code>, <code>session</code>, <code>dialogue_id</code>, <code>node_id</code>, <code>action_scope</code>, and <code>option_index</code> for option actions. Do not retain the session as permanent state.
`),
  },
  {
    path: 'concepts/storage-revisions.md', position: 3,
    title: T('Хранение и revision', 'Storage and revisions'),
    description: T('Файлы данных, backups и защита параллельного редактирования.', 'Data files, backups, and concurrent edit protection.'),
    content: T(String.raw`
## Что сохраняется

| Данные | Назначение |
| --- | --- |
| Диалоги | Опубликованные документы и исторические backups |
| Settings | Серверная конфигурация и состояния интеграций |
| Flags | Постоянные значения игроков |
| Actor layout | Actor текущих карт |
| Action journal | Состояние чувствительных action sequences |

## Повреждённые данные

Хранилище ограничивает размер, проверяет JSON и не перезаписывает повреждённый файл молча. Лог сообщает путь и причину. Администратор должен восстановить корректную копию или удалить только конкретный повреждённый файл после backup.

## Подтверждение записи

Garry's Mod обычно возвращает boolean из <code>file.Write</code>. Если серверное окружение или другой addon возвращает неоднозначное значение после фактической записи, Talksmith Dialogue перечитывает целевой файл. Операция считается успешной только при точном совпадении содержимого. Поэтому настройки и реестр диалогов обновляются сразу, но настоящий отказ записи по-прежнему возвращает ошибку.

## Revision control

Каждая успешная публикация увеличивает <code>meta.revision</code>. Studio отправляет expected revision. Если сервер уже содержит другую revision, сохранение отклоняется как conflict, а пользователь должен загрузить свежую версию и повторить изменения.

## Cross-dialogue dependency

<code>core.open_dialogue</code> привязывает source document к revision и fingerprint target document. Если target меняется, старый переход не выполняется, пока source не будет перепроверен и опубликован снова.

Дополнение отсутствующих defaults при загрузке не является публикацией: JSON, ревизии и исторические отпечатки зависимостей остаются прежними. Backup неизменённого загруженного документа сохраняет исходное представление, поэтому восстановление старой копии возвращает и её исторический отпечаток. Недостающие старые снимки зависимостей дополняются в памяти после загрузки всех целевых документов; записанные ревизии целей сохраняются.

Восстановление расстановки Actor и автоспавн из конфигурации используют нормализованные диалоги. Отсутствующие модель, имя и подзаголовок записи берутся из настроек документа. Ошибка одного спавна не прерывает последующие записи; записи расстановки, которые не удалось создать, остаются отложенными. Подробнее — в [совместимости обновлений](backward-compatibility.md).
`, String.raw`
## What is persisted

| Data | Purpose |
| --- | --- |
| Dialogues | Published documents and historical backups |
| Settings | Server configuration and integration states |
| Flags | Persistent player values |
| Actor layout | Actors for each map |
| Action journal | Sensitive action sequence state |

## Corrupt data

Storage limits size, validates JSON, and does not silently overwrite a corrupt file. Logs include the path and reason. An administrator should restore a valid copy or remove only the specific damaged file after taking a backup.

## Write confirmation

Garry's Mod normally returns a boolean from <code>file.Write</code>. If the server environment or another addon returns an ambiguous value after the data was actually written, Talksmith Dialogue reads the target file back. The operation succeeds only when the contents match exactly. Live settings and the dialogue registry therefore update immediately, while a genuine write failure still returns an error.

## Revision control

Every successful publish increases <code>meta.revision</code>. Studio sends the expected revision. If the server already holds a different revision, save is rejected as a conflict, and the editor must load the current version before applying changes again.

## Cross-dialogue dependency

<code>core.open_dialogue</code> pins the source document to the target revision and fingerprint. If the target changes, the old transition stops until the source is reviewed and published again.

Applying missing defaults during loading is not a publish operation: JSON, revisions, and historical dependency fingerprints remain unchanged. Backups of unchanged loaded documents preserve their original serialized form, so restoring an old backup also restores its historical fingerprint. Legacy dependency snapshots are completed in memory only after all target documents load; recorded target revisions are retained.

Actor layout restoration and configured autospawns use normalized documents. Missing layout model/name/subtitle values fall back to document settings. A failed spawn does not stop subsequent records; unspawnable layout records remain deferred. See [update compatibility](backward-compatibility.md).
`),
  },
  {
    path: 'integrations/overview.md', position: 1,
    title: T('Интеграции', 'Integrations'),
    description: T('Lifecycle, доступность и editor catalog интеграций.', 'Integration lifecycle, availability, and editor catalog.'),
    content: T(String.raw`
Интеграция адаптирует доверенный API другого аддона к actions, conditions, variables или provider-контракту Talksmith Dialogue.

## Lifecycle

| Status | Значение |
| --- | --- |
| <code>disabled</code> | Ручная интеграция выключена |
| <code>loading</code> | Целевой addon ещё загружает данные |
| <code>available</code> | detect прошёл, callbacks могут работать |
| <code>unavailable</code> | Точный API не обнаружен |
| <code>error</code> | detect завершился Lua error |

Все 15 поставляемых интеграций имеют строгий detect. [Helix](./helix.md) подключается автоматически, когда сервер работает на Helix, и выключить её нельзя. Остальные 14 выключены по умолчанию. Включение находится в Settings - Integrations и требует <code>talksmith.integrations.manage</code>.

## Почему определения не исчезают

Actions и conditions остаются в catalog даже при disabled status. Существующий документ не теряет ID, но callback возвращает false, пока интеграция недоступна. После изменения настройки сервер сразу отправляет свежий status и catalog в открытое Studio.

## Четыре возможности

- condition читает состояние;
- action изменяет состояние;
- variable подставляет значение в текст;
- provider реализует общий backend-контракт.

Не включайте интеграцию, если установлен другой addon с похожим именем, но несовместимым API. Status unavailable в таком случае является безопасным результатом.

## Квесты

[Talksmith Quests](../../quests/intro.md) - отдельный аддон с редактором квестов. Если он установлен, связка включается сама: ответ в диалоге может выдать, засчитать или сдать квест. Все действия, условия и переменные описаны на странице [связки с диалогами](../../quests/integrations/dialogue.md).

## Создание своего adapter

[Пошаговое руководство по интеграциям](../developers/integration-guide.md) разбирает расположение файла, manifest detect, conditions, actions, variables, permissions, preflight, Lua refresh и проверку результата.
`, String.raw`
An integration adapts another addon's trusted API into Talksmith Dialogue actions, conditions, variables, or a provider contract.

## Lifecycle

| Status | Meaning |
| --- | --- |
| <code>disabled</code> | Manual integration is off |
| <code>loading</code> | Target addon is still loading data |
| <code>available</code> | Detection passed and callbacks can run |
| <code>unavailable</code> | The exact API was not found |
| <code>error</code> | Detection raised a Lua error |

All 15 bundled integrations use strict detection. [Helix](./helix.md) connects automatically when the server runs Helix and cannot be switched off. The other 14 are off by default. Enable them in Settings - Integrations with <code>talksmith.integrations.manage</code>.

## Why definitions remain visible

Actions and conditions remain catalogued even while status is disabled. Existing documents keep their IDs, but callbacks return false until the integration becomes available. After a setting changes, the server immediately sends refreshed status and catalog data to open Studio windows.

## Four capability types

- a condition reads state;
- an action changes state;
- a variable inserts a value into text;
- a provider implements a common backend contract.

Do not enable an integration for a different addon with a similar name but incompatible API. An unavailable status is the safe outcome.

## Quests

[Talksmith Quests](../../quests/intro.md) is a separate addon with a quest editor. When it is installed, the link turns on by itself: a dialogue response can give a quest, count a goal, or hand the quest in. All actions, conditions, and variables are listed on the [Talksmith Dialogue page of the quest documentation](../../quests/integrations/dialogue.md).

## Building an adapter

The [step-by-step integration guide](../developers/integration-guide.md) explains file placement, manifest detection, conditions, actions, variables, permissions, preflight, Lua refresh, and verification.
`),
  },
  {
    path: 'integrations/bundled.md', position: 2,
    title: T('Встроенные интеграции', 'Bundled integrations'),
    description: T('Все 15 встроенных адаптеров и их возможности.', 'All 15 bundled adapters and their capabilities.'),
    content: T(String.raw`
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
`, String.raw`
## Catalog

| ID | Supported addon | Conditions | Actions | Variables / provider |
| --- | --- | --- | --- | --- |
| <code>helix</code> | [Helix](./helix.md), automatic | character, faction, class, flags, money, items, attributes, memory | money, items, faction, class, flags, attributes, notification, memory | character data, item_count, attribute, memory, character, inventory, currency |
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

## Exact registered IDs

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
Studio receives exact parameters and their bounds from the server catalog. Enable an adapter only for a compatible version of the target addon.

## Wiremod outputs

<code>CustomOutput1–8</code> connect to <code>NORMAL</code> inputs and carry numeric values, pulses, and selected response indices. <code>wiremod.send_string</code> sends text through <code>CustomStringOutput1–8</code> to <code>STRING</code> inputs. After upgrading, reconnect existing string wires to the new ports.

## nMoney2

The balance is the wallet and the bank together. <code>nmoney2.take_money</code> takes from the wallet first, then from the bank account, and is rejected when the player cannot afford it. <code>nmoney2.give_money</code> fills the wallet up to the server limit and pays the rest into the bank account. A rejected action in a node closes the conversation, so put the <code>nmoney2.has_money</code> condition with the same amount on the response.

## StormFox 2

Only StormFox 2 is supported. Disable the original StormFox: StormFox 2 does not start next to it, and the integration stays unavailable.

<code>&#123;stormfox2.time&#125;</code> shows time as <code>12:05</code>. Temperature is in degrees Celsius, and weather strength ranges from 0 to 1. Snow in StormFox 2 is <code>Rain</code> weather at -2 or below. Use <code>stormfox2.is_snowing</code> to check for it.

The <code>stormfox2.time_between</code> condition checks that the game time is between <code>from</code> and <code>to</code>, written as <code>HH:MM</code>, for example <code>22:00</code> and <code>06:00</code>. Such a range goes through midnight. The start is included, the end is not.

## DarkRP Multi Character

The active record is identified by name only when there is exactly one match. If two records share a name, index becomes 0 and <code>index_is</code> safely returns false. Name and current job come from live player state. The adapter does not guess by model or job.

## Inventory allowlists

Entity-backed adapters enforce both the native addon policy and Talksmith Dialogue <code>allowed_inventory_entities</code>. A document cannot pass an arbitrary class directly into <code>ents.Create</code>.

## Permission systems

ULib, ULX, and sAdmin read access and groups. They do not replace Talksmith Dialogue server permission checks, but provide dialogue conditions and supported permission backends.
`),
  },
  {
    path: 'integrations/helix.md', position: 5,
    title: T('Helix', 'Helix'),
    description: T('Диалоги на серверах Helix: персонажи, фракции, предметы, деньги и память.', 'Dialogues on Helix servers: characters, factions, items, money, and memory.'),
    content: T(String.raw`
Talksmith Dialogue работает на любой схеме Helix. Интеграция <code>helix</code> подключается сама, когда сервер запущен на Helix. Включать её не нужно, выключить нельзя.

## Быстрый старт

1. Установите Talksmith Dialogue на сервер Helix и выберите персонажа.
2. Откройте Studio и создайте диалог.
3. В условиях и действиях выберите пункты с названием **Helix**.
4. Предмет, фракцию, класс и атрибут выбирайте из списка: Studio показывает записи вашей схемы.
5. Опубликуйте диалог и поставьте Actor.

В Studio есть готовый пример <code>integration_helix_test</code>. Предмет <code>water</code> и фракция <code>citizen</code> в нём взяты для образца, замените их на записи своей схемы.

## Персонаж и разговор

Условия, действия и переменные относятся к текущему персонажу, а не к игроку. Разговор не начнётся, если персонаж не выбран, связан или лежит без сознания.

Открытый разговор закрывается с одной из причин:

| Причина | Когда |
| --- | --- |
| <code>character_changed</code> | Игрок выбрал другого персонажа |
| <code>character_removed</code> | Персонажа удалили |
| <code>restricted</code> | Персонажа связали |
| <code>fallover</code> | Персонаж упал без сознания |
| <code>respawned</code> | Игрок возродился |

## Условия

Полный список с параметрами есть в [каталоге условий](../reference/conditions.md#helix). Фракцию и класс можно указать через uniqueID или название, регистр не важен.

- <code>helix.can_join_class</code> проверяет правила схемы и свободные места.
- <code>helix.has_whitelist</code> проверяет whitelist игрока.
- <code>helix.has_flags</code> требует все указанные флаги, например <code>pet</code>.
- <code>helix.has_space</code> учитывает размер предмета и сумки.

## Действия

Полный список с правами есть в [каталоге действий](../reference/actions.md#helix).

- Количество денег: от 1 до 1 000 000. Количество предметов: от 1 до 64.
- Все действия одного ответа проверяются до выполнения. Если не хватает денег, предметов или места, ничего не спишется и не выдастся.
- Надетые предметы и непустые сумки забираются в последнюю очередь.
- <code>helix.set_faction</code> требует whitelist. С <code>whitelist = true</code> действие само выдаст его игроку.
- Класс, выданный диалогом, сохраняется и возвращается после перезахода и перезапуска сервера. Он сбрасывается при смене фракции или класса. Если мест в классе нет, он вернётся при одном из следующих заходов, когда место будет свободно.
- <code>helix.notify</code> показывает уведомление. В тексте работают переменные.

### Пример: купить воду

~~~json
"conditions": [
  { "id": "helix.has_money", "params": { "amount": 10 } }
],
"actions": [
  { "id": "helix.take_money", "params": { "amount": 10 } },
  { "id": "helix.give_item", "params": { "item": "water", "amount": 1 } },
  { "id": "helix.notify", "params": { "message": "{helix.name}, осталось {helix.money_text}" } }
]
~~~

## Память персонажа

Обычные флаги <code>core.set_flag</code> общие для всех персонажей игрока. Память хранится отдельно у каждого персонажа. Используйте её для знакомств и одноразовых наград.

~~~json
"conditions": [
  { "id": "helix.memory_is_not_set", "params": { "key": "met_boris" } }
],
"actions": [
  { "id": "helix.give_money", "params": { "amount": 100 } },
  { "id": "helix.set_memory", "params": { "key": "met_boris", "value": true } }
]
~~~

Значение может быть числом, true или false, либо строкой до 512 байт. Память удаляется вместе с персонажем.

## Переменные

| Переменная | Значение |
| --- | --- |
| <code>&#123;helix.name&#125;</code>, <code>&#123;helix.description&#125;</code>, <code>&#123;helix.id&#125;</code> | Имя, описание и ID персонажа |
| <code>&#123;helix.faction&#125;</code>, <code>&#123;helix.faction_id&#125;</code> | Название и uniqueID фракции |
| <code>&#123;helix.class&#125;</code>, <code>&#123;helix.class_id&#125;</code> | Название и uniqueID класса |
| <code>&#123;helix.money&#125;</code>, <code>&#123;helix.money_text&#125;</code> | Число и сумма с валютой схемы |
| <code>&#123;helix.flags&#125;</code> | Флаги персонажа |
| <code>&#123;helix.item_count:water&#125;</code> | Количество предмета |
| <code>&#123;helix.attribute:str&#125;</code> | Значение атрибута |
| <code>&#123;helix.memory:met_boris&#125;</code> | Значение из памяти персонажа |

## Общие действия инвентаря и валюты

Helix регистрирует [providers](./providers.md) <code>character</code>, <code>inventory</code> и <code>currency</code>. Поэтому <code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>currency.add</code> и <code>currency.take</code> тоже работают с персонажем. <code>inventory.open</code> на Helix не поддерживается. Если рядом включена ещё одна интеграция с инвентарём или валютой, например PointShop, выберите в действии provider <code>helix</code>. Без выбора Studio не сохранит такой диалог.

## Права

Действия Helix используют обычные [права Talksmith Dialogue](../reference/permissions.md). Флаги Helix не дают доступа к Studio.
`, String.raw`
Talksmith Dialogue works with any Helix schema. The <code>helix</code> integration connects on its own when the server runs Helix. You do not need to enable it, and it cannot be switched off.

## Quick start

1. Install Talksmith Dialogue on a Helix server and choose a character.
2. Open Studio and create a dialogue.
3. In conditions and actions, choose entries named **Helix**.
4. Pick items, factions, classes, and attributes from the list. Studio shows the entries of your schema.
5. Publish the dialogue and place an Actor.

Studio includes a ready example, <code>integration_helix_test</code>. Its <code>water</code> item and <code>citizen</code> faction are samples. Replace them with entries from your schema.

## Character and conversation

Conditions, actions, and variables belong to the current character, not to the player. A conversation cannot start without a character, while tied, or while unconscious.

An open conversation closes for one of these reasons:

| Reason | When |
| --- | --- |
| <code>character_changed</code> | The player chose another character |
| <code>character_removed</code> | The character was deleted |
| <code>restricted</code> | The character was tied |
| <code>fallover</code> | The character fell unconscious |
| <code>respawned</code> | The player respawned |

## Conditions

The [condition catalog](../reference/conditions.md#helix) has the full list with parameters. A faction or class can be given by uniqueID or display name, in any letter case.

- <code>helix.can_join_class</code> checks the schema rules and free slots.
- <code>helix.has_whitelist</code> checks the player's whitelist.
- <code>helix.has_flags</code> requires every listed flag, for example <code>pet</code>.
- <code>helix.has_space</code> takes item size and bags into account.

## Actions

The [action catalog](../reference/actions.md#helix) has the full list with permissions.

- Money amounts range from 1 to 1,000,000. Item amounts range from 1 to 64.
- All actions of one response are checked before anything runs. If money, items, or space are missing, nothing is taken or given.
- Equipped items and bags that are not empty are taken last.
- <code>helix.set_faction</code> requires a whitelist. With <code>whitelist = true</code> the action grants it to the player.
- A class given by a dialogue is saved and returns after a relog or a server restart. It resets when the faction or class changes. If the class is full, it returns on a later join when a slot is free.
- <code>helix.notify</code> shows a notification. Variables work in its text.

### Example: buy water

~~~json
"conditions": [
  { "id": "helix.has_money", "params": { "amount": 10 } }
],
"actions": [
  { "id": "helix.take_money", "params": { "amount": 10 } },
  { "id": "helix.give_item", "params": { "item": "water", "amount": 1 } },
  { "id": "helix.notify", "params": { "message": "{helix.name}, you have {helix.money_text} left" } }
]
~~~

## Character memory

Regular <code>core.set_flag</code> flags are shared by all of a player's characters. Memory is stored separately for each character. Use it for introductions and one-time rewards.

~~~json
"conditions": [
  { "id": "helix.memory_is_not_set", "params": { "key": "met_boris" } }
],
"actions": [
  { "id": "helix.give_money", "params": { "amount": 100 } },
  { "id": "helix.set_memory", "params": { "key": "met_boris", "value": true } }
]
~~~

A value can be a number, true or false, or a string of up to 512 bytes. Memory is deleted together with the character.

## Variables

| Variable | Value |
| --- | --- |
| <code>&#123;helix.name&#125;</code>, <code>&#123;helix.description&#125;</code>, <code>&#123;helix.id&#125;</code> | Character name, description, and ID |
| <code>&#123;helix.faction&#125;</code>, <code>&#123;helix.faction_id&#125;</code> | Faction name and uniqueID |
| <code>&#123;helix.class&#125;</code>, <code>&#123;helix.class_id&#125;</code> | Class name and uniqueID |
| <code>&#123;helix.money&#125;</code>, <code>&#123;helix.money_text&#125;</code> | The number and the amount in the schema currency |
| <code>&#123;helix.flags&#125;</code> | Character flags |
| <code>&#123;helix.item_count:water&#125;</code> | Item count |
| <code>&#123;helix.attribute:str&#125;</code> | Attribute value |
| <code>&#123;helix.memory:met_boris&#125;</code> | A value from character memory |

## Generic inventory and currency actions

Helix registers the <code>character</code>, <code>inventory</code>, and <code>currency</code> [providers](./providers.md). This means <code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>currency.add</code>, and <code>currency.take</code> also work with the character. <code>inventory.open</code> is not supported on Helix. When another inventory or currency integration is enabled, such as PointShop, choose the <code>helix</code> provider in the action. Studio does not save the dialogue until a provider is selected.

## Permissions

Helix actions use the regular [Talksmith Dialogue permissions](../reference/permissions.md). Helix flags do not grant access to Studio.
`),
  },
  {
    path: 'integrations/providers.md', position: 3,
    title: T('Providers', 'Providers'),
    description: T('Универсальные inventory, currency и другие backend-контракты.', 'Generic inventory, currency, and other backend contracts.'),
    content: T(String.raw`
Provider позволяет диалогу использовать общий ID вместо жёсткой привязки к одному addon.

## Универсальные IDs

~~~text
inventory.has_item
inventory.has_space
inventory.give_item
inventory.take_item
inventory.open
inventory.item_count

currency.has_amount
currency.add
currency.take
~~~

## Выбор backend

Параметр <code>provider</code> принимает явный ID или <code>auto</code>. Auto выбирает backend только при одном доступном provider с требуемым методом. Два подходящих inventory дают nil и требуют явного выбора. <code>priority</code> является metadata и не устраняет неоднозначность.

## Inventory contract

~~~lua
{
    get_item_count = function(self, player, itemID) end,
    can_receive = function(self, player, itemID, amount) end,
    give_item = function(self, player, itemID, amount) end,
    take_item = function(self, player, itemID, amount) end,
    open = function(self, player) end,
}
~~~

## Currency contract

Типичный backend реализует <code>get_amount</code>, <code>add</code> и <code>take</code>. Mutating методы должны возвращать false при отказе и проводить native preflight до изменения баланса.
`, String.raw`
A provider lets a dialogue use a generic ID instead of binding directly to one addon.

## Generic IDs

~~~text
inventory.has_item
inventory.has_space
inventory.give_item
inventory.take_item
inventory.open
inventory.item_count

currency.has_amount
currency.add
currency.take
~~~

## Backend selection

The <code>provider</code> parameter accepts an explicit ID or <code>auto</code>. Auto selects a backend only when exactly one available provider implements the required method. Two matching inventories produce nil and require an explicit choice. <code>priority</code> is metadata and does not resolve ambiguity.

## Inventory contract

~~~lua
{
    get_item_count = function(self, player, itemID) end,
    can_receive = function(self, player, itemID, amount) end,
    give_item = function(self, player, itemID, amount) end,
    take_item = function(self, player, itemID, amount) end,
    open = function(self, player) end,
}
~~~

## Currency contract

A typical backend implements <code>get_amount</code>, <code>add</code>, and <code>take</code>. Mutating methods must return false on rejection and perform native preflight before changing the balance.
`),
  },
  {
    path: 'developers/architecture.md', position: 1,
    title: T('Архитектура', 'Architecture'),
    description: T('Модули, загрузка и границы доверия Talksmith Dialogue.', 'Talksmith Dialogue modules, load order, and trust boundaries.'),
    content: T(String.raw`
## Слои

| Слой | Ответственность |
| --- | --- |
| <code>core</code> | config, UTF-8 utilities, registries, schema, validation, i18n, examples |
| <code>api</code> | стабильные wrappers диалогов и версии |
| <code>server</code> | permissions, storage, sessions, actions, Actor, network |
| <code>integrations</code> | lifecycle, providers и 14 adapters |
| <code>client/editor</code> | Studio, canvas, inspector, Problems, Preview, settings |
| <code>client/runtime</code> | игровые темы, typing, audio, input и camera |

## Порядок загрузки

Autorun сначала создаёт namespaces и версии. Затем shared-файлы включаются на обеих сторонах. Сервер включает server и integration adapters, а client-файлы отправляет через AddCSLuaFile. Клиент после shared загружает runtime и editor.

## Граница доверия

Редактор не авторитетен. Сервер повторно проверяет любой документ и runtime-запрос. Dialogue JSON может сослаться только на зарегистрированные IDs и скалярные params. Network payload имеет size limits, rate limits и permission checks.

## Публичный контракт

Поддерживаемые точки расширения находятся в <code>Talksmith.API</code>, <code>Talksmith.Dialogues</code>, <code>Talksmith.Actors</code>, <code>Talksmith.Actions</code>, <code>Talksmith.Conditions</code>, <code>Talksmith.API.Integrations</code>, <code>Talksmith.Providers</code> и документированных hooks. Editor helpers являются внутренними и могут меняться.
`, String.raw`
## Layers

| Layer | Responsibility |
| --- | --- |
| <code>core</code> | config, UTF-8 utilities, registries, schema, validation, i18n, examples |
| <code>api</code> | stable dialogue and version wrappers |
| <code>server</code> | permissions, storage, sessions, actions, Actors, network |
| <code>integrations</code> | lifecycle, providers, and 14 adapters |
| <code>client/editor</code> | Studio, canvas, inspector, Problems, Preview, settings |
| <code>client/runtime</code> | game themes, typing, audio, input, and camera |

## Load order

Autorun first creates namespaces and version fields. Shared files load in both realms. The server includes server modules and integration adapters while sending client files through AddCSLuaFile. The client loads runtime and editor after shared modules.

## Trust boundary

The editor is not authoritative. The server revalidates every document and runtime request. Dialogue JSON can reference only registered IDs and scalar params. Network payloads have size limits, rate limits, and permission checks.

## Public contract

Supported extension points live under <code>Talksmith.API</code>, <code>Talksmith.Dialogues</code>, <code>Talksmith.Actors</code>, <code>Talksmith.Actions</code>, <code>Talksmith.Conditions</code>, <code>Talksmith.API.Integrations</code>, <code>Talksmith.Providers</code>, and documented hooks. Editor helpers are internal and may change.
`),
  },
  {
    path: 'developers/integration-guide.md', position: 2,
    title: T('Создание интеграции', 'Building an integration'),
    description: T('Пошаговое создание безопасного Talksmith Dialogue adapter.', 'Step-by-step construction of a safe Talksmith Dialogue adapter.'),
    content: T(String.raw`
## Расположение

Храните adapter рядом с addon, который он интегрирует:

~~~text
my_addon/lua/autorun/server/my_addon_talksmith.lua
~~~

Не изменяйте Talksmith Dialogue core. Проверяйте <code>Talksmith.API.IntegrationVersion == 1</code> и делайте регистрацию повторяемой после Lua refresh.

## Полный минимальный adapter

~~~lua
if not SERVER then return end

local ID = "myreputation"

local function register()
    local TS = Talksmith
    if not TS or not TS.API or TS.API.IntegrationVersion ~= 1 then return end

    local API = TS.API.Integrations
    API.Register(ID, {
        name = "My Reputation",
        version = "1.0",
        category = "progression",
        capabilities = {"reputation"},
        automatic = false,
        detect = function()
            return istable(MyReputation)
                and isfunction(MyReputation.Get)
                and isfunction(MyReputation.Add)
        end,
    })

    API.RegisterCondition(ID, "at_least", {
        name = "Reputation at least",
        params = {
            amount = {type = "number", required = true, integer = true, min = 0},
        },
        run = function(context, params)
            return (MyReputation.Get(context.player) or 0) >= params.amount
        end,
    })

    API.RegisterAction(ID, "add", {
        name = "Add reputation",
        permission = "talksmith.actions.progression",
        cost_param = "amount",
        params = {
            amount = {type = "number", required = true, integer = true, min = 1, max = 64},
        },
        preflight = function(context)
            return IsValid(context.player)
        end,
        run = function(context, params)
            return MyReputation.Add(context.player, params.amount) ~= false
        end,
    })

    API.RegisterVariable("myreputation.value", {
        integration = ID,
        resolve = function(context)
            return MyReputation.Get(context.player) or 0
        end,
    })
end

local HOOK_ID = "MyReputation.Talksmith"
hook.Add("Initialize", HOOK_ID, function()
    timer.Simple(0, register)
end)
hook.Add("OnReloaded", HOOK_ID, function()
    timer.Simple(0, register)
end)
timer.Simple(0, register)
~~~

## Проверка

После загрузки проверьте серверным Lua, что manifest доступен и определения зарегистрированы:

~~~lua
local integration = Talksmith.Integrations.Get("myreputation")
print(integration and integration.status)
print(Talksmith.Conditions.Get("myreputation.at_least") ~= nil)
print(Talksmith.Actions.Get("myreputation.add") ~= nil)
~~~

Ожидаемый status после включения и успешного detect: <code>available</code>. В открытом Studio действие, условие и variable появляются после получения обновлённого server catalog.

## Правила качества

1. Detect проверяет именно используемые функции.
2. Manual integration оставляйте <code>automatic = false</code>.
3. Conditions и variables не мутируют данные.
4. Каждое action явно использует <code>safe = true</code>, известное permission или <code>dangerous = true</code>. Permission имеет приоритет, а dangerous используйте, когда нет более узкого известного права.
5. Params имеют узкие bounds и allowlists.
6. Preflight проверяет баланс, capacity и валидность до первой мутации.
7. Callback возвращает false при отказе native API.
8. Не храните player или session между вызовами.
`, String.raw`
## Placement

Keep the adapter beside the addon it integrates:

~~~text
my_addon/lua/autorun/server/my_addon_talksmith.lua
~~~

Do not modify Talksmith Dialogue core. Check <code>Talksmith.API.IntegrationVersion == 1</code> and make registration repeatable after Lua refresh.

## Complete minimal adapter

~~~lua
if not SERVER then return end

local ID = "myreputation"

local function register()
    local TS = Talksmith
    if not TS or not TS.API or TS.API.IntegrationVersion ~= 1 then return end

    local API = TS.API.Integrations
    API.Register(ID, {
        name = "My Reputation",
        version = "1.0",
        category = "progression",
        capabilities = {"reputation"},
        automatic = false,
        detect = function()
            return istable(MyReputation)
                and isfunction(MyReputation.Get)
                and isfunction(MyReputation.Add)
        end,
    })

    API.RegisterCondition(ID, "at_least", {
        name = "Reputation at least",
        params = {
            amount = {type = "number", required = true, integer = true, min = 0},
        },
        run = function(context, params)
            return (MyReputation.Get(context.player) or 0) >= params.amount
        end,
    })

    API.RegisterAction(ID, "add", {
        name = "Add reputation",
        permission = "talksmith.actions.progression",
        cost_param = "amount",
        params = {
            amount = {type = "number", required = true, integer = true, min = 1, max = 64},
        },
        preflight = function(context)
            return IsValid(context.player)
        end,
        run = function(context, params)
            return MyReputation.Add(context.player, params.amount) ~= false
        end,
    })

    API.RegisterVariable("myreputation.value", {
        integration = ID,
        resolve = function(context)
            return MyReputation.Get(context.player) or 0
        end,
    })
end

local HOOK_ID = "MyReputation.Talksmith"
hook.Add("Initialize", HOOK_ID, function()
    timer.Simple(0, register)
end)
hook.Add("OnReloaded", HOOK_ID, function()
    timer.Simple(0, register)
end)
timer.Simple(0, register)
~~~

## Verification

After loading, use server-side Lua to verify that the manifest is available and the definitions are registered:

~~~lua
local integration = Talksmith.Integrations.Get("myreputation")
print(integration and integration.status)
print(Talksmith.Conditions.Get("myreputation.at_least") ~= nil)
print(Talksmith.Actions.Get("myreputation.add") ~= nil)
~~~

The expected status after enabling and successful detection is <code>available</code>. In an open Studio window, the action, condition, and variable appear after the refreshed server catalog arrives.

## Quality rules

1. Detection checks the exact functions the adapter calls.
2. Keep manual integrations at <code>automatic = false</code>.
3. Conditions and variables never mutate data.
4. Every action explicitly uses <code>safe = true</code>, a known permission, or <code>dangerous = true</code>. Permission takes precedence; use dangerous when no narrower known right applies.
5. Parameter bounds and allowlists stay narrow.
6. Preflight checks balance, capacity, and validity before the first mutation.
7. Callbacks return false when the native API rejects the operation.
8. Never retain player or session between calls.
`),
  },
  {
    path: 'developers/hooks.md', position: 3,
    title: T('Хуки Talksmith Dialogue', 'Talksmith Dialogue hooks'),
    label: T('Hooks', 'Hooks'),
    description: T('Серверные и клиентские события Talksmith Dialogue.', 'Talksmith Dialogue server and client events.'),
    content: T(String.raw`
## Сервер

| Hook | Arguments | Назначение |
| --- | --- | --- |
| <code>Talksmith.CanStartDialogue</code> | player, actor, dialogueID | Верните false для veto |
| <code>Talksmith.DialogueStartRejected</code> | player, actor, dialogueID, reason | Отказ busy |
| <code>Talksmith.DialogueStarted</code> | player, actor, dialogueID | Сессия создана |
| <code>Talksmith.NodeEntered</code> | player, actor, dialogueID, nodeID | Вход в узел |
| <code>Talksmith.OptionSelected</code> | player, actor, visibleIndex | Ответ принят |
| <code>Talksmith.ActionExecuted</code> | player, actionID | Action завершён |
| <code>Talksmith.DialogueEnded</code> | player, actor, reason | Сессия завершена |
| <code>Talksmith.DialogueSaved</code> | dialogueID, revision, author | Документ опубликован |
| <code>Talksmith.DialogueDeleted</code> | dialogueID | Документ удалён |
| <code>Talksmith.ActorCreated</code> | actor, data | Actor создан |
| <code>Talksmith.Event</code> | event, player, actor, data | Выполнен core.emit_event |
| <code>Talksmith.IntegrationStatusChanged</code> | id, status, reason | Status обновлён |
| <code>Talksmith.IntegrationLoaded</code> | id, manifest | Integration available |
| <code>Talksmith.IntegrationsReady</code> | registry | Первичная проверка завершена |
| <code>Talksmith.IntegrationSettingChanged</code> | id, enabled, status, reason | Настройка integration сохранена |
| <code>Talksmith.ConfigChanged</code> | key, value, previous | Настройка Config сохранена |
| <code>Talksmith.PermissionSettingChanged</code> | right, groups, actor | Группы permission сохранены |
| <code>Talksmith.SuperAdminChanged</code> | steamID64, allowed, actor or nil | Индивидуальный доступ изменён |
| <code>Talksmith.AdminGroupsChanged</code> | backend | Список admin groups изменился |

[Пример Talksmith.Event с сообщением в чат и переключением сирены](./complete-guide.md#пример-talksmith-event)

## Клиент

| Hook | Arguments | Назначение |
| --- | --- | --- |
| <code>Talksmith.ClientNodeShown</code> | data | Показан runtime node |
| <code>Talksmith.ClientOptionSelected</code> | index, data | Локальный выбор |
| <code>Talksmith.ClientStateChanged</code> | previous, current, data | Смена UI state |
| <code>Talksmith.ClientAudioStarted</code> | url, data | Remote audio запущен |
| <code>Talksmith.ClientAudioError</code> | url, errorID, errorName, data | Ошибка audio |
| <code>Talksmith.RuntimeSettingsChanged</code> | speed, showName, showDescription, showInteraction | Runtime settings обновлены |
| <code>Talksmith.EditorCatalogChanged</code> | none | Server catalog обновлён |
| <code>Talksmith.EditorSettingChanged</code> | key, value | Локальная настройка Studio изменена |
| <code>Talksmith.ExampleDraftAdded</code> | id, document, exampleID | Добавлен draft примера |

Клиентские hooks являются сигналами представления. Награды и состояние сервера из них не изменяют.
`, String.raw`
## Server

| Hook | Arguments | Purpose |
| --- | --- | --- |
| <code>Talksmith.CanStartDialogue</code> | player, actor, dialogueID | Return false to veto |
| <code>Talksmith.DialogueStartRejected</code> | player, actor, dialogueID, reason | Busy rejection |
| <code>Talksmith.DialogueStarted</code> | player, actor, dialogueID | Session created |
| <code>Talksmith.NodeEntered</code> | player, actor, dialogueID, nodeID | Node entry |
| <code>Talksmith.OptionSelected</code> | player, actor, visibleIndex | Option accepted |
| <code>Talksmith.ActionExecuted</code> | player, actionID | Action completed |
| <code>Talksmith.DialogueEnded</code> | player, actor, reason | Session ended |
| <code>Talksmith.DialogueSaved</code> | dialogueID, revision, author | Document published |
| <code>Talksmith.DialogueDeleted</code> | dialogueID | Document deleted |
| <code>Talksmith.ActorCreated</code> | actor, data | Actor created |
| <code>Talksmith.Event</code> | event, player, actor, data | core.emit_event executed |
| <code>Talksmith.IntegrationStatusChanged</code> | id, status, reason | Status refreshed |
| <code>Talksmith.IntegrationLoaded</code> | id, manifest | Integration available |
| <code>Talksmith.IntegrationsReady</code> | registry | Initial detection completed |
| <code>Talksmith.IntegrationSettingChanged</code> | id, enabled, status, reason | Integration setting saved |
| <code>Talksmith.ConfigChanged</code> | key, value, previous | Config setting saved |
| <code>Talksmith.PermissionSettingChanged</code> | right, groups, actor | Permission groups saved |
| <code>Talksmith.SuperAdminChanged</code> | steamID64, allowed, actor or nil | Individual access changed |
| <code>Talksmith.AdminGroupsChanged</code> | backend | Admin group list changed |

[Talksmith.Event example for chat messages and siren toggles](./complete-guide.md#talksmith-event-example)

## Client

| Hook | Arguments | Purpose |
| --- | --- | --- |
| <code>Talksmith.ClientNodeShown</code> | data | Runtime node shown |
| <code>Talksmith.ClientOptionSelected</code> | index, data | Local selection |
| <code>Talksmith.ClientStateChanged</code> | previous, current, data | UI state change |
| <code>Talksmith.ClientAudioStarted</code> | url, data | Remote audio started |
| <code>Talksmith.ClientAudioError</code> | url, errorID, errorName, data | Audio failure |
| <code>Talksmith.RuntimeSettingsChanged</code> | speed, showName, showDescription, showInteraction | Runtime settings updated |
| <code>Talksmith.EditorCatalogChanged</code> | none | Server catalog updated |
| <code>Talksmith.EditorSettingChanged</code> | key, value | Local Studio setting changed |
| <code>Talksmith.ExampleDraftAdded</code> | id, document, exampleID | Example draft added |

Client hooks are presentation signals. Never grant rewards or mutate server state from them.
`),
  },
  {
    path: 'developers/security.md', position: 4,
    title: T('Безопасность', 'Security'),
    description: T('Permission model, allowlists, validation и action safety.', 'Permission model, allowlists, validation, and action safety.'),
    content: T(String.raw`
## Серверный авторитет

Любое важное решение повторяется на сервере. Не доверяйте client-selected ID, index, params, model, sound, URL или entity. Используйте существующие validators и registries.

## Parameter schemas

Разрешены только boolean, конечный number и string. Unknown keys и tables отклоняются. Для чисел задавайте min, max и integer, для строк max в байтах, для перечислений options.

Правило может задавать <code>default</code> для отсутствующего параметра. Значение по умолчанию проверяется по required, типу, границам и options; явно заданные false, 0 и пустые строки сохраняют смысл. Runtime использует проверенную таблицу resolved params для условий, preflight, стоимости и выполнения без изменения сохранённых params и ключей журнала наград. <code>picker</code> только предлагает Studio выбор класса и не отменяет права или allowlists.

## Allowlists

Модели, weapons, teams, DarkRP jobs, sounds, remote audio hosts и inventory entities ограничены Config. Native addon policy не отменяет Talksmith Dialogue allowlist.

Списком разрешённого оружия можно управлять через <strong>Talksmith Dialogue Studio → Настройки → Сервер → Разрешённое оружие</strong>. Операция требует права <code>talksmith.settings.manage</code>, проверяется на сервере и сохраняется в <code>data/talksmith/settings.json</code>. Если блок <code>allowed_weapons</code> изменён в Lua-конфиге, он имеет приоритет, а меню переходит в режим просмотра.

## Action sequences

1. Все IDs и params повторно валидируются.
2. Считается и проверяется общий cost.
3. Выполняются все preflight. Вместе с <code>false</code> функция может вернуть строку с причиной: она попадёт в лог и в подсказку автору.
4. Создаётся или проверяется journal record.
5. Actions выполняются по порядку.
6. Первый отказ останавливает sequence.

Общего rollback callback нет. Если одно action делает несколько мутаций, оно само компенсирует уже сделанные изменения до возврата false.

## Network

Используйте текущие net endpoints и rate limits. Не добавляйте универсальный remote Lua executor или arbitrary hook runner. Новый сетевой путь должен иметь size bound, permission, entity validation и server-side schema.
`, String.raw`
## Server authority

Every important decision is repeated on the server. Never trust a client-selected ID, index, params, model, sound, URL, or entity. Use existing validators and registries.

## Parameter schemas

Only boolean, finite number, and string are allowed. Unknown keys and tables are rejected. Use min, max, and integer for numbers, byte-based max for strings, and options for enumerations.

A rule may provide <code>default</code> for an absent parameter. The fallback is validated before required, bounds, and options are accepted; explicit false, 0, and empty strings keep their meaning. Runtime uses the validated resolved table for conditions, preflight, action cost, and execution without changing saved params or reward journal keys. <code>picker</code> only suggests a Studio class selector and grants no permission or allowlist bypass.

## Allowlists

Models, weapons, teams, DarkRP jobs, sounds, remote audio hosts, and inventory entities are constrained by Config. Native addon policy does not replace the Talksmith Dialogue allowlist.

The weapon allowlist can be managed under <strong>Talksmith Dialogue Studio → Settings → Server → Allowed weapons</strong>. Changes require <code>talksmith.settings.manage</code>, are validated server-side, and persist in <code>data/talksmith/settings.json</code>. If the Lua <code>allowed_weapons</code> block differs from stock, it takes priority and the menu becomes read-only.

## Action sequences

1. Revalidate every ID and parameter set.
2. Calculate and enforce total cost.
3. Run every preflight. Along with <code>false</code> the function may return a string with the reason: it goes to the log and to the author's hint.
4. Create or check the journal record.
5. Execute actions in order.
6. Stop on the first rejection.

There is no generic rollback callback. If one action performs several mutations, it must compensate completed mutations before returning false.

## Network

Use the existing net endpoints and rate limits. Do not add a generic remote Lua executor or arbitrary hook runner. Any new network path needs a size bound, permission, entity validation, and server-side schema.
`),
  },
  {
    path: 'developers/troubleshooting.md', position: 5,
    title: T('Диагностика', 'Troubleshooting'),
    description: T('Частые причины ошибок Studio, runtime и интеграций.', 'Common Studio, runtime, and integration failures.'),
    content: T(String.raw`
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
`, String.raw`
## Integration is disabled

Open Settings - Integrations, verify <code>talksmith.integrations.manage</code>, and enable the exact adapter. The catalog should refresh in an already open Studio window.

## Integration is unavailable

Check the installed target addon version and the exact functions required by detection. A similar name or fork does not guarantee API compatibility.

## Action does not run

Inspect Problems, action permission, allowlist, preflight, native API return, and server log. Journal blocks log the record key and state. Other sequence failures may be generic and do not guarantee an action index or ID.

## Journal blocks a sequence

This is fail-closed protection after uncertain execution. There is no automatic reset. Safe options are publishing a reviewed new revision or manually removing only the specific journal entry after checking the server log and actual reward state.

## Revision conflict

Another editor already published the document. Export the local version if needed, load the current server revision, and reapply changes manually.

## Studio stops accepting input after Alt+Tab

The current build restores keyboard and mouse input when focus returns. If it repeats, collect Lua errors, OS, fullscreen mode, and exact steps. Preserve diagnostics before terminating the game process.
`),
  },
  {
    path: 'reference/configuration.md', position: 1,
    title: T('Конфигурация', 'Configuration'),
    description: T('Все основные server config keys Talksmith Dialogue.', 'All primary Talksmith Dialogue server configuration keys.'),
    content: T(String.raw`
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
`, String.raw`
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

## Weapon allowlist

The <code>core.give_weapon</code> and <code>core.take_weapon</code> actions, together with weapon conditions, use the active server allowlist. By default, a superadmin manages it under <strong>Talksmith Dialogue Studio → Settings → Server → Allowed weapons</strong>, where classes can be viewed, added, and removed without editing files.

Changes apply immediately and persist in <code>data/talksmith/settings.json</code>. The required permission is <code>talksmith.settings.manage</code>. The list accepts up to 256 unique entries; each class is at most 64 characters and may contain lowercase <code>a-z</code>, digits, and <code>_</code>.

If a server owner manually changes the Lua <code>allowed_weapons</code> block from its stock value, Lua override becomes active. The code is then authoritative: Studio displays the effective list but disables menu add/remove. An invalid Lua list fails closed and blocks weapon actions until corrected.

## Integrations and language

<code>integrations</code> stores enabled state. <code>language</code> accepts ru or en. Language and catalog changes propagate to open Studio windows without reconnecting.
`),
  },
  {
    path: 'reference/actions.md', position: 2,
    title: T('Каталог действий', 'Action catalog'),
    description: T('Встроенные core, DarkRP, Helix, inventory и currency actions.', 'Built-in core, DarkRP, Helix, inventory, and currency actions.'),
    content: T(String.raw`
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

## Helix

Работают только на сервере с Helix. Подробности на [странице Helix](../integrations/helix.md).

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>helix.give_money</code> | amount | talksmith.actions.economy |
| <code>helix.take_money</code> | amount | talksmith.actions.economy, dangerous |
| <code>helix.give_item</code> | item, amount | talksmith.actions.inventory |
| <code>helix.take_item</code> | item, amount | talksmith.actions.inventory, dangerous |
| <code>helix.set_faction</code> | faction, whitelist | talksmith.actions.jobs, dangerous |
| <code>helix.set_class</code> | class | talksmith.actions.jobs, dangerous |
| <code>helix.give_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.take_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.add_attribute</code> | attribute, amount | talksmith.actions.progression |
| <code>helix.notify</code> | message | safe |
| <code>helix.set_memory</code> | key, value | safe |
| <code>helix.clear_memory</code> | key | safe |

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code> и <code>currency.take</code> маршрутизируются через выбранный provider.

Integration-specific IDs перечислены в [каталоге интеграций](../integrations/bundled.md). Их точные params показываются в Studio из server catalog.
`, String.raw`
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

Weapon actions are accepted only when their class is present in the active allowlist described on the [configuration page](configuration.md). Preview reports the action but does not grant or remove a real weapon.

## DarkRP

These register only after DarkRP loads.

| ID | Params | Permission |
| --- | --- | --- |
| <code>darkrp.change_job</code> | job command | talksmith.actions.jobs, dangerous |
| <code>darkrp.give_money</code> | amount | talksmith.actions.economy |
| <code>darkrp.take_money</code> | amount | talksmith.actions.economy, dangerous |

## Helix

These run only on a Helix server. See the [Helix page](../integrations/helix.md) for details.

| ID | Params | Permission / classification |
| --- | --- | --- |
| <code>helix.give_money</code> | amount | talksmith.actions.economy |
| <code>helix.take_money</code> | amount | talksmith.actions.economy, dangerous |
| <code>helix.give_item</code> | item, amount | talksmith.actions.inventory |
| <code>helix.take_item</code> | item, amount | talksmith.actions.inventory, dangerous |
| <code>helix.set_faction</code> | faction, whitelist | talksmith.actions.jobs, dangerous |
| <code>helix.set_class</code> | class | talksmith.actions.jobs, dangerous |
| <code>helix.give_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.take_flags</code> | flags | talksmith.actions.jobs, dangerous |
| <code>helix.add_attribute</code> | attribute, amount | talksmith.actions.progression |
| <code>helix.notify</code> | message | safe |
| <code>helix.set_memory</code> | key, value | safe |
| <code>helix.clear_memory</code> | key | safe |

## Generic providers

<code>inventory.give_item</code>, <code>inventory.take_item</code>, <code>inventory.open</code>, <code>currency.add</code>, and <code>currency.take</code> route through the selected provider.

Integration-specific IDs are listed in the [integration catalog](../integrations/bundled.md). Studio displays their exact parameters from the server catalog.
`),
  },
  {
    path: 'reference/conditions.md', position: 3,
    title: T('Каталог условий', 'Condition catalog'),
    description: T('Встроенные core, DarkRP, Helix, inventory и currency conditions.', 'Built-in core, DarkRP, Helix, inventory, and currency conditions.'),
    content: T(String.raw`
## Core

| ID | Params | Проверка |
| --- | --- | --- |
| <code>core.flag_is_set</code> | key | Флаг truthy |
| <code>core.flag_is_not_set</code> | key | Флаг отсутствует или false |
| <code>core.has_weapon</code> | class | Weapon из allowlist есть |
| <code>core.does_not_have_weapon</code> | class | Weapon из allowlist отсутствует |
| <code>core.team_is</code> | team | Точный Team ID |
| <code>core.team_is_not</code> | team | Другой Team ID |
| <code>core.health_above</code> | value | Health больше value |
| <code>core.health_below</code> | value | Health меньше value |
| <code>core.random_chance</code> | chance 0-1 | Один cached roll |
| <code>core.is_admin</code> | none | Player:IsAdmin() |

## DarkRP

<code>darkrp.is_job</code>, <code>darkrp.has_money</code> и <code>darkrp.is_cp</code> появляются при доступном DarkRP.

## Helix

Работают только на сервере с Helix. Подробности на [странице Helix](../integrations/helix.md).

| ID | Params | Проверка |
| --- | --- | --- |
| <code>helix.ready</code> | none | Персонаж выбран |
| <code>helix.name_is</code> | name | Имя персонажа совпадает полностью |
| <code>helix.id_is</code> | id | ID персонажа |
| <code>helix.faction_is</code> | faction | Персонаж во фракции |
| <code>helix.faction_is_not</code> | faction | Персонаж в другой фракции |
| <code>helix.class_is</code> | class | Текущий класс |
| <code>helix.can_join_class</code> | class | Класс доступен и ещё не выбран |
| <code>helix.has_whitelist</code> | faction | У игрока есть whitelist фракции |
| <code>helix.has_flags</code> | flags | Есть все указанные флаги Helix |
| <code>helix.does_not_have_flags</code> | flags | Нет хотя бы одного из указанных флагов |
| <code>helix.has_money</code> | amount | Денег не меньше amount |
| <code>helix.has_item</code> | item, amount | Предметов не меньше amount |
| <code>helix.does_not_have_item</code> | item | Предмета нет |
| <code>helix.has_space</code> | item, amount | Предметы поместятся, сумки учитываются |
| <code>helix.attribute_at_least</code> | attribute, amount | Атрибут не меньше amount |
| <code>helix.memory_is_set</code> | key | Память персонажа содержит truthy-значение |
| <code>helix.memory_is_not_set</code> | key | Значения в памяти нет или оно false |
| <code>helix.memory_equals</code> | key, value | Значение в памяти равно value |

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code> и <code>currency.has_amount</code> используют явный или однозначный auto provider.

Несколько conditions одного option объединяются логикой AND. Для альтернатив создайте отдельные options или отдельные маршруты.
`, String.raw`
## Core

| ID | Params | Check |
| --- | --- | --- |
| <code>core.flag_is_set</code> | key | Flag is truthy |
| <code>core.flag_is_not_set</code> | key | Flag is absent or false |
| <code>core.has_weapon</code> | class | Allowlisted weapon exists |
| <code>core.does_not_have_weapon</code> | class | Allowlisted weapon is absent |
| <code>core.team_is</code> | team | Exact Team ID |
| <code>core.team_is_not</code> | team | Different Team ID |
| <code>core.health_above</code> | value | Health is above value |
| <code>core.health_below</code> | value | Health is below value |
| <code>core.random_chance</code> | chance 0-1 | One cached roll |
| <code>core.is_admin</code> | none | Player:IsAdmin() |

## DarkRP

<code>darkrp.is_job</code>, <code>darkrp.has_money</code>, and <code>darkrp.is_cp</code> appear when DarkRP is available.

## Helix

These run only on a Helix server. See the [Helix page](../integrations/helix.md) for details.

| ID | Params | Check |
| --- | --- | --- |
| <code>helix.ready</code> | none | A character is selected |
| <code>helix.name_is</code> | name | The character name matches exactly |
| <code>helix.id_is</code> | id | The character ID |
| <code>helix.faction_is</code> | faction | The character is in the faction |
| <code>helix.faction_is_not</code> | faction | The character is in another faction |
| <code>helix.class_is</code> | class | The current class |
| <code>helix.can_join_class</code> | class | The class is open and not current |
| <code>helix.has_whitelist</code> | faction | The player has the faction whitelist |
| <code>helix.has_flags</code> | flags | Has every listed Helix flag |
| <code>helix.does_not_have_flags</code> | flags | At least one listed flag is missing |
| <code>helix.has_money</code> | amount | Has at least amount money |
| <code>helix.has_item</code> | item, amount | Has at least amount of the item |
| <code>helix.does_not_have_item</code> | item | Does not have the item |
| <code>helix.has_space</code> | item, amount | The items fit, bags included |
| <code>helix.attribute_at_least</code> | attribute, amount | The attribute is at least amount |
| <code>helix.memory_is_set</code> | key | Character memory holds a truthy value |
| <code>helix.memory_is_not_set</code> | key | The memory value is absent or false |
| <code>helix.memory_equals</code> | key, value | The memory value equals value |

## Generic providers

<code>inventory.has_item</code>, <code>inventory.has_space</code>, and <code>currency.has_amount</code> use an explicit provider or an unambiguous auto provider.

Multiple conditions on one option use AND logic. Build separate options or routes for alternatives.
`),
  },
  {
    path: 'reference/variables.md', position: 4,
    title: T('Каталог переменных', 'Variable catalog'),
    description: T('Все поставляемые placeholders Talksmith Dialogue.', 'All bundled Talksmith Dialogue placeholders.'),
    content: T(String.raw`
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
`, String.raw`
## Syntax

<code>&#123;id&#125;</code> calls a resolver without an argument. <code>&#123;id:argument&#125;</code> passes a bounded string argument.

## Bundled variables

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

An unknown or disabled variable remains visible as a placeholder. Resolver errors and nil become an empty string. Each resolver result is limited to 512 Unicode characters.
`),
  },
  {
    path: 'reference/permissions.md', position: 5,
    title: T('Права', 'Permissions'),
    description: T('Все permission IDs и их назначение.', 'All permission IDs and their purpose.'),
    content: T(String.raw`
| Permission | Назначение |
| --- | --- |
| <code>talksmith.editor.open</code> | Открыть Studio |
| <code>talksmith.dialogues.create</code> | Создавать документы |
| <code>talksmith.dialogues.edit</code> | Редактировать существующие |
| <code>talksmith.dialogues.delete</code> | Удалять документы |
| <code>talksmith.dialogues.publish</code> | Публиковать revision |
| <code>talksmith.actors.manage</code> | Создавать и перемещать Actor |
| <code>talksmith.settings.manage</code> | Менять server settings |
| <code>talksmith.integrations.manage</code> | Включать integrations |
| <code>talksmith.diagnostics.view</code> | Смотреть diagnostics |
| <code>talksmith.flags.view</code> | Смотреть флаги игроков онлайн |
| <code>talksmith.flags.manage</code> | Менять флаги игроков; также нужно flags.view |
| <code>talksmith.actions.dangerous</code> | Публиковать dangerous actions |
| <code>talksmith.actions.economy</code> | Экономика |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams и jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

## Как объединяются источники доступа

По умолчанию минимальная группа для каждого права — <code>superadmin</code>. Доступ выдаётся, если выполняется хотя бы одно условие:

- Garry's Mod считает игрока native <code>superadmin</code>;
- SteamID64 игрока находится в индивидуальном списке Talksmith Dialogue;
- группа игрока достигает настроенного минимума для конкретного permission.

Групповые права читаются из sAdmin, ULX/ULib или CAMI-совместимого админ-мода. Если доступно несколько backend, Talksmith Dialogue использует их в порядке sAdmin, ULX/ULib, CAMI. Группы продолжают действовать параллельно с индивидуальным списком.

Участник группы получает только разрешённые для его уровня операции. Индивидуальная запись выдаёт все permissions Talksmith Dialogue, но не меняет настоящую группу игрока и ничего не разрешает за пределами аддона. После удаления записи игрок всё ещё может сохранить отдельные права через свою группу.

:::warning
Пользователь с <code>talksmith.settings.manage</code> может изменять индивидуальный список и тем самым делегировать все права Talksmith Dialogue. Считайте это permission правом полного управления доступом.
:::

## Индивидуальные superadmin

На странице <strong>Settings → Permissions</strong> можно добавить до 16 аккаунтов по SteamID или SteamID64. Тот же список доступен из серверной консоли и RCON:

~~~text
talksmith_superadmin_add "STEAM_0:1:12345678"
talksmith_superadmin_remove "STEAM_0:1:12345678"
talksmith_superadmin_status
talksmith_superadmin_clear
~~~

Команда <code>talksmith_superadmin_status</code> выводит весь список и отмечает online/offline игроков. Команды работают только из серверной консоли или RCON; клиентская консоль не может ими воспользоваться.

## Convar и хранение

Защищённый архивируемый convar заменяет весь список:

~~~text
talksmith_superadmin "STEAM_0:1:12345678,76561198000000000"
~~~

SteamID разделяются запятыми, а пустое значение очищает список. В отличие от <code>talksmith_superadmin_add</code>, convar не добавляет записи к текущим, а полностью их заменяет.

Talksmith Dialogue нормализует значения в SteamID64 и сохраняет поле <code>superadmins</code> в <code>data/talksmith/settings.json</code>. Список активируется только после успешной записи JSON; при ошибке остаётся предыдущая версия. Некорректные, повторяющиеся и превышающие лимит значения отклоняются.

Право публикации не заменяет action permission: документ с экономической операцией требует обе категории.
`, String.raw`
| Permission | Purpose |
| --- | --- |
| <code>talksmith.editor.open</code> | Open Studio |
| <code>talksmith.dialogues.create</code> | Create documents |
| <code>talksmith.dialogues.edit</code> | Edit existing documents |
| <code>talksmith.dialogues.delete</code> | Delete documents |
| <code>talksmith.dialogues.publish</code> | Publish a revision |
| <code>talksmith.actors.manage</code> | Create and move Actors |
| <code>talksmith.settings.manage</code> | Change server settings |
| <code>talksmith.integrations.manage</code> | Enable integrations |
| <code>talksmith.diagnostics.view</code> | View diagnostics |
| <code>talksmith.flags.view</code> | View online players’ flags |
| <code>talksmith.flags.manage</code> | Edit player flags; also requires flags.view |
| <code>talksmith.actions.dangerous</code> | Publish dangerous actions |
| <code>talksmith.actions.economy</code> | Economy |
| <code>talksmith.actions.inventory</code> | Inventory, weapons, health, armor |
| <code>talksmith.actions.progression</code> | XP, levels, reputation |
| <code>talksmith.actions.jobs</code> | Teams and jobs |
| <code>talksmith.actions.events</code> | Server events |
| <code>talksmith.wire.manage</code> | Wiremod I/O |

## How access sources are combined

Every permission has a default minimum group of <code>superadmin</code>. Access is granted when at least one condition succeeds:

- Garry's Mod reports the player as a native <code>superadmin</code>;
- the player's SteamID64 is in Talksmith Dialogue's individual list;
- the player's group meets the configured minimum for that specific permission.

Group permissions are read from sAdmin, ULX/ULib, or a CAMI-compatible admin mod. If several backends are available, Talksmith Dialogue uses them in this order: sAdmin, ULX/ULib, CAMI. Groups continue to work alongside the individual list.

A group member receives only the operations allowed for that level. An individual entry grants every Talksmith Dialogue permission, but does not change the player's real group or grant anything outside the addon. After an entry is removed, the player may still retain separate rights through their group.

:::warning
A user with <code>talksmith.settings.manage</code> can change the individual list and therefore delegate every Talksmith Dialogue permission. Treat this permission as full access management.
:::

## Individual superadmins

Up to 16 accounts can be added by SteamID or SteamID64 on <strong>Settings → Permissions</strong>. The same list is available from the server console and RCON:

~~~text
talksmith_superadmin_add "STEAM_0:1:12345678"
talksmith_superadmin_remove "STEAM_0:1:12345678"
talksmith_superadmin_status
talksmith_superadmin_clear
~~~

<code>talksmith_superadmin_status</code> prints the entire list and marks players as online or offline. The commands work only from the server console or RCON; a client console cannot use them.

## Convar and storage

The protected archived convar replaces the entire list:

~~~text
talksmith_superadmin "STEAM_0:1:12345678,76561198000000000"
~~~

SteamIDs are comma-separated, and an empty value clears the list. Unlike <code>talksmith_superadmin_add</code>, the convar does not append entries; it replaces all of them.

Talksmith Dialogue normalizes values to SteamID64 and stores the <code>superadmins</code> field in <code>data/talksmith/settings.json</code>. The list becomes active only after the JSON write succeeds; the previous version remains active if saving fails. Invalid, duplicate, or over-limit values are rejected.

Publishing permission does not replace action permission: a document with an economy operation requires both categories.
`),
  },
  {
    path: 'reference/limits.md', position: 6,
    title: T('Лимиты', 'Limits'),
    description: T('Стандартные защитные лимиты документов и runtime.', 'Default protective limits for documents and runtime.'),
    content: T(String.raw`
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
`, String.raw`
| Key | Default |
| --- | ---: |
| <code>max_nodes</code> | 256 |
| <code>max_options</code> | 6 per node |
| <code>max_document_bytes</code> | 524288 |
| <code>max_actor_layout_bytes</code> | 1048576 |
| <code>max_flag_file_bytes</code> | 131072 |
| <code>max_flags_per_player</code> | 256 |
| <code>max_action_entries</code> | 16 per sequence |
| <code>max_condition_entries</code> | 32 per option |
| <code>max_action_cost</code> | 64 |
| <code>max_random_targets</code> | 64 |
| <code>max_variable_resolutions</code> | 64 |
| <code>max_validation_issues</code> | 256 |
| <code>max_actors</code> | 128 |
| <code>backups</code> | 5 |
| <code>max_remote_audio_url_length</code> | 2048 bytes |

User-facing text is bounded by Unicode characters. IDs, URLs, hashes, and JSON size are counted in bytes. Do not raise limits without measuring network payload, memory, and validation time using a realistic maximum document.
`),
  },
  {
    path: 'api/overview.md', position: 1,
    title: T('API', 'API'),
    description: T('Публичный Lua API Talksmith Dialogue 2.0.0.', 'Talksmith Dialogue 2.0.0 public Lua API.'),
    content: T(String.raw`
API организован по namespaces. Каждая функция ниже имеет отдельную страницу с realm, сигнатурой, params, returns, failure reasons, notes и примером.

## Namespaces

| Namespace | Назначение |
| --- | --- |
| <code>Talksmith.API</code> | Версии и integration contract |
| <code>Talksmith.Config</code> | Чтение конфигурации |
| <code>Talksmith.Dialogues</code> | Документы, validation, import и export |
| <code>Talksmith.Actors</code> | Actor queries и server management |
| <code>Talksmith.Actions</code> | Реестр и прямой trusted execution |
| <code>Talksmith.Conditions</code> | Реестр и evaluation |
| <code>Talksmith.Validation</code> | Parameter schemas |
| <code>Talksmith.API.Integrations</code> | Registration API адаптеров |
| <code>Talksmith.Integrations</code> | Status и variable resolution |
| <code>Talksmith.Providers</code> | Общие backend-контракты |
| <code>Talksmith.Utils</code> | Поддерживаемые helpers IDs, UTF-8 и maps |

## Realm

<code>Shared</code> загружено на сервере и клиенте. <code>Server</code> доступно только серверному Lua. Даже shared-функция может иметь серверное поведение при вызове на сервере, как <code>Dialogues.Register</code>.

:::info
Client editor functions не являются публичным addon API и намеренно не перечислены. Используйте hooks и server catalog вместо привязки к внутренним panels.
:::

## Defaults и сохранённые данные

Используйте Dialogues.Normalize вместе с DefaultSettings, DefaultNodeFields и DefaultOptionFields для совместимых новых полей документа. ValidateParams возвращает проверенную таблицу resolved params третьим результатом; ResolveParams сам по себе не валидирует. Правила defaults, выбора классов, ревизий, наград и восстановления NPC описаны в [совместимости обновлений](../concepts/backward-compatibility.md).
`, String.raw`
The API is organized into namespaces. Every function below has its own page with realm, signature, params, returns, failure reasons, notes, and an example.

## Namespaces

| Namespace | Purpose |
| --- | --- |
| <code>Talksmith.API</code> | Versions and integration contract |
| <code>Talksmith.Config</code> | Configuration reads |
| <code>Talksmith.Dialogues</code> | Documents, validation, import, and export |
| <code>Talksmith.Actors</code> | Actor queries and server management |
| <code>Talksmith.Actions</code> | Registry and direct trusted execution |
| <code>Talksmith.Conditions</code> | Registry and evaluation |
| <code>Talksmith.Validation</code> | Parameter schemas |
| <code>Talksmith.API.Integrations</code> | Adapter registration API |
| <code>Talksmith.Integrations</code> | Status and variable resolution |
| <code>Talksmith.Providers</code> | Generic backend contracts |
| <code>Talksmith.Utils</code> | Supported ID, UTF-8, and map helpers |

## Realm

<code>Shared</code> loads on both server and client. <code>Server</code> is available only to server Lua. A shared function can still have server-specific behavior when called on the server, as <code>Dialogues.Register</code> does.

:::info
Client editor functions are not public addon API and are intentionally omitted. Use hooks and the server catalog instead of binding to internal panels.
:::

## Defaults and saved content

Use Dialogues.Normalize with DefaultSettings, DefaultNodeFields, and DefaultOptionFields for additive document fields. ValidateParams now returns a validated resolved params table as its third result; ResolveParams alone does not validate. The rules for defaults, selector hints, revisions, rewards, and NPC restoration are covered in [update compatibility](../concepts/backward-compatibility.md).
`),
  },
];


pages.push({
  path: 'studio/player-flags.md', position: 5,
  title: T('Флаги игроков', 'Player flags'),
  description: T('Просмотр и изменение прогресса квестов для тестирования.', 'Inspect and edit quest state for playtesting.'),
  content: T(String.raw`
## Открыть флаги игрока

Нажмите **Флаги игроков** в верхней панели Talksmith Dialogue Studio. Выберите игрока в списке слева: справа появятся его сохранённые флаги, типы и значения. В одиночной игре выберите себя. Отображаются игроки онлайн; боты и офлайн-аккаунты не включены.

Поиск слева фильтрует игроков по имени или SteamID64. Поиск справа фильтрует имена флагов: введите текст и нажмите Enter. Переключатель **Только boolean true** скрывает остальные значения. Стрелки переключают страницы по 24 флага. Нажмите **Обновить**, чтобы получить актуальные значения из игры; список не обновляется непрерывно.

## Добавить, изменить или удалить

- **Добавить**: задайте уникальное имя, тип и значение.
- **Изменить**: выберите строку и измените значение или тип. Имя существующего флага не переименовывается.
- **Удалить**: выберите строку и подтвердите удаление.

Типы: boolean — true или false; number — конечное число; string — текст без внешних кавычек, до 256 символов. Имя должно соответствовать обычным правилам ключей Talksmith Dialogue. Удалённый флаг отсутствует; это не то же самое, что сохранённое false. Строки active, success и failed не являются boolean-значениями.

После успешного сохранения появляется подтверждение сервера. При ошибке записи предыдущее значение сохраняется. Если флаг изменился после загрузки списка, операция отклоняется: обновите данные перед повтором. Если ответ не пришёл, сначала обновите список и проверьте результат, прежде чем повторять изменение.

## Права доступа

В **Настройки → Права** доступны отдельные права:

| Право | Назначение |
| --- | --- |
| talksmith.flags.view | Просмотр флагов игроков онлайн |
| talksmith.flags.manage | Добавление, изменение и удаление; также требуется право просмотра |

Оба права по умолчанию назначены superadmin. Также необходим доступ к Studio. Сервер проверяет права при каждом запросе. Право редактирования позволяет менять прогресс чужих квестов — выдавайте его доверенным администраторам.

## Повторное тестирование квеста

Завершите разговор и активный бой игрока: пока они идут, редактирование блокируется. Найдите флаги нужного задания по префиксу и удалите только те, которые должны быть сброшены, включая флаги сдачи и получения награды. Затем снова поговорите с заказчиком.

Изменение флагов не удаляет NPC, не отменяет попытку боя и не возвращает деньги или предметы. Ожидающую VJ-цель при необходимости удалите отдельно. Сброс флага получения награды может разрешить повторную выплату. Не сбрасывайте весь прогресс игрока ради одного задания.

Окно использует общий стиль и систему модальных окон Studio. Закрытие списка флагов закрывает его дочерние окна; закрытие Studio закрывает все окна флагов. Для настройки боевых квестов см. [VJ Base](../integrations/vj-base.md).
`, String.raw`
## Open a player's flags

Click **Player flags** in the Talksmith Dialogue Studio toolbar. Select an online player on the left to see their saved flags, types, and values on the right. In single-player, select yourself. Bots and offline accounts are not listed.

The left search filters names or SteamID64. The right search filters flag names: enter text and press Enter. **Only boolean true** hides other values. Use the arrows to navigate pages of 24 flags. Click **Refresh** to fetch current game state; the list does not update continuously.

## Add, edit, or delete

- **Add**: enter a unique name, type, and value.
- **Edit**: select a row and change its value or type. Existing keys are not renamed.
- **Delete**: select a row and confirm removal.

Supported types: boolean — true or false; number — a finite number; string — literal text without surrounding quotes, up to 256 characters. Names follow the normal Talksmith Dialogue flag-key rules. A deleted flag is absent, which differs from a stored false value. The strings active, success, and failed are not booleans.

A server confirmation appears after a successful save. Failed writes preserve the old value. If a flag changed since the list was loaded, the edit is rejected: refresh before retrying. If a reply times out, refresh and inspect the server state before repeating an edit.

## Permissions

Configure these separately in **Settings → Permissions**:

| Permission | Purpose |
| --- | --- |
| talksmith.flags.view | Inspect online players' flags |
| talksmith.flags.manage | Add, edit, and delete flags; viewing permission is also required |

Both default to superadmin. Studio access is also required. The server checks permissions for every request. Editing can alter other players' quest progress, so grant it only to trusted administrators.

## Retest a quest

End the player's conversation and active combat first: editing is blocked during either. Search for the quest's flag prefix and delete only the keys that should reset, including completion and reward-claimed flags. Then speak to the quest giver again.

Editing flags does not remove NPCs, cancel combat attempts, or refund money/items. Remove a waiting VJ target separately if needed. Clearing a reward-claimed flag may permit another payout. Do not erase unrelated progress to reset one quest.

The window uses Studio's shared theme and modal handling. Closing the flag list closes its child dialogs; closing Studio closes all flag windows. See [VJ Base](../integrations/vj-base.md) for combat quest setup.
`),
});

pages.push({
  path: 'concepts/backward-compatibility.md', position: 4,
  title: T('Совместимость обновлений', 'Update compatibility'),
  description: T('Как добавлять поля и параметры, сохраняя работу старых диалогов, наград и NPC.', 'Adding fields and parameters while preserving older dialogues, rewards, and NPCs.'),
  content: T(String.raw`
## Документы схемы 3

Новая необязательная настройка не должна требовать пересохранения всех старых квестов. [Dialogues.Normalize](../api/dialogues/normalize.mdx) создаёт копию документа и дополняет только отсутствующие значения из общих defaults:

| Область | Источник defaults |
| --- | --- |
| Настройки документа | [DefaultSettings](../api/dialogues/default-settings.mdx) |
| Поля каждого узла | [DefaultNodeFields](../api/dialogues/default-node-fields.mdx) |
| Поля каждого ответа | [DefaultOptionFields](../api/dialogues/default-option-fields.mdx) |

Если settings отсутствует целиком, используется пустая таблица с дополнением defaults. Если отсутствует meta.revision, используется 0. Явные false, 0 и пустые строки не заменяются. Некорректные заданные значения сохраняются для отклонения валидатором. Отсутствующие ID, text, start и полноценный граф не выдумываются.

Загрузка с диска, API Register, импорт, пресеты, создание и сохранение документов используют общие значения по умолчанию. Полная валидация проверяет нормализованную копию без изменения исходного объекта. В коде ядра новое совместимое поле добавляйте в соответствующую фабрику defaults; Studio и New используют те же фабрики.

## Новый параметр действия или условия

Для совместимого добавления параметра укажите допустимый default, воспроизводящий прежнее поведение:

~~~lua
local rules = {
    amount = {type = "number", required = true, min = 1, max = 64},
    enabled = {type = "boolean", required = true, default = false},
}
local oldParams = {amount = 5}
local ok, reason, resolved = Talksmith.Validation.ValidateParams(rules, oldParams)
if not ok then return false, reason end
print(resolved.enabled) -- false
print(oldParams.enabled) -- nil
~~~

[ValidateParams](../api/validation/validate-params.mdx) возвращает третьим значением проверенную отдельную таблицу. Default проходит те же проверки типа, границ и options. Required без default по-прежнему требует значение. [ResolveParams](../api/validation/resolve-params.mdx) только дополняет таблицу и не заменяет валидацию.

Runtime передаёт resolved params условиям, предварительным проверкам, подсчёту стоимости и run. Прямые Actions.Execute и Conditions.Evaluate также используют resolved params. Сохранённый JSON params остаётся прежним, как и ключи журнала последовательностей наград: новое значение по умолчанию не превращает старое выполненное или неудачное действие в новую операцию.

## Подсказки выбора классов

Правило строкового параметра может задавать picker. Это метаданные Studio; в JSON сохраняется обычная строка класса.

~~~lua
params = {
    class = {type = "string", required = true, max = 64, picker = "weapon"},
}
~~~

| picker | Каталог |
| --- | --- |
| weapon | Серверный список разрешённых классов оружия |
| npc | Зарегистрированные обычные NPC сервера |
| vj_npc | Подходящие VJ NPC, включая ограничения классов и AdminOnly |
| vj_weapon | Оборудование NPC из params.class того же действия |

Picker не проверяет безопасность и не добавляет разрешённые классы сам. Действие обязано повторно проверить allowlist, права и ограничения на сервере. Для встроенных оружейных действий и условий используется weapon; у vj.spawn_target используются vj_npc и vj_weapon. Смена NPC сбрасывает прежнее оборудование.

## Ревизии, связи и NPC

Автоматическое дополнение в памяти не пишет JSON и не повышает revision. Неизменённый загруженный документ сохраняет исторический fingerprint для core.open_dialogue; последующее изменение содержимого или публикация по-прежнему обнаруживаются. Backup сохраняет исходное представление неизменённого документа. Старые отсутствующие снимки зависимостей достраиваются после загрузки целей; существующие ожидаемые ревизии не заменяются свежими.

Сохранённые Actor и автоспавн из конфигурации получают нормализованный документ. Отсутствующие модель, имя и подзаголовок старой записи берутся из настроек диалога. Ошибка отдельного спавна не останавливает остальные записи; неудавшиеся записи расстановки остаются отложенными. Отсутствующий целевой диалог или запрещённая модель по-прежнему требуют исправления. Повреждённая расстановка не заменяется пустым файлом.

## Границы совместимости

Схема документа остаётся 3; API аддона — 2.0.0, контракт интеграций — 1. Normalize не конвертирует другие версии схемы. Удаление ID действия, изменение смысла параметра, ужесточение allowlist или несовместимое изменение структуры требует отдельной миграции. Одна фабрика defaults не делает произвольное изменение совместимым.

При проверке обновления используйте копии реальных диалогов: загрузку, выбор ответов, награды, журнал, переходы между диалогами, восстановление расстановок и повторный автоспавн. Затем проверьте физику, UI и внешние интеграции внутри Garry's Mod.
`, String.raw`
## Schema 3 documents

A new optional setting should not require resaving every older quest. [Dialogues.Normalize](../api/dialogues/normalize.mdx) copies a document and fills only absent values from shared defaults:

| Area | Defaults source |
| --- | --- |
| Document settings | [DefaultSettings](../api/dialogues/default-settings.mdx) |
| Fields of each node | [DefaultNodeFields](../api/dialogues/default-node-fields.mdx) |
| Fields of each option | [DefaultOptionFields](../api/dialogues/default-option-fields.mdx) |

If settings is absent entirely, an empty table is filled with defaults. An absent meta.revision becomes 0. Explicit false, 0, and empty strings are preserved. Malformed supplied values remain for validation to reject. Missing IDs, text, start nodes, and a complete graph are not invented.

Disk loading, API Register, import, presets, document creation, and saving use shared defaults. Full validation checks a normalized copy without mutating the source object. When maintaining core, add a compatible field to the appropriate defaults factory; Studio and New use the same factories.

## A new action or condition parameter

For a compatible parameter addition, provide a valid default that reproduces the previous behavior:

~~~lua
local rules = {
    amount = {type = "number", required = true, min = 1, max = 64},
    enabled = {type = "boolean", required = true, default = false},
}
local oldParams = {amount = 5}
local ok, reason, resolved = Talksmith.Validation.ValidateParams(rules, oldParams)
if not ok then return false, reason end
print(resolved.enabled) -- false
print(oldParams.enabled) -- nil
~~~

[ValidateParams](../api/validation/validate-params.mdx) returns a validated separate table as its third result. Defaults pass the same type, bounds, and options checks. Required parameters without defaults still require a value. [ResolveParams](../api/validation/resolve-params.mdx) only fills a table and does not replace validation.

Runtime passes resolved params to conditions, preflight, action cost calculation, and run. Direct Actions.Execute and Conditions.Evaluate also use resolved params. Serialized JSON params and reward sequence journal keys remain unchanged: a new default does not turn a previously completed or failed action into a new operation.

## Class selector hints

A string parameter rule may provide picker. This is Studio metadata; JSON still stores an ordinary class string.

~~~lua
params = {
    class = {type = "string", required = true, max = 64, picker = "weapon"},
}
~~~

| picker | Catalog |
| --- | --- |
| weapon | Server weapon class allowlist |
| npc | Registered ordinary server NPCs |
| vj_npc | Eligible VJ NPCs, including class restrictions and AdminOnly |
| vj_weapon | Equipment supported by the NPC in the same action's params.class |

Picker does not enforce security or add allowed classes. The action must recheck allowlists, permissions, and restrictions on the server. Built-in weapon actions and conditions use weapon; vj.spawn_target uses vj_npc and vj_weapon. Changing the NPC clears previous equipment.

## Revisions, links, and NPCs

Filling defaults in memory does not write JSON or increment revisions. An unchanged loaded document retains its historical fingerprint for core.open_dialogue; subsequent content edits or publication are still detected. Backups preserve the unchanged document's original representation. Missing legacy dependency snapshots are completed after targets load; existing expected revisions are not replaced with current ones.

Saved Actors and configured autospawns receive normalized documents. Missing model, name, and subtitle in an old record fall back to dialogue settings. A single spawn failure does not stop subsequent records; failed layout records stay deferred. Missing target dialogues and disallowed models still require correction. A corrupt layout is not replaced with an empty file.

## Compatibility boundaries

Document schema remains 3; addon API is 2.0.0 and the integration contract is 1. Normalize does not convert other schema versions. Removing an action ID, changing a parameter's meaning, narrowing an allowlist, or changing structure incompatibly requires an explicit migration. A defaults factory cannot make an arbitrary change compatible.

Verify an update on copies of real dialogues: loading, option selection, rewards, journals, cross-dialogue transitions, layout restoration, and repeated autospawn. Then verify physics, UI, and external integrations inside Garry's Mod.
`),
});
