import{TIME_PRESETS as t,WEATHER_PRESETS as e}from"./gameConfig.js";
import{MESA_REGIONS as o,MONUMENT_SITES as s,JETSTREAM_ROUTES as l,
WEATHER_VANES as i,WIND_BOTTLES as n,RING_TRIALS as a,NPC_CHARACTERS as r,
bakeTerrainCanvas as c,clamp as S}from"./worldTopology.js";
import{getActiveObjectiveSummary as d}from"./expeditionTasks.js";
let m=256,f=6.2831853,g="N NE E SE S SW W NW".split(" "),h=t=>document.getElementById(t),
y=(t,e=0)=>isFinite(+t)?+t:e,x=t=>new Set(t||[]),
T=(t,e,...o)=>t?.[e]?.(...o),
b=(t,e)=>t._x!==(e+="")&&(t._x=e,t.textContent=e),
E=(t,e)=>{e=S(J(10*e)/10,0,100)+"%";t._w!==e&&(t._w=e,t.style.width=e)},
v=(t,e)=>{t.hidden!=!e&&(t.hidden=!e)},k=t=>(t+1100)/2200*m,w=t=>(t+1200)/2200*m,
R="#FFF8EA",A="#C84630",C="#DAA348",z="#F2CE7E",F="#1E8494",M="#151a22",
W="glide",I="foot",N="title-overlay",_="pause-overlay",P="btn-resume",H="hud-root",
O=Math.PI,D=Math.atan2,L=Math.cos,j=Math.floor,V=Math.max,J=Math.round,U=Math.sin;
export function createHudController(t,e){
let o=t||{},s={},l={dg:h("dialogue-panel"),pr:h("hud-prompt"),
sp:h("spyglass-overlay"),ts:h("hud-toast"),tl:h(N),pa:h(_)},
i={st:h("btn-set-sail"),rs:h(P),ws:h("btn-whistle"),mu:h("btn-mute"),
ml:h("btn-mute-label"),rp:h("btn-reset"),dg:h("btn-dialogue-action"),
ct:h("btn-cancel-trial")},
n=`hud-shards task-title task-detail task-meter-fill task-progress task-kicker
compass-canvas compass-heading minimap-canvas minimap-caption
hud-mode hud-speed hud-boost-fill hud-boost-label hud-prompt-key
hud-prompt-text dialogue-speaker dialogue-role dialogue-text
dialogue-alignment-fill dialogue-alignment-value dialogue-action-label
spyglass-target spyglass-distance spyglass-angle spyglass-zoom
spyglass-wonder spyglass-wonder-fill toast-title toast-subtitle
hud-stat1-label hud-alt hud-alt-val hud-stat2-label hud-stat2-val
hud-meter-label dialogue-alignment hud-minimap hud-task`.split(/\s+/);
n.forEach((t,e)=>s["abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLM"[e]]=h(t));
let a={root:h(H),callbacks:o,r:s,p:l,b:i,
cc:s.g.getContext("2d"),mc:s.i.getContext("2d"),tile:null,tt:0};
s.g.width=720,s.g.height=92,s.i.width=s.i.height=m;
try{a.tile=c(m,m,[[214,226,226],...[[236,223,193],[221,203,161],[202,169,120],
[184,142,100],[215,190,147]]],[108,74,44],.035)}catch(t){console.error(t)}
let r=(t,e)=>t.onclick=()=>T(o,e);
if(null==e)try{e=!!localStorage.solstrata_save_v1}catch{}
if(e)i.st.lastChild.textContent="Continue Voyage";
r(i.st,"sp"),r(i.rs,"rs"),r(i.ws,"ws"),r(i.mu,"tm"),
r(i.rp,"rp"),r(i.dg,"da"),r(i.ct,"ct"),
s.L.onkeydown=t=>{"Enter"!==t.key&&" "!==t.key||
(t.preventDefault(),T(o,"of","atlas"))};
document.querySelectorAll("[data-open-folio]").forEach(t=>
t.onclick=()=>T(o,"of",t.dataset.openFolio));return a}
export function updateHud(c,u,p,h,T,N,_){if(!c)return c;let P=c.r,H=c.b;
let K=y(u.yaw??u.cameraYaw),Y=d(p,u,h)||{},$=y(h.upgrades?.instruments)>=2,Q=y(Y.distance);
b(P.a,V(0,j(y(h.sunShards))));let sT=p.activeTrial,
kk="Field Objective",ti=Y.title||"Read the Basin Winds";
if(sT){let l=a.find(t=>t.id===sT.trialId),el=y(sT.elapsed),n=l?.rings.length??8,
r=S(j(y(sT.ringIndex)),0,n),m=l?.medals||{},g=Object.keys(m).find(k=>el<=m[k])||"",
tg=g?g[0].toUpperCase()+g.slice(1)+" "+m[g].toFixed(1)+"s":"Finish",
u=V(0,el),f=j(u/60),ms=u-60*f,
ts=f+":"+(ms<10?"0":"")+ms.toFixed(1),rg="Rings "+r+" / "+n+" · "+tg;
kk="Sky-Ring Trial",ti=sT.name||l?.name||kk;
b(P.c,ts+" · "+rg),b(P.e,rg),E(P.d,n?r/n*100:0),v(H.ct,true)
}else{let X=Y.text||"Align six heliostats at the Crownspire.";
$&&Q>0&&(X+=" · ~"+V(1,J(Q/(u.mode===I?7.2:u.mode===W?31:28)))+"s");
b(P.c,X),b(P.e,Y.progress||""),E(P.d,100*S(y(Y.progressFrac),0,1)),v(H.ct,false)}
P.M.dataset.kind=sT?"trial":"objective",b(P.f,kk),b(P.b,ti);((t,e,o,l,i,n)=>{
let a=t.cc,r=(180*e/O%360+360)%360,c=J(2*r)/2,d=x(l.alignedMonuments),
u=y(i.upgrades?.instruments)>=2,m=l.customWaypoint||n?.target,f=y(o.x,92),p=y(o.z,435),
h=(x,y)=>((180*D(x-f,p-y)/O-r+540)%360)-180,
T=m?h(y(m.x),y(m.z)):null,b=u?s.filter(t=>!d.has(t.id)):[],E=b.map(t=>J(2*h(t.x,t.z))/2),
v=c+"|"+(null!=T?J(4*T)/4:"")+"|"+(m&&l.customWaypoint?"w":m?"o":"")+"|"+E.join(",");
if(a&&t.cd!==v){t.cd=v,a.setTransform(2,0,0,2,0,0),a.clearRect(0,0,360,46),
a.textAlign="center",a.textBaseline="middle";for(let t=5*Math.ceil((r-94)/5);t<=r+94;t+=5){
let e=180+2*(t-r);if(e<6||e>354)continue;let o=(t%360+360)%360,s=!(o%45),l=!(o%15);
a.strokeStyle=s?C:l?"#faf4e8b8":"#faf4e85c",a.lineWidth=s?1.7:l?1.2:1,
a.beginPath(),a.moveTo(e,s?31:l?35:38),a.lineTo(e,44),a.stroke(),
s&&(a.fillStyle=!(o%90)?R:z,a.font="700 11px system-ui",a.fillText(g[o/45],e,23))}
a.fillStyle=A,a.beginPath(),a.moveTo(180,31),a.lineTo(185,40),a.lineTo(175,40),a.fill();
let q=(x,y,w,t)=>{a.save(),a.translate(x,y),a.rotate(O/4),a.fillStyle=w,
a.fillRect(-t,-t,2*t,2*t),a.strokeRect(-t,-t,2*t,2*t),a.restore()};
if(u){a.strokeStyle="#5A3A0E",a.lineWidth=.8;for(let t=0;t<E.length;t++)
q(S(180+2*h(b[t].x,b[t].z),7,353),36,z,2.6)}
if(m){let t=S(180+2*T,9,351);a.strokeStyle="#FFE07A",a.lineWidth=1.4,q(t,37,A,4.8)}
}})(c,K,u,p,h,Y);let Z=J((180*K/O%360+360)%360)%360;
b(P.g,("00"+Z).slice(-3)+"° "+g[J(Z/45)%8]);((t,e,a,r,c)=>{let d=t.mc;if(!d)return;
let u=y(r.upgrades?.instruments)>=1,g=!!r.settings?.minimapRotate,p=x(a.alignedMonuments),
h=x(a.collectedVanes),T=x(a.collectedBottles),b=a.activeTrial,
E=a.customWaypoint,v=y(e.x,92),z=y(e.z,435),W=y(e.yaw),
I=k(v),N=w(z),_=x(r.discoveredPiers),P=L(-W),H=U(-W),
md=[J(W*20),J(v/2),J(z/2),...p,...h,...T,..._,g,u,E?.x,E?.z,
b?.trialId,b?.ringIndex,b?.nextRing?.x,b?.nextRing?.y,b?.nextRing?.z,
c?.target?.x,c?.target?.z].join();
if(t.md===md)return;t.md=md;
let B=(t,e,o,s)=>{d.beginPath(),d.arc(t,e,o,0,f),d.fillStyle=s,d.fill()},
 [D,G]=g?[128,128]:[S(I,12,244),S(N,12,244)];
d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,m,m),d.save(),
d.beginPath(),d.arc(128,128,124,0,f),d.clip(),d.fillStyle="#D6E1DD",d.fillRect(0,0,m,m),
g&&(d.translate(128,128),d.rotate(-W),d.scale(1.45,1.45),d.translate(-I,-N)),
t.tile&&d.drawImage(t.tile,0,0),d.strokeStyle="#daa3488c",d.lineWidth=1.4,
d.lineCap=d.lineJoin="round";for(let t of l)d.beginPath(),
t.points.forEach((t,e)=>e?d.lineTo(k(t[0]),w(t[1])):d.moveTo(k(t[0]),w(t[1]))),d.stroke();
d.lineCap=d.lineJoin="butt";
for(let t of o){let e=_.has(t.id);B(k(t.pier.x),w(t.pier.z),e?2.8:2.2,e?A:"#8A6526")}
for(let t of s)p.has(t.id)&&B(k(t.x),w(t.z),3.4,C);if(u){d.fillStyle="#A86E1C";
for(let t of i)h.has(t.id)||d.fillRect(k(t.x)-2,w(t.z)-2,4,4);d.fillStyle=F;
for(let t of n)T.has(t.id)||d.fillRect(k(t.x)-2,w(t.z)-2,4,4)}
d.restore();let j=(t,e,o)=>{let s=k(t),l=w(e);
if(g){let t=1.45*(s-I),e=1.45*(l-N);s=128+t*P-e*H,l=128+t*H+e*P}
let i=Math.hypot(s-128,l-128),a=i>o?o/i:1;
return[128+(s-128)*a,128+(l-128)*a]};
if(E){let[t,e]=j(E.x,E.z,112);d.strokeStyle=R,d.lineWidth=2.8,
d.beginPath(),d.moveTo(t,e),d.lineTo(t,e-10),d.stroke(),B(t,e,5.8,A)}
if(b&&b.nextRing){let[t,e]=j(b.nextRing.x,b.nextRing.z,114);B(t,e,6.4,R),B(t,e,4.2,F)}
else if(!E&&c?.target){
let[t,e]=j(c.target.x,c.target.z,112);d.save(),d.translate(t,e),d.rotate(O/4),
d.fillStyle=C,d.fillRect(-4.6,-4.6,9.2,9.2),d.strokeStyle=M,d.lineWidth=1.6,
d.strokeRect(-4.6,-4.6,9.2,9.2),d.restore()}
d.save(),d.translate(D,G),g||d.rotate(W),d.beginPath(),d.moveTo(0,-10),
d.lineTo(6.5,8.1),d.lineTo(0,4.25),d.lineTo(-6.5,8.1),d.fillStyle=A,d.fill(),
d.strokeStyle=R,d.lineWidth=1.6,d.stroke(),d.restore();let V=-O/2-(g?W:0),
o0=128+113*L(V),s0=128+113*U(V);
B(o0,s0,8,M),d.fillStyle=R,d.textAlign="center",d.textBaseline="middle",
d.font="700 10px Georgia,serif",d.fillText("N",o0,s0+.5)})(c,u,p,h,Y);
let B=(t[T||"morning"]?.label||"Golden Dawn")+" · "+
(e[N||"clear"]?.label||"Clear Sun")+"<br>Wind "+J(V(0,y(u.windSpeed)))+" u/s";
P.j._h!==B&&(P.j._h=B,P.j.innerHTML=B);let q=u.mode===W?W:u.mode===I?I:"skiff",
sp=J(V(0,y(u.speed)))+" u/s",al=J(V(0,y(u.y)))+" m";
b(P.k,q===W?"SUN-KITE":q===I?"ON FOOT":"WING-SKIFF"),P.k.dataset.mode=q,
b(P.E,q===I?"Alt":"Speed"),v(P.F,q===W),v(H.ws,q!==W);
if(q===W){let d=y(u.thermalLift??u.vy),cd=y(u.flapCooldown);
b(P.l,sp),b(P.G,al),b(P.H,"Lift"),
b(P.I,(d<0?"-":"+")+V(d,-d).toFixed(1)+" m/s "+(d<0?"↓":"↑")),
P.I.dataset.state=d<0?"sink":"lift",b(P.J,"Flap");
if(cd<=0)E(P.m,100),b(P.n,"READY [Shift]");
else E(P.m,100*(1-S(cd,0,4.5)/4.5)),b(P.n,cd.toFixed(1)+"s")
}else if(q===I){let a=S(y(u.stamina,100),0,100);
b(P.l,al),b(P.H,"Kite"),b(P.I,"READY"),P.I.dataset.state="ready",
b(P.J,"Stamina"),E(P.m,a),b(P.n,J(a)+"%")
}else{let w=u.windState||"calm",wb=y(u.windBonus),f=t=>t%1?t.toFixed(1):t,
g=t=>(t>0?"+":"")+f(t),wt=w==="slipstream"?"SLIPSTREAM +"+f(V(0,wb)):
w==="tailwind"?"TAILWIND "+g(wb):w==="headwind"?"HEADWIND "+g(wb):"CALM",
a=S(y(u.boostCharge,100),0,100);
b(P.l,sp),b(P.H,"Wind"),b(P.I,wt),P.I.dataset.state=w,
b(P.J,"Gust Boost"),E(P.m,a),b(P.n,J(a)+"%")}
let G=!!h.settings?.muted;c.muted!==G&&(c.muted=G,b(H.ml,G?"Sound Off":"Sound On"),
H.mu.setAttribute("aria-pressed",G+""));((t,e,o)=>{let l=t.r,i=o.dialogue,a=o.aligning;
v(t.p.dg,!!(i||a));if(!i&&!a)return;
if(a){let n=r.find(t=>t.commission?.targetId===a.monumentId),p=S(y(a.pct),0,100);
b(l.q,"Aligning: "+(a.name||"Heliostat")),b(l.r,(n?.name||"Surveyor")+" Watching"),
b(l.s,"Turn dial [A/D] or drag to aim at Crownspire"),v(l.K,true),E(l.t,p),
b(l.u,J(p)+"%"),b(l.v,"Lock Bearing");return}
v(l.K,false);let n=r.find(t=>t.id===i.npcId),c=i.actionLabel||(i.complete?
"Complete Commission":n?.commission&&"active"===o.commissions?.[n.id]&&
x(o.alignedMonuments).has(n.commission.targetId)?"Finish":"Continue");
b(l.q,n?.name||"Cartographer"),b(l.r,n?.title||""),b(l.s,i.text||""),b(l.v,c)})(c,u,p);
B=p.promptText||"";q="E";G=_===!0||_?.active||_?.spyglassActive;
if((p.dialogue||p.aligning||!p.nearInteractable||G)&&(B=""),B){
let t=/^\[([^\]]+)\]\s*(.*)$/.exec(B);t&&(q=t[1],B=t[2])}
v(c.p.pr,!!B),B&&(b(P.o,q),b(P.p,B));((t,o,l)=>{if(v(t.p.sp,!!l),!l)return;
let i=t.r,a=o.spyglassAim||{},r=a.wonderName||"",c=y(a.dist),d=a.angleDeg,u=y(l.fov,54),
m=u?(h.settings?.baseFov||54)/u:4;
b(i.w,r||"Open horizon"),b(i.x,J(V(0,c))+" m"),
b(i.y,y(d).toFixed(1)+"° off axis"),b(i.z,m.toFixed(1)+"x · "+J(u)+"°");
let f=!!a.cataloged,g=f?100:null!=d&&d<=7&&r?S(100*(1-d/7),0,100):0;
E(i.B,g),b(i.A,r?r+" · "+(f?"Cataloged":"Sighted"):"Sweep horizon"),
i.A.parentNode.classList.toggle("cataloged",f&&!!r)})(c,p,G?_:null);return c}
export function showToast(t,e,o){if(!t?.r)return;let s=t.r,n=t.p.ts;
t.tt&&(clearTimeout(t.tt),t.tt=0),b(s.C,e||""),b(s.D,o||"");n.classList.add("show");
t.tt=setTimeout(()=>{t.tt=0,n.classList.remove("show")},3400)}
export function setTitleVisible(t,e){(t?.p?.tl||h(N)).hidden=!e}
export function setPauseVisible(t,e){(t?.p?.pa||h(_)).hidden=!e;if(e){let o=t?.b?.rs||h(P);
try{o.focus({preventScroll:!0})}catch{}}}
export function setHudHidden(t,e){(t?.root||h(H)).hidden=!!e}
