/** Observatory Ledger style note: shared vocabulary for the instrument; every UI control maps to a real simulation value. */

import type { BlackHoleMode } from "./physics";

export type QualityMode = "LOW" | "MEDIUM" | "HIGH" | "ULTRA";
export type TimeMode = "PAUSED" | "SLOW" | "NORMAL" | "FAST" | "EXTREME";
export type TestObjectType = "spacecraft" | "probe" | "particle" | "star" | "planet" | "dust cloud" | "photon";

export interface TestObject { id: number; type: TestObjectType; radius: number; phase: number; velocity: number; }

export interface SimulationState {
  mode: BlackHoleMode;
  preset: string;
  mass: number;
  spin: number;
  distance: number;
  inclination: number;
  azimuth: number;
  fov: number;
  diskTemperature: number;
  diskDensity: number;
  diskBrightness: number;
  diskThickness: number;
  innerRadius: number;
  outerRadius: number;
  turbulence: number;
  turbulenceScale: number;
  hotspotIntensity: number;
  hotspotCount: number;
  accretionRate: number;
  rotationSpeed: number;
  lensing: number;
  lensingQuality: number;
  doppler: number;
  redshift: number;
  frameDragging: number;
  photonRings: boolean;
  photonRingBrightness: number;
  photonRingThickness: number;
  photonRingSharpness: number;
  photonRingOrder: number;
  starDensity: number;
  starBrightness: number;
  starSize: number;
  backgroundBrightness: number;
  milkyWay: number;
  backgroundRotation: number;
  quality: QualityMode;
  resolutionScale: number;
  autoQuality: boolean;
  postProcessing: boolean;
  showShadow: boolean;
  showDisk: boolean;
  showRays: boolean;
  showGrid: boolean;
  showLabels: boolean;
  timeMode: TimeMode;
  timeScale: number;
  simulationTime: number;
  cinematic: boolean;
  objects: TestObject[];
}

export const DEFAULT_STATE: SimulationState = {
  mode: "KERR", preset: "GARGANTUA", mass: 10_000_000, spin: 0.88, distance: 12, inclination: 0.83, azimuth: 0.18, fov: 46,
  diskTemperature: 0.86, diskDensity: 0.85, diskBrightness: 1.15, diskThickness: 0.085, innerRadius: 1.7, outerRadius: 6.8,
  turbulence: 0.56, turbulenceScale: 3.2, hotspotIntensity: 0.52, hotspotCount: 3, accretionRate: 0.68, rotationSpeed: 0.42,
  lensing: 0.96, lensingQuality: 0.88, doppler: 0.92, redshift: 0.78, frameDragging: 0.86, photonRings: true,
  photonRingBrightness: 0.94, photonRingThickness: 0.62, photonRingSharpness: 1.25, photonRingOrder: 3, starDensity: 0.42,
  starBrightness: 0.62, starSize: 0.72, backgroundBrightness: 0.38, milkyWay: 0.18, backgroundRotation: 0.05,
  quality: "MEDIUM", resolutionScale: 0.78, autoQuality: true, postProcessing: true, showShadow: true, showDisk: true,
  showRays: false, showGrid: false, showLabels: true, timeMode: "NORMAL", timeScale: 1, simulationTime: 0, cinematic: false, objects: [],
};

export const QUALITY_PRESETS: Record<QualityMode, Pick<SimulationState, "resolutionScale" | "lensingQuality" | "starDensity" | "turbulence" | "photonRingOrder" | "postProcessing">> = {
  LOW: { resolutionScale: 0.5, lensingQuality: 0.32, starDensity: 0.22, turbulence: 0.25, photonRingOrder: 1, postProcessing: false },
  MEDIUM: { resolutionScale: 0.78, lensingQuality: 0.62, starDensity: 0.42, turbulence: 0.56, photonRingOrder: 3, postProcessing: true },
  HIGH: { resolutionScale: 0.96, lensingQuality: 0.84, starDensity: 0.62, turbulence: 0.74, photonRingOrder: 4, postProcessing: true },
  ULTRA: { resolutionScale: 1, lensingQuality: 1, starDensity: 0.82, turbulence: 0.88, photonRingOrder: 5, postProcessing: true },
};

export function timeScaleFor(mode: TimeMode) { return { PAUSED: 0, SLOW: 0.18, NORMAL: 1, FAST: 4, EXTREME: 16 }[mode]; }

