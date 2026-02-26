--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           WEAPON SYSTEM - FiveM RP Realista                ║
    ║           Versão: 1.0.0                                     ║
    ║           Compatível com FiveM                              ║
    ╚══════════════════════════════════════════════════════════════╝
]]

fx_version 'cerulean'
game 'gta5'

name 'weaponsystem'
description 'Sistema completo de armas para servidor RP realista'
author 'WeaponSystem - Vlog Store'
version '0.0.1'

-- Arquivos de configuração compartilhados
shared_scripts {
    'config/calibers.lua',
    'config/weapons.lua',
    'config/damage.lua',
    'config/recoil.lua',
    'config/economy.lua',
}

-- Scripts do lado do cliente
client_scripts {
    'client/recoil.lua',
    'client/spread.lua',
    'client/effects.lua',
}

-- Scripts do lado do servidor
server_scripts {
    'server/damage_sync.lua',
    'server/ammo_system.lua',
    'server/durability.lua',
    'server/anti_cheat.lua',
    'server/logs.lua',
}
