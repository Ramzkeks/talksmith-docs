---
title: "Building an integration"
description: "Step-by-step construction of a safe Talksmith Dialogue adapter."
sidebar_position: 2
---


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
