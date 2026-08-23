/** Observatory Ledger style note: the expensive visual work lives in one fullscreen GPU pass; measured effects beat decorative complexity. */

import * as THREE from "three";
import type { SimulationState } from "../lib/simulation";

const vertexShader = `out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const fragmentShader = `precision highp float;
out vec4 outColor;
in vec2 vUv;
uniform vec2 uResolution; uniform float uTime; uniform float uDistance; uniform float uMass; uniform float uInclination; uniform float uAzimuth; uniform float uFov; uniform float uSpin;
uniform float uDiskTemperature; uniform float uDiskDensity; uniform float uDiskBrightness; uniform float uDiskThickness; uniform float uInnerRadius; uniform float uOuterRadius;
uniform float uTurbulence; uniform float uTurbulenceScale; uniform float uHotspotIntensity; uniform float uHotspotCount; uniform float uAccretionRate; uniform float uRotationSpeed;
uniform float uLensing; uniform float uLensingQuality; uniform float uDoppler; uniform float uRedshift; uniform float uFrameDragging; uniform float uPhotonRings;
uniform float uPhotonRingBrightness; uniform float uPhotonRingThickness; uniform float uPhotonRingSharpness; uniform float uPhotonRingOrder; uniform float uStarDensity; uniform float uStarBrightness;
uniform float uStarSize; uniform float uBackgroundBrightness; uniform float uMilkyWay; uniform float uBackgroundRotation; uniform float uQuality; uniform float uPostProcessing; uniform float uShowShadow; uniform float uShowDisk; uniform float uShowRays; uniform float uShowGrid; uniform float uObjectCount;
const float PI = 3.14159265359;

float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = hash21(i); float b = hash21(i + vec2(1.0,0.0)); float c = hash21(i + vec2(0.0,1.0)); float d = hash21(i + vec2(1.0,1.0)); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float fbm(vec2 p, float octaves) { float value=0.0, amp=0.5, total=0.0; for(int i=0;i<6;i++){ if(float(i)>=octaves) break; value+=amp*noise(p); total+=amp; p=p*2.03+vec2(11.7,3.1); amp*=0.52; } return value/max(total,0.001); }
vec3 filmic(vec3 c) { c=max(c,vec3(0.0)); c=(c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14); return pow(clamp(c,0.0,1.0),vec3(0.92)); }
vec3 plasmaPalette(float t,float intensity) { t=clamp(t,0.0,1.0); vec3 ember=vec3(0.72,0.09,0.018), copper=vec3(0.95,0.28,0.045), amber=vec3(1.0,0.58,0.13), ivory=vec3(1.0,0.86,0.56); vec3 c=mix(ember,copper,smoothstep(0.0,0.3,t)); c=mix(c,amber,smoothstep(0.25,0.68,t)); c=mix(c,ivory,smoothstep(0.68,1.0,t)); return c*intensity; }
float ring(float radius,float center,float width) { return exp(-pow(abs(radius-center)/max(width,0.001),2.0)); }
float starField(vec2 p,float density) { vec2 grid=p*mix(74.0,152.0,density), cell=floor(grid), local=fract(grid)-0.5; float seed=hash21(cell), starActive=step(1.0-density*0.17,seed); vec2 jitter=vec2(hash21(cell+9.1),hash21(cell+17.7))-0.5; float radius=length(local-jitter*0.76); float star=smoothstep(0.045*uStarSize,0.0,radius)*starActive; float twinkle=0.72+0.28*sin(uTime*(0.35+seed*1.2)+seed*12.0); return star*twinkle*(0.35+seed*0.95); }

void main() {
  vec2 p=(vUv-0.5)*2.0; p.x*=uResolution.x/max(uResolution.y,1.0); float fovScale=tan(radians(clamp(uFov,24.0,82.0))*0.5); p*=fovScale*(0.93+uDistance*0.012);
  float frameTwist=uFrameDragging*uSpin*0.22/max(length(p),0.18); float az=uAzimuth+uBackgroundRotation*0.15+frameTwist; mat2 rot=mat2(cos(az),-sin(az),sin(az),cos(az)); vec2 pr=rot*p; float radius=length(pr); float angle=atan(pr.y,pr.x);
  float massScale=clamp(pow(max(uMass,100000.0)/10000000.0,0.12),0.76,1.32); float horizon=0.105+abs(uSpin)*0.007; float shadowRadius=(0.152+0.011*cos(angle-uSpin*0.6)*sin(uInclination)+horizon*0.22)*massScale;
  float lensStrength=uLensing*(0.82+0.22*uLensingQuality)*(1.0+0.9/max(uDistance,2.0)); vec2 lensedP=pr+normalize(pr+vec2(0.0001))*(0.032*lensStrength*shadowRadius*shadowRadius/max(radius*radius,0.002)); float lensedRadius=length(lensedP);
  float starWarp=0.04*lensStrength*shadowRadius*shadowRadius/max(radius*radius,0.004); vec2 starP=rot*(p+normalize(p+vec2(0.001))*starWarp); float stars=starField(starP+vec2(uBackgroundRotation*4.0),clamp(uStarDensity,0.05,0.95));
  float galacticBand=pow(max(0.0,1.0-abs(starP.y*0.78+sin(starP.x*1.4)*0.12)),10.0)*uMilkyWay*0.06; vec3 background=vec3(0.004,0.006,0.009)*(0.58+uBackgroundBrightness);
  background+=vec3(0.64,0.70,0.78)*stars*uStarBrightness; background+=vec3(0.22,0.18,0.12)*galacticBand;

  float diskInclination=mix(0.95,0.075,clamp(sin(uInclination),0.0,1.0)); float diskRadius=mix(0.22,0.48,clamp(1.0/max(uDistance,2.1),0.0,1.0))*massScale;
  float inner=diskRadius*(0.54+0.05*uInnerRadius); float outer=diskRadius*(1.22+0.035*uOuterRadius); vec2 diskCoord=vec2(lensedP.x,lensedP.y/max(diskInclination,0.05)); float diskRadial=length(diskCoord);
  float outerMask=smoothstep(outer+0.012,outer-0.018,diskRadial); float innerMask=smoothstep(inner-0.012,inner+0.018,diskRadial); float thinDisk=outerMask*innerMask;
  float verticalLensing=0.058*lensStrength*(0.78+0.48*(1.0-diskInclination)); float farSideRadius=length(vec2(lensedP.x,(abs(lensedP.y)-verticalLensing)/max(diskInclination*0.72,0.04))); float farSide=ring(farSideRadius,diskRadius*0.94,0.008+uDiskThickness*0.032)*smoothstep(0.92,0.18,diskInclination); float nearSide=ring(diskRadial,diskRadius*0.98,0.006+uDiskThickness*0.022); float depthFade=smoothstep(shadowRadius+0.018,shadowRadius+0.085,lensedRadius); float diskMask=max(thinDisk*depthFade,farSide*(0.4+0.6*uLensingQuality)+nearSide*0.35)*uShowDisk;

  float flow=angle*(2.0+uRotationSpeed*2.2)-uTime*(0.18+uRotationSpeed*0.72); vec2 turbulenceUv=vec2(cos(flow),sin(flow))*uTurbulenceScale*2.3+lensedP*8.0;
  float turbulence=mix(0.76,1.3,fbm(turbulenceUv+uTime*0.02,2.0+uTurbulence*3.0)); float hotSpots=0.0;
  for(int i=0;i<5;i++){ if(float(i)>=uHotspotCount) break; float seed=float(i)*1.73+0.46; float spotAngle=seed+uTime*(0.04+uRotationSpeed*0.2); vec2 spot=vec2(cos(spotAngle),sin(spotAngle)*diskInclination)*(diskRadius*(0.78+0.05*seed)); hotSpots+=exp(-length(lensedP-spot)*38.0)*uHotspotIntensity; }
  float orbitalBeta=clamp(0.18+0.48*sqrt(max(0.06,inner/max(diskRadial,inner)))+abs(uSpin)*0.09,0.12,0.88); float approaching=0.5+0.5*sin(angle+uAzimuth)*sin(uInclination);
  float dopplerFactor=clamp(1.0+(approaching-0.5)*2.0*orbitalBeta*uDoppler,0.2,2.4); float gravitationalRedshift=sqrt(clamp(1.0-shadowRadius/max(diskRadial,shadowRadius+0.004),0.08,1.0));
  float emission=diskMask*(0.68+0.32*turbulence+hotSpots)*uDiskDensity*uDiskBrightness*uAccretionRate; emission*=pow(dopplerFactor,3.0)*mix(1.0,gravitationalRedshift,uRedshift); emission*=mix(0.72,1.08,uDiskTemperature);
  vec3 diskColor=plasmaPalette(uDiskTemperature*0.82+0.16*dopplerFactor,emission);

  float photon=0.0; if(uPhotonRings>0.5){ float ringCenter=shadowRadius+0.012+abs(uSpin)*0.006; float baseWidth=0.0024+uPhotonRingThickness*0.0022; for(int i=0;i<5;i++){ if(float(i)>=uPhotonRingOrder) break; float order=float(i); float orderWidth=baseWidth/(1.0+order*0.75); float ringLight=ring(lensedRadius,ringCenter+order*(0.008+0.002*uLensingQuality),orderWidth); photon+=ringLight*pow(0.57,order)*uPhotonRingBrightness*uLensing*(0.55+0.45*sin(angle*3.0+order)); } photon*=pow(uPhotonRingSharpness,0.7); }
  vec3 photonColor=vec3(1.0,0.43,0.08)*photon*(0.65+0.35*uDiskTemperature);
  float rays=0.0; if(uShowRays>0.5){ float rayArc=abs(sin(angle*1.4+radius*14.0-uTime*0.1)); rays=smoothstep(0.986,1.0,rayArc)*smoothstep(0.45,0.11,radius)*0.22; }
  float shadow=smoothstep(shadowRadius+0.006,shadowRadius-0.006,radius)*uShowShadow; vec3 color=background+diskColor+photonColor+vec3(0.16,0.22,0.26)*rays; color*=1.0-shadow*0.98;
  color+=vec3(0.26,0.14,0.045)*pow(max(0.0,1.0-radius/0.72),3.0)*uLensing*0.05;
  if(uObjectCount>0.5){ float orbitRadius=0.31+0.018*uObjectCount; float objectAngle=uTime*0.22+1.1; vec2 objectPos=vec2(cos(objectAngle),sin(objectAngle)*diskInclination)*orbitRadius; float objectGlow=exp(-length(lensedP-objectPos)*85.0)*0.95; color+=vec3(0.65,0.78,0.85)*objectGlow; }
  if(uShowGrid>0.5){ float gridLine=smoothstep(0.025,0.0,abs(fract(pr.x*18.0)-0.5))+smoothstep(0.025,0.0,abs(fract(pr.y*18.0)-0.5)); color+=vec3(0.12,0.10,0.06)*gridLine*0.11*smoothstep(0.7,0.18,radius); }
  float vignette=smoothstep(1.18,0.28,length(p*0.56)); color*=0.72+0.28*vignette; float grain=(hash21(vUv*uResolution+uTime)-0.5)*0.012*(uQuality>0.4?1.0:0.35); color+=grain; outColor=vec4(uPostProcessing>0.5?filmic(color):clamp(color,0.0,1.0),1.0);
}`;

const uniformNames = ["uResolution","uTime","uDistance","uMass","uInclination","uAzimuth","uFov","uSpin","uDiskTemperature","uDiskDensity","uDiskBrightness","uDiskThickness","uInnerRadius","uOuterRadius","uTurbulence","uTurbulenceScale","uHotspotIntensity","uHotspotCount","uAccretionRate","uRotationSpeed","uLensing","uLensingQuality","uDoppler","uRedshift","uFrameDragging","uPhotonRings","uPhotonRingBrightness","uPhotonRingThickness","uPhotonRingSharpness","uPhotonRingOrder","uStarDensity","uStarBrightness","uStarSize","uBackgroundBrightness","uMilkyWay","uBackgroundRotation","uQuality","uPostProcessing","uShowShadow","uShowDisk","uShowRays","uShowGrid","uObjectCount"];

export class RelativisticRenderer {
  private renderer: THREE.WebGLRenderer;
  private material: THREE.ShaderMaterial;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private fpsWindowStart = performance.now();
  private previousFrame = performance.now();
  private elapsed = 0;
  private frameCount = 0;
  private fps = 60;
  private animationFrame = 0;
  private resizeObserver: ResizeObserver;
  private lastPixelRatio = 0;

  constructor(private canvas: HTMLCanvasElement, onFrame?: (fps: number) => void) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x010204, 1); this.scene = new THREE.Scene(); this.camera = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const uniforms: Record<string, { value: unknown }> = {}; for(const name of uniformNames) uniforms[name]={value:0}; uniforms.uResolution={value:new THREE.Vector2(1,1)};
    this.material=new THREE.ShaderMaterial({vertexShader,fragmentShader,uniforms,glslVersion:THREE.GLSL3}); this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.material)); this.resize();
    this.resizeObserver=new ResizeObserver(()=>this.resize()); this.resizeObserver.observe(canvas.parentElement??canvas); this.loop(onFrame);
  }
  private loop(onFrame?: (fps:number)=>void) { const render=(now:number)=>{ const delta=Math.min((now-this.previousFrame)/1000,0.1); this.previousFrame=now; this.elapsed+=delta; this.frameCount++; if(now-this.fpsWindowStart>700){ this.fps=(this.frameCount*1000)/(now-this.fpsWindowStart); this.frameCount=0; this.fpsWindowStart=now; onFrame?.(this.fps); } this.material.uniforms.uTime.value=this.elapsed; this.renderer.render(this.scene,this.camera); this.animationFrame=requestAnimationFrame(render); }; this.animationFrame=requestAnimationFrame(render); }
  resize(){ const parent=this.canvas.parentElement; const width=Math.max(1,parent?.clientWidth??window.innerWidth); const height=Math.max(1,parent?.clientHeight??window.innerHeight); this.renderer.setSize(width,height,false); (this.material.uniforms.uResolution.value as THREE.Vector2).set(width,height); }
  applyState(state:SimulationState){ const u=this.material.uniforms; const values:Record<string,number>={uDistance:state.distance,uMass:state.mass,uInclination:state.inclination,uAzimuth:state.azimuth,uFov:state.fov,uSpin:state.mode==="SCHWARZSCHILD"?0:state.spin,uDiskTemperature:state.diskTemperature,uDiskDensity:state.diskDensity,uDiskBrightness:state.diskBrightness,uDiskThickness:state.diskThickness,uInnerRadius:state.innerRadius,uOuterRadius:state.outerRadius,uTurbulence:state.turbulence,uTurbulenceScale:state.turbulenceScale,uHotspotIntensity:state.hotspotIntensity,uHotspotCount:state.hotspotCount,uAccretionRate:state.accretionRate,uRotationSpeed:state.rotationSpeed,uLensing:state.lensing,uLensingQuality:state.lensingQuality,uDoppler:state.doppler,uRedshift:state.redshift,uFrameDragging:state.frameDragging,uPhotonRings:state.photonRings?1:0,uPhotonRingBrightness:state.photonRingBrightness,uPhotonRingThickness:state.photonRingThickness,uPhotonRingSharpness:state.photonRingSharpness,uPhotonRingOrder:state.photonRingOrder,uStarDensity:state.starDensity,uStarBrightness:state.starBrightness,uStarSize:state.starSize,uBackgroundBrightness:state.backgroundBrightness,uMilkyWay:state.milkyWay,uBackgroundRotation:state.backgroundRotation,uQuality:state.quality==="LOW"?.25:state.quality==="MEDIUM"?.5:state.quality==="HIGH"?.75:1,uPostProcessing:state.postProcessing?1:0,uShowShadow:state.showShadow?1:0,uShowDisk:state.showDisk?1:0,uShowRays:state.showRays?1:0,uShowGrid:state.showGrid?1:0,uObjectCount:state.objects.length}; for(const [key,value] of Object.entries(values)) u[key].value=value; const pixelRatio=Math.min(window.devicePixelRatio||1,1.6)*state.resolutionScale; if(Math.abs(pixelRatio-this.lastPixelRatio)>0.001){ this.lastPixelRatio=pixelRatio; this.renderer.setPixelRatio(pixelRatio); this.resize(); } }
  getFps(){ return this.fps; }
  dispose(){ cancelAnimationFrame(this.animationFrame); this.resizeObserver.disconnect(); this.scene.traverse((object)=>{ if(object instanceof THREE.Mesh){ object.geometry.dispose(); } }); this.material.dispose(); this.renderer.dispose(); }
}
