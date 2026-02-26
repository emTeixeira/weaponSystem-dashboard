--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CONFIGURAÇÃO DE ARMAS                             ║
    ║           Define cada arma e suas propriedades              ║
    ╚══════════════════════════════════════════════════════════════╝
]]

Config = Config or {}

Config.Weapons = {
    -- ========================================================
    -- PISTOLAS
    -- ========================================================
    ["WEAPON_PISTOL"] = {
        name = "Pistol 9mm",
        caliber = "9mm",
        category = "pistol",
        fireRate = 150,             -- ms entre disparos
        magazineSize = 17,
        damageOverride = nil,       -- nil = usa dano do calibre
        requiresLicense = true,
        licenseType = "porte_arma",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.15,
            jamThreshold = 25.0,    -- Abaixo disso pode emperrar
            jamChanceBase = 0.02,   -- 2% de chance base de emperrar
            jamChanceMax = 0.25,    -- 25% chance máxima quando durabilidade = 0
        },
    },
    ["WEAPON_PISTOL50"] = {
        name = "Pistol .50",
        caliber = ".45",
        category = "pistol",
        fireRate = 300,
        magazineSize = 9,
        damageOverride = 35,
        requiresLicense = true,
        licenseType = "porte_arma",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.2,
            jamThreshold = 30.0,
            jamChanceBase = 0.03,
            jamChanceMax = 0.20,
        },
    },
    ["WEAPON_COMBATPISTOL"] = {
        name = "Combat Pistol",
        caliber = "9mm",
        category = "pistol",
        fireRate = 140,
        magazineSize = 12,
        damageOverride = nil,
        requiresLicense = true,
        licenseType = "porte_arma",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.12,
            jamThreshold = 20.0,
            jamChanceBase = 0.015,
            jamChanceMax = 0.18,
        },
    },

    -- ========================================================
    -- SMGs
    -- ========================================================
    ["WEAPON_SMG"] = {
        name = "SMG",
        caliber = "9mm",
        category = "smg",
        fireRate = 75,
        magazineSize = 30,
        damageOverride = nil,
        requiresLicense = true,
        licenseType = "porte_arma_automatica",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.1,
            jamThreshold = 20.0,
            jamChanceBase = 0.025,
            jamChanceMax = 0.22,
        },
    },
    ["WEAPON_MICROSMG"] = {
        name = "Micro SMG",
        caliber = "9mm",
        category = "smg",
        fireRate = 60,
        magazineSize = 16,
        damageOverride = 18,
        requiresLicense = true,
        licenseType = "porte_arma_automatica",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.18,
            jamThreshold = 25.0,
            jamChanceBase = 0.04,
            jamChanceMax = 0.30,
        },
    },

    -- ========================================================
    -- RIFLES
    -- ========================================================
    ["WEAPON_CARBINERIFLE"] = {
        name = "Carbine Rifle",
        caliber = "5.56",
        category = "rifle",
        fireRate = 80,
        magazineSize = 30,
        damageOverride = nil,
        requiresLicense = true,
        licenseType = "porte_arma_guerra",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.08,
            jamThreshold = 15.0,
            jamChanceBase = 0.01,
            jamChanceMax = 0.12,
        },
    },
    ["WEAPON_ASSAULTRIFLE"] = {
        name = "Assault Rifle",
        caliber = "7.62",
        category = "rifle",
        fireRate = 90,
        magazineSize = 30,
        damageOverride = nil,
        requiresLicense = true,
        licenseType = "porte_arma_guerra",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.1,
            jamThreshold = 18.0,
            jamChanceBase = 0.015,
            jamChanceMax = 0.15,
        },
    },

    -- ========================================================
    -- SNIPERS
    -- ========================================================
    ["WEAPON_SNIPERRIFLE"] = {
        name = "Sniper Rifle",
        caliber = "7.62",
        category = "sniper",
        fireRate = 1500,
        magazineSize = 10,
        damageOverride = 65,
        requiresLicense = true,
        licenseType = "porte_arma_guerra",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.25,
            jamThreshold = 15.0,
            jamChanceBase = 0.005,
            jamChanceMax = 0.08,
        },
    },

    -- ========================================================
    -- SHOTGUNS
    -- ========================================================
    ["WEAPON_PUMPSHOTGUN"] = {
        name = "Pump Shotgun",
        caliber = "12gauge",
        category = "shotgun",
        fireRate = 800,
        magazineSize = 8,
        damageOverride = nil,
        requiresLicense = true,
        licenseType = "porte_arma",
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.12,
            jamThreshold = 20.0,
            jamChanceBase = 0.01,
            jamChanceMax = 0.10,
        },
    },
    ["WEAPON_SAWNOFFSHOTGUN"] = {
        name = "Sawed-Off Shotgun",
        caliber = "12gauge",
        category = "shotgun",
        fireRate = 600,
        magazineSize = 2,
        damageOverride = 60,
        requiresLicense = false,
        licenseType = nil,
        durability = {
            maxDurability = 100.0,
            lossPerShot = 0.2,
            jamThreshold = 30.0,
            jamChanceBase = 0.035,
            jamChanceMax = 0.28,
        },
    },
}
