import type { BodyPartConfig, CaliberConfig, VestConfig, WeaponConfig } from "@/types/weapon";

export const WEAPONS: Record<string, WeaponConfig> = {
  WEAPON_PISTOL: { name: "Pistol 9mm", caliber: "9mm", category: "pistol", fireRate: 150, magazineSize: 17, damageOverride: null, requiresLicense: true, licenseType: "porte_arma", durability: { maxDurability: 100, lossPerShot: 0.15, jamThreshold: 25, jamChanceBase: 0.02, jamChanceMax: 0.25 } },
  WEAPON_PISTOL50: { name: "Pistol .50", caliber: ".45", category: "pistol", fireRate: 300, magazineSize: 9, damageOverride: 35, requiresLicense: true, licenseType: "porte_arma", durability: { maxDurability: 100, lossPerShot: 0.2, jamThreshold: 30, jamChanceBase: 0.03, jamChanceMax: 0.20 } },
  WEAPON_COMBATPISTOL: { name: "Combat Pistol", caliber: "9mm", category: "pistol", fireRate: 140, magazineSize: 12, damageOverride: null, requiresLicense: true, licenseType: "porte_arma", durability: { maxDurability: 100, lossPerShot: 0.12, jamThreshold: 20, jamChanceBase: 0.015, jamChanceMax: 0.18 } },
  WEAPON_SMG: { name: "SMG", caliber: "9mm", category: "smg", fireRate: 75, magazineSize: 30, damageOverride: null, requiresLicense: true, licenseType: "porte_arma_automatica", durability: { maxDurability: 100, lossPerShot: 0.1, jamThreshold: 20, jamChanceBase: 0.025, jamChanceMax: 0.22 } },
  WEAPON_MICROSMG: { name: "Micro SMG", caliber: "9mm", category: "smg", fireRate: 60, magazineSize: 16, damageOverride: 18, requiresLicense: true, licenseType: "porte_arma_automatica", durability: { maxDurability: 100, lossPerShot: 0.18, jamThreshold: 25, jamChanceBase: 0.04, jamChanceMax: 0.30 } },
  WEAPON_CARBINERIFLE: { name: "Carbine Rifle", caliber: "5.56", category: "rifle", fireRate: 80, magazineSize: 30, damageOverride: null, requiresLicense: true, licenseType: "porte_arma_guerra", durability: { maxDurability: 100, lossPerShot: 0.08, jamThreshold: 15, jamChanceBase: 0.01, jamChanceMax: 0.12 } },
  WEAPON_ASSAULTRIFLE: { name: "Assault Rifle", caliber: "7.62", category: "rifle", fireRate: 90, magazineSize: 30, damageOverride: null, requiresLicense: true, licenseType: "porte_arma_guerra", durability: { maxDurability: 100, lossPerShot: 0.1, jamThreshold: 18, jamChanceBase: 0.015, jamChanceMax: 0.15 } },
  WEAPON_SNIPERRIFLE: { name: "Sniper Rifle", caliber: "7.62", category: "sniper", fireRate: 1500, magazineSize: 10, damageOverride: 65, requiresLicense: true, licenseType: "porte_arma_guerra", durability: { maxDurability: 100, lossPerShot: 0.25, jamThreshold: 15, jamChanceBase: 0.005, jamChanceMax: 0.08 } },
  WEAPON_PUMPSHOTGUN: { name: "Pump Shotgun", caliber: "12gauge", category: "shotgun", fireRate: 800, magazineSize: 8, damageOverride: null, requiresLicense: true, licenseType: "porte_arma", durability: { maxDurability: 100, lossPerShot: 0.12, jamThreshold: 20, jamChanceBase: 0.01, jamChanceMax: 0.10 } },
  WEAPON_SAWNOFFSHOTGUN: { name: "Sawed-Off Shotgun", caliber: "12gauge", category: "shotgun", fireRate: 600, magazineSize: 2, damageOverride: 60, requiresLicense: false, licenseType: null, durability: { maxDurability: 100, lossPerShot: 0.2, jamThreshold: 30, jamChanceBase: 0.035, jamChanceMax: 0.28 } },
};

export const CALIBERS: Record<string, CaliberConfig> = {
  "9mm": { name: "9mm Parabellum", penetration: 0.3, velocity: 370, baseDamage: 22, dropoffStart: 25, dropoffEnd: 80, dropoffMinDamage: 0.3, maxRange: 100 },
  ".45": { name: ".45 ACP", penetration: 0.35, velocity: 260, baseDamage: 28, dropoffStart: 20, dropoffEnd: 60, dropoffMinDamage: 0.35, maxRange: 80 },
  "5.56": { name: "5.56x45mm NATO", penetration: 0.65, velocity: 940, baseDamage: 35, dropoffStart: 100, dropoffEnd: 400, dropoffMinDamage: 0.4, maxRange: 500 },
  "7.62": { name: "7.62x51mm NATO", penetration: 0.8, velocity: 850, baseDamage: 48, dropoffStart: 150, dropoffEnd: 600, dropoffMinDamage: 0.45, maxRange: 800 },
  "12gauge": { name: "12 Gauge", penetration: 0.2, velocity: 400, baseDamage: 55, dropoffStart: 5, dropoffEnd: 30, dropoffMinDamage: 0.1, maxRange: 40 },
};

export const BODY_PARTS: Record<string, BodyPartConfig> = {
  head: { multiplier: 4.0, effect: "none", bleedChance: 0.9 },
  neck: { multiplier: 3.0, effect: "none", bleedChance: 0.95 },
  chest: { multiplier: 1.0, effect: "none", bleedChance: 0.5 },
  stomach: { multiplier: 0.9, effect: "none", bleedChance: 0.6 },
  left_arm: { multiplier: 0.55, effect: "reduce_accuracy", effectIntensity: 0.4, bleedChance: 0.4 },
  right_arm: { multiplier: 0.55, effect: "reduce_accuracy", effectIntensity: 0.5, bleedChance: 0.4 },
  left_leg: { multiplier: 0.45, effect: "reduce_speed", effectIntensity: 0.35, bleedChance: 0.35 },
  right_leg: { multiplier: 0.45, effect: "reduce_speed", effectIntensity: 0.35, bleedChance: 0.35 },
};

export const VESTS: VestConfig[] = [
  { name: "Colete Leve", absorption: 0.3, durability: 50, resist: 0.3 },
  { name: "Colete Médio", absorption: 0.5, durability: 100, resist: 0.5 },
  { name: "Colete Pesado", absorption: 0.7, durability: 150, resist: 0.7 },
  { name: "Colete Tático", absorption: 0.85, durability: 200, resist: 0.85 },
];

export const CATEGORY_LABELS: Record<string, string> = {
  pistol: "Pistolas",
  smg: "Sub-Metralhadoras",
  rifle: "Rifles",
  sniper: "Snipers",
  shotgun: "Escopetas",
};

export const CATEGORY_ICONS: Record<string, string> = {
  pistol: "🔫",
  smg: "⚡",
  rifle: "🎯",
  sniper: "🔭",
  shotgun: "💥",
};

export const PART_LABELS: Record<string, string> = {
  head: "Cabeça",
  neck: "Pescoço",
  chest: "Peito",
  stomach: "Estômago",
  left_arm: "Braço Esq.",
  right_arm: "Braço Dir.",
  left_leg: "Perna Esq.",
  right_leg: "Perna Dir.",
};

export const EFFECT_LABELS: Record<string, string> = {
  none: "—",
  reduce_accuracy: "↓ Precisão",
  reduce_speed: "↓ Velocidade",
};

export const BALANCE_PROFILES = {
  light_rp: { label: "Light RP", damageMultiplier: 0.7, recoilMultiplier: 0.6, spreadMultiplier: 0.5 },
  realistic: { label: "Realista", damageMultiplier: 1.0, recoilMultiplier: 1.0, spreadMultiplier: 1.0 },
  hardcore: { label: "Hardcore", damageMultiplier: 1.5, recoilMultiplier: 1.3, spreadMultiplier: 1.2 },
} as const;

export const PLAYER_HEALTH = 200;
