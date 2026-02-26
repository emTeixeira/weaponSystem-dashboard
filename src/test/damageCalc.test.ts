import { describe, it, expect } from "vitest";
import { simulateCombat, calculateDistanceDropoff } from "@/utils/damageCalc";

describe("calculateDistanceDropoff", () => {
  it("returns 1 at zero distance", () => {
    expect(calculateDistanceDropoff("9mm", 0)).toBe(1);
  });

  it("returns 1 before dropoffStart", () => {
    expect(calculateDistanceDropoff("9mm", 10)).toBe(1);
  });

  it("returns dropoffMinDamage at dropoffEnd", () => {
    expect(calculateDistanceDropoff("9mm", 80)).toBeCloseTo(0.3, 2);
  });

  it("returns a value between min and 1 in the dropoff zone", () => {
    const v = calculateDistanceDropoff("9mm", 50);
    expect(v).toBeGreaterThan(0.3);
    expect(v).toBeLessThan(1);
  });

  it("returns 1 for unknown caliber", () => {
    expect(calculateDistanceDropoff("unknown", 50)).toBe(1);
  });
});

describe("simulateCombat", () => {
  it("returns valid result for chest shot", () => {
    const r = simulateCombat("WEAPON_PISTOL", 10, "chest", null, "realistic");
    expect(r.finalDamage).toBeGreaterThan(0);
    expect(r.shotsToKill).toBeGreaterThan(0);
    expect(r.estimatedTTK).toBeGreaterThanOrEqual(0);
  });

  it("headshot deals more than chest", () => {
    const head = simulateCombat("WEAPON_PISTOL", 10, "head", null, "realistic");
    const chest = simulateCombat("WEAPON_PISTOL", 10, "chest", null, "realistic");
    expect(head.finalDamage).toBeGreaterThan(chest.finalDamage);
  });

  it("vest reduces chest damage", () => {
    const vest = { name: "Test", absorption: 0.5, durability: 100, resist: 0.5 };
    const noVest = simulateCombat("WEAPON_PISTOL", 10, "chest", null, "realistic");
    const withVest = simulateCombat("WEAPON_PISTOL", 10, "chest", vest, "realistic");
    expect(withVest.finalDamage).toBeLessThan(noVest.finalDamage);
  });

  it("hardcore profile deals more damage", () => {
    const realistic = simulateCombat("WEAPON_PISTOL", 10, "chest", null, "realistic");
    const hardcore = simulateCombat("WEAPON_PISTOL", 10, "chest", null, "hardcore");
    expect(hardcore.finalDamage).toBeGreaterThan(realistic.finalDamage);
  });

  it("damage decreases with distance", () => {
    const close = simulateCombat("WEAPON_PISTOL", 5, "chest", null, "realistic");
    const far = simulateCombat("WEAPON_PISTOL", 70, "chest", null, "realistic");
    expect(far.finalDamage).toBeLessThan(close.finalDamage);
  });

  it("returns safe values for unknown weapon", () => {
    const r = simulateCombat("UNKNOWN", 10, "chest", null, "realistic");
    expect(r.finalDamage).toBe(0);
    expect(r.shotsToKill).toBe(Infinity);
  });
});
