--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CLIENT: SISTEMA DE RECOIL                        ║
    ║           Aplica recuo baseado na configuração              ║
    ╚══════════════════════════════════════════════════════════════╝
]]

local sprayCounter = 0
local lastShotTime = 0
local isRecovering = false

-- ============================================================
-- LOOP PRINCIPAL: Detecta disparos e aplica recoil
-- ============================================================
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        
        local ped = PlayerPedId()
        
        if IsPedShooting(ped) then
            local weaponHash = GetSelectedPedWeapon(ped)
            local weaponName = GetWeaponNameFromHash(weaponHash)
            
            if weaponName and Config.Recoil[weaponName] then
                ApplyRecoil(weaponName)
                lastShotTime = GetGameTimer()
                sprayCounter = sprayCounter + 1
            end
        else
            -- Sistema de recuperação de spray
            local currentTime = GetGameTimer()
            local timeSinceShot = currentTime - lastShotTime
            
            if sprayCounter > 0 then
                local weaponHash = GetSelectedPedWeapon(ped)
                local weaponName = GetWeaponNameFromHash(weaponHash)
                
                if weaponName and Config.Recoil[weaponName] then
                    local recoilCfg = Config.Recoil[weaponName]
                    if timeSinceShot > recoilCfg.recoveryTime then
                        -- Recuperação gradual do spray counter
                        sprayCounter = math.max(0, sprayCounter - recoilCfg.recoverySpeed)
                    end
                end
            end
        end
    end
end)

-- ============================================================
-- APLICAR RECOIL
-- ============================================================
function ApplyRecoil(weaponName)
    local recoilCfg = Config.Recoil[weaponName]
    if not recoilCfg then return end
    
    -- Obter multiplicador do perfil de balanceamento
    local profileMult = GetProfileMultiplier("recoil")
    
    -- Calcular multiplicador de spray progressivo
    local sprayMult = 1.0
    if sprayCounter > 0 then
        sprayMult = math.min(
            recoilCfg.sprayMaxMultiplier,
            1.0 + (sprayCounter * recoilCfg.sprayBuildupRate * recoilCfg.sprayMultiplier)
        )
    end
    
    -- Calcular recoil vertical (sempre para cima)
    local verticalRecoil = math.random() * 
        (recoilCfg.verticalMax - recoilCfg.verticalMin) + 
        recoilCfg.verticalMin
    verticalRecoil = verticalRecoil * sprayMult * profileMult
    
    -- Calcular recoil horizontal (aleatório esquerda/direita)
    local horizontalRecoil = math.random() * 
        (recoilCfg.horizontalMax - recoilCfg.horizontalMin) + 
        recoilCfg.horizontalMin
    horizontalRecoil = horizontalRecoil * sprayMult * profileMult
    
    -- Aplicar ao pitch e heading da câmera
    local pitch = GetGameplayCamRelativePitch()
    local heading = GetGameplayCamRelativeHeading()
    
    SetGameplayCamRelativePitch(pitch + verticalRecoil, 1.0)
    SetGameplayCamRelativeHeading(heading + horizontalRecoil)
end

-- ============================================================
-- UTILITÁRIO: Obter nome da arma pelo hash
-- ============================================================
function GetWeaponNameFromHash(hash)
    for name, _ in pairs(Config.Weapons) do
        if GetHashKey(name) == hash then
            return name
        end
    end
    return nil
end

-- ============================================================
-- RESET ao trocar de arma
-- ============================================================
Citizen.CreateThread(function()
    local lastWeapon = nil
    while true do
        Citizen.Wait(500)
        local currentWeapon = GetSelectedPedWeapon(PlayerPedId())
        if currentWeapon ~= lastWeapon then
            sprayCounter = 0
            lastWeapon = currentWeapon
        end
    end
end)
