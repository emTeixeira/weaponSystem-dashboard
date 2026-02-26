--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           SERVER: ANTI-CHEAT                               ║
    ║           Validação server-side contra trapaças             ║
    ╚══════════════════════════════════════════════════════════════╝
]]

-- Rastreamento de disparos por jogador
local PlayerFireHistory = {}
local SuspiciousPlayers = {}

-- ============================================================
-- INICIALIZAR RASTREAMENTO
-- ============================================================
AddEventHandler('playerConnecting', function()
    local source = source
    PlayerFireHistory[source] = {
        lastShotTime = 0,
        shotCount = 0,
        violations = 0,
    }
end)

AddEventHandler('playerDropped', function()
    local source = source
    PlayerFireHistory[source] = nil
    SuspiciousPlayers[source] = nil
end)

-- ============================================================
-- VALIDAR CADÊNCIA DE TIRO
-- ============================================================
function ValidateFireRate(source, weaponName)
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return false end
    
    local history = PlayerFireHistory[source]
    if not history then return true end
    
    local currentTime = GetGameTimer()
    local timeDiff = currentTime - history.lastShotTime
    
    -- Tolerância de 20% para latência
    local minInterval = weaponCfg.fireRate * 0.8
    
    if timeDiff < minInterval and history.lastShotTime > 0 then
        history.violations = history.violations + 1
        
        -- Log de violação
        TriggerEvent('weaponsystem:logSuspicious', source, 'fire_rate_violation', {
            weapon = weaponName,
            expected = weaponCfg.fireRate,
            actual = timeDiff,
            violations = history.violations,
        })
        
        -- Ação após múltiplas violações
        if history.violations > 10 then
            HandleCheater(source, 'rapid_fire', history.violations)
            return false
        end
        
        return false
    end
    
    -- Reduzir violações ao longo do tempo (perdão gradual)
    if timeDiff > 5000 and history.violations > 0 then
        history.violations = math.max(0, history.violations - 1)
    end
    
    history.lastShotTime = currentTime
    history.shotCount = history.shotCount + 1
    
    return true
end

-- ============================================================
-- VALIDAR DANO APLICADO
-- ============================================================
function ValidateDamage(source, weaponName, reportedDamage, distance)
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return false end
    
    local caliberCfg = Config.Calibers[weaponCfg.caliber]
    if not caliberCfg then return false end
    
    -- Dano máximo possível (headshot + perfil hardcore)
    local maxPossibleDamage = (weaponCfg.damageOverride or caliberCfg.baseDamage) 
        * Config.ProfileMultipliers["hardcore"].damage
        * 4.0 -- headshot multiplier
    
    if reportedDamage > maxPossibleDamage * 1.1 then
        TriggerEvent('weaponsystem:logSuspicious', source, 'damage_too_high', {
            weapon = weaponName,
            reported = reportedDamage,
            maxPossible = maxPossibleDamage,
        })
        return false
    end
    
    return true
end

-- ============================================================
-- VALIDAR DISTÂNCIA
-- ============================================================
function ValidateDistance(source, targetId, reportedDistance)
    local sourcePed = GetPlayerPed(source)
    local targetPed = GetPlayerPed(targetId)
    
    if not sourcePed or not targetPed then return false end
    
    local sourceCoords = GetEntityCoords(sourcePed)
    local targetCoords = GetEntityCoords(targetPed)
    
    local actualDistance = #(sourceCoords - targetCoords)
    
    -- Tolerância de 15% para diferença de sync
    if math.abs(actualDistance - reportedDistance) > reportedDistance * 0.15 + 5.0 then
        TriggerEvent('weaponsystem:logSuspicious', source, 'distance_mismatch', {
            reported = reportedDistance,
            actual = actualDistance,
        })
        return false
    end
    
    return true
end

-- ============================================================
-- VALIDAR MUNIÇÃO (server-side)
-- ============================================================
function ValidateAmmo(source, weaponName)
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return false end
    
    local caliber = weaponCfg.caliber
    local ammo = exports['weaponsystem']:GetPlayerAmmo(source, caliber)
    
    if ammo <= 0 then
        TriggerEvent('weaponsystem:logSuspicious', source, 'no_ammo_shot', {
            weapon = weaponName,
            caliber = caliber,
        })
        return false
    end
    
    return true
end

-- ============================================================
-- HANDLER PARA CHEATERS
-- ============================================================
function HandleCheater(playerId, reason, violationCount)
    SuspiciousPlayers[playerId] = {
        reason = reason,
        violations = violationCount,
        timestamp = os.time(),
    }
    
    -- Log severo
    TriggerEvent('weaponsystem:logSuspicious', playerId, 'cheater_detected', {
        reason = reason,
        violations = violationCount,
    })
    
    -- Ações possíveis (configurar conforme servidor):
    -- 1. Notificar admins
    TriggerEvent('weaponsystem:notifyAdmins', 
        string.format("[ANTI-CHEAT] Jogador %s (ID: %d) detectado: %s (%d violações)",
            GetPlayerName(playerId), playerId, reason, violationCount))
    
    -- 2. Kick (descomentar se desejado)
    -- DropPlayer(playerId, "Atividade suspeita detectada pelo sistema anti-cheat.")
end

-- ============================================================
-- VALIDAÇÃO COMPLETA DE UM TIRO
-- ============================================================
function ValidateShot(source, targetId, weaponName, distance)
    -- 1. Validar cadência
    if not ValidateFireRate(source, weaponName) then
        return false
    end
    
    -- 2. Validar distância
    if not ValidateDistance(source, targetId, distance) then
        return false
    end
    
    -- 3. Validar munição
    if not ValidateAmmo(source, weaponName) then
        return false
    end
    
    return true
end

-- ============================================================
-- EXPORTAR
-- ============================================================
exports('IsSuspicious', function(playerId)
    return SuspiciousPlayers[playerId] ~= nil
end)

exports('GetViolations', function(playerId)
    if PlayerFireHistory[playerId] then
        return PlayerFireHistory[playerId].violations
    end
    return 0
end)
