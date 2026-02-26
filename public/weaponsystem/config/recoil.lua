--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CONFIGURAÇÃO DE RECOIL E SPREAD                  ║
    ║           Define recuo e dispersão por arma                 ║
    ╚══════════════════════════════════════════════════════════════╝
]]

Config = Config or {}

-- ============================================================
-- RECOIL POR ARMA
-- ============================================================
Config.Recoil = {
    ["WEAPON_PISTOL"] = {
        verticalMin = 0.8,
        verticalMax = 1.5,
        horizontalMin = -0.3,
        horizontalMax = 0.3,
        sprayMultiplier = 1.3,       -- Intensifica durante spray contínuo
        sprayBuildupRate = 0.05,     -- Velocidade de acúmulo do spray
        sprayMaxMultiplier = 2.0,    -- Multiplicador máximo do spray
        recoveryTime = 300,          -- ms para recuperar a mira
        recoverySpeed = 0.7,         -- Velocidade da recuperação (0-1)
    },
    ["WEAPON_PISTOL50"] = {
        verticalMin = 2.0,
        verticalMax = 3.5,
        horizontalMin = -0.8,
        horizontalMax = 0.8,
        sprayMultiplier = 1.1,
        sprayBuildupRate = 0.03,
        sprayMaxMultiplier = 1.5,
        recoveryTime = 500,
        recoverySpeed = 0.5,
    },
    ["WEAPON_COMBATPISTOL"] = {
        verticalMin = 0.6,
        verticalMax = 1.2,
        horizontalMin = -0.25,
        horizontalMax = 0.25,
        sprayMultiplier = 1.2,
        sprayBuildupRate = 0.04,
        sprayMaxMultiplier = 1.8,
        recoveryTime = 280,
        recoverySpeed = 0.75,
    },
    ["WEAPON_SMG"] = {
        verticalMin = 0.4,
        verticalMax = 0.9,
        horizontalMin = -0.4,
        horizontalMax = 0.4,
        sprayMultiplier = 1.5,
        sprayBuildupRate = 0.08,
        sprayMaxMultiplier = 2.5,
        recoveryTime = 200,
        recoverySpeed = 0.6,
    },
    ["WEAPON_MICROSMG"] = {
        verticalMin = 0.5,
        verticalMax = 1.1,
        horizontalMin = -0.6,
        horizontalMax = 0.6,
        sprayMultiplier = 1.6,
        sprayBuildupRate = 0.1,
        sprayMaxMultiplier = 3.0,
        recoveryTime = 180,
        recoverySpeed = 0.5,
    },
    ["WEAPON_CARBINERIFLE"] = {
        verticalMin = 0.5,
        verticalMax = 1.0,
        horizontalMin = -0.3,
        horizontalMax = 0.3,
        sprayMultiplier = 1.4,
        sprayBuildupRate = 0.06,
        sprayMaxMultiplier = 2.2,
        recoveryTime = 250,
        recoverySpeed = 0.65,
    },
    ["WEAPON_ASSAULTRIFLE"] = {
        verticalMin = 0.7,
        verticalMax = 1.3,
        horizontalMin = -0.4,
        horizontalMax = 0.4,
        sprayMultiplier = 1.5,
        sprayBuildupRate = 0.07,
        sprayMaxMultiplier = 2.5,
        recoveryTime = 280,
        recoverySpeed = 0.6,
    },
    ["WEAPON_SNIPERRIFLE"] = {
        verticalMin = 5.0,
        verticalMax = 8.0,
        horizontalMin = -1.0,
        horizontalMax = 1.0,
        sprayMultiplier = 1.0,
        sprayBuildupRate = 0.0,
        sprayMaxMultiplier = 1.0,
        recoveryTime = 1500,
        recoverySpeed = 0.3,
    },
    ["WEAPON_PUMPSHOTGUN"] = {
        verticalMin = 3.0,
        verticalMax = 5.0,
        horizontalMin = -1.5,
        horizontalMax = 1.5,
        sprayMultiplier = 1.0,
        sprayBuildupRate = 0.0,
        sprayMaxMultiplier = 1.0,
        recoveryTime = 800,
        recoverySpeed = 0.4,
    },
    ["WEAPON_SAWNOFFSHOTGUN"] = {
        verticalMin = 4.0,
        verticalMax = 6.5,
        horizontalMin = -2.0,
        horizontalMax = 2.0,
        sprayMultiplier = 1.0,
        sprayBuildupRate = 0.0,
        sprayMaxMultiplier = 1.0,
        recoveryTime = 600,
        recoverySpeed = 0.35,
    },
}

-- ============================================================
-- SPREAD POR ARMA
-- ============================================================
Config.Spread = {
    ["WEAPON_PISTOL"] = {
        baseSpread = 1.5,            -- Dispersão base (parado, mirando)
        movingMultiplier = 2.0,      -- Multiplicador em movimento
        runningMultiplier = 3.5,     -- Multiplicador correndo
        crouchMultiplier = 0.7,      -- Multiplicador agachado
        aimingMultiplier = 0.5,      -- Multiplicador mirando (ADS)
        sprayGrowth = 0.1,           -- Crescimento por tiro contínuo
        maxSpread = 6.0,             -- Dispersão máxima
    },
    ["WEAPON_PISTOL50"] = {
        baseSpread = 1.8,
        movingMultiplier = 2.2,
        runningMultiplier = 4.0,
        crouchMultiplier = 0.65,
        aimingMultiplier = 0.45,
        sprayGrowth = 0.08,
        maxSpread = 5.0,
    },
    ["WEAPON_COMBATPISTOL"] = {
        baseSpread = 1.3,
        movingMultiplier = 1.8,
        runningMultiplier = 3.2,
        crouchMultiplier = 0.7,
        aimingMultiplier = 0.5,
        sprayGrowth = 0.09,
        maxSpread = 5.5,
    },
    ["WEAPON_SMG"] = {
        baseSpread = 2.0,
        movingMultiplier = 1.5,
        runningMultiplier = 2.5,
        crouchMultiplier = 0.75,
        aimingMultiplier = 0.6,
        sprayGrowth = 0.15,
        maxSpread = 8.0,
    },
    ["WEAPON_MICROSMG"] = {
        baseSpread = 3.0,
        movingMultiplier = 1.8,
        runningMultiplier = 3.0,
        crouchMultiplier = 0.8,
        aimingMultiplier = 0.65,
        sprayGrowth = 0.2,
        maxSpread = 10.0,
    },
    ["WEAPON_CARBINERIFLE"] = {
        baseSpread = 1.0,
        movingMultiplier = 2.5,
        runningMultiplier = 4.0,
        crouchMultiplier = 0.6,
        aimingMultiplier = 0.3,
        sprayGrowth = 0.12,
        maxSpread = 6.0,
    },
    ["WEAPON_ASSAULTRIFLE"] = {
        baseSpread = 1.2,
        movingMultiplier = 2.3,
        runningMultiplier = 3.8,
        crouchMultiplier = 0.65,
        aimingMultiplier = 0.35,
        sprayGrowth = 0.13,
        maxSpread = 6.5,
    },
    ["WEAPON_SNIPERRIFLE"] = {
        baseSpread = 0.1,
        movingMultiplier = 5.0,
        runningMultiplier = 10.0,
        crouchMultiplier = 0.5,
        aimingMultiplier = 0.05,
        sprayGrowth = 0.0,
        maxSpread = 15.0,
    },
    ["WEAPON_PUMPSHOTGUN"] = {
        baseSpread = 5.0,
        movingMultiplier = 1.3,
        runningMultiplier = 1.8,
        crouchMultiplier = 0.85,
        aimingMultiplier = 0.7,
        sprayGrowth = 0.0,
        maxSpread = 8.0,
    },
    ["WEAPON_SAWNOFFSHOTGUN"] = {
        baseSpread = 7.0,
        movingMultiplier = 1.2,
        runningMultiplier = 1.5,
        crouchMultiplier = 0.9,
        aimingMultiplier = 0.8,
        sprayGrowth = 0.0,
        maxSpread = 12.0,
    },
}
