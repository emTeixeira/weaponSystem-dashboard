import { describe, it, expect } from "vitest";
import { WEAPONS, CALIBERS, BODY_PARTS, VESTS, BALANCE_PROFILES, PLAYER_HEALTH } from "@/constants";

describe("Weapon configs", () => {
  const weaponEntries = Object.entries(WEAPONS);

  it("should have at least one weapon", () => {
    expect(weaponEntries.length).toBeGreaterThan(0);
  });

  it.each(weaponEntries)("%s should reference an existing caliber", (key, w) => {
    expect(CALIBERS).toHaveProperty(w.caliber);
  });

  it.each(weaponEntries)("%s should have positive fireRate", (key, w) => {
    expect(w.fireRate).toBeGreaterThan(0);
  });

  it.each(weaponEntries)("%s should have positive magazineSize", (key, w) => {
    expect(w.magazineSize).toBeGreaterThan(0);
  });

  it.each(weaponEntries)("%s damageOverride should be null or positive", (key, w) => {
    if (w.damageOverride !== null) {
      expect(w.damageOverride).toBeGreaterThan(0);
    }
  });

  it.each(weaponEntries)("%s durability values should be in valid ranges", (key, w) => {
    const d = w.durability;
    expect(d.maxDurability).toBeGreaterThan(0);
    expect(d.lossPerShot).toBeGreaterThan(0);
    expect(d.lossPerShot).toBeLessThan(d.maxDurability);
    expect(d.jamThreshold).toBeGreaterThanOrEqual(0);
    expect(d.jamThreshold).toBeLessThanOrEqual(d.maxDurability);
    expect(d.jamChanceBase).toBeGreaterThanOrEqual(0);
    expect(d.jamChanceBase).toBeLessThanOrEqual(1);
    expect(d.jamChanceMax).toBeGreaterThanOrEqual(d.jamChanceBase);
    expect(d.jamChanceMax).toBeLessThanOrEqual(1);
  });

  it.each(weaponEntries)("%s should have a valid category", (key, w) => {
    expect(["pistol", "smg", "rifle", "sniper", "shotgun"]).toContain(w.category);
  });
});

describe("Caliber configs", () => {
  const caliberEntries = Object.entries(CALIBERS);

  it.each(caliberEntries)("%s should have penetration between 0 and 1", (key, c) => {
    expect(c.penetration).toBeGreaterThanOrEqual(0);
    expect(c.penetration).toBeLessThanOrEqual(1);
  });

  it.each(caliberEntries)("%s dropoffStart should be less than dropoffEnd", (key, c) => {
    expect(c.dropoffStart).toBeLessThan(c.dropoffEnd);
  });

  it.each(caliberEntries)("%s dropoffEnd should be <= maxRange", (key, c) => {
    expect(c.dropoffEnd).toBeLessThanOrEqual(c.maxRange);
  });

  it.each(caliberEntries)("%s dropoffMinDamage should be between 0 and 1", (key, c) => {
    expect(c.dropoffMinDamage).toBeGreaterThan(0);
    expect(c.dropoffMinDamage).toBeLessThanOrEqual(1);
  });

  it.each(caliberEntries)("%s baseDamage should be positive", (key, c) => {
    expect(c.baseDamage).toBeGreaterThan(0);
  });
});

describe("Body part configs", () => {
  it("should contain head with multiplier >= 3", () => {
    expect(BODY_PARTS.head.multiplier).toBeGreaterThanOrEqual(3);
  });

  it.each(Object.entries(BODY_PARTS))("%s bleedChance should be between 0 and 1", (key, p) => {
    expect(p.bleedChance).toBeGreaterThanOrEqual(0);
    expect(p.bleedChance).toBeLessThanOrEqual(1);
  });

  it.each(Object.entries(BODY_PARTS))("%s multiplier should be positive", (key, p) => {
    expect(p.multiplier).toBeGreaterThan(0);
  });
});

describe("Vest configs", () => {
  it.each(VESTS)("$name absorption should be between 0 and 1", (v) => {
    expect(v.absorption).toBeGreaterThan(0);
    expect(v.absorption).toBeLessThanOrEqual(1);
  });

  it("vests should be sorted by absorption ascending", () => {
    for (let i = 1; i < VESTS.length; i++) {
      expect(VESTS[i].absorption).toBeGreaterThanOrEqual(VESTS[i - 1].absorption);
    }
  });
});

describe("Balance profiles", () => {
  it.each(Object.entries(BALANCE_PROFILES))("%s damageMultiplier should be positive", (key, p) => {
    expect(p.damageMultiplier).toBeGreaterThan(0);
  });

  it("PLAYER_HEALTH should be positive", () => {
    expect(PLAYER_HEALTH).toBeGreaterThan(0);
  });
});
