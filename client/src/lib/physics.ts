/** Observatory Ledger style note: this module is the quiet measurement layer—precise, candid, and never visually decorative. */

export const SOLAR_MASS_RADIUS_KM = 1.476625;

export type BlackHoleMode = "KERR" | "SCHWARZSCHILD";

export interface PhysicsMetrics {
  gravitationalRadiusKm: number;
  schwarzschildRadiusKm: number;
  horizonRadiusRg: number;
  horizonRadiusKm: number;
  iscoRadiusRg: number;
  iscoRadiusKm: number;
  orbitalVelocityC: number;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}

export function validateSpin(spin: number) {
  return clamp(spin, -0.998, 0.998);
}

export function gravitationalRadiusKm(massSolar: number) {
  return Math.max(0.001, massSolar) * SOLAR_MASS_RADIUS_KM;
}

export function schwarzschildRadiusKm(massSolar: number) {
  return 2 * gravitationalRadiusKm(massSolar);
}

/** Kerr outer horizon radius in gravitational-radius units. */
export function kerrHorizonRadiusRg(spin: number) {
  const a = validateSpin(spin);
  return 1 + Math.sqrt(Math.max(0, 1 - a * a));
}

/** Bardeen-style equatorial ISCO approximation in gravitational-radius units. */
export function kerrIscoRadiusRg(spin: number) {
  const a = validateSpin(spin);
  const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(1 - a));
  const z2 = Math.sqrt(3 * a * a + z1 * z1);
  const sign = a >= 0 ? 1 : -1;
  return 3 + z2 - sign * Math.sqrt(Math.max(0, (3 - z1) * (3 + z1 + 2 * z2)));
}

export function orbitalVelocityC(radiusRg: number, spin: number) {
  const radius = Math.max(kerrHorizonRadiusRg(spin) + 0.08, radiusRg);
  const frameDragging = validateSpin(spin) / Math.max(radius * radius * radius, 0.1);
  return clamp(Math.sqrt(1 / (2 * radius)) + frameDragging * 0.16, 0.03, 0.94);
}

export function getPhysicsMetrics(massSolar: number, spin: number, diskRadiusRg: number): PhysicsMetrics {
  const safeMass = Math.max(0.001, massSolar);
  const a = validateSpin(spin);
  const rg = gravitationalRadiusKm(safeMass);
  const horizonRg = kerrHorizonRadiusRg(a);
  const iscoRg = kerrIscoRadiusRg(a);
  return {
    gravitationalRadiusKm: rg,
    schwarzschildRadiusKm: 2 * rg,
    horizonRadiusRg: horizonRg,
    horizonRadiusKm: horizonRg * rg,
    iscoRadiusRg: iscoRg,
    iscoRadiusKm: iscoRg * rg,
    orbitalVelocityC: orbitalVelocityC(Math.max(iscoRg, diskRadiusRg), a),
  };
}

