export const SHAKE_THRESHOLD_MS = 1600;

export interface ShakeEnergy {
  energy: number;
}

export function addEnergy(state: ShakeEnergy, dtMs: number, intensity: number): ShakeEnergy {
  const rate = intensity > 0 ? intensity : -1.25;
  return {
    energy: Math.min(SHAKE_THRESHOLD_MS, Math.max(0, state.energy + Math.max(0, dtMs) * rate)),
  };
}

export function shakeProgress(state: ShakeEnergy): number {
  return state.energy / SHAKE_THRESHOLD_MS;
}

export function hasEnoughEnergy(state: ShakeEnergy): boolean {
  return state.energy >= SHAKE_THRESHOLD_MS;
}
