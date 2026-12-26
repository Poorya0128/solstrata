import{WEATHER_PRESETS as P}from"./gameConfig.js"
let W=typeof window<"u",R=Math.random,C=(v,a,b)=>v<a?a:v>b?b:v,
G="createGain",Y="setTargetAtTime",O="setValueAtTime",
K="exponentialRampToValueAtTime",E="createBufferSource",
L="createBiquadFilter",F="frequency",
n=(a,b)=>a.connect(b),B="bandpass",u="sine",T="triangle"
export let createSoundscapeSynth=(r={})=>{
let c,M,A,D,o,f,v=.75,b=.7,y=.85,q=0,
V=(v,d)=>isFinite(+v)?C(+v,0,1):d,
S=e=>{if(e){v=V(e.masterVol,v);b=V(e.ambienceVol,b);y=V(e.sfxVol,y)
if(typeof e.muted=="boolean")q=+e.muted}if(c){let t=c.currentTime
M.gain[Y](q?0:v,t,.03);A.gain[Y](b,t,.03);D.gain[Y](y,t,.03)}}
let H=(y,a,f,t,d,m)=>{let g=c[G](),e=g.gain,s,k
e[O](1e-4,t);e[K](m,t+.012);e[K](1e-4,t+d)
if(y){s=c.createOscillator();s.type=y;n(s,g)}
else{s=c[E]();s.buffer=o;k=c[L]();k.type=B;k.Q.value=1.4;n(s,k);n(k,g)}
let p=(y?s:k)[F]
p[O](a,t);f&&p[K](f,t+d)
n(g,D);s.start(t);s.stop(t+d+.02)
s.onended=()=>{try{for(let e of[s,g,k])e?.disconnect()}catch{}}
return!0}
let I=()=>{if(c)return!0
let X=W&&(window.AudioContext||window.webkitAudioContext);if(!X)return!1
let t;try{t=new X;M=t[G]();n(M,t.destination);A=t[G]()
D=t[G]();n(A,M);n(D,M);o=t.createBuffer(1,22050,44100)
let a=o.getChannelData(0),i=22050;for(;i--;)a[i]=1.4*R()-.7
for(i=512;i--;)a[i]=a[i]*i/512+a[21538+i]*(1-i/512)
f=t[L]();f.type=B;f[F].value=420;f.Q.value=.7
let s=t[E]();s.buffer=o;s.loop=!0;n(s,f);n(f,A);s.start()
c=t;S(r);return!0}catch{try{t?.close?.()}catch{}return!1}}
if(r.gestureUnlock!==!1&&W)for(let k of["pointerdown","keydown"])
window.addEventListener?.(k,I,!0)
return{unlock:I,applySettings:S,updateContinuous(u={},w,h){
if(!c)return;let p=P[w]||P.clear,d=h||document.hidden,
a=C(Math.abs(+u.speed||0)/48,0,1.4),j=+!!u.inJetstream,
l=C((+u.y||0)/180,0,1.5),m=C(+p.windMult||1,.5,2)
try{let t=c.currentTime
A.gain[Y](d?0:b*C(.35+.32*a+.22*j+.16*l,0,1.2),t,.14)
if(!d)f[F][Y](340+780*a+430*j+320*l+90*m,t,.14)}catch{}},
playEvent(e){try{if(!c)return!1
c.resume?.()?.catch?.(()=>{});let t=c.currentTime+.012
if(e=="step")return H(0,950,0,t,.045,.055)
if(/^(boost|glideOpen|kiteFlap)$/.test(e))return H(0,320,1100,t,.28,.11)
if(e=="dock"||e=="board")return H(T,185,92,t,.16,.14)
if(/^(vane|bottle|ringPass|wonderCatalog|upgradeBuy)$/.test(e)){
let h=e=="ringPass"||e=="upgradeBuy"?880:739.9
H(u,587.3,0,t,.26,.08);return H(u,h,0,t+.085,.26,.08)}
if(e=="surveyLock"||e=="finaleAurora"){[293.7,440,587.3,659.3]
.forEach((h,i)=>H(i&1?u:T,h,0,t+i*.045,.85,.09));return!0}
if(e=="uiClick")return H(u,740,920,t,.055,.05)
return!1}catch{return!1}}}}
