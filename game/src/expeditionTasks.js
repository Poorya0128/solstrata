import{WORLD_BOUNDS as W}from"./gameConfig.js"
import{MESA_REGIONS as q,MONUMENT_SITES as j,SCENIC_WONDERS as u,
WEATHER_VANES as f,WIND_BOTTLES as m,NPC_CHARACTERS as b,
RING_TRIALS as y,JETSTREAM_ROUTES as z,sampleTerrainHeight as h,
findNearestPier as g,getMonumentSite as w,clamp as K,E as Qm}from"./worldTopology.js"
let L={x:-30,y:122,z:-960},o={none:0,bronze:1,silver:2,gold:3},
C="commission",A="available",Q="monument",T="npc",X="finale",V="vane",U="active",
Y="dialogue",Z=" Sun-Shards",r="Weather-Vane",x="Wind-Bottle",B="Commission: ",
hs="Heliostat: ",v="Altar",l="skiff",e=" Sky-Pier",
_="[E] ",M=Math,H=M.hypot,N=v=>+v||0,R=(v,d=1)=>+v.toFixed(d),
D=(x,z,a,b)=>H(x-a,z-b),
E=v=>({x:N(v?.x),y:N(v?.y),z:N(v?.z)}),S=()=>new Set(),
F=(p,a)=>(p&&(p.sunShards=N(p.sunShards)+a),a),
I=(s,e)=>{let t=s.events??=[];return t.push(e)>12&&t.shift(),e},
O=(k,t,m,r,x)=>({handled:!0,kind:k,title:t,message:m,reward:r,...x}),
G=(k,t,x,p,f,d,g)=>({kind:k,title:t,text:x,progress:p,progressFrac:f,distance:R(d),target:g}),
J=(s,o)=>{let n=null,i=1e9
for(let[e,k,r,w]of[[b,T,14],[j,Q,13],[f,V,12,s.collectedVanes],
[m,"bottle",12,s.collectedBottles]])for(let t of e){if(w?.has(t.id))continue
let d=D(o.x,o.z,t.x,t.z);if(d<=r&&d<i)i=d,n=[d,k,t]}
let p=D(o.x,o.z,L.x,L.z);if(p<=46&&p<i&&!s.finaleActive)n=[p,X,null]
if(!n){let a=(o.mode==l||o.mode=="foot")&&g(o.x,o.z,34)
s.nearInteractable=a?{kind:"pier",dist:R(a.dist),name:a.name+e}:null
s.promptText=a?(o.mode==l?_+"Dock at "+a.name+e:
_+"Board Wing-Skiff"):"";return null}
let[d,k,t]=n,z=s.alignedMonuments
s.nearInteractable={kind:k,dist:R(d),name:t?.name||v,aligned:k===Q&&z.has(t.id)}
s.promptText=k===T?_+(s.dialogue?.npcId===t.id?"Continue ":"Talk ")+t.name:
k===Q?_+(z.has(t.id)?"Inspect ":"Align ")+t.name:k===X?(z.size<6&&
!s.finaleUnlocked?_+"Crownspire Altar ("+z.size+"/6 Heliostats)":_+
(s.finaleActive?v:"Wake "+v)):_+(k===V?r:x)+": "+t.name
return n},tn=(s,n,g)=>{let f=s.commissions,i=n.id,c=f[i]||A,m=n.commission,z=n.lines,
h=n.name+" · "+n.title,u=s.dialogue,
o=(i,x,d)=>s.dialogue={npcId:n.id,title:h,lineIndex:i,text:x,complete:d}
if(c===U&&s.alignedMonuments.has(m.targetId)){f[i]="done"
let v=F(g,m.reward),a=z.at(-1);o(z.length-1,a,!0)
return O(C,B+m.title,a+` +${v}${Z}`,v,{dialogue:s.dialogue})}
if(u&&u.npcId===n.id){let i=(u.lineIndex||0)+1
if(i<M.max(1,z.length-1)){u.lineIndex=i;u.text=z[i];return O(Y,h,z[i],0,{dialogue:u})}
s.dialogue=null;return O(Y,n.name,"",0,{closed:!0})}
let a=c===A;if(a)f[i]=U;o(0,z[0],!1)
return O(Y,h,z[0],0,{dialogue:s.dialogue,commissionStarted:a})}
export let createExpeditionState=()=>{let c={};for(let n of b)c[n.id]=A
return{alignedMonuments:S(),aligning:null,collectedVanes:S(),collectedBottles:S(),
catalogedWonders:S(),commissions:c,nearInteractable:null,promptText:"",
dialogue:null,activeTrial:null,completedTrials:{},medals:{},customWaypoint:null,
finaleUnlocked:!1,finaleActive:!1,spyglassAim:null,_spyHold:0,events:[],elapsed:0}},
lockAlignmentNow=(s,g)=>{let a=s?.aligning;if(!(a?.pct>=88))return null
let b=s.alignedMonuments;b.add(a.monumentId);F(g,120)
b.size>=6&&(s.finaleUnlocked=!0);s.aligning=null
return I(s,{type:"monumentLocked",monumentId:a.monumentId})},
interactWithWorld=(s,g,p)=>{let e=E(g),z=s.alignedMonuments,a=s.aligning
e.mode=g.mode;let n=J(s,e)
if(!n)return{handled:!1,kind:"none",title:"None",message:"None.",reward:0}
let[,k,t]=n,o,h=t?.name,i=t?.id,m={monumentId:i}
if(k===T)o=tn(s,t,p)
else if(k===Q){let w=hs+h
if(z.has(i))o=O(Q,h,h+" aligned.",0,m)
else if(a)o=O(Q,w,"Aligning...",0,m)
else{s.aligning={...m,name:h,holdSec:0,pct:0,offsetRad:i.charCodeAt(0)%2?.52:-.52}
o=O(Q,w,"Turn A/D or drag to align.",0,{...m,aligning:!0})}}
else if(k===X){let a=s.finaleActive,e=s.finaleActive=a||s.finaleUnlocked||z.size>=6
o=O(X,e?"Finale":v,e?"Awake.":
`Align ${6-z.size} more Heliostats to wake the Crownspire`,0,
e?(a?{active:!0}:{active:!0,event:"finaleAurora"}):{locked:!0})}
else{let v=k===V,c=v?s.collectedVanes:s.collectedBottles;c.add(i)
let a=F(p,t.reward),d=v?r:x,m=(v?h:t.lore)+` +${a}${Z}`
o=O(k,d+": "+h,m,a)}
J(s,e);return o},
startRingTrial=(s,id)=>{let t=y.find(e=>e.id===id)
if(!t)return{ok:!1,trial:null,message:"Unknown: "+id}
if(s.activeTrial)return{ok:!1,trial:null,message:"Underway."}
s.activeTrial={trialId:t.id,mode:t.mode,ringIndex:0,elapsed:0,nextRing:t.rings[0]}
I(s,{type:"trialStart",trialId:t.id})
return{ok:!0,trial:t,message:t.name+" started."}},
ft=(s,t,a,g,m)=>{let e=R(a.elapsed,2),d=t.medals,
l=e>d.gold?e>d.silver?e>d.bronze?"none":"bronze":"silver":"gold",
v=F(g,t.reward),p=s.completedTrials[t.id],q=s.medals[t.id]
if(o[l]>o[q||"none"])s.medals[t.id]=q=l
s.completedTrials[t.id]={bestTime:p&&p.bestTime<e?p.bestTime:e,medal:q||l}
if(g){let b=g.trialBests??={};b[t.id]=M.min(b[t.id]??e,e)}s.activeTrial=null
m({type:"trialComplete",trialId:t.id,time:e,medal:l,reward:v})}
export let stepAlignment=(s,z,d,g)=>{let a=s?.aligning;if(!a)return null
let e=z?.axes||{},o=-(+e.right||0)*1.25*d-(z?.consumeOrbit?.(d)?.yaw||0),
q=k=>z?.isDown?.(k)
a.offsetRad=K(a.offsetRad+o,-1.4,1.4)
a.pct=M.round(100*K(1-M.abs(a.offsetRad)/.85,0,1))
if(q("Escape")||M.abs(+e.forward||0)>.5||q("KeyW")||q("KeyS"))return s.aligning=null,null
let p=z?.consumeAction?.("interact")||q("KeyE")
a.holdSec=M.abs(a.offsetRad)<=.12?(a.holdSec||0)+d:0
if(a.holdSec>=.55||a.pct>=88&&p){a.pct=M.max(a.pct,88)
return lockAlignmentNow(s,g)}
return null},
stepExpedition=(s,k,z,d,g,r)=>{let e=E(k);e.mode=k.mode
let t=K(N(d),0,.25),a=[],m=x=>a.push(I(s,x))
let v=s.aligning&&stepAlignment(s,z,t,g);v&&a.push(v)
if(s.aligning){J(s,e);return{events:a}}
let h=s.dialogue
if(h){let n=b.find(x=>x.id===h.npcId);if(!n||D(e.x,e.z,n.x,n.z)>18)s.dialogue=null}
s.elapsed=N(s.elapsed)+t
if(g){let n=g.discoveredPiers??=S();n.add("quillstead")
for(let o of q){if(D(e.x,e.z,o.pier.x,o.pier.z)>45||n.has(o.id))continue
n.add(o.id);m({type:"pier",mesaId:o.id})}}
let w=s.activeTrial
if(w){let x=y.find(v=>v.id===w.trialId)
if(!x)s.activeTrial=null;else{w.elapsed=N(w.elapsed)+t;let h=x.rings[w.ringIndex]
if(h){w.nextRing=h;let j=e.x-h.x,l=e.z-h.z,c=w.mode==="glide"?H(j,e.y-h.y,l):H(j,l)
if(c<=x.ringRadius+2.5){w.ringIndex++;m({type:"ring",trialId:x.id,ringIndex:w.ringIndex})
if(w.ringIndex<x.rings.length)w.nextRing=x.rings[w.ringIndex];else ft(s,x,w,g,m)}}}}
v=Qw(s,r,g,t);v&&a.push(v);J(s,e);return{events:a}},
Qw=(s,r,g,dt)=>{let a=r||{},o=E(a.origin),v=E(a.dir),l=H(v.x,v.y,v.z)
if(1e-6>l)return s._spyHold=0,s.spyglassAim=null,null
let t=null,b=-2
for(let w of u){let x=w.x-o.x,y=w.y-o.y,z=w.z-o.z,d=H(x,y,z)
if(.001>d||d>1350)continue;let c=(x*v.x+y*v.y+z*v.z)/(d*l)
c>=.99357&&c>b&&(b=c,t=[w,d])}
if(!t)return s._spyHold=0,s.spyglassAim={wonderId:null,cataloged:!1,holdFrac:0},null
let[w,d]=t,i=s.catalogedWonders,k=i.has(w.id)
if(s.spyglassAim?.wonderId!==w.id)s._spyHold=0
k||(s._spyHold=K(N(s._spyHold)+N(dt),0,.55))
let h=k||s._spyHold>=.55
s.spyglassAim={wonderId:w.id,wonderName:w.name,angleDeg:R(57.2957795*M.acos(K(b,-1,1))),
dist:R(d),cataloged:h,holdFrac:k?1:K(s._spyHold/.55,0,1)}
if(k||!h)return null;i.add(w.id);let q=F(g,w.reward)
return I(s,{type:"wonder",wonderId:w.id,reward:q})},
setCustomWaypoint=(s,a,b,c)=>{let x=K(N(a),W.minX,W.maxX),
z=K(N(b),W.minZ,W.maxZ),o=j.find(e=>70>=D(x,z,e.x,e.z)),
m=q.find(e=>1.22>=Qm(e,x-e.x,z-e.z)),p=g(x,z,5),
l=c?.trim?.()||(o?o.name+" Heliostat":p?p.name+" Pier":`Bearing ${R(x,0)}, ${R(z,0)}`)
return s.customWaypoint={x:R(x),z:R(z),label:l,monumentId:o?o.id:null,
mesaId:m?m.id:p?p.mesaId:null}},
rt=(s,e,r)=>{let p=r.points,a=0,b=0,c=1e9,d=1e9
for(let i=0;i<p.length;i++){let q=p[i],x=H(q[0]-s.x,q[1]-s.z),y=H(q[0]-e.x,q[1]-e.z)
x<c&&(c=x,a=i);y<d&&(d=y,b=i)}
return a<b?[[s.x,s.z],...p.slice(a,b+1),[e.x,e.z]]:null}
let P=p=>p.map(([x,z])=>[R(x),R(z)]),
c=z.flatMap(r=>r.points.slice(1).map((p,i)=>[...r.points[i],...p])),cr=p=>{let d=0,e=0,j=0
for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1],l=H(dx,dz);d+=l
if(l<1e-6)continue
let x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,s=28,n=1e9,dt=0
for(let[a,b,q,g]of c){let sx=q-a,sz=g-b,
rr=K(((x-a)*sx+(z-b)*sz)/(sx*sx+sz*sz||1),0,1),
o=H(x-a-sx*rr,z-b-sz*rr)
if(o<=23&&n>o){n=o;dt=(dx*sx+dz*sz)/(l*H(sx,sz))}}
if(n<1e9)dt>.35?(s=46,j+=l):dt<-.35&&(s=21)
else if(h(x,z)>3.5)s*=.66
e+=l/s}return{dist:d,est:e,jd:j}}
export let k=(si,ei)=>{let s=E(si),e=E(ei),d=[]
for(let i=0;i<29;i++)d.push([s.x+(e.x-s.x)*i/28,s.z+(e.z-s.z)*i/28])
let c=cr(d),b=null,g=null,n=""
for(let r of z){let p=rt(s,e,r),o=p&&cr(p)
o&&o.jd>1&&(!g||o.est<g.est)&&(b=p,g=o,n=r.name)}
let a={points:P(d),distMeters:R(c.dist),estSeconds:R(c.est)},
j=g&&g.est<c.est-.05?{points:P(b),distMeters:R(g.dist),estSeconds:R(g.est),
usesJetstream:!0,timeSavedSec:R(c.est-g.est),streamName:n}:
{...a,usesJetstream:!1,timeSavedSec:0}
return{direct:a,jetstream:j,recommendedPoints:j.usesJetstream?j.points:a.points}},
buildPierAwareRoute=(tr,target)=>{if(!tr||!target)return null
let t=E(target),s={x:+tr.x,z:+tr.z},b=()=>k(s,t)
if(tr.mode!==l||h(t.x,t.z)<=12)return b()
let m=q.find(e=>1.22>=Qm(e,t.x-e.x,t.z-e.z));if(!m)return b()
let r=k(s,{x:m.pier.x,z:m.pier.z}),p=r.recommendedPoints.slice()
for(let i=1;i<=5;i++){let a=m.pierAngle+i*.24,x=M.sin(a),z=-M.cos(a),f=.89/Qm(m,x,z)
p.push([m.x+f*x,m.z+f*z])}
p.push([t.x,t.z]);return{...r,recommendedPoints:p}},
getActiveObjectiveSummary=(si,pi)=>{let s=si||{},o=E(pi),d=0,
a=s.alignedMonuments||S(),c=a.size,l=c+"/6",m=s.commissions||{},r=s.activeTrial
if(r){let t=y.find(e=>e.id===r.trialId),g=t?t.rings:[],n=g.length,i=r.ringIndex||0,
z=g[M.min(i,n-1)]
d=z?H(o.x-z.x,t.mode==="glide"?o.y-z.y:0,o.z-z.z):0
return G("trial",r.name||t?.name||"Trial",`Ring ${M.min(i+1,n)}/${n} · ${R(N(r.elapsed))}s`,
`${i}/${n}`,n?K(i/n,0,1):0,d,z||null)}
d=D(o.x,o.z,L.x,L.z)
if(s.finaleActive)
return G(X,"World-Sundial Awakened","Golden wind-rivers flow","Complete",1,0,L)
if(s.finaleUnlocked)
return G(X,"Wake the World-Sundial","Approach Crownspire Altar","6/6",1,d,L)
let k=b.find(e=>m[e.id]===U)
if(k){let t=k.commission,z=w(t.targetId),j=a.has(t.targetId),q=j?k:z||k
return G(C,B+t.title,j?`Claim ${t.reward}${Z} at ${k.name}`:
`Align ${z?z.name:"target"} for ${k.name}`,j?"Ready":l,j?1:c/6,
D(o.x,o.z,q.x,q.z),q)}
if(c<6){let t=null,z=1e9
for(let e of j){if(a.has(e.id))continue;let d=D(o.x,o.z,e.x,e.z);z>d&&(z=d,t=e)}
return G(Q,c===5?"Final "+hs+t.name:hs+t.name,
`${6-c} remaining · ${R(z,0)}m`,l,c/6,z,t)}
let v=b.find(e=>m[e.id]===A)
return v?G(C,B+v.commission.title,`Seek ${v.name}: ${v.title}`,l,c/6,D(o.x,o.z,v.x,v.z),v):
G("explore","Explore","Survey wonders.",l,c/6,0,null)}
export{k as computeRouteComparison}
