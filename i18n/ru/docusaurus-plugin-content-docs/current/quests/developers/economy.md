---
title: "Своя экономика"
description: "Как подключить свою систему денег."
sidebar_position: 3
---

Деньги DarkRP и Helix работают сами, в Sandbox — ещё и nMoney2. Для другой экономики добавьте серверные хуки, они проверяются первыми:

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

Для наград деньгами хватает одного `GiveMoney`. Чтобы забирать и передавать деньги, нужны все три.
