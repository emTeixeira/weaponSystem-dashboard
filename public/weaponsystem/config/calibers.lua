--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CONFIGURAÇÃO DE CALIBRES                          ║
    ║           Define propriedades de cada tipo de munição        ║
    ╚══════════════════════════════════════════════════════════════╝
]]

Config = Config or {}

-- ============================================================
-- PERFIL DE BALANCEAMENTO
-- Opções: "light_rp", "realistic", "hardcore"
-- ============================================================
Config.BalanceProfile = "realistic"

-- Multiplicadores globais por perfil
Config.ProfileMultipliers = {
    ["light_rp"] = {
        damage = 0.6,
        recoil = 0.5,
        spread = 0.5,
        durabilityLoss = 0.3,
        jamChance = 0.3,
    },
    ["realistic"] = {
        damage = 1.0,
        recoil = 1.0,
        spread = 1.0,
        durabilityLoss = 1.0,
        jamChance = 1.0,
    },
    ["hardcore"] = {
        damage = 1.5,
        recoil = 1.3,
        spread = 1.2,
        durabilityLoss = 1.5,
        jamChance = 1.5,
    },
}

-- ============================================================
-- DEFINIÇÃO DE CALIBRES
-- ============================================================
Config.Calibers = {
    ["9mm"] = {
        name = "9mm Parabellum",
        penetration = 0.3,          -- 0.0 a 1.0 (capacidade de penetrar colete)
        velocity = 370,             -- m/s (velocidade do projétil)
        baseDamage = 22,            -- Dano base do calibre
        dropoffStart = 25.0,        -- Distância (m) onde o drop-off começa
        dropoffEnd = 80.0,          -- Distância (m) onde o dano é mínimo
        dropoffMinDamage = 0.3,     -- Multiplicador mínimo de dano por distância
        maxRange = 100.0,           -- Alcance máximo efetivo (m)
    },
    [".45"] = {
        name = ".45 ACP",
        penetration = 0.35,
        velocity = 260,
        baseDamage = 28,
        dropoffStart = 20.0,
        dropoffEnd = 60.0,
        dropoffMinDamage = 0.35,
        maxRange = 80.0,
    },
    ["5.56"] = {
        name = "5.56x45mm NATO",
        penetration = 0.65,
        velocity = 940,
        baseDamage = 35,
        dropoffStart = 100.0,
        dropoffEnd = 400.0,
        dropoffMinDamage = 0.4,
        maxRange = 500.0,
    },
    ["7.62"] = {
        name = "7.62x51mm NATO",
        penetration = 0.8,
        velocity = 850,
        baseDamage = 48,
        dropoffStart = 150.0,
        dropoffEnd = 600.0,
        dropoffMinDamage = 0.45,
        maxRange = 800.0,
    },
    ["12gauge"] = {
        name = "12 Gauge",
        penetration = 0.2,
        velocity = 400,
        baseDamage = 55,
        dropoffStart = 5.0,
        dropoffEnd = 30.0,
        dropoffMinDamage = 0.1,
        maxRange = 40.0,
    },
}

-- ============================================================
-- FUNÇÃO AUXILIAR: Obter multiplicador do perfil ativo
-- ============================================================
function GetProfileMultiplier(stat)
    local profile = Config.ProfileMultipliers[Config.BalanceProfile]
    if profile and profile[stat] then
        return profile[stat]
    end
    return 1.0
end
