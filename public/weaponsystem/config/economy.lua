--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CONFIGURAÇÃO DE ECONOMIA                          ║
    ║           Preços, licenças e custos de manutenção           ║
    ╚══════════════════════════════════════════════════════════════╝
]]

Config = Config or {}

-- ============================================================
-- PREÇOS DAS ARMAS
-- ============================================================
Config.WeaponPrices = {
    ["WEAPON_PISTOL"] = {
        legalPrice = 4500,           -- Preço na loja legal
        illegalPrice = 2800,         -- Preço no mercado negro
        repairCostPerPoint = 15,     -- Custo por ponto de durabilidade
    },
    ["WEAPON_PISTOL50"] = {
        legalPrice = 8000,
        illegalPrice = 5500,
        repairCostPerPoint = 25,
    },
    ["WEAPON_COMBATPISTOL"] = {
        legalPrice = 5200,
        illegalPrice = 3200,
        repairCostPerPoint = 18,
    },
    ["WEAPON_SMG"] = {
        legalPrice = 12000,
        illegalPrice = 7500,
        repairCostPerPoint = 22,
    },
    ["WEAPON_MICROSMG"] = {
        legalPrice = nil,            -- nil = não disponível legalmente
        illegalPrice = 6000,
        repairCostPerPoint = 20,
    },
    ["WEAPON_CARBINERIFLE"] = {
        legalPrice = nil,
        illegalPrice = 18000,
        repairCostPerPoint = 35,
    },
    ["WEAPON_ASSAULTRIFLE"] = {
        legalPrice = nil,
        illegalPrice = 22000,
        repairCostPerPoint = 40,
    },
    ["WEAPON_SNIPERRIFLE"] = {
        legalPrice = nil,
        illegalPrice = 35000,
        repairCostPerPoint = 50,
    },
    ["WEAPON_PUMPSHOTGUN"] = {
        legalPrice = 6500,
        illegalPrice = 4000,
        repairCostPerPoint = 20,
    },
    ["WEAPON_SAWNOFFSHOTGUN"] = {
        legalPrice = nil,
        illegalPrice = 3500,
        repairCostPerPoint = 18,
    },
}

-- ============================================================
-- PREÇOS DE MUNIÇÃO (por unidade)
-- ============================================================
Config.AmmoPrices = {
    ["9mm"] = {
        legalPrice = 8,
        illegalPrice = 5,
        boxSize = 50,                -- Quantidade por caixa
    },
    [".45"] = {
        legalPrice = 12,
        illegalPrice = 8,
        boxSize = 25,
    },
    ["5.56"] = {
        legalPrice = 15,
        illegalPrice = 10,
        boxSize = 30,
    },
    ["7.62"] = {
        legalPrice = 20,
        illegalPrice = 14,
        boxSize = 20,
    },
    ["12gauge"] = {
        legalPrice = 18,
        illegalPrice = 12,
        boxSize = 25,
    },
}

-- ============================================================
-- SISTEMA DE LICENÇAS
-- ============================================================
Config.Licenses = {
    ["porte_arma"] = {
        name = "Porte de Arma de Fogo",
        price = 15000,
        renewalDays = 30,
        renewalPrice = 5000,
        requiredJob = nil,           -- nil = qualquer cidadão
    },
    ["porte_arma_automatica"] = {
        name = "Porte de Arma Automática",
        price = nil,                 -- nil = não disponível para civis
        renewalDays = nil,
        renewalPrice = nil,
        requiredJob = {"police", "military"},
    },
    ["porte_arma_guerra"] = {
        name = "Porte de Arma de Guerra",
        price = nil,
        renewalDays = nil,
        renewalPrice = nil,
        requiredJob = {"police_special", "military"},
    },
}

-- ============================================================
-- CONFIGURAÇÃO DE MANUTENÇÃO
-- ============================================================
Config.Maintenance = {
    repairLocations = {
        -- Coordenadas de locais de reparo (adicionar conforme servidor)
        -- {x = 0.0, y = 0.0, z = 0.0, name = "Armeiro Central"},
    },
    cleaningKitPrice = 500,          -- Kit de limpeza básico
    cleaningKitRepair = 15.0,        -- Pontos restaurados pelo kit
    fullRepairAvailable = true,      -- Permite reparo completo no armeiro
}
