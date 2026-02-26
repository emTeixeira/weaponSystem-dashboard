import type { WeaponConfig } from "@/types/weapon";
import { CALIBERS } from "@/constants";

export function exportAsJSON(weapons: Record<string, WeaponConfig>) {
  const blob = new Blob([JSON.stringify(weapons, null, 2)], { type: "application/json" });
  downloadBlob(blob, "weapons-config.json");
}

export function exportAsCSV(weapons: Record<string, WeaponConfig>) {
  const headers = ["Key", "Name", "Category", "Caliber", "Damage", "FireRate", "Magazine", "License", "Durability"];
  const rows = Object.entries(weapons).map(([key, w]) => {
    const cal = CALIBERS[w.caliber];
    const dmg = w.damageOverride ?? cal?.baseDamage ?? 0;
    return [key, w.name, w.category, w.caliber, dmg, w.fireRate, w.magazineSize, w.requiresLicense ? "Sim" : "Não", w.durability.maxDurability].join(",");
  });
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  downloadBlob(blob, "weapons-config.csv");
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
