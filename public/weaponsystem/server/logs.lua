--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           SERVER: SISTEMA DE LOGS                          ║
    ║           Registro completo de todas as ações               ║
    ╚══════════════════════════════════════════════════════════════╝
]]

-- ============================================================
-- CONFIGURAÇÃO DE LOGS
-- ============================================================
local LogConfig = {
    enableConsole = true,            -- Mostrar no console do servidor
    enableFile = true,               -- Salvar em arquivo
    enableDiscord = false,           -- Enviar para Discord webhook
    discordWebhook = "",             -- URL do webhook do Discord
    logFile = "weaponsystem_logs.txt",
    maxFileSize = 10 * 1024 * 1024,  -- 10MB máximo por arquivo
}

-- ============================================================
-- LOG DE DISPARO
-- ============================================================
RegisterServerEvent('weaponsystem:logShot')
AddEventHandler('weaponsystem:logShot', function(attackerId, targetId, weaponName, damage, distance, boneIndex)
    local bodyPart = Config.BoneToBodyPart[boneIndex] or "desconhecido"
    
    local logEntry = {
        type = "SHOT",
        timestamp = os.date("%Y-%m-%d %H:%M:%S"),
        attacker = {
            id = attackerId,
            name = GetPlayerName(attackerId) or "Desconhecido",
        },
        target = {
            id = targetId,
            name = GetPlayerName(targetId) or "Desconhecido",
        },
        weapon = weaponName,
        damage = damage,
        distance = string.format("%.1f", distance),
        bodyPart = bodyPart,
    }
    
    WriteLog(logEntry)
end)

-- ============================================================
-- LOG DE ATIVIDADE SUSPEITA
-- ============================================================
RegisterServerEvent('weaponsystem:logSuspicious')
AddEventHandler('weaponsystem:logSuspicious', function(playerId, reason, data)
    local logEntry = {
        type = "SUSPICIOUS",
        timestamp = os.date("%Y-%m-%d %H:%M:%S"),
        player = {
            id = playerId,
            name = GetPlayerName(playerId) or "Desconhecido",
        },
        reason = reason,
        data = data,
    }
    
    WriteLog(logEntry)
    
    -- Se Discord estiver habilitado, enviar alerta
    if LogConfig.enableDiscord and LogConfig.discordWebhook ~= "" then
        SendDiscordAlert(logEntry)
    end
end)

-- ============================================================
-- LOG DE MUNIÇÃO
-- ============================================================
RegisterServerEvent('weaponsystem:logAmmo')
AddEventHandler('weaponsystem:logAmmo', function(playerId, caliber, amount, remaining)
    local logEntry = {
        type = "AMMO",
        timestamp = os.date("%Y-%m-%d %H:%M:%S"),
        player = {
            id = playerId,
            name = GetPlayerName(playerId) or "Desconhecido",
        },
        caliber = caliber,
        change = amount,
        remaining = remaining,
    }
    
    WriteLog(logEntry)
end)

-- ============================================================
-- LOG DE COMPRA
-- ============================================================
RegisterServerEvent('weaponsystem:logPurchase')
AddEventHandler('weaponsystem:logPurchase', function(playerId, itemType, itemName, quantity, price, isLegal)
    local logEntry = {
        type = "PURCHASE",
        timestamp = os.date("%Y-%m-%d %H:%M:%S"),
        player = {
            id = playerId,
            name = GetPlayerName(playerId) or "Desconhecido",
        },
        itemType = itemType,
        item = itemName,
        quantity = quantity,
        price = price,
        channel = isLegal and "LEGAL" or "ILEGAL",
    }
    
    WriteLog(logEntry)
end)

-- ============================================================
-- LOG DE EVENTO GERAL
-- ============================================================
RegisterServerEvent('weaponsystem:logEvent')
AddEventHandler('weaponsystem:logEvent', function(playerId, eventType, data)
    local logEntry = {
        type = "EVENT",
        timestamp = os.date("%Y-%m-%d %H:%M:%S"),
        player = {
            id = playerId,
            name = GetPlayerName(playerId) or "Desconhecido",
        },
        event = eventType,
        data = data,
    }
    
    WriteLog(logEntry)
end)

-- ============================================================
-- NOTIFICAR ADMINS
-- ============================================================
RegisterServerEvent('weaponsystem:notifyAdmins')
AddEventHandler('weaponsystem:notifyAdmins', function(message)
    -- Imprimir no console
    print("[WEAPON SYSTEM - ADMIN] " .. message)
    
    -- Enviar para todos os admins online
    for _, playerId in ipairs(GetPlayers()) do
        -- TODO: Verificar se é admin (integrar com sistema de permissões)
        -- if IsPlayerAdmin(playerId) then
        --     TriggerClientEvent('weaponsystem:adminNotify', playerId, message)
        -- end
    end
end)

-- ============================================================
-- ESCREVER LOG
-- ============================================================
function WriteLog(entry)
    local logLine = FormatLogEntry(entry)
    
    -- Console
    if LogConfig.enableConsole then
        local prefix = "[WEAPON SYSTEM]"
        if entry.type == "SUSPICIOUS" then
            prefix = "[WEAPON SYSTEM - ⚠️ ALERT]"
        end
        print(prefix .. " " .. logLine)
    end
    
    -- Arquivo
    if LogConfig.enableFile then
        SaveToFile(logLine)
    end
end

-- ============================================================
-- FORMATAR ENTRADA DE LOG
-- ============================================================
function FormatLogEntry(entry)
    local parts = {entry.timestamp, "[" .. entry.type .. "]"}
    
    if entry.player then
        table.insert(parts, string.format("Player: %s (ID:%d)", entry.player.name, entry.player.id))
    end
    if entry.attacker then
        table.insert(parts, string.format("Attacker: %s (ID:%d)", entry.attacker.name, entry.attacker.id))
    end
    if entry.target then
        table.insert(parts, string.format("Target: %s (ID:%d)", entry.target.name, entry.target.id))
    end
    if entry.weapon then
        table.insert(parts, "Weapon: " .. entry.weapon)
    end
    if entry.damage then
        table.insert(parts, "Damage: " .. tostring(entry.damage))
    end
    if entry.distance then
        table.insert(parts, "Distance: " .. entry.distance .. "m")
    end
    if entry.bodyPart then
        table.insert(parts, "BodyPart: " .. entry.bodyPart)
    end
    if entry.reason then
        table.insert(parts, "Reason: " .. entry.reason)
    end
    if entry.caliber then
        table.insert(parts, "Caliber: " .. entry.caliber)
    end
    if entry.event then
        table.insert(parts, "Event: " .. entry.event)
    end
    
    return table.concat(parts, " | ")
end

-- ============================================================
-- SALVAR EM ARQUIVO
-- ============================================================
function SaveToFile(line)
    local file = io.open(LogConfig.logFile, "a")
    if file then
        file:write(line .. "\n")
        file:close()
    end
end

-- ============================================================
-- ENVIAR ALERTA DISCORD
-- ============================================================
function SendDiscordAlert(entry)
    if LogConfig.discordWebhook == "" then return end
    
    local embed = {
        {
            ["title"] = "⚠️ Weapon System Alert",
            ["description"] = FormatLogEntry(entry),
            ["color"] = 16711680, -- Vermelho
            ["footer"] = {
                ["text"] = "Weapon System Anti-Cheat"
            },
            ["timestamp"] = os.date("!%Y-%m-%dT%H:%M:%SZ"),
        }
    }
    
    PerformHttpRequest(LogConfig.discordWebhook, function(err, text, headers) end, 'POST', 
        json.encode({embeds = embed}), 
        {['Content-Type'] = 'application/json'})
end
