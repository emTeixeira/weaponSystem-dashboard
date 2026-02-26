--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           SERVER: SISTEMA DE MUNIÇÃO                       ║
    ║           Gerencia munição separada por calibre              ║
    ╚══════════════════════════════════════════════════════════════╝
]]

-- Armazenamento de munição por jogador
local PlayerAmmo = {}

-- ============================================================
-- INICIALIZAR MUNIÇÃO DO JOGADOR
-- ============================================================
AddEventHandler('playerConnecting', function()
    local source = source
    PlayerAmmo[source] = {
        ["9mm"] = 0,
        [".45"] = 0,
        ["5.56"] = 0,
        ["7.62"] = 0,
        ["12gauge"] = 0,
    }
end)

AddEventHandler('playerDropped', function()
    local source = source
    -- Salvar munição antes de remover (integrar com DB)
    -- SavePlayerAmmo(source, PlayerAmmo[source])
    PlayerAmmo[source] = nil
end)

-- ============================================================
-- EVENTO: Consumir munição ao atirar
-- ============================================================
RegisterNetEvent('weaponsystem:consumeAmmo')
AddEventHandler('weaponsystem:consumeAmmo', function(weaponName, amount)
    local source = source
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return end
    
    local caliber = weaponCfg.caliber
    if not PlayerAmmo[source] then return end
    
    -- Validar se tem munição suficiente
    if PlayerAmmo[source][caliber] and PlayerAmmo[source][caliber] >= amount then
        PlayerAmmo[source][caliber] = PlayerAmmo[source][caliber] - amount
        
        -- Log de consumo
        TriggerEvent('weaponsystem:logAmmo', source, caliber, -amount, PlayerAmmo[source][caliber])
    else
        -- Sem munição - notificar client
        TriggerClientEvent('weaponsystem:noAmmo', source)
        
        -- Flag para anti-cheat
        TriggerEvent('weaponsystem:logSuspicious', source, 'shot_without_ammo', {
            weapon = weaponName,
            caliber = caliber,
            ammoHad = PlayerAmmo[source][caliber] or 0,
        })
    end
end)

-- ============================================================
-- EVENTO: Adicionar munição (compra/loot)
-- ============================================================
RegisterNetEvent('weaponsystem:addAmmo')
AddEventHandler('weaponsystem:addAmmo', function(caliber, amount)
    local source = source
    
    if not Config.Calibers[caliber] then return end
    if not PlayerAmmo[source] then
        PlayerAmmo[source] = {}
    end
    
    PlayerAmmo[source][caliber] = (PlayerAmmo[source][caliber] or 0) + amount
    
    -- Notificar client
    TriggerClientEvent('weaponsystem:ammoUpdated', source, caliber, PlayerAmmo[source][caliber])
    
    -- Log
    TriggerEvent('weaponsystem:logAmmo', source, caliber, amount, PlayerAmmo[source][caliber])
end)

-- ============================================================
-- EVENTO: Obter munição do jogador
-- ============================================================
RegisterNetEvent('weaponsystem:getAmmo')
AddEventHandler('weaponsystem:getAmmo', function()
    local source = source
    TriggerClientEvent('weaponsystem:receiveAmmo', source, PlayerAmmo[source] or {})
end)

-- ============================================================
-- EVENTO: Comprar munição
-- ============================================================
RegisterNetEvent('weaponsystem:buyAmmo')
AddEventHandler('weaponsystem:buyAmmo', function(caliber, boxes, isLegal)
    local source = source
    
    local ammoCfg = Config.AmmoPrices[caliber]
    if not ammoCfg then return end
    
    local pricePerUnit = isLegal and ammoCfg.legalPrice or ammoCfg.illegalPrice
    if not pricePerUnit then
        TriggerClientEvent('weaponsystem:notify', source, "Munição não disponível neste canal.")
        return
    end
    
    local totalAmount = boxes * ammoCfg.boxSize
    local totalPrice = totalAmount * pricePerUnit
    
    -- TODO: Integrar com sistema de dinheiro do servidor
    -- if not RemoveMoney(source, totalPrice) then
    --     TriggerClientEvent('weaponsystem:notify', source, "Dinheiro insuficiente.")
    --     return
    -- end
    
    -- Adicionar munição
    if not PlayerAmmo[source] then PlayerAmmo[source] = {} end
    PlayerAmmo[source][caliber] = (PlayerAmmo[source][caliber] or 0) + totalAmount
    
    TriggerClientEvent('weaponsystem:ammoUpdated', source, caliber, PlayerAmmo[source][caliber])
    TriggerClientEvent('weaponsystem:notify', source, 
        string.format("Comprou %dx %s ($%d)", totalAmount, Config.Calibers[caliber].name, totalPrice))
    
    TriggerEvent('weaponsystem:logPurchase', source, 'ammo', caliber, totalAmount, totalPrice, isLegal)
end)

-- ============================================================
-- EXPORTAR FUNÇÕES
-- ============================================================
exports('GetPlayerAmmo', function(playerId, caliber)
    if not PlayerAmmo[playerId] then return 0 end
    if caliber then
        return PlayerAmmo[playerId][caliber] or 0
    end
    return PlayerAmmo[playerId]
end)

exports('SetPlayerAmmo', function(playerId, caliber, amount)
    if not PlayerAmmo[playerId] then PlayerAmmo[playerId] = {} end
    PlayerAmmo[playerId][caliber] = amount
end)
