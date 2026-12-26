import*as e from"three"
import{STEP_DT as t,TIME_PRESETS as a,WEATHER_PRESETS as s,LIVERY_DEFS as n}from"./gameConfig.js"
import{MESA_REGIONS as i,MONUMENT_SITES as o,RING_TRIALS as r,
SCENIC_WONDERS as d,NPC_CHARACTERS as l,WEATHER_VANES as c,WIND_BOTTLES as p,
sampleTerrainHeight as u,findNearestPier as m}from"./worldTopology.js"
import{createProceduralTexturePack as g}from"./proceduralTextures.js"
import{buildMesaTerrainMesh as f}from"./terrainMesh.js"
import{createSkyAndCloudSea as y,updateAtmosphere as v}from"./skyAndCloudSea.js"
import{buildAllLandmarks as h,updateLandmarks as S,setMonumentSurveyed as w,
setCollectibleHidden as k,setActiveTrialRings as M,triggerFinaleAurora as T,
setActiveObjectiveBeacon as b,setAligningMirror as Am}from"./landmarkMonuments.js"
import{buildFoliageAndWindFx as x,updateWindAndParticles as Ax,
updateRouteRibbon3D as Cx,setWeatherDensity as E}from"./foliageAndWindFx.js"
import{createExplorerRig as P,createCloudSkiffRig as R,createSurveyorNpcRig as j,
applyLiveryTextures as z,animateExplorerRig as O,
animateCloudSkiffRig as Wx}from"./explorerAndSkiffMesh.js"
import{createInputController as Ix}from"./inputController.js"
import{createTraversalState as F,stepTraversalPhysics as Hx,dockOrBoardSkiff as L,
whistleSkiffToPier as _,fastSailToPier as Bx}from"./traversalPhysics.js"
import{createCameraHorizonRig as N,updateCameraHorizonRig as Vx,
snapCameraForShot as Dx}from"./cameraHorizonRig.js"
import{createExpeditionState as Gx,interactWithWorld as U,stepExpedition as q,
buildPierAwareRoute as Y,setCustomWaypoint as $,startRingTrial as K,
getActiveObjectiveSummary as Jx,lockAlignmentNow as Lx}from"./expeditionTasks.js"
import{createProgressionState as X,purchaseUpgrade as Z,selectLivery as Q,
getTraversalModifiers as ee,updateSettings as te,saveProgress as ae,
loadProgress as se,resetProgress as ne}from"./workshopAndCodex.js"
import{createWorldAtlasMap as ie,renderWorldAtlas as oe,
openFolioTab as re,toggleFolio as de}from"./worldAtlasMap.js"
import{createHudController as le,updateHud as ce,showToast as pe,
setTitleVisible as ue,setPauseVisible as me,setHudHidden as ge}from"./minimapAndHud.js"
import{createSoundscapeSynth as fe}from"./soundscapeSynth.js"
const ye="uiClick",ve="finaleAurora",he="Sky-Ring Trial",Se="undefined",
we="time",ke="skiff",Me="atlas",Te="codex",be="workshop",xe="Unavailable.",
Ae="cancelTrial",Ce="quillstead",Ee="interact",Pe="whistle",
je=Math.cos,Oe=Math.min,We=Math.sin,
Ie=e=>e&&(e.isObject3D?e:e.group)||null,
Fe=[["map","M2 3l4-1 4 1 4-1v10l-4 1-4-1-4 1z"],
["book","M2 3c2-1 4-1 6 0 2-1 4-1 6 0v9c-2-1-4-1-6 0-2-1-4-1-6 0z"],
["gear",'<circle cx=8 cy=8 r=2.5 /><path d="M8 1.5V4M8 12v2.5M1.5 8H4M12 8h2.5"/>'],
["slide",'<path d="M2 4h12M2 8h12M2 12h12"/>'],
["shard","M8 1.5l4 4-1.5 6.5L8 14.5l-2.5-2.5L4 5.5z"],
["x","M3.5 3.5l9 9M12.5 3.5l-9 9"],
["wind","M2 6h7a2 2 0 1 0-2-2M2 9.5h10a2 2 0 1 1-2 2M2 13h4"],
["sail","M2 11h12l-2 3H4zM8 2v9M8 3l4 6H8"],
["sound","M2.5 6H5l3-2.8v9.6L5 10H2.5zM10.5 6.2a2.8 2.8 0 0 1 0 3.6"],
["reset","M13 8a5 5 0 1 1-1.6-3.7M13 2.5v3h-3"]]
export function bootSolstrata(){
const C=(a,b)=>a.find(e=>e.id===b)
function He(){
for(const e of o)w(tt,e.id,rt.alignedMonuments.has(e.id))
for(const[e,t,a]of[[c,rt.collectedVanes,Tt],[p,rt.collectedBottles,bt]])
for(const s of e){const e=t.has(s.id)
e!==a.has(s.id)&&(a[e?"add":"delete"](s.id),k(tt,a===Tt?"vane":"bottle",s.id,e))}
T(tt,!!rt.finaleActive);const e=J(),t=e&&C(r,e.trialId)||null
M(tt,t,e&&e.ringIndex||0);z(st,nt,Ze,ot.activeLivery);V()
}
function Le(){
const e=rt.dialogue?null:J()?.nextRing||rt.customWaypoint||(Jx(rt,lt)||{}).target
const t=e&&Y(lt,e),r=t&&t.recommendedPoints
Cx(at,e?r?.length?r:[[lt.x,lt.z],[e.x,e.z]]:null);b(tt,e||null,lt)
}
function _e(e){
vt+=e;Am(tt,al()&&al().monumentId,al()?al().offsetRad:null);
S(tt,vt,e),ut||Vx(Rt,lt,null,e,xt);let t=lt
if(lt.mode!==ke){
const e=(C(i,lt.pierId||lt.activePierId||Ce)||i[0]).pier
t=Object.assign(Mt,{x:e.x+8*We(e.yaw),y:.55,z:e.z-8*je(e.yaw),yaw:e.yaw})
}
Et.set(lt.x,lt.y+("foot"===lt.mode?1.2:0),lt.z)
Ax(at,e,vt,t,Et,D,lt.inThermal?lt.thermalId:null);const r=!!ps.reducedMotion
O(st,lt,e,vt,r);Wx(nt,t,e,vt,r)
const a=Ie(nt);a&&(a.visible="glide"!==lt.mode)
sv();ht-=e;ht<=0&&(ht=.18,Le())
ce(G,lt,rt,ot,ct,D,!!ft&&{active:!0,fov:Rt.fov,spyglassActive:!0})
}
function Be(e){
ut&&(H=!!e,H&&(ft=!1,xt.spyglassActive=!1),me(G,H),e||Qc(),
jt.updateContinuous(lt,D,H||!ut||io()))
}
function Ne(e){
if(!ut)return
if(io()&&Ot.activeTab===e)return de(Ot,!1),void I()
H&&Be(!1);Nt();ui();de(Ot,!0,e);ge(G,!0);oe(Ot,lt,rt,ot)
}
function Ve(e,t,n){
const o=e===we;
(o?a[t]:s[t])&&(o?ct=t:D=t,I(),n&&(ui(),
W(o?"Sun Phase":"Sky Weather",(o?a:s)[t].label)),Ot.setEnv(ct,D),sv(),V())
}
function De(e){
J()&&(rt.activeTrial=null,M(tt,null,0),Le(),
e||W("Trial Abandoned","Ended."),V(),I())
}
function Ge(e){
J()&&De(!0);const t=K(rt,e)
if(!t.ok)return W(he,t.message||xe),t
rt.events.length=0;rt.dialogue=null;Nt()
const a=t.trial,s=a.launch,n=u(s.x,s.z),i=a.rings[0],o="glide"===a.mode
lt.mode=a.mode;lt.x=s.x;lt.z=s.z
lt.yaw=Math.atan2(i.x-s.x,-(i.z-s.z));lt.cameraYaw=lt.yaw
Object.assign(lt,{onGround:!1,roll:0,inThermal:!1,thermalId:null,pitch:o?-.05:0,
speed:o?30:24,verticalSpeed:o?4:0,vy:o?4:0,gliding:o,y:o?Math.max(n+6,84):.55,
...o?{}:{inJetstream:!1,jetstreamId:null}})
Object.assign(lt,{boostCharge:100,boostActive:!1,docked:!1,groundY:o?n:lt.y,
vx:We(lt.yaw)*lt.speed,vz:-je(lt.yaw)*lt.speed})
de(Ot,!1);M(tt,a,0);Le();He();I()
W(he,a.name+" · "+a.rings.length+" rings")
return t
}
function Ue(e){
!ut||H||io()||(lt.mode!==ke?(_(lt),A("vane"),He(),I(),
W("Skiff Boarded","Boarded Wing-Skiff at the nearest Sky-Pier.")):e||ui())
}
function qe(e){
if(!ut||H||io())return
const t=U(rt,lt,ot)
if(t&&t.handled){
if("npc"===t.kind||"monument"===t.kind){
const a=t.reward>0;a?A("surveyLock"):e||ui();a&&He();sk(t)
}else if("vane"===t.kind||"bottle"===t.kind)A(t.kind),He(),sk(t)
else if("finale"===t.kind)t.event===ve||rt.finaleActive?(_t(),V()):
(e||ui(),sk(t))
else e||ui()
I();V()
}else if((lt.mode===ke||"foot"===lt.mode)&&m(lt.x,lt.z,34)){
L(lt);const e=lt.events||{};A(e.dock?"dock":"board");e.dock=e.board=!1;He();I()
}else e||ui()
}
function Ye(){
ne(ot,rt);ps=ot.settings
ct="morning";D="clear";rt.events.length=0;rt.dialogue=null;Nt();Be(!1)
lt=F(Ce);Yt&&(Yt.tr=lt);Ot.clearWaypoint()
for(const e in Ot.layers)Ot.layers[e]=!0
Ot.setEnv(ct,D);Lt();He();Le();I();W("Progress Reset","Reset.")
}
if(typeof window===Se)return null
if(window.__solstrataBooted)return window.__solstrataApp
const $e=typeof document!==Se?document.getElementById("game-canvas"):null
if(!$e)return null
let Ke
if(!document.getElementById("i-map")){
const e=Fe.map(([e,t])=>`<symbol id="i-${e}" viewBox="0 0 16 16">${
t.includes("<")?t:`<path d="${t}"/>`}</symbol>`).join("")
document.body.insertAdjacentHTML("afterbegin",`<svg hidden><defs>${e}</defs></svg>`)
}
try{Ke=new e.WebGLRenderer({canvas:$e,antialias:!0,powerPreference:"high-performance"})}
catch(e){return console.error(e),null}
Ke.outputColorSpace=e.SRGBColorSpace;Ke.toneMapping=e.ACESFilmicToneMapping
Ke.toneMappingExposure=1.08;Ke.shadowMap.enabled=!0;Ke.shadowMap.type=e.PCFSoftShadowMap
const Je=new e.Scene,Xe=new e.PerspectiveCamera(54,innerWidth/innerHeight,.5,6500)
const rs=(e,t)=>{Xe.aspect=e/t;Xe.updateProjectionMatrix();
Ke.setPixelRatio(Oe(devicePixelRatio||1,ps.highDensity?1.5:1.25));Ke.setSize(e,t,!1)}
const Ze=g();Je.add(f(Ze).mesh)
const et=y(Je,Ze),tt=h(Je,Ze),at=x(Je,Ze),st=P(Ze),nt=R(Ze)
for(const e of[st,nt]){const t=Ie(e);t&&Je.add(t)}
for(const e of l){const t=j(e,Ze),a=Ie(t)
a&&(a.position.set(e.x,e.y,e.z),a.rotation.order="YXZ",a.rotation.y=-e.yaw,Je.add(a))}
const ot=X(),rt=Gx(),dt=se(ot,rt);let ps=ot.settings,Qm=0
let lt=F(Ce),ct="morning",D="clear",ut=!1,H=!1,gt=!1,ft=!1,yt=-1e4,vt=0,ht=0,St=0,wt=!1,kt=0
const Mt={mode:ke,pitch:0,roll:0,yaw:0,speed:0,x:0,y:0,z:0};const Tt=new Set,bt=new Set
const xt={baseFov:ps.baseFov,sensitivity:ps.sensitivity,spyglassFov:18,
spyglassActive:!1,reducedMotion:!!ps.reducedMotion,get titleMode(){return!ut},
get alignTarget(){return C(o,al()?.monumentId)}}
const At=new e.Vector3,Ct=new e.Vector3,Et=new e.Vector3
const Pt=Ix($e),Rt=N(Xe),jt=fe(),ap=()=>jt.applySettings(ps);let G,Ot;ap()
const no={consumeOrbit:()=>({yaw:0,pitch:0}),consumeZoom:()=>Pt.consumeZoom()}
const W=(e,t)=>pe(G,e,t),A=jt.playEvent,ui=()=>A(ye),io=()=>Ot.isOpen,
al=()=>rt.aligning,J=()=>rt.activeTrial,sk=t=>W(t.title,t.message)
const I=()=>{wt=!0,St=4},V=()=>Ot?.isOpen&&oe(Ot,lt,rt,ot)
const Lt=()=>{
te(ot,{});xt.baseFov=ps.baseFov;xt.sensitivity=ps.sensitivity
xt.spyglassFov=ee(ot).spyglassFov||18;xt.reducedMotion=!!ps.reducedMotion
ap();E(at,!1!==ps.highDensity);rs(innerWidth,innerHeight)
}
const sv=()=>{At.set(lt.x,lt.y,lt.z);Ct.copy(Xe.position);v(et,vt,ct,D,At,Ct)}
const _t=()=>{T(tt,!0),A(ve),W("Crownspire Wakes","Aurora wakes.")}
const Bt=()=>{ut||(ut=!0,ue(G,!1),me(G,!1),ge(G,gt),I(),V())}
const Nt=()=>{ft=!1;xt.spyglassActive=!1}
const Vt=e=>{ut||Bt();H&&Be(!1);Nt();re(Ot,e||Me);ge(G,!0);oe(Ot,lt,rt,ot)}
const Ut=e=>{const t=Object.keys(e===we?a:s);Ve(e,t[(t.indexOf(e===we?ct:D)+1)%t.length],!0)}
const B=e=>Pt.consumeAction(e),qt=e=>{for(const t of e)B(t)}
const Ki=e=>{A("surveyLock");W("Heliostat Aligned",C(o,e.monumentId).name+
" +120 Sun-Shards");He();Le();V();I()}
G=le({sp:Bt,rs:()=>Be(!1),of:Vt,ws:()=>Ue(!0),tm(){te(ot,{muted:!ps.muted});
ap();I();V()},rp(){if(Qm)return Ye();Qm=setTimeout(Qc,4e3);Ql.data="Confirm Reset?"},
da(){const e=al()&&Lx(rt,ot);e?Ki(e):qe(1)},ct:()=>De(!0)},dt)
const Ql=G.b.rp.lastChild,Qc=()=>{Qm=clearTimeout(Qm);Ql.data="Reset Progress"}
Ot=ie({
wp(e,t,a,s){const n=$(rt,e,t,a);s&&n&&(n.monumentId=s);Le();V();I()},
fs(e){if(!e)return
Bx(lt,e);rt.dialogue=null;Nt();de(Ot,!1);He();I();const t=C(i,e);A("boost");
W("Fast-Sail",(t?t.name:"Sky-Pier")+" Sky-Pier")},st:Ge,
bu(e){const t=Z(ot,e)
t.ok?(Lt(),A("upgradeBuy"),W("Workshop Installed",
(t.name||"Rigging")+" T"+(t.tier||1)),I()):W("Workshop",t.message||xe);
V();return t},
sl(e){const t=Q(ot,e),a=C(n,e)
if(t.ok){z(st,nt,Ze,ot.activeLivery);t.cost&&A("upgradeBuy")
W(t.cost?"Livery Unlocked":"Livery Equipped",a?a.name:e);I()}
else W("Livery",t.message||xe)
V();return t},
us(e){te(ot,e);Lt();I();V()},tp:e=>Ve(we,e,0),tw:e=>Ve("weather",e,0),rp:Ye,
cf(){yt=performance.now();ui();I();ge(G,gt)}});Ot.setEnv(ct,D)
const Yt={scene:Je,camera:Xe,renderer:Ke,atlas:Ot,hud:G,tr:lt,exp:rt,prog:ot,
landmarks:tt,fx:at,atmo:et,explorer:st,skiff:nt,camRig:Rt,setTimeWeather(e,t){
return a[e]&&Ve(we,e,!1),s[t]&&Ve("weather",t,!1),
{timeKey:ct,weatherKey:D}},syncWorld:He,stepVisuals:_e,
snapCamera(e,t,a){Dx(Rt,e,t,a),Vx(Rt,lt,null,0,xt)},startPlay:Bt,openFolio:Vt,
render:()=>Ke.render(Je,Xe)}
window.__solstrataBooted=!0;window.__solstrataApp=Yt
window.addEventListener("resize",()=>{rs(innerWidth,innerHeight);io()&&V()})
document.addEventListener("click",e=>{const t=e.target?.closest?.("button,#atlas-canvas");
t&&"btn-folio-close"!==t.id&&ui()},!0)
ue(G,!0);me(G,!1);ge(G,!0);Lt();He();Vx(Rt,lt,null,0,xt)
_e(.016);Ke.render(Je,Xe);kt=performance.now();requestAnimationFrame(function e(a){
requestAnimationFrame(e)
let n=(a-kt)/1e3;if(kt=a,n>0&&isFinite(n)||(n=t),n=Oe(n,.1),(()=>{
if(B("pause")&&!al()&&(io()?de(Ot,!1):
performance.now()-yt>160&&ut&&(Be(!H),ui())),H||!ut)
return!ut&&B("confirm")&&Bt(),
void qt([Ee,Pe,Me,Te,be,"spyglass","timeCycle","weatherCycle",
"toggleHud","jumpOrBoost",Ae])
for(const k of[Me,Te,be])B(k)&&!al()&&Ne(k)
B("spyglass")&&!al()&&!io()&&(ft=!ft,xt.spyglassActive=ft,ui())
B("timeCycle")&&Ut(we);B("weatherCycle")&&Ut("weather")
B("toggleHud")&&(gt=!gt,ge(G,gt),ui())
io()?qt([Ee,Pe,"jumpOrBoost",Ae]):
(B(Ae)&&J()&&(ui(),De()),!al()&&B(Ee)&&qe(),!al()&&B(Pe)&&Ue())
})(),ut&&!H&&!io()){if(!al())Hx(lt,Pt,n,ee(ot),(s[D]||s.clear).windMult||1)
const E=lt.events||{}
for(const e of["jump","glideOpen","kiteFlap","boost"])E[e]&&A(e)
E.splashCatch&&A("dock");if(E.step||E.land)A("step")
if(E.dock||E.board){A(E.dock?"dock":"board");E.dock=E.board=!1;He();I()}
const e=Vx(Rt,lt,al()?no:Pt,n,xt),
t=q(rt,lt,Pt,n,ot,ft&&e?e.ray:null)
for(const a of t?.events||[])if(a?.type){
if("wonder"===a.type){const e=C(d,a.wonderId);A("wonderCatalog")
W("Wonder Cataloged",(e?e.name:"Wonder")+" +"+(a.reward||0));V();I()}
else if("ring"===a.type)A("ringPass")
else if("trialComplete"===a.type){const e=C(r,a.trialId)
A("surveyLock");W("Trial Complete",(e?e.name:he)+" · "+
String(a.medal||"bronze").toUpperCase()+" · "+a.time+"s")
Le();He();I()}
else if("pier"===a.type){const e=C(i,a.mesaId);ui()
W("Sky-Pier Charted",(e?e.name:"Sky-Pier")+" · Fast-Sail open")
V();I()}
else if("monumentLocked"===a.type)Ki(a)
else a.type===ve&&(_t(),I())
}
if(J()){const e=C(r,J().trialId)
e&&M(tt,e,J().ringIndex||0)}
}
_e(n);jt.updateContinuous(lt,D,!(ut&&!H&&!io()))
wt&&(St-=n,St<=0&&(wt=!1,ae(ot,rt)));Ke.render(Je,Xe)})
return Yt
}
typeof document!==Se&&("loading"===document.readyState?
document.addEventListener("DOMContentLoaded",()=>bootSolstrata(),{once:!0}):bootSolstrata())
