// NUI Bridge — comunicação com FiveM backend
// Em ambiente de desenvolvimento (browser), simula as respostas.

function getResourceName(): string {
  if (typeof (window as any).GetParentResourceName === "function") {
    return (window as any).GetParentResourceName();
  }
  return "weaponsystem";
}

const isInGame = typeof (window as any).GetParentResourceName === "function";

export async function nuiFetch<T = any>(event: string, data: Record<string, unknown> = {}): Promise<T> {
  if (!isInGame) {
    console.log(`[NUI-DEV] ${event}`, data);
    return { ok: true } as T;
  }

  const resp = await fetch(`https://${getResourceName()}/${event}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return resp.json();
}

export async function sendWeaponUpdate(weaponKey: string, config: Record<string, unknown>) {
  return nuiFetch("updateWeapon", { weapon: weaponKey, config });
}

export async function sendProfileUpdate(profile: string) {
  return nuiFetch("updateProfile", { profile });
}

export async function requestAnalytics() {
  return nuiFetch("getAnalytics");
}
