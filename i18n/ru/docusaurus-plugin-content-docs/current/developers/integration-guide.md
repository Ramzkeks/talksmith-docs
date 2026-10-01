---
title: "Создание интеграции"
description: "Пошаговое создание безопасного Talksmith Dialogue adapter."
sidebar_position: 2
---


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
