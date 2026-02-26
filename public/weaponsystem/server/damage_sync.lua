--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           SERVER: SINCRONIZAÇÃO DE DANO                    ║
    ║           Validação e cálculo de dano server-side           ║
    ╚══════════════════════════════════════════════════════════════╝
]]

-- ============================================================
-- EVENTO: Jogador atirou em outro jogador
-- ============================================================
RegisterNetEvent('weaponsystem:reportShot')
AddEventHandler('weaponsystem:reportShot', function(targetId, weaponName, boneIndex, distance)
    local source = source
    local targetPed = GetPlayerPed(targetId)
    
    if not targetPed or targetPed == 0 then return end
    
    -- ============================
    -- VALIDAÇÃO ANTI-CHEAT
    -- ============================
    if not ValidateShot(source, targetId, weaponName, distance) then
        TriggerEvent('weaponsystem:logSuspicious', source, 'invalid_shot', {
            weapon = weaponName,
            target = targetId,
            distance = distance,
        })
        return
    end
    
    -- ============================
    -- CALCULAR DANO
    -- ============================
    local finalDamage = CalculateDamage(source, targetId, weaponName, boneIndex, distance)
    
    if finalDamage <= 0 then return end
    
    -- ============================
    -- APLICAR DANO
    -- ============================
    ApplyDamageToPlayer(targetId, finalDamage, boneIndex, source)
    
    -- ============================
    -- LOG DO DISPARO
    -- ============================
    TriggerEvent('weaponsystem:logShot', source, targetId, weaponName, finalDamage, distance, boneIndex)
end)

-- ============================================================
-- CALCULAR DANO FINAL
-- ============================================================
function CalculateDamage(attackerId, targetId, weaponName, boneIndex, distance)
    local weaponCfg = Config.Weapons[weaponName]
    if not weaponCfg then return 0 end
    
    local caliberCfg = Config.Calibers[weaponCfg.caliber]
    if not caliberCfg then return 0 end
    
    -- Dano base (override da arma ou do calibre)
    local baseDamage = weaponCfg.damageOverride or caliberCfg.baseDamage
    
    -- Multiplicador do perfil
    local profileMult = GetProfileMultiplier("damage")
    baseDamage = baseDamage * profileMult
    
    -- ============================
    -- DROP-OFF POR DISTÂNCIA
    -- ============================
    local distanceMult = 1.0
    if distance > caliberCfg.dropoffStart then
        if distance >= caliberCfg.dropoffEnd then
            distanceMult = caliberCfg.dropoffMinDamage
        else
            local dropRange = caliberCfg.dropoffEnd - caliberCfg.dropoffStart
            local dropProgress = (distance - caliberCfg.dropoffStart) / dropRange
            distanceMult = 1.0 - (dropProgress * (1.0 - caliberCfg.dropoffMinDamage))
        end
    end
    
    -- ============================
    -- MULTIPLICADOR POR PARTE DO CORPO
    -- ============================
    local bodyPart = Config.BoneToBodyPart[boneIndex] or "chest"
    local bodyPartCfg = Config.BodyPartMultipliers[bodyPart]
    local bodyMult = bodyPartCfg and bodyPartCfg.multiplier or 1.0
    
    -- ============================
    -- SISTEMA DE COLETE
    -- ============================
    local armorMult = 1.0
    local targetPed = GetPlayerPed(targetId)
    local armor = GetPedArmour(targetPed)
    
    if armor > 0 then
        -- Verificar se a parte atingida é protegida
        local isProtected = false
        for _, protectedPart in ipairs(Config.ArmorSystem.protectedParts) do
            if bodyPart == protectedPart then
                isProtected = true
                break
            end
        end
        
        if isProtected then
            -- Determinar nível do colete baseado no armor
            local armorLevel = math.ceil(armor / 25)
            armorLevel = math.min(armorLevel, 4)
            
            local armorCfg = Config.ArmorSystem.levels[armorLevel]
            if armorCfg then
                -- Calcular penetração vs resistência do colete
                local penetrationChance = caliberCfg.penetration - armorCfg.penetrationResist
                
                if math.random() > penetrationChance then
                    -- Colete absorve dano
                    armorMult = 1.0 - armorCfg.absorption
                    
                    -- Reduzir durabilidade do colete
                    local newArmor = math.max(0, armor - (baseDamage * 0.3))
                    SetPedArmour(targetPed, math.floor(newArmor))
                end
                -- Se penetrou, dano total passa
            end
        end
    end
    
    -- ============================
    -- MULTIPLICADOR DE VEÍCULO
    -- ============================
    local vehicleMult = 1.0
    if IsPedInAnyVehicle(targetPed, false) then
        vehicleMult = Config.DamageSettings.vehicleDamageMultiplier
    end
    
    -- ============================
    -- CÁLCULO FINAL
    -- ============================
    local finalDamage = baseDamage * distanceMult * bodyMult * armorMult * vehicleMult
    
    -- Clamp
    finalDamage = math.max(Config.DamageSettings.minDamage, 
                  math.min(Config.DamageSettings.maxDamage, finalDamage))
    
    return math.floor(finalDamage)
end

-- ============================================================
-- APLICAR DANO AO JOGADOR
-- ============================================================
function ApplyDamageToPlayer(targetId, damage, boneIndex, attackerId)
    local targetPed = GetPlayerPed(targetId)
    if not targetPed or targetPed == 0 then return end
    
    -- Aplicar dano
    SetEntityHealth(targetPed, math.max(0, GetEntityHealth(targetPed) - damage))
    
    -- Verificar efeitos da parte do corpo
    local bodyPart = Config.BoneToBodyPart[boneIndex] or "chest"
    local bodyPartCfg = Config.BodyPartMultipliers[bodyPart]
    
    if bodyPartCfg and bodyPartCfg.effect ~= "none" then
        TriggerClientEvent('weaponsystem:applyEffect', targetId, 
            bodyPartCfg.effect, 
            bodyPartCfg.effectIntensity or 0.3, 
            15000 -- Duração em ms
        )
    end
end

-- ============================================================
-- VALIDAÇÃO DE TIRO
-- ============================================================
function ValidateShot(source, targetId, weaponName, distance)
    -- Verificar se a arma existe na config
    if not Config.Weapons[weaponName] then
        return false
    end
    
    -- Verificar distância máxima
    local caliberCfg = Config.Calibers[Config.Weapons[weaponName].caliber]
    if caliberCfg and distance > caliberCfg.maxRange * 1.1 then
        return false
    end
    
    -- Verificar se ambos jogadores existem
    if not GetPlayerPed(source) or not GetPlayerPed(targetId) then
        return false
    end
    
    return true
end
