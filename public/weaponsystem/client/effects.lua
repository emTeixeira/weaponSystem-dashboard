--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CLIENT: EFEITOS DE DANO                          ║
    ║           Aplica efeitos visuais e de gameplay ao jogador   ║
    ╚══════════════════════════════════════════════════════════════╝
]]

local activeEffects = {}
local isJammed = false

-- ============================================================
-- EVENTO: Receber efeito de dano do servidor
-- ============================================================
RegisterNetEvent('weaponsystem:applyEffect')
AddEventHandler('weaponsystem:applyEffect', function(effect, intensity, duration)
    if effect == "reduce_accuracy" then
        ApplyAccuracyReduction(intensity, duration)
    elseif effect == "reduce_speed" then
        ApplySpeedReduction(intensity, duration)
    end
end)

-- ============================================================
-- REDUÇÃO DE PRECISÃO (tiro no braço)
-- ============================================================
function ApplyAccuracyReduction(intensity, duration)
    local ped = PlayerPedId()
    local endTime = GetGameTimer() + (duration or 15000)
    
    -- Adicionar efeito ativo
    activeEffects["accuracy"] = {
        intensity = intensity,
        endTime = endTime,
    }
    
    -- Efeito visual de dor
    AnimpostfxPlay("FocusOut", 0, true)
    
    Citizen.CreateThread(function()
        while GetGameTimer() < endTime do
            Citizen.Wait(100)
            
            -- Shake sutil na câmera (simulando dor)
            ShakeGameplayCam("SMALL_EXPLOSION_SHAKE", intensity * 0.3)
            
            -- Reduzir precisão
            local currentAccuracy = GetPedAccuracy(ped)
            SetPedAccuracy(ped, math.max(1, math.floor(currentAccuracy * (1.0 - intensity))))
        end
        
        AnimpostfxStop("FocusOut")
        activeEffects["accuracy"] = nil
    end)
end

-- ============================================================
-- REDUÇÃO DE VELOCIDADE (tiro na perna)
-- ============================================================
function ApplySpeedReduction(intensity, duration)
    local ped = PlayerPedId()
    local endTime = GetGameTimer() + (duration or 20000)
    
    activeEffects["speed"] = {
        intensity = intensity,
        endTime = endTime,
    }
    
    Citizen.CreateThread(function()
        while GetGameTimer() < endTime do
            Citizen.Wait(0)
            
            -- Reduzir velocidade de movimento
            local reducedSpeed = 1.0 - intensity
            SetPedMoveRateOverride(ped, math.max(0.3, reducedSpeed))
            
            -- Impedir corrida se intensidade alta
            if intensity > 0.5 then
                DisableControlAction(0, 21, true) -- Sprint
            end
        end
        
        -- Restaurar velocidade
        SetPedMoveRateOverride(ped, 1.0)
        activeEffects["speed"] = nil
    end)
end

-- ============================================================
-- SISTEMA DE EMPERRAMENTO
-- ============================================================
RegisterNetEvent('weaponsystem:weaponJammed')
AddEventHandler('weaponsystem:weaponJammed', function()
    isJammed = true
    
    -- Notificação visual
    ShowJamNotification()
    
    -- Som de clique/falha
    PlaySoundFrontend(-1, "Weapon_Fail", "DLC_HEISTS_FAILED_SOUNDS", false)
end)

-- Loop para bloquear tiro quando emperrado
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        
        if isJammed then
            local ped = PlayerPedId()
            DisablePlayerFiring(PlayerId(), true)
            
            -- Tecla para destravar (E)
            if IsControlJustPressed(0, 38) then
                -- Animação de destravar
                TaskPlayAnim(ped, "weapons@pistol@", "reload_low", 8.0, -8.0, 2000, 0, 0, false, false, false)
                Citizen.Wait(2000)
                isJammed = false
                
                -- Notificar servidor
                TriggerServerEvent('weaponsystem:weaponUnJammed')
            end
            
            -- Mostrar instrução
            DisplayHelpText("~r~ARMA EMPERRADA!~s~ Pressione ~INPUT_CONTEXT~ para destravar")
        end
    end
end)

-- ============================================================
-- NOTIFICAÇÃO DE EMPERRAMENTO
-- ============================================================
function ShowJamNotification()
    BeginTextCommandThefeedPost("STRING")
    AddTextComponentSubstringPlayerName("~r~Sua arma emperrou!~s~\nPressione ~INPUT_CONTEXT~ para destravar")
    EndTextCommandThefeedPostTicker(false, true)
end

-- ============================================================
-- UTILITÁRIO: Exibir texto de ajuda
-- ============================================================
function DisplayHelpText(text)
    BeginTextCommandDisplayHelp("STRING")
    AddTextComponentSubstringPlayerName(text)
    EndTextCommandDisplayHelp(0, false, true, -1)
end

-- ============================================================
-- EXPORTAR ESTADO DOS EFEITOS
-- ============================================================
exports('IsWeaponJammed', function()
    return isJammed
end)

exports('GetActiveEffects', function()
    return activeEffects
end)
