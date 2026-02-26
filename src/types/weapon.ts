// Core weapon system types

export interface WeaponDurability {
  maxDurability: number;
  lossPerShot: number;
  jamThreshold: number;
  jamChanceBase: number;
  jamChanceMax: number;
}

export interface WeaponConfig {
  name: string;
  caliber: string;
  category: string;
  fireRate: number;
  magazineSize: number;
  damageOverride: number | null;
  requiresLicense: boolean;
  licenseType: string | null;
  durability: WeaponDurability;
}

export interface CaliberConfig {
  name: string;
  penetration: number;
  velocity: number;
  baseDamage: number;
  dropoffStart: number;
  dropoffEnd: number;
  dropoffMinDamage: number;
  maxRange: number;
}

export interface BodyPartConfig {
  multiplier: number;
  effect: string;
  effectIntensity?: number;
  bleedChance: number;
}

export interface VestConfig {
  name: string;
  absorption: number;
  durability: number;
  resist: number;
}

export type BalanceProfile = "light_rp" | "realistic" | "hardcore";

export type UserRole = "admin" | "balanceador" | "moderador";

export interface ConfigSnapshot {
  id: string;
  timestamp: number;
  author: string;
  description: string;
  weapons: Record<string, WeaponConfig>;
  profile: BalanceProfile;
}

export interface AnalyticsData {
  weaponUsage: Record<string, number>;
  headshotRate: Record<string, number>;
  avgTTK: Record<string, number>;
  avgAccuracy: Record<string, number>;
  avgKillDistance: Record<string, number>;
  topWeapon24h: string;
}

export interface SimulationResult {
  finalDamage: number;
  shotsToKill: number;
  estimatedTTK: number;
  damageBreakdown: {
    baseDamage: number;
    bodyMultiplier: number;
    vestReduction: number;
    distanceDropoff: number;
    profileMultiplier: number;
  };
}
