import{UPGRADE_DEFS as U,LIVERY_DEFS as L}from"./gameConfig.js"
import{createExpeditionState as X}from"./expeditionTasks.js"
export let K="solstrata_save_v1",D="dawn",H="quillstead",
S={baseFov:54,sensitivity:1,masterVol:.75,ambienceVol:.7,sfxVol:.85,
muted:!1,minimapRotate:!1,highDensity:!0,reducedMotion:!1},Q={skiff:0,kite:0,instruments:0},
V={skiffSpeed:0,boostPower:1,boostRegen:1,windAlign:0,jetstreamBonus:0,
glideSinkMult:1,glideSpeed:0,thermalLiftMult:1,canKiteFlap:!1,spyglassFov:18,
revealsCollectibles:!1,compassPrecision:0,showsRouteEta:!1},O=Object.assign,
W=[["baseFov",48,68],["sensitivity",.35,2.5],["masterVol",0,1],["ambienceVol",0,1],["sfxVol",0,1]],
Y=RegExp("^(timeKey|weatherKey|stats|activeTrial|dialogue|aligning|"+
"nearInteractable|promptText|spyglassAim|events|fastSailTarget)$"),
Z=()=>({...S}),B=(v,a,b)=>v<a?a:v>b?b:v,
C=(v,f)=>Number.isFinite(v)?v:f,E=(v,f=0)=>Math.floor(C(v,f)),
F=v=>new Set(Array.isArray(v)?v:[]),A=v=>v?.constructor===Object?v:{},
G=m=>({ok:!1,message:m}),N=(c,s)=>({ok:!1,cost:c,shortfall:s,message:`Need ${s} more Sun-Shards.`}),
T=(p,c)=>{let b=E(p.sunShards),s=c-b;return s<=0&&(p.sunShards=b-c),s},
createProgressionState=()=>({sunShards:40,upgrades:{...Q},
ownedLiveries:F([D]),activeLivery:D,discoveredPiers:F([H]),trialBests:{},settings:Z()}),
purchaseUpgrade=(p,k)=>{if(!p)return G("No state.")
let d=U[k];if(!d)return G("Unknown.")
let l=p.upgrades??={...Q},c=B(E(l[k]),0,d.tiers.length),n=d.tiers[c]
if(!n)return{...G("Maxed."),maxed:!0}
let s=T(p,n.cost);if(s>0)return N(n.cost,s)
l[k]=c+1;return{ok:!0,tier:c+1,cost:n.cost,name:n.name,message:"Installed."}},
selectLivery=(p,i)=>{if(!p)return G("No state.")
let l=L.find(e=>e.id===i);if(!l)return G("Unknown.")
let o=p.ownedLiveries??=new Set([D]),c=0
if(!o.has(i)){let s=T(p,l.cost);if(s>0)return N(l.cost,s);o.add(i);c=l.cost}
p.activeLivery=i;return{ok:!0,liveryId:i,cost:c,message:c?"Unlocked.":"Equipped."}},
getTraversalModifiers=p=>{let m={...V},u=m.upgrades={},a=p?.upgrades||{}
for(let k in U){let d=U[k],l=B(E(a[k]),0,d.tiers.length);u[k]=l
for(let i=0;i<l;i++){let g=d.tiers[i].grants
for(let s in g){let v=g[s];if(v===!0)m[s]=!0
else if(s==="spyglassFov")m[s]=Math.min(m[s],v);else m[s]+=v}}}return m},
updateSettings=(p,q)=>{if(!p)return Z()
let s=p.settings??=Z(),i=q||{}
for(let[k,a,b]of W)if(k in i)s[k]=B(C(i[k],s[k]),a,b)
for(let k in S)if(typeof S[k]=="boolean"&&k in i)s[k]=!!i[k];return s},
saveProgress=(p,e)=>{if(!p)return!1
try{localStorage.setItem(K,JSON.stringify([p,e],(k,v)=>Y.test(k)?void 0:
v instanceof Set?[...v]:v));return!0}catch{return!1}},
loadProgress=(p,e)=>{if(!p)return!1
try{let[a,b]=JSON.parse(localStorage.getItem(K));if(!a)return!1
O(p,a,{sunShards:Math.max(0,E(a.sunShards,40)),upgrades:{...Q,...A(a.upgrades)},
ownedLiveries:F(a.ownedLiveries).add(D),discoveredPiers:F(a.discoveredPiers).add(H),
settings:{...S,...A(a.settings)}})
if(e){let q=A(b);O(e,X(),q,{commissions:{...X().commissions,...A(q.commissions)},
alignedMonuments:F(q.alignedMonuments),collectedVanes:F(q.collectedVanes),
collectedBottles:F(q.collectedBottles),catalogedWonders:F(q.catalogedWonders)})}
return!0}catch{return!1}},
resetProgress=(p,e)=>{if(p)O(p,createProgressionState())
if(e)O(e,X());try{localStorage.removeItem(K)}catch{}return p}
