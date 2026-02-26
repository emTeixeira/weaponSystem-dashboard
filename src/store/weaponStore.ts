import { create } from "zustand";
import type { BalanceProfile, ConfigSnapshot, UserRole, WeaponConfig } from "@/types/weapon";
import { WEAPONS } from "@/constants";

interface WeaponState {
  // Data
  weapons: Record<string, WeaponConfig>;
  profile: BalanceProfile;
  role: UserRole;
  searchQuery: string;
  categoryFilter: string | null;

  // History (undo/redo)
  history: Array<{ weapons: Record<string, WeaponConfig>; profile: BalanceProfile }>;
  historyIndex: number;

  // Snapshots (versioning)
  snapshots: ConfigSnapshot[];

  // Actions
  setSearchQuery: (q: string) => void;
  setCategoryFilter: (cat: string | null) => void;
  setProfile: (profile: BalanceProfile) => void;
  setRole: (role: UserRole) => void;
  updateWeapon: (key: string, config: Partial<WeaponConfig>) => void;
  undo: () => void;
  redo: () => void;
  resetToDefault: () => void;
  saveSnapshot: (author: string, description: string) => void;
  restoreSnapshot: (id: string) => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

const MAX_HISTORY = 50;

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export const useWeaponStore = create<WeaponState>((set, get) => ({
  weapons: deepClone(WEAPONS),
  profile: "realistic",
  role: "admin",
  searchQuery: "",
  categoryFilter: null,
  history: [{ weapons: deepClone(WEAPONS), profile: "realistic" }],
  historyIndex: 0,
  snapshots: [],

  setSearchQuery: (q) => set({ searchQuery: q }),
  setCategoryFilter: (cat) => set({ categoryFilter: cat }),
  setProfile: (profile) => {
    const state = get();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push({ weapons: deepClone(state.weapons), profile });
    if (newHistory.length > MAX_HISTORY) newHistory.shift();
    set({ profile, history: newHistory, historyIndex: newHistory.length - 1 });
  },
  setRole: (role) => set({ role }),

  updateWeapon: (key, config) => {
    const state = get();
    if (state.role === "moderador") return; // read-only

    const newWeapons = {
      ...state.weapons,
      [key]: { ...state.weapons[key], ...config },
    };
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push({ weapons: deepClone(newWeapons), profile: state.profile });
    if (newHistory.length > MAX_HISTORY) newHistory.shift();
    set({ weapons: newWeapons, history: newHistory, historyIndex: newHistory.length - 1 });
  },

  undo: () => {
    const state = get();
    if (state.historyIndex <= 0) return;
    const newIndex = state.historyIndex - 1;
    const snap = state.history[newIndex];
    set({ weapons: deepClone(snap.weapons), profile: snap.profile, historyIndex: newIndex });
  },

  redo: () => {
    const state = get();
    if (state.historyIndex >= state.history.length - 1) return;
    const newIndex = state.historyIndex + 1;
    const snap = state.history[newIndex];
    set({ weapons: deepClone(snap.weapons), profile: snap.profile, historyIndex: newIndex });
  },

  resetToDefault: () => {
    const newHistory = [{ weapons: deepClone(WEAPONS), profile: "realistic" as BalanceProfile }];
    set({ weapons: deepClone(WEAPONS), profile: "realistic", history: newHistory, historyIndex: 0 });
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  saveSnapshot: (author, description) => {
    const state = get();
    const snapshot: ConfigSnapshot = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      author,
      description,
      weapons: deepClone(state.weapons),
      profile: state.profile,
    };
    set({ snapshots: [...state.snapshots, snapshot] });
  },

  restoreSnapshot: (id) => {
    const state = get();
    const snap = state.snapshots.find((s) => s.id === id);
    if (!snap) return;
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push({ weapons: deepClone(snap.weapons), profile: snap.profile });
    set({
      weapons: deepClone(snap.weapons),
      profile: snap.profile,
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },
}));
