---
title: "Custom economy"
description: "Connect your own money system."
sidebar_position: 3
---

DarkRP and Helix money works by itself, and so does nMoney2 in Sandbox. For another economy add these server hooks. They are asked first:

```lua
hook.Add("TalksmithQuests.GetMoney", "MyEconomy", function(ply)
    return ply:GetMyMoney()
end)

hook.Add("TalksmithQuests.GiveMoney", "MyEconomy", function(ply, amount, run)
    ply:AddMyMoney(amount)
    return true
end)

hook.Add("TalksmithQuests.TakeMoney", "MyEconomy", function(ply, amount, run)
    if ply:GetMyMoney() < amount then return false end
    ply:AddMyMoney(-amount)
    return true
end)
```

`GiveMoney` alone is enough for money rewards. Taking money and handing it over need all three.
