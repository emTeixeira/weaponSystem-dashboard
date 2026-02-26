import type { SimulationResult, BalanceProfile, VestConfig } from "@/types/weapon";
import { CALIBERS, BODY_PARTS, BALANCE_PROFILES, PLAYER_HEALTH, WEAPONS } from "@/constants";

export function calculateDistanceDropoff(caliber: string, distance: number): number {
  const cal = CALIBERS[caliber];
  if (!cal) return 1;
  if (distance <= cal.dropoffStart) return 1;
  if (distance >= cal.dropoffEnd) return cal.dropoffMinDamage;
  const ratio = (distance - cal.dropoffStart) / (cal.dropoffEnd - cal.dropoffStart);
  return 1 - ratio * (1 - cal.dropoffMinDamage);
}

export function simulateCombat(
  weaponKey: string,
  distance: number,
  bodyPart: string,
  vest: VestConfig | null,
  profile: BalanceProfile,
  weaponsOverride?: Record<string, typeof WEAPONS[string]>
): SimulationResult {
  const weapons = weaponsOverride ?? WEAPONS;
  const weapon = weapons[weaponKey];
  if (!weapon) {
    return { finalDamage: 0, shotsToKill: Infinity, estimatedTTK: Infinity, damageBreakdown: { baseDamage: 0, bodyMultiplier: 1, vestReduction: 0, distanceDropoff: 1, profileMultiplier: 1 } };
  }

  const caliber = CALIBERS[weapon.caliber];
  const baseDmg = weapon.damageOverride ?? caliber?.baseDamage ?? 0;
  const bodyMult = BODY_PARTS[bodyPart]?.multiplier ?? 1;
  const dropoff = calculateDistanceDropoff(weapon.caliber, distance);
  const profileMult = BALANCE_PROFILES[profile].damageMultiplier;

  let dmg = baseDmg * bodyMult * dropoff * profileMult;

  let vestReduction = 0;
  if (vest && bodyPart === "chest") {
    const penetration = caliber?.penetration ?? 0;
    const effectiveAbsorption = vest.absorption * (1 - penetration);
    vestReduction = dmg * effectiveAbsorption;
    dmg -= vestReduction;
  }

  dmg = Math.max(1, Math.round(dmg * 100) / 100);
  const shotsToKill = Math.ceil(PLAYER_HEALTH / dmg);
  const estimatedTTK = (shotsToKill - 1) * weapon.fireRate; // ms

  return {
    finalDamage: dmg,
    shotsToKill,
    estimatedTTK,
    damageBreakdown: {
      baseDamage: baseDmg,
      bodyMultiplier: bodyMult,
      vestReduction: Math.round(vestReduction * 100) / 100,
      distanceDropoff: Math.round(dropoff * 1000) / 1000,
      profileMultiplier: profileMult,
    },
  };
}
