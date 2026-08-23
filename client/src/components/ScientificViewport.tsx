/** Observatory Ledger style note: the viewport is the instrument—edge-anchored, cinematic, and legible without UI chrome. */

import { useEffect, useRef } from "react";
import { RelativisticRenderer } from "../rendering/RelativisticRenderer";
import type { SimulationState } from "../lib/simulation";

export function ScientificViewport({ state, onFps, onOrbit, onZoom }: { state: SimulationState; onFps: (fps:number)=>void; onOrbit?: (dx:number, dy:number)=>void; onZoom?: (delta:number)=>void }) {
  const canvasRef=useRef<HTMLCanvasElement>(null); const rendererRef=useRef<RelativisticRenderer|null>(null);
  const pointerRef=useRef<{ id:number; x:number; y:number }|null>(null);
  useEffect(()=>{ if(!canvasRef.current)return; const renderer=new RelativisticRenderer(canvasRef.current,onFps); rendererRef.current=renderer; return()=>{ renderer.dispose(); rendererRef.current=null; }; },[onFps]);
  useEffect(()=>{rendererRef.current?.applyState(state);},[state]);
  return <div className="viewport-shell" onPointerDown={(event)=>{ pointerRef.current={id:event.pointerId,x:event.clientX,y:event.clientY}; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={(event)=>{ const pointer=pointerRef.current; if(!pointer||pointer.id!==event.pointerId)return; onOrbit?.(event.clientX-pointer.x,event.clientY-pointer.y); pointer.x=event.clientX; pointer.y=event.clientY; }} onPointerUp={()=>{pointerRef.current=null;}} onPointerCancel={()=>{pointerRef.current=null;}} onWheel={(event)=>{ event.preventDefault(); onZoom?.(event.deltaY); }}><div className="viewport-ambient"/><canvas ref={canvasRef} aria-label="Real-time procedural black-hole visualization"/><div className="viewport-vignette"/><div className="viewport-corner viewport-corner--tl"/><div className="viewport-corner viewport-corner--br"/><div className="viewport-readout viewport-readout--top-left"><span className="readout-kicker">OBSERVATION / 01</span><strong>RELATIVISTIC FIELD</strong></div><div className="viewport-readout viewport-readout--top-right"><span className="readout-dot"/> LIVE GPU PASS</div><div className="viewport-readout viewport-readout--bottom-right">SCROLL TO APPROACH / WEBGL2</div></div>;
}
