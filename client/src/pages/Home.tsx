/** Observatory Ledger style note: this page composes the instrument asymmetrically—viewport first, controls second, evidence always nearby. */

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Activity, CircleHelp, Eye, EyeOff, Menu, MousePointer2, PanelRight, RotateCcw, ScanSearch, SlidersHorizontal, X } from "lucide-react";
import { ScientificViewport } from "../components/ScientificViewport";
import { DEFAULT_STATE, QUALITY_PRESETS, type QualityMode, type SimulationState, type TestObjectType } from "../lib/simulation";
import { presetState, type PresetName } from "../lib/presets";

const brandMark = "https://relativobs-c4fieagf.manus.space/manus-storage/relativistic-observer-mark_47202588.png";
const ControlPanel = lazy(() => import("../components/ControlPanel").then(({ ControlPanel }) => ({ default: ControlPanel })));
const InfoPanel = lazy(() => import("../components/InfoPanel").then(({ InfoPanel }) => ({ default: InfoPanel })));

export default function Home() {
  const [state, setState] = useState<SimulationState>(DEFAULT_STATE); const [fps, setFps] = useState(60); const [showInfo, setShowInfo] = useState(true); const [showControls, setShowControls] = useState(true); const [mobileSheet, setMobileSheet] = useState<"controls" | "info" | null>(null); const [railMode, setRailMode] = useState<"observe" | "objects" | "guide">("observe");
  const slowFrames = useRef(0); const goodFrames = useRef(0);
  const update = useCallback((patch: Partial<SimulationState>) => setState((current) => ({ ...current, ...patch })), []);
  const setQuality = useCallback((quality: QualityMode) => update({ quality, ...QUALITY_PRESETS[quality] }), [update]);
  const applyPreset = useCallback((name: string) => update(presetState(name as PresetName)), [update]);
  const reset = useCallback(() => setState(DEFAULT_STATE), []);
  const addObject = useCallback((type: TestObjectType) => setState((current) => ({ ...current, objects: [...current.objects, { id: Date.now(), type, radius: 2.4 + current.objects.length * 0.65, phase: current.objects.length * 1.1, velocity: 0.34 }] })), []);
  const orbitCamera = useCallback((dx: number, dy: number) => setState((current) => ({ ...current, azimuth: current.azimuth + dx * 0.008, inclination: Math.max(0, Math.min(Math.PI / 2, current.inclination + dy * 0.006)), preset: "CUSTOM" })), []);
  const zoomCamera = useCallback((delta: number) => setState((current) => ({ ...current, distance: Math.max(2.1, Math.min(42, current.distance + delta * 0.014)), preset: "CUSTOM" })), []);
  const resetCamera = useCallback(() => update({ distance: 12, inclination: 0.83, azimuth: 0.18, fov: 46, preset: "CUSTOM" }), [update]);
  const selectRail = useCallback((mode: "observe" | "objects" | "guide") => { setRailMode(mode); if (mode === "observe") { setShowControls(true); setShowInfo(true); } else if (mode === "objects") { setShowControls(true); setShowInfo(false); } else { setShowControls(false); setShowInfo(true); } }, []);
  const enterCinematic = useCallback(() => setState((current) => ({ ...current, cinematic: !current.cinematic })), []);
  const onFps = useCallback((value: number) => setFps(value), []);

  useEffect(() => { const timer = window.setInterval(() => setState((current) => ({ ...current, simulationTime: current.simulationTime + current.timeScale * 0.25 })), 250); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    if (!state.autoQuality) return;
    if (fps < 27) { slowFrames.current += 1; goodFrames.current = 0; } else if (fps > 52) { goodFrames.current += 1; slowFrames.current = 0; } else { slowFrames.current = 0; goodFrames.current = 0; }
    if (slowFrames.current >= 5) { slowFrames.current = 0; const next = state.quality === "ULTRA" ? "HIGH" : state.quality === "HIGH" ? "MEDIUM" : "LOW"; if (next !== state.quality) setQuality(next); }
    if (goodFrames.current >= 16) { goodFrames.current = 0; const next = state.quality === "LOW" ? "MEDIUM" : state.quality === "MEDIUM" ? "HIGH" : "ULTRA"; if (next !== state.quality) setQuality(next); }
  }, [fps, state.autoQuality, state.quality, setQuality]);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && state.cinematic) enterCinematic(); if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); enterCinematic(); } if (event.key === " ") { event.preventDefault(); update({ timeMode: state.timeMode === "PAUSED" ? "NORMAL" : "PAUSED", timeScale: state.timeMode === "PAUSED" ? 1 : 0 }); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [enterCinematic, state.cinematic, state.timeMode, update]);

  const panelClass = useMemo(() => `app-shell ${state.cinematic ? "is-cinematic" : ""} ${showControls ? "controls-open" : "controls-collapsed"} ${showInfo ? "info-open" : "info-collapsed"}`, [showControls, showInfo, state.cinematic]);
  if (state.cinematic) return <div className="cinematic-shell"><ScientificViewport state={state} onFps={onFps} onOrbit={orbitCamera} onZoom={zoomCamera} /><div className="cinematic-top"><img src={brandMark} alt="Relativistic Observer mark" /><span>RELATIVISTIC OBSERVER / CAPTURE VIEW</span><button onClick={enterCinematic}><X size={17} /> RETURN</button></div><div className="cinematic-bottom"><span>GARGANTUA / {state.quality}</span><span>{Math.round(fps)} FPS</span><span>ESC TO RETURN</span></div></div>;

  return <main className={panelClass}>
    <header className="topbar"><div className="brand"><img src={brandMark} alt="Relativistic Observer mark" /><div><strong>RELATIVISTIC<br /><span>OBSERVER</span></strong><small>REAL-TIME FIELD INSTRUMENT</small></div></div><div className="topbar-center"><span className="status-pip" /> <span>FIELD LINK ACTIVE</span><span className="topbar-divider" /><span>WEBGL2 / GPU PASS</span></div><div className="topbar-actions"><button className="top-action" onClick={() => setShowControls((value) => !value)}><SlidersHorizontal size={15} /><span>TUNE</span></button><button className="top-action" onClick={() => setShowInfo((value) => !value)}><PanelRight size={15} /><span>MEASURE</span></button><button className="cinematic-top-button" onClick={enterCinematic}><Eye size={15} /> CAPTURE VIEW</button></div></header>
    <div className="workspace">
      <nav className="left-rail"><div className="rail-top"><span className="rail-index">01</span><span className="rail-line" /></div><button className={`rail-button ${railMode === "observe" ? "active" : ""}`} title="Observation" onClick={() => selectRail("observe")}><ScanSearch size={17} /><span>OBSERVE</span></button><button className={`rail-button ${railMode === "objects" ? "active" : ""}`} title="Objects and test probes" onClick={() => selectRail("objects")}><Activity size={17} /><span>OBJECTS</span></button><button className={`rail-button ${railMode === "guide" ? "active" : ""}`} title="Measurement guide" onClick={() => selectRail("guide")}><CircleHelp size={17} /><span>GUIDE</span></button><div className="rail-bottom"><span>R₊</span><span className="rail-rotate">a*</span></div></nav>
      <section className="viewport-area"><ScientificViewport state={state} onFps={onFps} onOrbit={orbitCamera} onZoom={zoomCamera} /><div className="viewport-toolbar"><button onClick={() => update({ showLabels: !state.showLabels })}>{state.showLabels ? <EyeOff size={14} /> : <Eye size={14} />}<span>{state.showLabels ? "HIDE LABELS" : "SHOW LABELS"}</span></button><span className="toolbar-divider" /><span>DRAG TO ORBIT · SCROLL TO ZOOM</span><MousePointer2 size={13} /></div><div className="distance-marker"><span>D / Rg</span><b>{state.distance.toFixed(2)}</b><i /></div><div className="approach-note"><span className="amber-dot" /> DOPPLER BEAMING <b>{state.doppler.toFixed(2)}</b></div></section>
      {showControls && <Suspense fallback={null}><ControlPanel state={state} update={update} setQuality={setQuality} onPreset={applyPreset} onReset={reset} onResetCamera={resetCamera} onAddObject={addObject} onCinematic={enterCinematic} fps={fps} focusSection={railMode === "objects" ? "objects" : undefined} /></Suspense>}{showInfo && <Suspense fallback={null}><InfoPanel state={state} fps={fps} /></Suspense>}
    </div>
    <footer className="statusbar"><div><span className="status-label">MODEL</span><b>{state.mode === "KERR" ? "KERR / ROTATING" : "SCHWARZSCHILD / STATIC"}</b></div><div><span className="status-label">INCLINATION</span><b>{((state.inclination * 180) / Math.PI).toFixed(0)}°</b></div><div><span className="status-label">TIME</span><b>{state.timeMode} / {state.timeScale.toFixed(1)}×</b></div><div><span className="status-label">FPS</span><b className={fps < 28 ? "warn" : ""}>{Math.round(fps)}</b></div><div className="statusbar-actions"><button onClick={reset}><RotateCcw size={13} /> RESET</button><button onClick={() => setMobileSheet(showControls ? "info" : "controls")} className="mobile-only"><Menu size={15} /></button></div></footer>
    {mobileSheet && <div className="mobile-sheet-backdrop" onClick={() => setMobileSheet(null)}><div className="mobile-sheet" onClick={(e) => e.stopPropagation()}><button className="sheet-close" onClick={() => setMobileSheet(null)}>×</button><Suspense fallback={null}>{mobileSheet === "info" ? <InfoPanel state={state} fps={fps} /> : <ControlPanel state={state} update={update} setQuality={setQuality} onPreset={applyPreset} onReset={reset} onResetCamera={resetCamera} onAddObject={addObject} onCinematic={enterCinematic} fps={fps} focusSection={railMode === "objects" ? "objects" : undefined} />}</Suspense></div></div>}
  </main>;
}
