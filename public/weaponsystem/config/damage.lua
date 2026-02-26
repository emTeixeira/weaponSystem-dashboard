--[[
    ╔══════════════════════════════════════════════════════════════╗
    ║           CONFIGURAÇÃO DE DANO                              ║
    ║           Multiplicadores por parte do corpo e colete       ║
    ╚══════════════════════════════════════════════════════════════╝
]]

Config = Config or {}

-- ============================================================
-- MULTIPLICADORES POR PARTE DO CORPO
-- Bones do GTA V mapeados para regiões
-- ============================================================
Config.BodyPartMultipliers = {
    head = {
        multiplier = 4.0,           -- Headshot quase fatal
        effect = "none",             -- Efeitos especiais (aplicados no client)
        bleedChance = 0.9,           -- Chance de sangramento
    },
    neck = {
        multiplier = 3.0,
        effect = "none",
        bleedChance = 0.95,
    },
    chest = {
        multiplier = 1.0,
        effect = "none",
        bleedChance = 0.5,
    },
    stomach = {
        multiplier = 0.9,
        effect = "none",
        bleedChance = 0.6,
    },
    left_arm = {
        multiplier = 0.55,
        effect = "reduce_accuracy",  -- Reduz precisão do jogador
        effectIntensity = 0.4,       -- 40% de redução
        bleedChance = 0.4,
    },
    right_arm = {
        multiplier = 0.55,
        effect = "reduce_accuracy",
        effectIntensity = 0.5,       -- 50% de redução (mão dominante)
        bleedChance = 0.4,
    },
    left_leg = {
        multiplier = 0.45,
        effect = "reduce_speed",     -- Reduz velocidade de movimento
        effectIntensity = 0.35,      -- 35% de redução
        bleedChance = 0.35,
    },
    right_leg = {
        multiplier = 0.45,
        effect = "reduce_speed",
        effectIntensity = 0.35,
        bleedChance = 0.35,
    },
}

-- ============================================================
-- MAPEAMENTO DE BONES DO GTA V PARA PARTES DO CORPO
-- ============================================================
Config.BoneToBodyPart = {
    -- Cabeça
    [31086] = "head",    -- SKEL_Head
    [39317] = "head",    -- SKEL_Head (alt)
    
    -- Pescoço
    [57597] = "neck",    -- SKEL_Neck_1
    
    -- Torso / Peito
    [24818] = "chest",   -- SKEL_Spine3
    [24816] = "chest",   -- SKEL_Spine2
    [24817] = "stomach", -- SKEL_Spine1
    [11816] = "stomach", -- SKEL_Pelvis
    
    -- Braço esquerdo
    [61163] = "left_arm",  -- SKEL_L_UpperArm
    [18905] = "left_arm",  -- SKEL_L_Forearm
    [4089]  = "left_arm",  -- SKEL_L_Hand
    
    -- Braço direito
    [40269] = "right_arm", -- SKEL_R_UpperArm
    [28252] = "right_arm", -- SKEL_R_Forearm
    [57005] = "right_arm", -- SKEL_R_Hand
    
    -- Perna esquerda
    [58271] = "left_leg",  -- SKEL_L_Thigh
    [63931] = "left_leg",  -- SKEL_L_Calf
    [14201] = "left_leg",  -- SKEL_L_Foot
    
    -- Perna direita
    [51826] = "right_leg", -- SKEL_R_Thigh
    [36864] = "right_leg", -- SKEL_R_Calf
    [52301] = "right_leg", -- SKEL_R_Foot
}

-- ============================================================
-- SISTEMA DE COLETES
-- ============================================================
Config.ArmorSystem = {
    -- Multiplicador de absorção do colete por nível
    levels = {
        [1] = {
            name = "Colete Leve",
            absorption = 0.30,       -- Absorve 30% do dano
            durability = 50.0,       -- HP do colete
            penetrationResist = 0.3, -- Resistência a penetração
        },
        [2] = {
            name = "Colete Médio",
            absorption = 0.50,
            durability = 100.0,
            penetrationResist = 0.5,
        },
        [3] = {
            name = "Colete Pesado",
            absorption = 0.70,
            durability = 150.0,
            penetrationResist = 0.7,
        },
        [4] = {
            name = "Colete Tático",
            absorption = 0.85,
            durability = 200.0,
            penetrationResist = 0.85,
        },
    },
    -- Partes protegidas pelo colete
    protectedParts = {
        "chest", "stomach",
    },
}

-- ============================================================
-- CONFIGURAÇÕES DE DANO GERAL
-- ============================================================
Config.DamageSettings = {
    minDamage = 1,                   -- Dano mínimo por tiro
    maxDamage = 200,                 -- Dano máximo por tiro
    friendlyFire = true,             -- Dano entre jogadores
    vehicleDamageMultiplier = 0.5,   -- Multiplicador quando dentro de veículo
}
