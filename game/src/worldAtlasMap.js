function e(e,t){let s=t.settings||{},n=e.env||{};for(let[e,t,n,a]of R){let i=H(W+e);
da()!==i&&(i.value=s[t]??n),X(i.id+"-val",xe(+i.value,a))}
for(let[e,t,n]of ve){let a=H(W+e);a.checked=n?!1!==s[t]:!!s[t]}
for(let e of[F,re]){let s=n[e+"Key"]||t[e+"Key"]||(e===F?"morning":"clear");
for(let t of H(e+"-presets").children)t.setAttribute("aria-pressed",t.dataset[e]===s)}}
function t(e,t){if(e.root){e.root.hidden=!0,e.isOpen=!1;let t=e.last,s=da();
if(t&&(!s||e.shell.contains(s)))Me(t);e.last=null}
t&&L(e.callbacks,"cf")}
import{UPGRADE_DEFS as s,LIVERY_DEFS as n,TIME_PRESETS as a,
WEATHER_PRESETS as i}from"./gameConfig.js";
import{MESA_REGIONS as o,MONUMENT_SITES as l,JETSTREAM_ROUTES as r,
THERMAL_COLUMNS as c,RING_TRIALS as d,SCENIC_WONDERS as m,WIND_BOTTLES as u,
WEATHER_VANES as p,NPC_CHARACTERS as f,getMonumentSite as h,clamp as b,
bakeTerrainCanvas as v}from"./worldTopology.js";
import{computeRouteComparison as g}from"./expeditionTasks.js";
let x=Math.PI,y=Math.round,$=Math.min,ue=Math.floor,
A=760,M=590,z="atlas",de="codex",be="workshop",le="settings",pe=[z,de,be,le],
B="#F3E7CE",F="time",re="weather",W="set-",fe="done",
se=" shards",ae="btn-fastsail",j=" Heliostat",ne="tab-",$e="#8a6526d9",
Te=" disabled",ee="#8A2B1D",J="#C84630",G="#DAA348",q="#2B2118",Y="#286B76",
oe="#FBF2E2",ie="#8A6526",ce="#286b7680",te="aqueduct_",N=te+"w",K=te+"e",
H=e=>document.getElementById(e),da=()=>document.activeElement,
X=(e,t)=>H(e).textContent=t,Q=(e,t)=>H(e).innerHTML=t,
_=e=>e instanceof Set?e:new Set(e||[]),L=(e,t,...s)=>{try{return e?.[t]?.(...s)}catch{}},
Z=e=>isFinite(e=+e)?e:0,C=e=>Z(e).toFixed(1),me=e=>Math.max(0,ue(+(e.sunShards??0))),
E=590/2200,S=e=>85+(e+1100)*E,I=e=>(e+1200)*E,
D=(e,t)=>e.map(t).join(""),he=e=>`<i class=ok>${e}</i>`,
R=[["fov","baseFov",54,0,"Field of View",48,68,1],["sens","sensitivity",1,1,"Sensitivity",.4,2,.05],
["master","masterVol",.75,2,"Master Volume",0,1,.01],
["ambience","ambienceVol",.7,2,"Ambience Volume",0,1,.01],
["sfx","sfxVol",.85,2,"Effects Volume",0,1,.01]],ve=[["minimap","minimapRotate",0,"Rotate Minimap"],
["density","highDensity",1,"High Density"],["motion","reducedMotion",0,"Reduced Motion"]],
xe=(e,t)=>!t?y(e)+"°":1===t?e.toFixed(2)+"x":y(100*e)+"%",
bp=e=>e.beginPath(),st=e=>e.stroke(),rs=e=>e.restore(),
V=(e,t,s)=>{e.strokeStyle=t,e.lineWidth=s},
U=(e,t,s,n,a,i,o)=>{bp(e),e.arc(t,s,n,0,6.2831853),
a&&(e.fillStyle=a,e.fill()),i&&(V(e,i,o),st(e))},
Se=(e,t,s,n,a)=>{bp(e),e.moveTo(t,s),e.lineTo(n,a),st(e)},P=(e,t,s)=>{bp(e),
t.forEach(([t,s],n)=>n?e.lineTo(t,s):e.moveTo(t,s)),e.closePath(),s&&(e.fillStyle=s,e.fill())},
Ee=(e,t)=>{bp(e),t.forEach((t,s)=>{
let n=S(t[0]??t.x),a=I(t[1]??t.z);s?e.lineTo(n,a):e.moveTo(n,a)})},we=(e,t,s,n,a,i)=>{bp(e);
for(let a=0;a<16;a++){let i=a*x/8-x/2,o=1&a?.42*n:n,
l=t+Math.cos(i)*o,r=s+Math.sin(i)*o;a?e.lineTo(l,r):e.moveTo(l,r)}
e.closePath(),e.fillStyle=a,e.fill(),i&&(V(e,i,1.2),st(e))},
O=(e,t,s="center",n="middle")=>{e.font=t,e.textAlign=s,e.textBaseline=n};
export function renderWorldAtlas(t,a,i,v){if(!t?.ctx)return t;a&&(t._t=a),i&&(t._e=i),v&&(t._p=v);
let x=t._t||{},T=t._e||{},k=t._p||{};X("folio-shards",me(k));
for(let e in t.layers)H("layer-"+e).checked=!1!==t.layers[e];((e,t,s)=>{
let n=e.ctx,a=e.layers,i=_(s.alignedMonuments),o=_(s.collectedBottles),
m=_(s.collectedVanes),f=s.activeTrial;n.clearRect(0,0,A,M),n.drawImage(e.base,0,0),
n.save(),n.lineCap=n.lineJoin="round";
a.trials&&d.forEach((t,e)=>{let s=f?.trialId===t.id,a=s?f.ringIndex||0:-1;
V(n,s?"rgba(40,107,118,.92)":ce,s?2:1.4),n.setLineDash([3,4]),
Ee(n,t.rings),st(n),n.setLineDash([]);for(let[e,i]of t.rings.entries())
U(n,S(i.x),I(i.z),s&&e===$(a,7)?4:2,s&&e<a?G:B,s&&e===a?J:Y,1.2);
let i=S(t.launch.x),o=I(t.launch.z);U(n,i,o,8,s?J:Y,B,1.4),n.fillStyle="#FFF8EA",
O(n,"700 10px system-ui"),n.fillText(e+1,i,o+.5)});
a.thermals&&c.forEach(e=>{let t=S(e.x),s=I(e.z);U(n,t,s,7,"#8be8ff38",ce,1.4),U(n,t,s,2.4,Y)});
if(a.jetstreams)for(let e of r)Ee(n,e.points),V(n,"#daa3484d",10),
st(n),V(n,"#A86E1C",2.2),st(n);if(a.collectibles){for(let e of p){let t=m.has(e.id);
U(n,S(e.x),I(e.z),t?3.6:2.8,t?G:B+"cc","#5a3c22a6",1)}
for(let e of u){let t=o.has(e.id);U(n,S(e.x),I(e.z),t?3.2:2.4,t?"#1E6B78":ce,Y,1)}}
if(a.beams){let e=S(-30),t=I(-960);for(let s of l)if(i.has(s.id)){let a=S(s.x),i=I(s.z);
V(n,"#5ac8d273",5),Se(n,a,i,e,t),V(n,"#ca9628f2",2),Se(n,a,i,e,t),we(n,a,i,8,G,ee)}
i.size&&we(n,e,t,12,"#daa348e6",J)}
let h=e.pin||s.customWaypoint||f?.nextRing,b={x:Z(t.x)||92,z:Z(t.z)||435};if(h){
let c=e.cmp,w=y(b.x/8),j=y(b.z/8);
c?._x===h.x&&c._z===h.z&&c._px===w&&c._pz===j||
(c=e.cmp=g(b,h),c._x=h.x,c._z=h.z,c._px=w,c._pz=j);
let t=c.recommendedPoints,s=t?.length?t:[[b.x,b.z],[h.x,h.z]],
a=S(h.x),i=I(h.z),o=s.at(-2),l=c.jetstream;
Ee(n,s),V(n,B+"e6",8),st(n),V(n,J,4.2),n.setLineDash([11,7]),st(n),n.setLineDash([]),
o&&(n.save(),n.translate(a,i),n.rotate(Math.atan2(i-I(o[1]),a-S(o[0]))),
P(n,[[0,0],[-12,.55*12],[-12,12*-.55]],J),rs(n)),U(n,a,i,5,J,oe,2);if(l?.usesJetstream){
let t=s[s.length>>1];c._tag=[S(t[0]??t.x),I(t[1]??t.z),C(l.timeSavedSec)]}}else e.cmp=null;
n.save(),n.translate(S(b.x),I(b.z)),n.rotate(Z(t.yaw)),
P(n,[[0,-11],[5,6],[0,2.6],[-5,6]],J),V(n,oe,1.6),st(n),rs(n);
n.fillStyle=q,O(n,'700 23px Georgia,serif',"center","alphabetic"),V(n,B+"f0",6);
for(let[e,t,s]of[["Crownspire Astrolabe",372,24],["Broken Span",552,92],
["Elder Sun-Banyan",306,164],["Rookery Needle",208,276],["Saltglass Citadel",590,298],
["Sleeping Colossus",540,368],["Bellstone Arch",240,424],["Blossom Terraces",500,464],
["Quillstead Quay",349,536]])n.strokeText(e,t,s),n.fillText(e,t,s);
let v=e.cmp?._tag;if(v){let[e,t,s]=v,a="-"+s+"s",i=e-26,o=t+12,f="700 15px system-ui";n.font=f;
let l=n.measureText(a).width+16,r=24;n.fillStyle=B,V(n,J,2),bp(n),
(n.roundRect||n.rect).call(n,i-l/2,o-r/2,l,r,12),
n.fill(),st(n),n.fillStyle=ee,O(n,f),n.fillText(a,i,o+.5)}
rs(n)})(t,x,T);let E=t.activeTab;return E===z?((e,t,s)=>{
let n=_(t.alignedMonuments),a=_(s.discoveredPiers),
i=e.pin||t.customWaypoint,r=e.sel||i?.monumentId||null;e.sel=r,
X("waypoint-readout",i?i.label+" · "+y(i.x)+", "+y(i.z):"No pin set"),Q("monument-list",D(l,e=>
`<button data-monument=${e.id} aria-pressed=${r===e.id}>${e.name}<small>${n.has(e.id)?"✓ Aligned":
"Unsurveyed"}</small></button>`));
let c=e.cmp,m=H("route-compare");if(i&&c?.direct){let e=c.direct,t=c.jetstream,
w=(a,b)=>`<p><span>${a}</span><b>${y(b.distMeters)} m · ${C(b.estSeconds)} s</b>`;
m.innerHTML=w("Direct",e)+w("Jetstream",t)+"<p class=sv"+
(t.usesJetstream?"":" none")+">"+
(t.usesJetstream?"SAVES "+C(t.timeSavedSec)+"s · "+
(t.streamName||"jetstream").toUpperCase():"No faster stream")}else
m.innerHTML="<p>Pin a spot to compare.";
let u=r&&h(r)?.mesaId;!u&&i&&(u=i.mesaId||i.monumentId&&h(i.monumentId)?.mesaId);
let v=u;u&&!a.has(u)&&u.startsWith(te)&&(a.has(N)||a.has(K))&&(v=a.has(N)?N:K);
let q=v&&o.find(e=>e.id===v);e.fast=u&&a.has(v)?v:null;let b;
b=!u?"Pin a spot to set Fast-Sail.":e.fast?(q?.name||"Sky-Pier")+" · skiff ready.":
(q?.name||"This mesa")+" uncharted · sail within 45u of a pier.";
let g=H(ae);g.disabled=!e.fast,
g.textContent="Fast-Sail"+(e.fast&&q?" to "+q.name:""),X("fastsail-note",b);
let x=t.activeTrial,$=s.trialBests||{};Q("trial-list",D(d,e=>{let t=x?.trialId===e.id,s=$[e.id];
return`<button data-trial=${e.id}${x&&!t?Te:""}><span>${e.name}<small>${
"glide"===e.mode?"Kite":"Skiff"} · ${e.rings.length} rings · ${
t?"Racing":"+"+e.reward+se}</small></span><b>${
t?"Underway":s!=null?`Best ${C(s)}s`:"Start"}</b></button>`}))})(t,T,k):E===de?((e,t)=>{
let s=_(e.alignedMonuments),n=_(e.collectedBottles),
a=_(e.catalogedWonders),i=_(t.discoveredPiers),l=e.commissions||{},
r=(e,t,s)=>`<span><b>${e}</b>/${t} ${s}<i style=width:${y(100*$(1,e/t))}%></i></span>`,
c=o.filter(e=>e.id!==K&&(i.has(e.id)||e.id===N&&i.has(K))).length;
Q("codex-counts",r(c,9,"mesas")+r(s.size,6,"heliostats")+r(n.size,15,"bottles")+
r(a.size,8,"wonders")+r(f.filter(e=>l[e.id]===fe).length,4,"commissions"));
let d=(e,t,s="")=>`<div class="cx${s}"><b>${e}</b><span>${t}</span></div>`;
Q("codex-mesas",D(o.filter(e=>e.id!==K),e=>{let t=e.id,s=i.has(t)||t===N&&i.has(K);
return d((t===N?"Broken Span Aqueduct":e.name)+(s?he("Charted"):""),`${e.role} · ${e.topY}u`)}));
Q("codex-bottles",D(u,e=>n.has(e.id)?
d(e.name+he("Found"),e.lore):d("Wind-Bottle "+(e.index+1),"Sealed."," lk")));
Q("codex-wonders",D(m,e=>a.has(e.id)?
d(e.name+he("Cataloged"),e.description):d(e.name,"Unseen."," lk")));Q("codex-commissions",D(f,e=>{
let t=l[e.id]||"available",s=e.commission,o=t===fe,a="active"===t;
return d(`${e.name} · ${s.title}<i class=${
o?"ok":a?"ac":"op"}>${o?"Complete":a?"Active":"Open"}</i>`,
`${e.title} · ${s.reward} shards`)}))
})(T,k):E===be?(e=>{let t=me(e),a=e.upgrades||{},i=_(e.ownedLiveries);X("workshop-shards",t),
Q("workshop-upgrades",D(Object.keys(s),e=>{let n=s[e],i=b(ue(+(a[e]||0)),0,3);
return`<div><h4>${n.label}<span>Tier ${i}/3</span></h4>${D(n.tiers,(s,n)=>{
let a=n<i,o=n===i,l=o&&t>=s.cost;
return`<div class="up ${a?"own":o?"nx":""}"><b>${s.name}<span>${a?"Owned":
"Tier "+(n+1)+" · "+s.cost+se}</span></b><p>${s.desc||
"Rigging tune"}</p><button data-tree=${e}${l?"":Te}>${a?"✓ Installed":o?l?"Install "+s.cost:
"Need "+(s.cost-t)+" more Shards":"Locked"}</button></div>`})}</div>`})),Q("livery-list",D(n,t=>{
let s=i.has(t.id),n=e.activeLivery===t.id;
return`<button data-livery=${t.id} aria-pressed=${n}><span class=sw>${
D(t.swatch,e=>`<i style=background:${e}></i>`)
}</span><b>${t.name}</b><span>${n?"Worn":s?"Owned":t.cost+se}</span></button>`
}))})(k):e(t,k),t}
let Me=e=>e.focus();export function openFolioTab(e,t){
if(!e)return z;let s=String(t||z).toLowerCase();
s={map:z,chart:z,field:de,upgrade:be,options:le}[s]||s,pe.includes(s)||(s=z),e.activeTab=s;
for(let e of pe)H(ne+e).setAttribute("aria-selected",e===s),H("panel-"+e).hidden=e!==s;
return e.isOpen||(e.last=document.activeElement,e.root.hidden=!1,e.isOpen=!0),
Me(H(ne+s)),renderWorldAtlas(e),s}
export function toggleFolio(e,s,n){return!!e&&((void 0===s?e.isOpen:!s)?
(t(e,!0),!1):(openFolioTab(e,n||e.activeTab||z),!0))}
export function createWorldAtlasMap(s){
let n=s||{},r=H("folio-overlay"),c=H("folio-shell"),d=H("atlas-canvas"),
m={root:r,shell:c,ctx:d.getContext("2d"),base:null,callbacks:n,isOpen:!1,activeTab:z,
layers:{jetstreams:!0,thermals:!0,beams:!0,collectibles:!0,trials:!0},
pin:null,sel:null,cmp:null,fast:null,
env:{timeKey:null,weatherKey:null},last:null};try{
let g=v(M,M,[[238,226,201],[232,216,178],[218,201,152],[208,176,128],
[198,150,110],[218,193,152]],[88.16,54.72,31.92],.012),e=d.cloneNode(),
t=e.getContext("2d");
t.drawImage(g,85,0),t.save(),bp(t),t.rect(85,0,590,590),t.clip(),
V(t,"#2b21180f",1);
for(let n=0;n<8;n++){let s=n*x/8,c=Math.cos(s)*520,f=Math.sin(s)*520;
Se(t,380+c,295+f,380-c,295-f)}rs(t);
t.save(),t.translate(685,515),U(t,0,0,48,B+"d1",ie,1.4),t.strokeStyle=ie;t.save();
for(let e=0;e<8;e++){let s=1&e?26:42;
P(t,[[0,-s],[s/4,0],[-s/4,0]],e?1&e?"#EAD8B4":G:J),st(t),t.rotate(x/4)}
rs(t),U(t,0,0,4,B,ie,1.4),U(t,0,0,1.7,J),t.fillStyle=q,O(t,"700 14px Georgia"),
t.fillText("N",0,-60),t.fillText("E",60,0),t.fillText("S",0,60),t.fillText("W",-60,0),rs(t);
for(let e of o)U(t,S(e.pier.x),I(e.pier.z),3.2,B,ee,1.4);let a=S(-30),i=I(-960);
U(t,a,i,12,null,$e,1.3),U(t,S(15),I(-55),4,null,$e,1.3),
V(t,"#604224a6",2),t.strokeRect(1,1,758,588),m.base=e}catch{}
Q("atlas-layers","<span>Layers</span>"+D(Object.keys(m.layers),e=>
`<label><input type=checkbox id=layer-${e} checked>${
e==="beams"?"Prism Beams":e[0].toUpperCase()+e.slice(1)}</label>`));
let u=([e,t,s,n,a,i,o,l])=>`<div class=sl><label for=set-${e}>${a}</label><output id=set-${e
}-val>${xe(s,n)}</output></div><input type=range id=set-${e} min=${i} max=${o} step=${l}>`;
Q("settings-grid",`<div><h3>Camera</h3>${D(R.slice(0,2),u)}<h3>Audio</h3>${D(R.slice(2),u)
}</div><div><h3>Chart/Comfort</h3>${D(ve,([e,t,s,n])=>`<label><input type=checkbox id=set-${
e}${s?" checked":""}>${n}</label>`)
}<h3>Sun Phase</h3><div id=time-presets></div><h3>Sky Weather</h3><div id=weather-presets></div>\
<button id=btn-reset-progress><svg><use href=#i-reset /></svg>Reset Progress</button></div>\
<div id=settings-controls style=grid-column:1/-1>\
<span><kbd>WASD/Shift/Space</kbd> · Sail/sprint/glide<br>\
<kbd>E/F/V</kbd> · Dock/whistle/spyglass</span>\
<span><kbd>M/J/U/Esc</kbd> · Map/codex/shop/pause<br>\
<kbd>Enter/Space</kbd> · Minimap</span></div>`);
for(let[e,t]of[[a,F],[i,re]])Q(t+"-presets",D(Object.entries(e),([e,s])=>
`<button data-${t}=${e} aria-pressed=false>${s.label}</button>`));
let p=(e,t,s)=>renderWorldAtlas(m,e,t,s),f=(e,t,s,a,i,o)=>{
m.pin={x:e,z:t,label:s,monumentId:a,mesaId:i},m.sel=o,m.cmp=null,L(n,"wp",e,t,s,a),p()};
return r.onclick=e=>{let s=e.target,a=s.closest?.("button"),i=a?.id||s.id;
if(s===r||"btn-folio-close"===i)return t(m,!0);
if(i===ae)return void(!a.disabled&&m.fast&&L(n,"fs",m.fast));
if("btn-reset-progress"===i)return m.resetArmed?
(m.resetArmed=!1,clearTimeout(m.resetTimer),a.innerHTML=m.resetHtml,
m.pin=m.sel=m.cmp=null,L(n,"rp")):(m.resetArmed=!0,m.resetHtml=a.innerHTML,
a.textContent="Click again to confirm reset",clearTimeout(m.resetTimer),
void(m.resetTimer=setTimeout(()=>{m.resetArmed=!1,a.innerHTML=m.resetHtml},4e3)));
if(i.startsWith(ne))return openFolioTab(m,i.slice(4));if(!a)return;let o=a.dataset;
if(o.monument){let e=h(o.monument);return void(e&&f(e.x,e.z,e.name+j,e.id,e.mesaId,e.id))}
if(o.time||o.weather){let e=o.time?F:re;return m.env[e+"Key"]=o[e],L(n,o.time?"tp":"tw",o[e]),p()}
o.trial?a.disabled||L(n,"st",o.trial):o.tree?a.disabled||L(n,"bu",o.tree):
o.livery&&L(n,"sl",o.livery)},c.oninput=e=>{let t=e.target,s=t.id,
l=R.find(t=>W+t[0]===s);l&&L(n,"us",{[l[1]]:+t.value});
if(s.startsWith("layer-")){let e=s.slice(6);e in m.layers&&(m.layers[e]=!!t.checked,p())}
if("checkbox"===t.type){let e=ve.find(e=>W+e[0]===s);e&&L(n,"us",{[e[1]]:!!t.checked})}},
addEventListener("keydown",e=>{if(m.isOpen){
if("Escape"===e.key)return e.preventDefault(),e.stopPropagation(),t(m,!0);if("Tab"===e.key){
let t=[...c.querySelectorAll("button,input")].filter(e=>!e.disabled&&e.offsetParent);
if(!t.length)return;let s=t[0],n=t.at(-1),a=da();
if(e.shiftKey?a!==s&&c.contains(a):a!==n)return;e.preventDefault(),Me(e.shiftKey?n:s)}}},!0),
d.onclick=e=>{let t=d.getBoundingClientRect();if(!t.width||!t.height)return;
let s=b((e.clientX-t.left)/t.width,0,1)*A,n=b((e.clientY-t.top)/t.height,0,1)*M;let a,i=17;
for(let e of l){let t=Math.hypot(S(e.x)-s,I(e.z)-n);t<i&&(i=t,a=e)}
let r,c=(s-85)/E-1100,m=n/E-1200,u=null,p=null;if(a)c=a.x,m=a.z,r=a.name+j,u=a.id,p=a.mesaId;
else{r="Chart Pin "+y(c)+", "+y(m);let e;for(let t of o){
let s=c-t.x,n=m-t.z,a=Math.hypot((s*t.cos+n*t.sin)/t.rx,(n*t.cos-s*t.sin)/t.rz);
a<1.3&&(!e||a<e[0])&&(e=[a,t])}
e&&(p=e[1].id,r=e[1].name+" · "+y(c)+", "+y(m))}
f(c,m,r,u,p,u)},m.render=p,m.setEnv=(t,s)=>{
m.env.timeKey=t||m.env.timeKey,m.env.weatherKey=s||m.env.weatherKey,m.activeTab===le&&e(m,m._p||{})
},m.clearWaypoint=()=>{m.pin=m.sel=m.cmp=null,p()},r.hidden=!0,renderWorldAtlas(m,{},{},{}),m}