/** Observatory Ledger style note: presets are field-notebook configurations, not fake buttons. Each one changes the live instrument state. */

import type { SimulationState } from "./simulation";
export type PresetName = "GARGANTUA" | "SCHWARZSCHILD" | "RAPID KERR" | "EDGE-ON" | "FACE-ON" | "EXTREME LENSING" | "PHOTON RING" | "EMPTY SPACE" | "CUSTOM";
export const PRESET_NAMES: PresetName[] = ["GARGANTUA", "SCHWARZSCHILD", "RAPID KERR", "EDGE-ON", "FACE-ON", "EXTREME LENSING", "PHOTON RING", "EMPTY SPACE"];

export function presetState(name: PresetName): Partial<SimulationState> {
  const base: Partial<SimulationState> = { preset: name, timeMode: "NORMAL", timeScale: 1, showDisk: true };
  switch (name) {
    case "SCHWARZSCHILD": return { ...base, mode: "SCHWARZSCHILD", spin: 0, inclination: 0.78, distance: 16, lensing: 0.88, diskBrightness: 0.85 };
    case "RAPID KERR": return { ...base, mode: "KERR", spin: 0.96, inclination: 0.64, distance: 14, lensing: 1, photonRingOrder: 3 };
    case "EDGE-ON": return { ...base, mode: "KERR", spin: 0.82, inclination: 1.48, distance: 18, lensing: 0.94, diskThickness: 0.06 };
    case "FACE-ON": return { ...base, mode: "KERR", spin: 0.75, inclination: 0.05, distance: 18, lensing: 0.72, diskThickness: 0.1 };
    case "EXTREME LENSING": return { ...base, mode: "KERR", spin: 0.9, inclination: 0.94, distance: 5.8, lensing: 1, lensingQuality: 1, photonRingOrder: 4, photonRingBrightness: 1.2 };
    case "PHOTON RING": return { ...base, mode: "KERR", spin: 0.68, inclination: 0.72, distance: 7.5, lensing: 1, photonRingOrder: 5, photonRingBrightness: 1.55, photonRingSharpness: 1.5 };
    case "EMPTY SPACE": return { ...base, showDisk: false, diskBrightness: 0, lensing: 0.54, distance: 20, photonRingBrightness: 0.8 };
    case "GARGANTUA": default: return { ...base, mode: "KERR", spin: 0.88, inclination: 0.83, distance: 12, lensing: 0.96, lensingQuality: 0.88, diskTemperature: 0.86, diskDensity: 0.85, diskBrightness: 1.15, photonRingOrder: 3, photonRingBrightness: 0.94 };
  }
}

