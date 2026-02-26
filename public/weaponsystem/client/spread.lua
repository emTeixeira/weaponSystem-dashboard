--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CLIENT: SISTEMA DE SPREAD (DISPERSÃO)            ║
    ║           Modifica precisão baseado em estado do jogador    ║
    ╚══════════════════════════════════════════════════════════════╝
]]

local currentSpread = 0.0
local shotsFired = 0

-- ============================================================
-- LOOP PRINCIPAL: Aplica dispersão
-- ============================================================
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        
        local ped = PlayerPedId()
        local weaponHash = GetSelectedPedWeapon(ped)
        local weaponName = GetWeaponNameFromHash(weaponHash)
        
        if weaponName and Config.Spread[weaponName] then
            local spreadCfg = Config.Spread[weaponName]
            local profileMult = GetProfileMultiplier("spread")
            
            -- Calcular spread base
            local spread = spreadCfg.baseSpread
            
            -- Modificadores de estado
            if IsPedRunning(ped) or IsPedSprinting(ped) then
                spread = spread * spreadCfg.runningMultiplier
            elseif IsPedWalking(ped) then
                spread = spread * spreadCfg.movingMultiplier
            end
            
            -- Agachado
            if IsPedDucking(ped) then
                spread = spread * spreadCfg.crouchMultiplier
            end
            
            -- Mirando (ADS)
            if IsPlayerFreeAiming(PlayerId()) then
                spread = spread * spreadCfg.aimingMultiplier
            end
            
            -- Acúmulo por spray
            if IsPedShooting(ped) then
                shotsFired = shotsFired + 1
                spread = spread + (shotsFired * spreadCfg.sprayGrowth)
            else
                -- Recuperação gradual
                if shotsFired > 0 then
                    shotsFired = math.max(0, shotsFired - 0.5)
                end
            end
            
            -- Limitar ao máximo
            spread = math.min(spread, spreadCfg.maxSpread)
            
            -- Aplicar multiplicador do perfil
            spread = spread * profileMult
            
            -- Aplicar ao jogo (modifica accuracy do ped)
            currentSpread = spread
            SetPedAccuracy(ped, math.max(1, math.floor(100 - spread * 5)))
        end
    end
end)

-- ============================================================
-- EXPORTAR SPREAD ATUAL (para outros scripts)
-- ============================================================
exports('GetCurrentSpread', function()
    return currentSpread
end)

exports('GetShotsFired', function()
    return shotsFired
end)
