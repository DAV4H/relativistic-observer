import { describe, expect, it } from "vitest";
import { getPhysicsMetrics, kerrHorizonRadiusRg, kerrIscoRadiusRg, validateSpin } from "../client/src/lib/physics";

describe("black-hole physics helpers", () => {
  it("returns the Schwarzschild horizon at two gravitational radii", () => expect(kerrHorizonRadiusRg(0)).toBeCloseTo(2, 6));
  it("moves the prograde ISCO inward as spin increases", () => expect(kerrIscoRadiusRg(0.9)).toBeLessThan(kerrIscoRadiusRg(0)));
  it("clamps invalid spin values to the supported Kerr range", () => { expect(validateSpin(4)).toBeCloseTo(0.998); expect(validateSpin(-4)).toBeCloseTo(-0.998); });
  it("never returns unstable metrics for a valid mass", () => { const metrics = getPhysicsMetrics(10_000_000, 0.8, 2); expect(metrics.horizonRadiusKm).toBeGreaterThan(0); expect(metrics.iscoRadiusRg).toBeGreaterThan(metrics.horizonRadiusRg); });
});
