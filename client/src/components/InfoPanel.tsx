/** Observatory Ledger style note: live scientific values are shown as evidence, with units and approximation boundaries visible. */

import { AlertTriangle, ArrowDownRight, ArrowUpRight, Info, Radio, Shield } from "lucide-react";
import { getPhysicsMetrics } from "../lib/physics";
import type { SimulationState } from "../lib/simulation";

export function InfoPanel({ state, fps, onClose }: { state: SimulationState; fps: number; onClose?: () => void }) {
  const metrics = getPhysicsMetrics(state.mass, state.mode === "SCHWARZSCHILD" ? 0 : state.spin, state.innerRadius);
  const danger = state.distance < metrics.horizonRadiusRg + 0.45;
  return <aside className="info-panel">
    <div className="info-head"><div><span className="eyebrow">LIVE READOUT / R₊</span><h2>Field measurements</h2></div>{onClose && <button className="close-button" onClick={onClose}>×</button>}</div>
    <div className="metric-hero"><span className="metric-label">OBSERVER DISTANCE</span><strong>{state.distance.toFixed(2)} <small>Rg</small></strong><div className="metric-track"><i style={{ width: `${Math.min(100, (state.distance / 42) * 100)}%` }} /></div><span className="metric-note">{state.distance < 8 ? "Strong-field observation" : "Far-field observation"}</span></div>
    {danger && <div className="danger-callout"><AlertTriangle size={15} /><span><b>DANGEROUS REGION</b><small>Exploration mode is visual only. This does not model a human observer’s experience.</small></span></div>}
    <div className="metric-list"><div><span>Mass</span><b>{(state.mass / 1_000_000).toFixed(2)} M☉</b></div><div><span>Spin parameter a*</span><b>{(state.mode === "SCHWARZSCHILD" ? 0 : state.spin).toFixed(3)}</b></div><div><span>Event horizon R₊</span><b>{metrics.horizonRadiusRg.toFixed(3)} Rg</b></div><div><span>Schwarzschild radius</span><b>{metrics.schwarzschildRadiusKm.toExponential(2)} km</b></div><div><span>ISCO</span><b>{metrics.iscoRadiusRg.toFixed(3)} Rg</b></div><div><span>Orbital velocity</span><b>{metrics.orbitalVelocityC.toFixed(3)} c</b></div><div><span>Inclination</span><b>{((state.inclination * 180) / Math.PI).toFixed(0)}°</b></div><div><span>Simulation time</span><b>{state.simulationTime.toFixed(1)} s</b></div></div>
    <div className="signal-card"><div className="signal-card-head"><span><Radio size={14} /> SIGNAL MODEL</span><b>APPROX.</b></div><p>Disk emission uses a GPU analytical lensing field with relativistic Doppler beaming and gravitational redshift modulation.</p><div className="signal-bars"><i /><i /><i /><i /><i /></div></div>
    <div className="info-footer"><span><Shield size={13} /> {state.quality} RENDER</span><span className={fps < 28 ? "warn" : ""}>{Math.round(fps)} FPS</span></div>
    <div className="info-legend"><span><ArrowUpRight size={12} /> APPROACHING SIDE</span><span><ArrowDownRight size={12} /> RECEDING SIDE</span><span><Info size={12} /> VISUAL MODEL</span></div>
  </aside>;
}

