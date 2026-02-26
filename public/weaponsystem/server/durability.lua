--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           SERVER: SISTEMA DE DURABILIDADE                  ║
    ║           Gerencia desgaste e emperramento de armas         ║
    ╚══════════════════════════════════════════════════════════════╝
]]

-- Armazenamento de durabilidade por jogador
local PlayerWeaponDurability = {}

-- ============================================================
-- INICIALIZAR
-- ============================================================
AddEventHandler('playerConnecting', function()
    local source = source
    PlayerWeaponDurability[source] = {}
end)

AddEventHandler('playerDropped', function()
    local source = source
    -- Salvar antes de remover (integrar com DB)
    -- SavePlayerDurability(source, PlayerWeaponDurability[source])
    PlayerWeaponDurability[source] = nil
end)

-- ============================================================
-- OBTER DURABILIDADE DE UMA ARMA
-- ============================================================
function GetWeaponDurability(playerId, weaponName)
    if not PlayerWeaponDurability[playerId] then
        PlayerWeaponDurability[playerId] = {}
    end
    
    if not PlayerWeaponDurability[playerId][weaponName] then
        local weaponCfg = Config.Weapons[weaponName]
        if weaponCfg and weaponCfg.durability then
            PlayerWeaponDurability[playerId][weaponName] = weaponCfg.durability.maxDurability
        else
            return 100.0
        end
    end
    
    return PlayerWeaponDurability[playerId][weaponName]
end

-- ============================================================
-- EVENTO: Processar disparo (reduzir durabilidade)
-- ============================================================
RegisterNetEvent('weaponsystem:weaponFired')
AddEventHandler('weaponsystem:weaponFired', function(weaponName)
    local source = source
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg or not weaponCfg.durability then return end
    
    local profileMult = GetProfileMultiplier("durabilityLoss")
    local currentDur = GetWeaponDurability(source, weaponName)
    
    -- Reduzir durabilidade
    local loss = weaponCfg.durability.lossPerShot * profileMult
    currentDur = math.max(0, currentDur - loss)
    PlayerWeaponDurability[source][weaponName] = currentDur
    
    -- Verificar emperramento
    if currentDur < weaponCfg.durability.jamThreshold then
        local jamChance = CalculateJamChance(weaponCfg.durability, currentDur)
        jamChance = jamChance * GetProfileMultiplier("jamChance")
        
        if math.random() < jamChance then
            -- ARMA EMPERROU!
            TriggerClientEvent('weaponsystem:weaponJammed', source)
            TriggerEvent('weaponsystem:logEvent', source, 'weapon_jam', {
                weapon = weaponName,
                durability = currentDur,
                chance = jamChance,
            })
        end
    end
    
    -- Atualizar client com durabilidade
    TriggerClientEvent('weaponsystem:durabilityUpdate', source, weaponName, currentDur)
end)

-- ============================================================
-- CALCULAR CHANCE DE EMPERRAMENTO
-- ============================================================
function CalculateJamChance(durCfg, currentDurability)
    if currentDurability >= durCfg.jamThreshold then
        return 0
    end
    
    -- Interpolação linear entre jamChanceBase e jamChanceMax
    local progress = 1.0 - (currentDurability / durCfg.jamThreshold)
    local chance = durCfg.jamChanceBase + (progress * (durCfg.jamChanceMax - durCfg.jamChanceBase))
    
    return chance
end

-- ============================================================
-- EVENTO: Reparar arma
-- ============================================================
RegisterNetEvent('weaponsystem:repairWeapon')
AddEventHandler('weaponsystem:repairWeapon', function(weaponName, repairType)
    local source = source
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return end
    
    local currentDur = GetWeaponDurability(source, weaponName)
    local maxDur = weaponCfg.durability.maxDurability
    
    if repairType == "cleaning_kit" then
        -- Kit de limpeza: reparo parcial
        local repairAmount = Config.Maintenance.cleaningKitRepair
        local cost = Config.Maintenance.cleaningKitPrice
        
        -- TODO: Verificar se jogador tem kit ou dinheiro
        currentDur = math.min(maxDur, currentDur + repairAmount)
        
        TriggerClientEvent('weaponsystem:notify', source, 
            string.format("Arma limpa! Durabilidade: %.1f%%", currentDur))
            
    elseif repairType == "full_repair" then
        -- Reparo completo no armeiro
        if not Config.Maintenance.fullRepairAvailable then
            TriggerClientEvent('weaponsystem:notify', source, "Reparo completo não disponível.")
            return
        end
        
        local repairNeeded = maxDur - currentDur
        local priceCfg = Config.WeaponPrices[weaponName]
        local cost = math.ceil(repairNeeded * (priceCfg and priceCfg.repairCostPerPoint or 20))
        
        -- TODO: Verificar dinheiro e cobrar
        currentDur = maxDur
        
        TriggerClientEvent('weaponsystem:notify', source, 
            string.format("Arma totalmente reparada! Custo: $%d", cost))
    end
    
    PlayerWeaponDurability[source][weaponName] = currentDur
    TriggerClientEvent('weaponsystem:durabilityUpdate', source, weaponName, currentDur)
    
    TriggerEvent('weaponsystem:logEvent', source, 'weapon_repair', {
        weapon = weaponName,
        type = repairType,
        newDurability = currentDur,
    })
end)

-- ============================================================
-- EVENTO: Destravar arma
-- ============================================================
RegisterNetEvent('weaponsystem:weaponUnJammed')
AddEventHandler('weaponsystem:weaponUnJammed', function()
    local source = source
    -- Log de destravar
    TriggerEvent('weaponsystem:logEvent', source, 'weapon_unjam', {})
end)

-- ============================================================
-- EXPORTAR
-- ============================================================
exports('GetWeaponDurability', function(playerId, weaponName)
    return GetWeaponDurability(playerId, weaponName)
end)

exports('SetWeaponDurability', function(playerId, weaponName, value)
    if not PlayerWeaponDurability[playerId] then
        PlayerWeaponDurability[playerId] = {}
    end
    PlayerWeaponDurability[playerId][weaponName] = value
end)
