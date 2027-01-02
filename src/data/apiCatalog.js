const T = (ru, en) => ({ru, en});
const P = (name, type, required, ru, en, extra = {}) => ({name, type, required, description: T(ru, en), ...extra});
const R = (type, ru, en, name) => ({type, name, description: T(ru, en)});

const apiSource = 'lua/talksmith/api/sh_api.lua';
const registrySource = 'lua/talksmith/core/sh_registry.lua';
const integrationSource = 'lua/talksmith/integrations/sh_integrations.lua';
const actorSource = 'lua/talksmith/server/sv_actor_manager.lua';
const utilSource = 'lua/talksmith/core/sh_util.lua';
const schemaSource = 'lua/talksmith/core/sh_schema.lua';

export const apiCatalog = [
  {
    id: 'api.get-version', group: 'api', slug: 'get-version', name: 'Talksmith.API.GetVersion', realm: ['Shared'],
    signature: 'string Talksmith.API.GetVersion()',
    description: [T('Возвращает текущую версию публичного API Talksmith Dialogue.', 'Returns the current Talksmith Dialogue public API version.')],
    params: [], returns: [R('string', 'Версия аддона в формате semver. Текущая версия: 2.0.0.', 'Addon version in semver form. The current version is 2.0.0.')],
    notes: [T('Для проверки совместимости интеграций используйте Talksmith.API.IntegrationVersion. Сейчас контракт интеграций имеет версию 1.', 'Use Talksmith.API.IntegrationVersion for integration compatibility checks. The integration contract is currently version 1.')],
    example: `if Talksmith.API.GetVersion() ~= "2.0.0" then
    return
end`, source: apiSource,
  },
  {
    id: 'config.get', group: 'config', slug: 'get', name: 'Talksmith.Config.Get', realm: ['Shared'],
    signature: 'any Talksmith.Config.Get(string key, any? fallback)',
    description: [T('Читает активное значение конфигурации по ключу.', 'Reads an active configuration value by key.'), T('Если значения нет, возвращает переданный fallback.', 'Returns the supplied fallback when the value is missing.')],
    params: [P('key', 'string', true, 'Ключ из Talksmith.Config.', 'A key from Talksmith.Config.'), P('fallback', 'any', false, 'Значение для отсутствующего ключа.', 'Value returned for a missing key.')],
    returns: [R('any', 'Настроенное значение или fallback.', 'Configured value or the fallback.')],
    example: `local maxActors = Talksmith.Config.Get("max_actors", 128)
print(maxActors)`, source: 'lua/talksmith/core/sh_config.lua',
  },
  {
    id: 'dialogues.default-settings', group: 'dialogues', slug: 'default-settings', name: 'Talksmith.Dialogues.DefaultSettings', realm: ['Shared'],
    signature: 'table Talksmith.Dialogues.DefaultSettings()',
    description: [T('Создаёт новую таблицу стандартных настроек Actor и runtime-темы.', 'Creates a fresh table of default Actor and runtime theme settings.')],
    params: [], returns: [R('table', 'Независимая таблица настроек, которую можно безопасно изменять.', 'An independent settings table that can be modified safely.')],
    example: `local settings = Talksmith.Dialogues.DefaultSettings()
settings.actor_name = "Quartermaster"
settings.theme = "panorama"`, source: 'lua/talksmith/core/sh_schema.lua',
  },
  {
    id: 'dialogues.default-node-fields', group: 'dialogues', slug: 'default-node-fields', name: 'Talksmith.Dialogues.DefaultNodeFields', realm: ['Shared'],
    signature: 'table Talksmith.Dialogues.DefaultNodeFields()',
    description: [T('Создаёт независимую таблицу значений по умолчанию для полей узла: sound, gesture, actions и options.', 'Creates an independent table of node field defaults: sound, gesture, actions, and options.')],
    params: [], returns: [R('table', 'Новая таблица значений по умолчанию.', 'A fresh defaults table.')],
    notes: [T('Это заготовка, а не законченный узел: добавьте text и хотя бы один ответ. New и Studio используют эти же значения; Normalize дополняет ими старые узлы.', 'This is a template, not a complete node: add text and at least one option. New and Studio use the same defaults; Normalize fills missing fields in older nodes.')],
    example: `local node = Talksmith.Dialogues.DefaultNodeFields()
node.text = "Hello."
local option = Talksmith.Dialogues.DefaultOptionFields()
option.text = "Goodbye."
node.options = {option}`, source: schemaSource,
  },
  {
    id: 'dialogues.default-option-fields', group: 'dialogues', slug: 'default-option-fields', name: 'Talksmith.Dialogues.DefaultOptionFields', realm: ['Shared'],
    signature: 'table Talksmith.Dialogues.DefaultOptionFields()',
    description: [T('Создаёт независимые значения по умолчанию ответа: next_random, gesture, conditions и actions.', 'Creates independent option defaults: next_random, gesture, conditions, and actions.')],
    params: [], returns: [R('table', 'Новая таблица полей ответа.', 'A fresh option fields table.')],
    notes: [T('Добавьте text. Отсутствие next и пустой next_random означают завершающий ответ, если действие не открывает другой диалог.', 'Add text. An absent next and empty next_random make an ending option unless an action opens another dialogue.')],
    example: `local option = Talksmith.Dialogues.DefaultOptionFields()
option.text = "Tell me more."
option.next = "details"`, source: schemaSource,
  },
  {
    id: 'dialogues.normalize', group: 'dialogues', slug: 'normalize', name: 'Talksmith.Dialogues.Normalize', realm: ['Shared'],
    signature: 'any Talksmith.Dialogues.Normalize(any document)',
    description: [T('Копирует документ текущей схемы и заполняет только отсутствующие настройки, поля узлов и ответов из общих defaults. Если отсутствует meta.revision, задаёт 0.', 'Copies a current-schema document and fills only absent settings, node fields, and option fields from shared defaults. Sets an absent meta.revision to 0.')],
    params: [P('document', 'any', true, 'Документ для дополнения. Нетабличные значения возвращаются без изменения.', 'Document to normalize. Non-table inputs are returned unchanged.')],
    returns: [R('any', 'Независимая копия таблицы или исходное нетабличное значение.', 'An independent table copy, or the original non-table value.')],
    notes: [T('Не валидирует, не сохраняет JSON и не повышает ревизию. false, 0, пустые строки и некорректные заданные значения не заменяются. Для неподдерживаемой схемы возвращает копию без дополнения; такой документ по-прежнему отклоняет валидатор.', 'Does not validate, write JSON, or increment revisions. Explicit false, 0, empty strings, and malformed supplied values are not replaced. Unsupported schemas are copied without defaults and remain rejected by validation.'), T('Загрузка, импорт, Register, Save и создание новых документов используют эту нормализацию. Параметры действий и условий дополняются отдельно через ValidateParams, без изменения сохранённого params.', 'Loading, import, Register, Save, and new-document creation use this normalization. Action and condition parameters are resolved separately by ValidateParams without changing saved params.')],
    example: `local normalized = Talksmith.Dialogues.Normalize(document)
local ok, issues = Talksmith.Dialogues.Validate(normalized)
if not ok then return false, issues end`, source: schemaSource,
  },
  {
    id: 'dialogues.new', group: 'dialogues', slug: 'new', name: 'Talksmith.Dialogues.New', realm: ['Shared'],
    signature: 'table Talksmith.Dialogues.New(string id, string? author)',
    description: [T('Создаёт документ схемы 3 с meta, настройками, стартовым узлом greeting и одним завершающим ответом.', 'Creates a schema 3 document with metadata, settings, a greeting start node, and one ending option.')],
    params: [P('id', 'string', true, 'Будущий ID документа. Перед публикацией он всё равно проверяется и нормализуется.', 'Future document ID. It is validated and normalized again on publish.'), P('author', 'string', false, 'Имя автора для meta.author.', 'Author name stored in meta.author.', {defaultValue: ''})],
    returns: [R('table', 'Новый документ диалога в памяти. Функция не сохраняет его.', 'A new in-memory dialogue document. The function does not persist it.')],
    example: `local doc = Talksmith.Dialogues.New("city_medic", "Server Team")
doc.meta.title = "City Medic"
doc.nodes.greeting.text = "How can I help?"`, source: 'lua/talksmith/core/sh_schema.lua',
  },
  {
    id: 'dialogues.get', group: 'dialogues', slug: 'get', name: 'Talksmith.Dialogues.Get', realm: ['Shared'],
    signature: 'table? Talksmith.Dialogues.Get(string id)',
    description: [T('Ищет опубликованный документ в реестре по безопасному ID.', 'Looks up a published document in the registry by safe ID.')],
    params: [P('id', 'string', true, 'ID диалога. Недопустимый ID не даёт совпадения.', 'Dialogue ID. An invalid ID cannot match a document.')],
    returns: [R('table?', 'Документ из реестра или nil.', 'Registry document or nil.')],
    notes: [T('Возвращается реальная таблица реестра. Не изменяйте её напрямую. Для записи используйте Register.', 'The registry table is returned by reference. Do not mutate it directly. Use Register to write.')],
    example: `local doc = Talksmith.Dialogues.Get("city_medic")
if doc then
    print(doc.meta.title)
end`, source: apiSource,
  },
  {
    id: 'dialogues.exists', group: 'dialogues', slug: 'exists', name: 'Talksmith.Dialogues.Exists', realm: ['Shared'],
    signature: 'boolean Talksmith.Dialogues.Exists(string id)',
    description: [T('Проверяет наличие опубликованного документа.', 'Checks whether a published document exists.')],
    params: [P('id', 'string', true, 'ID диалога.', 'Dialogue ID.')], returns: [R('boolean', 'true, если Get вернул документ.', 'true when Get resolves a document.')],
    example: `if not Talksmith.Dialogues.Exists("city_medic") then
    print("Dialogue is missing")
end`, source: apiSource,
  },
  {
    id: 'dialogues.validate', group: 'dialogues', slug: 'validate', name: 'Talksmith.Dialogues.Validate', realm: ['Shared'],
    signature: 'boolean, table Talksmith.Dialogues.Validate(table document)',
    description: [T('Проверяет нормализованную копию документа: schema, ID, meta, настройки, узлы, переходы, условия, действия, ресурсы и лимиты. Исходная таблица не изменяется.', 'Validates a normalized document copy: schema, ID, metadata, settings, nodes, transitions, conditions, actions, resources, and limits. The source table is not mutated.')],
    params: [P('document', 'table', true, 'Документ диалога схемы 3.', 'Schema 3 dialogue document.')],
    returns: [R('boolean', 'true, если нет ошибок уровня error.', 'true when no error-level issues exist.'), R('table', 'Массив issue с severity, path и message.', 'Issue array with severity, path, and message.')],
    notes: [T('Предупреждения не делают первый результат false. Сохранение отдельно проверяет права публикации и действий. Preview только блокируется ошибками валидатора.', 'Warnings do not make the first result false. Saving separately checks publish and action permissions. Preview is blocked only by validator errors.')],
    example: `local ok, issues = Talksmith.Dialogues.Validate(document)
for _, issue in ipairs(issues) do
    print(issue.severity, issue.path, issue.message)
end`, source: apiSource,
  },
  {
    id: 'dialogues.export', group: 'dialogues', slug: 'export', name: 'Talksmith.Dialogues.Export', realm: ['Shared'],
    signature: 'string?, string? Talksmith.Dialogues.Export(string id, boolean? pretty)',
    description: [T('Сериализует опубликованный диалог в JSON.', 'Serializes a published dialogue to JSON.')],
    params: [P('id', 'string', true, 'ID опубликованного документа.', 'Published document ID.'), P('pretty', 'boolean', false, 'false отключает форматирование. Любое другое значение включает readable JSON.', 'false disables formatting. Any other value enables readable JSON.', {defaultValue: true})],
    returns: [R('string?', 'JSON или nil, если документ не найден.', 'JSON or nil when the document is missing.'), R('string?', 'Причина not_found при отсутствии документа.', 'The not_found reason for a missing document.')],
    failures: [T('not_found: реестр не содержит указанный ID.', 'not_found: the registry has no document with that ID.')],
    example: `local json, reason = Talksmith.Dialogues.Export("city_medic", true)
if json then
    file.Write("city_medic.json", json)
end`, source: apiSource,
  },
  {
    id: 'dialogues.register', group: 'dialogues', slug: 'register', name: 'Talksmith.Dialogues.Register', realm: ['Shared'],
    signature: 'boolean, any, table? Talksmith.Dialogues.Register(string id, table data, string? author, number? expected)',
    description: [T('Копирует, дополняет отсутствующие поля через Normalize, валидирует и регистрирует документ. На сервере вызывает безопасное хранилище и проверяет revision. На клиенте обновляет локальный реестр.', 'Copies the document, fills absent fields through Normalize, validates, and registers it. On the server it uses protected storage and checks the revision. On the client it updates the local registry.')],
    params: [P('id', 'string', true, 'Безопасный ID документа.', 'Safe document ID.'), P('data', 'table', true, 'Полный документ. Исходная таблица не изменяется.', 'Complete document. The input table is not mutated.'), P('author', 'string', false, 'Автор записи в истории публикации.', 'Author stored with the published revision.', {defaultValue: 'Talksmith Dialogue API'}), P('expected', 'number', false, 'Ожидаемая текущая revision. Если не передана, берётся revision из реестра.', 'Expected current revision. Defaults to the registry revision.')],
    returns: [R('boolean', 'Успех регистрации или сохранения.', 'Registration or save success.'), R('any', 'Документ при клиентской регистрации, серверный результат или reason.', 'Client registry document, server result, or reason.'), R('table?', 'Issue list при reason invalid.', 'Issue list when the reason is invalid.')],
    failures: [T('bad_id: ID недопустим или data не является таблицей.', 'bad_id: invalid ID or data is not a table.'), T('invalid: валидатор отклонил документ.', 'invalid: the validator rejected the document.'), T('revision_conflict: опубликованная revision отличается от expected.', 'revision_conflict: the published revision differs from expected.'), T('file_exists: файл существует, но не загружен в реестр.', 'file_exists: a file exists but is not loaded in the registry.'), T('invalid_author: author не является строкой или длиннее 64 Unicode-символов.', 'invalid_author: author is not a string or exceeds 64 Unicode characters.'), T('invalid_dependency или missing_dependency: зависимость open_dialogue недействительна.', 'invalid_dependency or missing_dependency: an open_dialogue dependency is invalid.'), T('too_large: JSON превышает max_document_bytes.', 'too_large: JSON exceeds max_document_bytes.'), T('backup_failed или write_failed: сервер не смог создать backup или записать файл.', 'backup_failed or write_failed: the server could not create a backup or write the file.')],
    notes: [T('Для серверного кода передавайте expected явно, если документ мог редактироваться параллельно.', 'Server code should pass expected explicitly when concurrent edits are possible.')],
    example: `local ok, result, issues = Talksmith.Dialogues.Register(
    "city_medic",
    document,
    "Server bootstrap",
    7
)

if not ok then
    print(result)
end`, source: apiSource,
  },
  {
    id: 'dialogues.import', group: 'dialogues', slug: 'import', name: 'Talksmith.Dialogues.Import', realm: ['Shared'],
    signature: 'boolean, any, table? Talksmith.Dialogues.Import(string|table raw, string? author, number? expected)',
    description: [T('Принимает JSON или готовую таблицу, затем передаёт документ в Register.', 'Accepts JSON or a ready table, then forwards the document to Register.')],
    params: [P('raw', 'string|table', true, 'JSON-строка или документ.', 'JSON string or document table.'), P('author', 'string', false, 'Автор публикации.', 'Publish author.'), P('expected', 'number', false, 'Ожидаемая revision.', 'Expected revision.')],
    returns: [R('boolean', 'Результат импорта.', 'Import result.'), R('any', 'Результат или причина.', 'Result or reason.'), R('table?', 'Issue list при invalid.', 'Issue list for invalid documents.')],
    failures: [T('invalid: JSON не разобран в таблицу или документ не прошёл валидацию.', 'invalid: JSON did not decode to a table or validation failed.')],
    example: `local raw = file.Read("city_medic.json", "DATA")
local ok, reason = Talksmith.Dialogues.Import(raw, "Import job", 0)
print(ok, reason)`, source: apiSource,
  },
  {
    id: 'actors.is-actor', group: 'actors', slug: 'is-actor', name: 'Talksmith.Actors.IsActor', realm: ['Shared'],
    signature: 'boolean Talksmith.Actors.IsActor(Entity entity)',
    description: [T('Проверяет валидность сущности и класс talksmith_actor.', 'Checks entity validity and the talksmith_actor class.')],
    params: [P('entity', 'Entity', true, 'Проверяемая сущность.', 'Entity to inspect.')], returns: [R('boolean', 'true только для валидного Talksmith Dialogue Actor.', 'true only for a valid Talksmith Dialogue Actor.')],
    example: `local entity = Entity(42)
if Talksmith.Actors.IsActor(entity) then
    print(Talksmith.Actors.GetName(entity))
end`, source: utilSource,
  },
  {
    id: 'actors.get-all', group: 'actors', slug: 'get-all', name: 'Talksmith.Actors.GetAll', realm: ['Shared'],
    signature: 'table Talksmith.Actors.GetAll()',
    description: [T('Возвращает все существующие сущности talksmith_actor.', 'Returns every existing talksmith_actor entity.')],
    params: [], returns: [R('table', 'Массив Actor. Он может быть пустым.', 'Array of Actors. It may be empty.')],
    example: `for _, actor in ipairs(Talksmith.Actors.GetAll()) do
    print(actor, Talksmith.Actors.GetDialogue(actor))
end`, source: utilSource,
  },
  {
    id: 'actors.get-name', group: 'actors', slug: 'get-name', name: 'Talksmith.Actors.GetName', realm: ['Shared'],
    signature: 'string Talksmith.Actors.GetName(Entity actor)',
    description: [T('Читает сетевое имя Actor.', 'Reads the Actor networked name.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.')], returns: [R('string', 'Имя или пустая строка для недопустимой сущности.', 'Name or an empty string for an invalid entity.')],
    example: `local name = Talksmith.Actors.GetName(actor)
print(name)`, source: utilSource,
  },
  {
    id: 'actors.get-subtitle', group: 'actors', slug: 'get-subtitle', name: 'Talksmith.Actors.GetSubtitle', realm: ['Shared'],
    signature: 'string Talksmith.Actors.GetSubtitle(Entity actor)',
    description: [T('Читает сетевое описание Actor.', 'Reads the Actor networked subtitle.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.')], returns: [R('string', 'Описание или пустая строка.', 'Subtitle or an empty string.')],
    example: `print(Talksmith.Actors.GetSubtitle(actor))`, source: utilSource,
  },
  {
    id: 'actors.get-dialogue', group: 'actors', slug: 'get-dialogue', name: 'Talksmith.Actors.GetDialogue', realm: ['Shared'],
    signature: 'string Talksmith.Actors.GetDialogue(Entity actor)',
    description: [T('Возвращает ID диалога, связанного с Actor.', 'Returns the dialogue ID assigned to an Actor.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.')], returns: [R('string', 'ID диалога или пустая строка.', 'Dialogue ID or an empty string.')],
    example: `local dialogueID = Talksmith.Actors.GetDialogue(actor)
local document = Talksmith.Dialogues.Get(dialogueID)`, source: utilSource,
  },
  {
    id: 'actors.get-name-offset', group: 'actors', slug: 'get-name-offset', name: 'Talksmith.Actors.GetNameOffset', realm: ['Shared'],
    signature: 'number Talksmith.Actors.GetNameOffset(Entity actor)',
    description: [T('Читает сетевую высоту текста над Actor.', 'Reads the networked overhead text offset.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.')], returns: [R('number', 'Высота в игровых единицах. Для недопустимой сущности: 82.', 'Height in game units. Invalid entities return 82.')],
    example: `local offset = Talksmith.Actors.GetNameOffset(actor)
print(offset)`, source: utilSource,
  },
  {
    id: 'actors.get-theme', group: 'actors', slug: 'get-theme', name: 'Talksmith.Actors.GetTheme', realm: ['Shared'],
    signature: 'string Talksmith.Actors.GetTheme(Entity actor)',
    description: [T('Читает runtime-тему Actor.', 'Reads the Actor runtime theme.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.')], returns: [R('string', 'ID темы. Для недопустимой сущности: default.', 'Theme ID. Invalid entities return default.')],
    example: `if Talksmith.Actors.GetTheme(actor) == "panorama" then
    print("Panorama runtime")
end`, source: utilSource,
  },
  {
    id: 'actors.create', group: 'actors', slug: 'create', name: 'Talksmith.Actors.Create', realm: ['Server'],
    signature: 'Entity?, string? Talksmith.Actors.Create(table data)',
    description: [T('Создаёт Actor из серверного Lua-кода без записи в сохранённый layout карты.', 'Creates an Actor from server Lua without writing it to the saved map layout.'), T('map может быть именем карты, списком или строкой *.', 'map can be a map name, a list, or the string *.')],
    params: [P('data', 'table', true, 'Поля: dialogue, pos, необязательные ang, map, model, name, subtitle и code_key.', 'Fields: dialogue, pos, and optional ang, map, model, name, subtitle, and code_key.')],
    returns: [R('Entity?', 'Созданный Actor или nil.', 'Created Actor or nil.'), R('string?', 'wrong_map, invalid_spawn или actor_limit.', 'wrong_map, invalid_spawn, or actor_limit.')],
    failures: [T('wrong_map: текущая карта не соответствует data.map.', 'wrong_map: current map does not match data.map.'), T('invalid_spawn: диалог, позиция или модель недопустимы.', 'invalid_spawn: dialogue, position, or model is invalid.'), T('actor_limit: достигнут max_actors.', 'actor_limit: max_actors has been reached.')],
    notes: [T('Talksmith Dialogue поддерживает один Actor на один dialogue ID. Новый Actor заменяет предыдущий.', 'Talksmith Dialogue keeps one Actor per dialogue ID. A new Actor replaces the previous one.'), T('Перегрузка Create(Player player, table data) используется permission-checked путём Studio: требует talksmith.actors.manage, может взять позицию из eye trace и возвращает Actor или nil без reason.', 'The Create(Player player, table data) overload is used by the permission-checked Studio path: it requires talksmith.actors.manage, may use the eye-trace position, and returns an Actor or nil without a reason.')],
    example: `local actor, reason = Talksmith.Actors.Create({
    code_key = "city_medic",
    dialogue = "medic_intro",
    map = {"rp_downtown_v4c_v2"},
    pos = Vector(124, -640, 16),
    ang = Angle(0, 90, 0),
})`, source: actorSource,
  },
  {
    id: 'actors.update', group: 'actors', slug: 'update', name: 'Talksmith.Actors.Update', realm: ['Server'],
    signature: 'boolean Talksmith.Actors.Update(Entity actor, table data)',
    description: [T('Обновляет диалог, имя, описание, позицию и угол существующего Actor.', 'Updates the dialogue, name, subtitle, position, and angle of an existing Actor.')],
    params: [P('actor', 'Entity', true, 'Существующий Talksmith Dialogue Actor.', 'Existing Talksmith Dialogue Actor.'), P('data', 'table', true, 'Изменяемые поля. Отсутствующие поля сохраняют прежнее значение.', 'Fields to change. Missing fields keep their current values.')],
    returns: [R('boolean', 'true при успешном обновлении.', 'true on a successful update.')],
    failures: [T('false: actor невалиден, data не таблица или новый dialogue не найден.', 'false: invalid actor, non-table data, or missing replacement dialogue.')],
    example: `Talksmith.Actors.Update(actor, {
    subtitle = "Night shift",
    pos = Vector(256, -512, 16),
})`, source: actorSource,
  },
  {
    id: 'actors.set-dialogue', group: 'actors', slug: 'set-dialogue', name: 'Talksmith.Actors.SetDialogue', realm: ['Server'],
    signature: 'boolean Talksmith.Actors.SetDialogue(Entity actor, string dialogueID)',
    description: [T('Назначает Actor опубликованный диалог и применяет имя, описание, idle-настройки и внешний вид. Модель документа применяется только при отсутствии ModelOverride у Actor.', 'Assigns a published dialogue and applies its name, subtitle, idle settings, and appearance. The document model is applied only when the Actor has no ModelOverride.')],
    params: [P('actor', 'Entity', true, 'Talksmith Dialogue Actor.', 'Talksmith Dialogue Actor.'), P('dialogueID', 'string', true, 'ID опубликованного диалога.', 'Published dialogue ID.')],
    returns: [R('boolean', 'true, если Actor и диалог валидны.', 'true when both Actor and dialogue are valid.')],
    example: `if not Talksmith.Actors.SetDialogue(actor, "medic_intro") then
    print("Dialogue was not assigned")
end`, source: actorSource,
  },
  {
    id: 'actors.remove', group: 'actors', slug: 'remove', name: 'Talksmith.Actors.Remove', realm: ['Server'],
    signature: 'boolean Talksmith.Actors.Remove(Entity actor)',
    description: [T('Удаляет существующий Talksmith Dialogue Actor.', 'Removes an existing Talksmith Dialogue Actor.')],
    params: [P('actor', 'Entity', true, 'Удаляемый Actor.', 'Actor to remove.')], returns: [R('boolean', 'true, если сущность была Talksmith Dialogue Actor.', 'true when the entity was a Talksmith Dialogue Actor.')],
    example: `Talksmith.Actors.Remove(actor)`, source: actorSource,
  },
  {
    id: 'actions.register', group: 'actions', slug: 'register', name: 'Talksmith.Actions.Register', realm: ['Shared'],
    signature: 'boolean Talksmith.Actions.Register(string id, table definition)',
    description: [T('Регистрирует доверенное действие для использования в документах диалогов.', 'Registers a trusted action for use in dialogue documents.')],
    params: [P('id', 'string', true, 'Namespaced ID, например myaddon.reward.', 'Namespaced ID such as myaddon.reward.'), P('definition', 'table', true, 'name, description, params, run и классификация safe, permission или dangerous.', 'name, description, params, run, and safe, permission, or dangerous classification.')],
    returns: [R('boolean', 'true, если определение принято.', 'true when the definition is accepted.')],
    failures: [T('false: ID или run недопустимы, либо другой файл уже владеет этим ID.', 'false: invalid ID or run callback, or another source already owns the ID.')],
    notes: [T('Действие без safe, dangerous и permission автоматически считается dangerous.', 'An action without safe, dangerous, or permission is automatically classified as dangerous.')],
    example: `Talksmith.Actions.Register("myaddon.notify", {
    name = "Show notification",
    safe = true,
    params = {text = {type = "string", required = true, max = 128}},
    run = function(context, params)
        context.player:ChatPrint(params.text)
        return true
    end,
})`, source: registrySource,
  },
  {
    id: 'actions.get', group: 'actions', slug: 'get', name: 'Talksmith.Actions.Get', realm: ['Shared'],
    signature: 'table? Talksmith.Actions.Get(string id)',
    description: [T('Возвращает серверное определение действия или клиентскую запись editor catalog.', 'Returns a server action definition or a client editor catalog entry.')],
    params: [P('id', 'string', true, 'Полный ID действия.', 'Full action ID.')], returns: [R('table?', 'Определение или nil.', 'Definition or nil.')],
    example: `local action = Talksmith.Actions.Get("core.set_flag")
print(action and action.name)`, source: registrySource,
  },
  {
    id: 'actions.execute', group: 'actions', slug: 'execute', name: 'Talksmith.Actions.Execute', realm: ['Shared'],
    signature: 'boolean, any Talksmith.Actions.Execute(string id, table? context, table? params)',
    description: [T('Находит действие, дополняет отсутствующие параметры их default, валидирует и безопасно вызывает run с отдельной таблицей resolved params.', 'Resolves an action, fills absent parameters from their defaults, validates, and safely invokes run with a separate resolved params table.')],
    params: [P('id', 'string', true, 'Полный ID действия.', 'Full action ID.'), P('context', 'table', false, 'Контекст player, actor, session и scope.', 'Context containing player, actor, session, and scope.'), P('params', 'table', false, 'Скалярные значения по схеме определения.', 'Scalar values matching the definition schema.')],
    returns: [R('boolean', 'true, если callback вызван и не вернул false.', 'true when the callback ran and did not return false.'), R('any', 'Результат callback или причина.', 'Callback result or reason.')],
    failures: [T('unknown_action: ID не зарегистрирован.', 'unknown_action: ID is not registered.'), T('Ошибка ValidateParams возвращается вторым значением.', 'ValidateParams errors are returned as the second value.')],
    notes: [T('Runtime использует более строгий sequence executor с preflight, cost, permissions и журналом. Не заменяйте его прямым Execute для игровых наград.', 'Runtime uses a stricter sequence executor with preflight, cost, permissions, and journaling. Do not replace it with direct Execute for gameplay rewards.')],
    example: `local ok, result = Talksmith.Actions.Execute(
    "core.play_sound",
    {player = player},
    {sound = "buttons/button14.wav"}
)`, source: registrySource,
  },
  {
    id: 'conditions.register', group: 'conditions', slug: 'register', name: 'Talksmith.Conditions.Register', realm: ['Shared'],
    signature: 'boolean Talksmith.Conditions.Register(string id, table definition)',
    description: [T('Регистрирует доверенную read-only проверку для вариантов ответа.', 'Registers a trusted read-only check for dialogue options.')],
    params: [P('id', 'string', true, 'Namespaced ID условия.', 'Namespaced condition ID.'), P('definition', 'table', true, 'name, description, params и функция run.', 'name, description, params, and run callback.')],
    returns: [R('boolean', 'true, если определение принято.', 'true when the definition is accepted.')],
    notes: [T('Условие не должно изменять состояние игрока или сервера.', 'A condition must not mutate player or server state.'), T('Необязательное поле excludes: список полных ID условий, которые не бывают верны одновременно с этим при тех же параметрах. Укажите его в обоих условиях. Studio предупредит автора о такой паре.', 'The optional excludes field lists full IDs of conditions that are never true together with this one for the same parameters. Set it in both conditions. Studio warns the author about such a pair.')],
    example: `Talksmith.Conditions.Register("myaddon.is_ready", {
    name = "Player is ready",
    params = {},
    run = function(context)
        return context.player:GetNWBool("Ready")
    end,
})`, source: registrySource,
  },
  {
    id: 'conditions.get', group: 'conditions', slug: 'get', name: 'Talksmith.Conditions.Get', realm: ['Shared'],
    signature: 'table? Talksmith.Conditions.Get(string id)',
    description: [T('Возвращает серверное определение условия или клиентскую запись editor catalog.', 'Returns a server condition definition or a client editor catalog entry.')],
    params: [P('id', 'string', true, 'Полный ID условия.', 'Full condition ID.')], returns: [R('table?', 'Определение или nil.', 'Definition or nil.')],
    example: `local condition = Talksmith.Conditions.Get("core.is_admin")
print(condition and condition.name)`, source: registrySource,
  },
  {
    id: 'conditions.evaluate', group: 'conditions', slug: 'evaluate', name: 'Talksmith.Conditions.Evaluate', realm: ['Shared'],
    signature: 'boolean, any Talksmith.Conditions.Evaluate(string id, table? context, table? params)',
    description: [T('Дополняет отсутствующие параметры их default, валидирует и безопасно вызывает run условия с отдельной таблицей resolved params.', 'Fills absent parameters from their defaults, validates, and safely invokes the condition run callback with a separate resolved params table.')],
    params: [P('id', 'string', true, 'Полный ID условия.', 'Full condition ID.'), P('context', 'table', false, 'Текущий runtime-контекст.', 'Current runtime context.'), P('params', 'table', false, 'Параметры по схеме.', 'Schema-compliant parameters.')],
    returns: [R('boolean', 'Нормализованный логический результат.', 'Normalized boolean result.'), R('any', 'Исходный результат или причина.', 'Raw result or reason.')],
    failures: [T('unknown_condition: ID не зарегистрирован.', 'unknown_condition: ID is not registered.')],
    example: `local allowed = Talksmith.Conditions.Evaluate(
    "core.has_weapon",
    {player = player},
    {class = "weapon_crowbar"}
)`, source: registrySource,
  },
  {
    id: 'validation.resolve-params', group: 'validation', slug: 'resolve-params', name: 'Talksmith.Validation.ResolveParams', realm: ['Shared'],
    signature: 'table Talksmith.Validation.ResolveParams(table? schema, table? values)',
    description: [T('Копирует values и добавляет rule.default только для отсутствующих ключей. Studio использует это при создании действия или условия.', 'Copies values and adds rule.default only for missing keys. Studio uses this when creating an action or condition.')],
    params: [P('schema', 'table', false, 'Таблица правил параметров; nil означает отсутствие правил.', 'Parameter rules table; nil means no rules.'), P('values', 'table', false, 'Исходные параметры; nil означает пустую таблицу.', 'Source parameters; nil means an empty table.')],
    returns: [R('table', 'Отдельная таблица с дополненными значениями.', 'A separate table with defaults filled in.')],
    notes: [T('Не выполняет валидацию и не удаляет неизвестные ключи. До вызова игрового callback используйте ValidateParams и его третий результат. Исходные values и defaults не изменяются.', 'Does not validate or remove unknown keys. Before calling a gameplay callback, use ValidateParams and its third result. Source values and defaults are not mutated.')],
    example: `local rules = {enabled = {type = "boolean", default = false}}
local values = Talksmith.Validation.ResolveParams(rules, {})
print(values.enabled) -- false`, source: registrySource,
  },
  {
    id: 'validation.validate-params', group: 'validation', slug: 'validate-params', name: 'Talksmith.Validation.ValidateParams', realm: ['Shared'],
    signature: 'boolean, string?, table? Talksmith.Validation.ValidateParams(table? schema, table? values)',
    description: [T('Валидирует скалярные параметры по декларативной схеме.', 'Validates scalar values against a declarative parameter schema.'), T('Поддерживаются boolean, конечные number и string. Неизвестные поля и таблицы отклоняются.', 'Supported values are boolean, finite number, and string. Unknown fields and tables are rejected.')],
    params: [P('schema', 'table', false, 'Правила type, required, default, min, max, integer и options. picker — подсказка интерфейсу, не проверка безопасности.', 'Rules using type, required, default, min, max, integer, and options. picker is an interface hint, not a security check.'), P('values', 'table', false, 'Проверяемые параметры. Исходная таблица не изменяется.', 'Parameter values to validate. The source table is not mutated.')],
    returns: [R('boolean', 'true при полном соответствии после дополнения defaults.', 'true on a complete match after defaults are applied.'), R('string?', 'Причина первого нарушения; nil при успехе.', 'Reason for the first violation; nil on success.'), R('table?', 'Проверенная отдельная таблица resolved params при успехе; nil при ошибке.', 'A validated separate resolved params table on success; nil on failure.')],
    notes: [T('default проверяется по тем же типу, границам и options, что заданное значение. required проверяется после defaults. Явные false, 0 и пустые строки не заменяются.', 'default is checked against the same type, bounds, and options as a supplied value. required is checked after defaults. Explicit false, 0, and empty strings are not replaced.'), T('Runtime использует resolved params для условий, preflight, стоимости и run. Сохранённые params и ключи журнала наград остаются неизменными.', 'Runtime uses resolved params for conditions, preflight, cost, and run. Saved params and reward journal keys remain unchanged.'), T('Для string правило max измеряет длину в байтах. Для пользовательского Unicode-текста применяйте отдельные UTF-8-aware ограничения.', 'For strings, the max rule measures byte length. Use separate UTF-8-aware limits for user-facing Unicode text.')],
    example: `local schema = {
    amount = {type = "number", required = true, integer = true, min = 1, max = 64},
    enabled = {type = "boolean", required = true, default = false},
}

local ok, reason, resolved = Talksmith.Validation.ValidateParams(schema, {amount = 5})
if ok then print(resolved.enabled) end -- false`, source: registrySource,
  },
  {
    id: 'integrations.register', group: 'integrations', slug: 'register', name: 'Talksmith.API.Integrations.Register', realm: ['Shared'],
    signature: 'boolean Talksmith.API.Integrations.Register(string id, table manifest)',
    description: [T('Регистрирует манифест интеграции отдельно от её доступности.', 'Registers an integration manifest independently from its availability.')],
    params: [P('id', 'string', true, 'Стабильный внутренний ID.', 'Stable internal ID.'), P('manifest', 'table', true, 'name, version, category, capabilities, automatic, priority и detect.', 'name, version, category, capabilities, automatic, priority, and detect.')],
    returns: [R('boolean', 'true, если манифест зарегистрирован.', 'true when the manifest is registered.')],
    failures: [T('false: ID или manifest недопустимы, либо ID уже принадлежит другому файлу.', 'false: invalid ID or manifest, or the ID belongs to another source file.')],
    example: `Talksmith.API.Integrations.Register("myreputation", {
    name = "My Reputation",
    version = "1.0",
    category = "progression",
    capabilities = {"reputation"},
    automatic = false,
    detect = function()
        return istable(MyReputation) and isfunction(MyReputation.Get)
    end,
})`, source: integrationSource,
  },
  {
    id: 'integrations.get', group: 'integrations', slug: 'get', name: 'Talksmith.Integrations.Get', realm: ['Shared'],
    signature: 'table? Talksmith.Integrations.Get(string id)',
    description: [T('Возвращает нормализованный манифест и текущий status интеграции.', 'Returns a normalized manifest and current integration status.')],
    params: [P('id', 'string', true, 'ID интеграции.', 'Integration ID.')], returns: [R('table?', 'Манифест или nil.', 'Manifest or nil.')],
    example: `local integration = Talksmith.Integrations.Get("pointshop")
if integration then
    print(integration.name, integration.status)
end`, source: integrationSource,
  },
  {
    id: 'integrations.is-available', group: 'integrations', slug: 'is-available', name: 'Talksmith.Integrations.IsAvailable', realm: ['Shared'],
    signature: 'boolean Talksmith.Integrations.IsAvailable(string id)',
    description: [T('Проверяет, находится ли интеграция в status available.', 'Checks whether an integration has the available status.')],
    params: [P('id', 'string', true, 'ID интеграции.', 'Integration ID.')], returns: [R('boolean', 'true только для доступной интеграции.', 'true only for an available integration.')],
    example: `if Talksmith.Integrations.IsAvailable("stormfox2") then
    print("Weather data is available")
end`, source: integrationSource,
  },
  {
    id: 'integrations.enable', group: 'integrations', slug: 'enable', name: 'Talksmith.Integrations.Enable', realm: ['Server'],
    signature: 'boolean, string? Talksmith.Integrations.Enable(string id)',
    description: [T('Включает ручную интеграцию, обновляет её status и сохраняет настройку. Прямой API-вызов сам не отправляет новый editor catalog клиентам.', 'Enables a manual integration, refreshes its status, and saves the setting. The direct API call does not itself broadcast a new editor catalog to clients.')],
    params: [P('id', 'string', true, 'ID зарегистрированной интеграции.', 'Registered integration ID.')], returns: [R('boolean', 'Результат изменения.', 'Change result.'), R('string?', 'Причина отказа.', 'Failure reason.')],
    failures: [T('server_only: вызов выполнен не на сервере.', 'server_only: called outside the server realm.'), T('unknown_integration: ID не зарегистрирован.', 'unknown_integration: the ID is not registered.'), T('automatic_integration: automatic integration нельзя переключать вручную.', 'automatic_integration: an automatic integration cannot be toggled manually.'), T('save_failed: status или настройку не удалось сохранить.', 'save_failed: the status or setting could not be saved.')],
    notes: [T('Обычный администратор должен использовать настройки Studio. API предназначен для доверенного серверного Lua.', 'Administrators should normally use Studio settings. This API is for trusted server Lua.')],
    example: `local ok, reason = Talksmith.Integrations.Enable("myreputation")
print(ok, reason)`, source: integrationSource,
  },
  {
    id: 'integrations.disable', group: 'integrations', slug: 'disable', name: 'Talksmith.Integrations.Disable', realm: ['Server'],
    signature: 'boolean, string? Talksmith.Integrations.Disable(string id)',
    description: [T('Выключает ручную интеграцию, обновляет её status и сохраняет настройку. Прямой API-вызов сам не отправляет новый editor catalog клиентам.', 'Disables a manual integration, refreshes its status, and saves the setting. The direct API call does not itself broadcast a new editor catalog to clients.')],
    params: [P('id', 'string', true, 'ID интеграции.', 'Integration ID.')], returns: [R('boolean', 'Результат изменения.', 'Change result.'), R('string?', 'Причина отказа.', 'Failure reason.')],
    failures: [T('server_only: вызов выполнен не на сервере.', 'server_only: called outside the server realm.'), T('unknown_integration: ID не зарегистрирован.', 'unknown_integration: the ID is not registered.'), T('automatic_integration: automatic integration нельзя переключать вручную.', 'automatic_integration: an automatic integration cannot be toggled manually.'), T('save_failed: status или настройку не удалось сохранить.', 'save_failed: the status or setting could not be saved.')],
    example: `Talksmith.Integrations.Disable("myreputation")`, source: integrationSource,
  },
  {
    id: 'integrations.register-action', group: 'integrations', slug: 'register-action', name: 'Talksmith.API.Integrations.RegisterAction', realm: ['Shared'],
    signature: 'boolean Talksmith.API.Integrations.RegisterAction(string integrationID, string localID, table definition)',
    description: [T('Регистрирует namespaced действие и автоматически блокирует его, пока интеграция недоступна.', 'Registers a namespaced action and automatically blocks it while the integration is unavailable.')],
    params: [P('integrationID', 'string', true, 'ID манифеста.', 'Manifest ID.'), P('localID', 'string', true, 'Локальная часть ID.', 'Local ID segment.'), P('definition', 'table', true, 'Определение действия с run, params и security classification.', 'Action definition with run, params, and security classification.')],
    returns: [R('boolean', 'Результат регистрации полного ID integrationID.localID.', 'Registration result for integrationID.localID.')],
    example: `Talksmith.API.Integrations.RegisterAction("myreputation", "add", {
    name = "Add reputation",
    permission = "talksmith.actions.progression",
    params = {amount = {type = "number", required = true, min = 1, max = 64}},
    run = function(context, params)
        return MyReputation.Add(context.player, params.amount) ~= false
    end,
})`, source: integrationSource,
  },
  {
    id: 'integrations.register-condition', group: 'integrations', slug: 'register-condition', name: 'Talksmith.API.Integrations.RegisterCondition', realm: ['Shared'],
    signature: 'boolean Talksmith.API.Integrations.RegisterCondition(string integrationID, string localID, table definition)',
    description: [T('Регистрирует namespaced условие, доступное только при status available.', 'Registers a namespaced condition that runs only while status is available.')],
    params: [P('integrationID', 'string', true, 'ID манифеста.', 'Manifest ID.'), P('localID', 'string', true, 'Локальная часть ID.', 'Local ID segment.'), P('definition', 'table', true, 'Read-only определение с params и run.', 'Read-only definition with params and run.')],
    returns: [R('boolean', 'Результат регистрации.', 'Registration result.')],
    notes: [T('Необязательное поле excludes: список полных ID условий, которые не бывают верны одновременно с этим при тех же параметрах. Укажите его в обоих условиях.', 'The optional excludes field lists full IDs of conditions that are never true together with this one for the same parameters. Set it in both conditions.')],
    example: `Talksmith.API.Integrations.RegisterCondition("myreputation", "at_least", {
    name = "Reputation at least",
    params = {amount = {type = "number", required = true, min = 0}},
    run = function(context, params)
        return MyReputation.Get(context.player) >= params.amount
    end,
})`, source: integrationSource,
  },
  {
    id: 'integrations.register-variable', group: 'integrations', slug: 'register-variable', name: 'Talksmith.API.Integrations.RegisterVariable', realm: ['Shared'],
    signature: 'boolean Talksmith.API.Integrations.RegisterVariable(string id, table definition)',
    description: [T('Регистрирует read-only переменную для синтаксиса {id} и {id:argument}.', 'Registers a read-only variable for {id} and {id:argument} syntax.')],
    params: [P('id', 'string', true, 'Полный namespaced ID переменной.', 'Full namespaced variable ID.'), P('definition', 'table', true, 'name, optional integration и resolve(context, argument).', 'name, optional integration, and resolve(context, argument).')],
    returns: [R('boolean', 'true, если variable зарегистрирована.', 'true when the variable is registered.')],
    notes: [T('Resolver не должен изменять состояние. Ошибки и nil превращаются в пустую строку.', 'Resolvers must not mutate state. Errors and nil become an empty string.')],
    example: `Talksmith.API.Integrations.RegisterVariable("myreputation.value", {
    integration = "myreputation",
    name = "Current reputation",
    resolve = function(context)
        return MyReputation.Get(context.player) or 0
    end,
})`, source: integrationSource,
  },
  {
    id: 'integrations.resolve-variables', group: 'integrations', slug: 'resolve-variables', name: 'Talksmith.Integrations.ResolveVariables', realm: ['Shared'],
    signature: 'string Talksmith.Integrations.ResolveVariables(string text, table? context)',
    description: [T('Заменяет зарегистрированные placeholders актуальными значениями.', 'Replaces registered placeholders with current values.')],
    params: [P('text', 'string', true, 'Текст с {id} или {id:argument}.', 'Text containing {id} or {id:argument}.'), P('context', 'table', false, 'Текущий player, actor и session context.', 'Current player, actor, and session context.')],
    returns: [R('string', 'Текст, где результат каждого resolver ограничен 512 Unicode-символами.', 'Text where each resolver result is limited to 512 Unicode characters.')],
    notes: [T('Неизвестная или недоступная переменная остаётся видимым placeholder. Ошибка resolver даёт пустую строку.', 'Unknown or unavailable variables remain visible placeholders. Resolver errors produce an empty string.')],
    example: `local text = Talksmith.Integrations.ResolveVariables(
    "Reputation: {myreputation.value}",
    {player = player, actor = actor}
)`, source: integrationSource,
  },
  {
    id: 'providers.register', group: 'providers', slug: 'register', name: 'Talksmith.API.Integrations.RegisterProvider', realm: ['Shared'],
    signature: 'boolean Talksmith.API.Integrations.RegisterProvider(string kind, string id, table definition)',
    description: [T('Регистрирует реализацию универсального provider-контракта.', 'Registers an implementation of a generic provider contract.')],
    params: [P('kind', 'string', true, 'Безопасный ID типа provider. Встроенные типы: inventory, currency, progression, character, world и permissions.', 'Safe provider-kind ID. Bundled kinds are inventory, currency, progression, character, world, and permissions.'), P('id', 'string', true, 'Стабильный ID backend.', 'Stable backend ID.'), P('definition', 'table', true, 'name, optional integration и методы контракта.', 'name, optional integration, and contract methods.')],
    returns: [R('boolean', 'true при успешной регистрации.', 'true on successful registration.')],
    example: `Talksmith.API.Integrations.RegisterProvider("currency", "mywallet", {
    name = "My Wallet",
    integration = "mywallet",
    get_amount = function(self, player) return MyWallet.Get(player) end,
    add = function(self, player, amount) return MyWallet.Add(player, amount) end,
    take = function(self, player, amount) return MyWallet.Take(player, amount) end,
})`, source: integrationSource,
  },
  {
    id: 'providers.get', group: 'providers', slug: 'get', name: 'Talksmith.Providers.Get', realm: ['Shared'],
    signature: 'table? Talksmith.Providers.Get(string kind, string? id, string? method)',
    description: [T('Выбирает доступный provider указанного типа.', 'Selects an available provider of the requested kind.'), T('auto возвращает provider только при одном подходящем кандидате.', 'auto resolves only when exactly one candidate matches.')],
    params: [P('kind', 'string', true, 'Тип provider.', 'Provider kind.'), P('id', 'string', false, 'Явный ID, auto или пустая строка.', 'Explicit ID, auto, or empty string.', {defaultValue: 'auto'}), P('method', 'string', false, 'Если задан, provider обязан реализовать этот метод.', 'When supplied, the provider must implement this method.')],
    returns: [R('table?', 'Единственный подходящий provider или nil.', 'Single matching provider or nil.')],
    notes: [T('priority не разрешает неоднозначность и не выбирает победителя.', 'priority does not resolve ambiguity or choose a winner.')],
    example: `local provider = Talksmith.Providers.Get("inventory", "auto", "give_item")
if provider then
    provider:give_item(player, "item_healthkit", 1)
end`, source: integrationSource,
  },
  {
    id: 'providers.has-available', group: 'providers', slug: 'has-available', name: 'Talksmith.Providers.HasAvailable', realm: ['Shared'],
    signature: 'boolean Talksmith.Providers.HasAvailable(string kind, string? method)',
    description: [T('Проверяет наличие хотя бы одного доступного provider.', 'Checks whether at least one provider is available.')],
    params: [P('kind', 'string', true, 'Тип provider.', 'Provider kind.'), P('method', 'string', false, 'Необязательный обязательный метод.', 'Optional required method.')], returns: [R('boolean', 'true, если найден кандидат.', 'true when a candidate exists.')],
    example: `if Talksmith.Providers.HasAvailable("inventory", "open") then
    print("An inventory can be opened")
end`, source: integrationSource,
  },
  {
    id: 'providers.get-active', group: 'providers', slug: 'get-active', name: 'Talksmith.Providers.GetActive', realm: ['Shared'],
    signature: 'table? Talksmith.Providers.GetActive(string kind, string? method)',
    description: [T('Короткая форма Get(kind, auto, method).', 'Shortcut for Get(kind, auto, method).')],
    params: [P('kind', 'string', true, 'Тип provider.', 'Provider kind.'), P('method', 'string', false, 'Требуемый метод.', 'Required method.')], returns: [R('table?', 'Единственный доступный provider или nil.', 'Single available provider or nil.')],
    example: `local currency = Talksmith.Providers.GetActive("currency", "get_amount")`, source: integrationSource,
  },
  {
    id: 'providers.is-available', group: 'providers', slug: 'is-available', name: 'Talksmith.Providers.IsAvailable', realm: ['Shared'],
    signature: 'boolean Talksmith.Providers.IsAvailable(string kind, string id, string? method)',
    description: [T('Проверяет конкретный provider и необязательный метод.', 'Checks a specific provider and optional method.')],
    params: [P('kind', 'string', true, 'Тип provider.', 'Provider kind.'), P('id', 'string', true, 'ID provider.', 'Provider ID.'), P('method', 'string', false, 'Требуемый метод.', 'Required method.')], returns: [R('boolean', 'true, если Get вернул provider.', 'true when Get resolves a provider.')],
    example: `local ready = Talksmith.Providers.IsAvailable("inventory", "finventory", "give_item")`, source: integrationSource,
  },
  {
    id: 'providers.count-available', group: 'providers', slug: 'count-available', name: 'Talksmith.Providers.CountAvailable', realm: ['Shared'],
    signature: 'number Talksmith.Providers.CountAvailable(string kind, string? method)',
    description: [T('Считает доступные providers на сервере или в клиентском editor catalog.', 'Counts available providers on the server or in the client editor catalog.')],
    params: [P('kind', 'string', true, 'Тип provider.', 'Provider kind.'), P('method', 'string', false, 'Фильтр по методу.', 'Method filter.')], returns: [R('number', 'Количество подходящих providers.', 'Number of matching providers.')],
    example: `local inventories = Talksmith.Providers.CountAvailable("inventory", "give_item")
print(inventories)`, source: integrationSource,
  },
  {
    id: 'utils.safe-id', group: 'utils', slug: 'safe-id', name: 'Talksmith.Utils.SafeID', realm: ['Shared'],
    signature: 'string? Talksmith.Utils.SafeID(string value)',
    description: [T('Нормализует простой ID и отклоняет недопустимые символы или длину.', 'Normalizes a simple ID and rejects invalid characters or length.')],
    params: [P('value', 'string', true, 'Строка для нормализации. Значение другого типа возвращает nil.', 'String to normalize. A non-string value returns nil.')], returns: [R('string?', 'Безопасный ID или nil.', 'Safe ID or nil.')],
    example: `local id = Talksmith.Utils.SafeID("City_Medic")
print(id)`, source: utilSource,
  },
  {
    id: 'utils.safe-ref-id', group: 'utils', slug: 'safe-ref-id', name: 'Talksmith.Utils.SafeRefID', realm: ['Shared'],
    signature: 'string? Talksmith.Utils.SafeRefID(string value)',
    description: [T('Проверяет namespaced reference ID с точками, например inventory.give_item.', 'Validates a namespaced reference ID with dots, such as inventory.give_item.')],
    params: [P('value', 'string', true, 'Проверяемая строка. Значение другого типа возвращает nil.', 'String to validate. A non-string value returns nil.')], returns: [R('string?', 'Безопасный reference ID или nil.', 'Safe reference ID or nil.')],
    example: `local actionID = Talksmith.Utils.SafeRefID("inventory.give_item")`, source: utilSource,
  },
  {
    id: 'utils.clamp-string', group: 'utils', slug: 'clamp-string', name: 'Talksmith.Utils.ClampString', realm: ['Shared'],
    signature: 'string Talksmith.Utils.ClampString(string value, number maximum)',
    description: [T('Безопасно ограничивает строку по количеству UTF-8 символов. Для значения другого типа возвращает пустую строку.', 'Safely limits a string by its number of UTF-8 characters. Returns an empty string for a non-string value.')],
    params: [P('value', 'string', true, 'Исходная строка.', 'Input string.'), P('maximum', 'number', true, 'Максимальное количество Unicode-символов.', 'Maximum number of Unicode characters.')], returns: [R('string', 'Целая UTF-8 строка без разрезанной многобайтовой последовательности.', 'Valid UTF-8 without a split multibyte sequence.')],
    example: `local label = Talksmith.Utils.ClampString("Привет 👋", 8)
print(label)`, source: utilSource,
  },
  {
    id: 'utils.map-matches', group: 'utils', slug: 'map-matches', name: 'Talksmith.Utils.MapMatches', realm: ['Shared'],
    signature: 'boolean Talksmith.Utils.MapMatches(string|table? filter, string? currentMap)',
    description: [T('Проверяет карту по строке, списку или wildcard *.', 'Matches a map against a string, list, or * wildcard.')],
    params: [P('filter', 'string|table', false, 'nil, *, имя карты или массив имён.', 'nil, *, a map name, or an array of names.'), P('currentMap', 'string', false, 'Проверяемая карта. По умолчанию game.GetMap().', 'Map to test. Defaults to game.GetMap().')], returns: [R('boolean', 'Результат сопоставления.', 'Match result.')],
    example: `local allowed = Talksmith.Utils.MapMatches({
    "rp_downtown_v4c_v2",
    "rp_evocity_v33x",
})`, source: apiSource,
  },
];

export function getApiEntry(id) {
  return apiCatalog.find((entry) => entry.id === id);
}
