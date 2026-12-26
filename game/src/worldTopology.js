export let B=-36,{imul:I,floor:F,hypot:H,cos:C,sin:N,atan2:A,max:U,min:D,sqrt:V,PI:pi}=Math,
Z=v=>Math.round(v*100)/100,P=s=>s.split("\n").map(r=>r.split("|")),
Y=s=>s.split(";").map(r=>r.split(",").map(Number)),
clamp=(v,a,b)=>v<a?a:v>b?b:v,
smoothstep=(a,b,x)=>{let t=clamp((x-a)/(b-a),0,1)
return t*t*(3-2*t)},K=smoothstep,W=a=>a-pi*2*F((a+pi)/(pi*2)),
J=a=>a*a*a*(a*(6*a-15)+10),L=(a,b,t)=>a+(b-a)*t,
G=(gx,gy)=>{let m=I(gx^2654435769,668265261)^I(374761393+(gy|0),
2246822507);m=I(m^(m>>>15),739982445);m=I(m^(m>>>12),695872825)
return((m^(m>>>15))>>>0)/2**32},
X=(x,y)=>{let cx=F(x),cy=F(y),lx=J(x-cx),ly=J(y-cy),a=G(cx,cy),
b=G(cx+1,cy),c=G(cx,cy+1),d=G(cx+1,cy+1)
return L(L(a,b,lx),L(c,d,lx),ly)},
fbm2D=(x,y,o=4)=>{let n=U(1,o|0),t=0,a=.5,w=0
for(let i=n;i--;){t+=a*X(x,y);w+=a;a*=.5;x=2.03*x+11.7;y=2.03*y-7.3}return t/w},
createSeededStream=(seed=1)=>{let s=seed>>>0||2654435769
return()=>{s=s+1831565813>>>0;let v=I(s^(s>>>15),1|s);v^=v+I(v^(v>>>7),61|v)
return((v^(v>>>14))>>>0)/2**32}},
MESA_REGIONS=P(`quillstead|Quillstead Quay|-90|560|175|135|.25|40|2|-.55|Home Harbor
blossom|Blossom Terraces|390|280|130|105|1.05|56|4|3|Petal Carillon
bellstone|Bellstone Arch|-490|210|125|100|.55|52|2|.05|Singing Gate
colossus|Sleeping Colossus|70|-70|185|125|.18|68|3|1.45|Titan's Sundial|15,-55,22
saltglass|Saltglass Citadel|610|-240|130|110|.85|44|2|2.45|Crystal Barometer
rookery|Rookery Needle|-640|-290|78|74|0|112|4|.05|Crane Sanctuary
canopy|Elder Sun-Banyan|-280|-520|145|115|.45|62|3|.65|Sun-Banyan Canopy
aqueduct_w|Broken Span West|300|-610|100|82|.3|78|3|2.15|Shattered Viaduct
aqueduct_e|Broken Span East|530|-690|92|80|.7|78|3|1.4|Shattered Viaduct
crownspire|Crownspire Astrolabe|-30|-960|165|125|.1|122|4|1.52|Finale Summit`).map(r=>{
let[id,name,...t]=r,[role,e]=t.slice(8),[x,z,rx,rz,o,topY,tiers,a]=t.map(Number)
e=e?.split(",").map(Number)
let c=C(o),s=N(o),q=N(a),u=-C(a),n=H((q*c+u*s)/rx,(u*c-q*s)/rz),
b={x,z,r:16},p=e?[b,{x:e[0],z:e[1],r:e[2]}]:[b]
return{id,name,x,z,rx,rz,topY,tiers,pierAngle:a,role,pads:p,
pier:{x:Z(x+q/n),z:Z(z+u/n),yaw:a,y:2.2},cos:c,sin:s}}),
S=MESA_REGIONS,E=(m,dx,dz)=>H((dx*m.cos+dz*m.sin)/m.rx,
(dz*m.cos-dx*m.sin)/m.rz),Q=(a,d)=>K(-.20,-.02,a)*(1-K(1.25,1.38,a))*(1-K(1.02,1.06,d)),
T=(m,x,z)=>{let X=x-m.x,Z=z-m.z,r=H(m.rx,m.rz)
if(X*X+Z*Z>r*r*1.42)return B
let d=E(m,X,Z)
if(d>1.19)return B
let a=W(A(X,-Z)-m.pierAngle),u=K(0,.55,a>=1.45?a-1.45:-.25-a),
e=d/(1+.13*(2*fbm2D(.013*x+19.1,.013*z-7.7,3)-1)*u)
if(e>=1.04)return B
let t=m.topY,k=m.tiers,h=t
if(e>.78){let q=(1.04-e)/.26*k,i=D(k-1,F(q)),
s=K(.16,.84,q-i);h=B+(t-B)*((i+s)/k)}
for(let p of m.pads){let A=x-p.x,C=z-p.z
if(A*A+C*C<p.r*p.r)h+=(t-h)*K(p.r,.62*p.r,H(A,C))}
if(e>.78)h+=(2.2+(t-2.2)*clamp(a/1.22,0,1)-h)*Q(a,e)
return h},
sampleTerrainHeight=(x,z)=>{
let h=B,d=1e9;for(let m of S)h=U(h,T(m,x,z)),d=D(d,H(x-m.pier.x,z-m.pier.z))
return d<16?2.2+(h-2.2)*K(8,16,d):h},R=sampleTerrainHeight,
isOnRampRoad=(x,z)=>{let r=0;for(let m of S){let X=x-m.x,Z=z-m.z,d=E(m,X,Z)
if(d<=.78)continue;let a=W(A(X,-Z)-m.pierAngle),w=Q(a,d);r=U(r,w)}
return r},sampleTerrainNormal=(x,z,s=.75)=>{
let a=R(x-s,z)-R(x+s,z),b=R(x,z-s)-R(x,z+s),m=H(a,2*s,b)||1
return{x:a/m,y:2*s/m,z:b/m}},findNearestPier=(x,z,d=28)=>{let p=null,n=d*d
for(let m of S){let X=x-m.pier.x,Z=z-m.pier.z,q=X*X+Z*Z
if(q<=n)n=q,p=m}if(!p)return null
return{mesaId:p.id,name:p.name,...p.pier,dist:V(n),pier:p.pier,mesa:p}},
JETSTREAM_ROUTES=P(`js_east_arc|East Arc|80,440;230,390;220,240;100,100
js_west_arc|West Arc|-230,450;-340,340;-320,190;-250,-40;-160,-390
js_crystal_run|Crystal Run|440,140;520,-20;460,-160;410,-390;250,-500
js_summit_spine|Summit Spine|-110,-180;-145,-360;-80,-610;-20,-790
js_needle_draft|Needle Draft|-520,60;-530,-130;-520,-280;\
-420,-470;-290,-380`).map(([id,name,p])=>({id,name,boost:18,points:Y(p)})),
THERMAL_COLUMNS=[[-210,460,115],[235,110,135],[-340,120,130],
[240,-160,140],[-535,-240,175],[-590,-400,175],[415,-650,155,38],
[-110,-780,190]].map(([x,z,t,r],i)=>({id:`th${i+1}`,x,z,radius:r||26,lift:19.5,topY:t})),
MONUMENT_SITES=[["blossom",1,390,280],["bellstone",2,-490,210],
["colossus",3,15,-55],["saltglass",4,585,-225],["canopy",6,-255,-500],
["aqueduct",7,335,-620]].map(([id,mi,x,z])=>({id,
name:mi===6?"World-Tree Canopy":S[mi].role,mesaId:S[mi].id,x,z,y:Z(R(x,z)),reward:120})),
WEATHER_VANES=P(`Harbor Tern|0|-150|610
Cedar Pennant|0|0|505
Petal Vane|1|355|215
Chime Bird|2|-540|250
Titan's Plumb|3|130|-140
Moss Rooster|3|-10|-20
Crystal Plover|4|680|-200
Crane's Needle|5|-665|-255
Lantern Owl|6|-350|-575
West Swift|7|250|-590
East Gull|8|565|-725
Astrolabe Wren|9|-80|-900`).map(([name,mi,x,z],i)=>({
id:"vane_"+(i<9?"0":"")+(i+1),name,
mesaId:S[+mi].id,x:+x,z:+z,y:Z(R(+x,+z)+2.8),reward:35})),
WIND_BOTTLES=[["Whistle",0,-40,620,"Harbor winds hum softly"],
["Linen",0,-135,500,"Salt air fills sails"],
["Petal",1,435,330,"Petals ride warm currents"],
["Graft",1,340,320,"Grafted boughs bend gladly"],
["Bronze",2,-425,240,"Bronze chimes catch dawn"],
["Sigh",3,0,-120,"Old stone breathes slow"],
["Moss",3,145,-95,"Moss drinks quiet rain"],
["Prism",4,560,-270,"Crystal light splits bright"],
["Feather",5,-675,-315,"Feathers drift on thermals"],
["Updraft",5,-615,-260,"Lifted air carries kites"],
["Amber",6,-330,-485,"Amber resin holds noon"],
["Wick",6,-230,-490,"Lantern wick waits patient"],
["West Key",7,255,-650,"West span keeps secrets"],
["East Key",8,495,-650,"East arch answers softly"],
["Ash",9,-15,-1010,"Ash remembers ancient fires"]].map(([name,mi,x,z,lore],i)=>({
id:"wb_"+(i<9?"0":"")+(i+1),name,mesaId:S[mi].id,x,z,
y:Z(R(x,z)+1.1),lore,index:i,reward:25})),
RING_TRIALS=P(`trial_skiff_canal|Skiff Canal Run|skiff|6|34|44|58|92|435|\
quillstead|140,6,470;172,6,405;195,6,335;205,6,265;212,6,190;215,6,110;\
240,6,45;288,6,-25
trial_broken_span|Broken Span Thermal Kite Run|glide|8|22|30|42|318|-575|\
aqueduct_w|340,85,-590;368,83,-615;392,83,-635;415,95,-650;442,112,-655;\
475,118,-668;512,116,-682;558,112,-672
trial_grand_loop|Grand Jetstream Loop|skiff|6|48|62|80|80|430|quillstead|\
60,6,410;-170,6,380;-340,6,340;-320,6,190;-250,6,-40;100,6,100;220,6,240;\
230,6,390`).map(r=>({id:r[0],name:r[1],mode:r[2],ringRadius:+r[3],reward:90,
medals:{gold:+r[4],silver:+r[5],bronze:+r[6]},launch:{x:+r[7],z:+r[8]},
mesaId:r[9],rings:Y(r[10]).map(([x,y,z])=>({x,y,z}))})),
SCENIC_WONDERS=P(`wonder_astrolabe|Crownspire Great Astrolabe|9|-30|176|-960|Brass rings track noon
wonder_colossus|Sleeping Colossus|3|46|98|-78|Stone titan dreams of dawn
wonder_broken_span|Broken Span Aqueduct|7|415|79|-650|Twin aqueducts spill cloud rivers
wonder_rookery_spire|Rookery Needle|5|-640|148|-290|Cranes circle the old spire
wonder_banyan|Elder Sun-Banyan|6|-280|126|-520|Ancient banyan holds the sunset
wonder_pagoda|Blossom Terraces Pagoda|1|390|88|280|Pagoda bells greet spring petals
wonder_singing_arch|Bellstone Singing Arch|2|-490|116|210|Wind sings through ancient arch
wonder_crystal_spire|Saltglass Crystal Spire|4|610|130|-240|Crystal hoops bend the light`).map(r=>({
id:r[0],name:r[1],mesaId:S[+r[2]].id,x:+r[3],y:+r[4],z:+r[5],
description:r[6],reward:40})),
NPC_CHARACTERS=P(`vela|Vela|Harbor-Mistress|-118|528|-.65|\
The Petal Bearing|blossom|Welcome to Quillstead|Align Blossom to Crownspire|\
The Carillon sings
orin|Orin|Plaza Surveyor|24|-50|-1.06|Titan's Reckoning|colossus|\
Mind the moss|Turn the Sundial north|The Sundial wakes
taro|Taro|Saltglass Keeper|570|-215|2.02|Crystal True|saltglass|\
Salt on the wind|Aim the Barometer north|The Spire rings true
maren|Maren|Span Mason|315|-600|1.11|Mend the Span|aqueduct|\
Mind the gap|Aim the Viaduct north|Both halves speak`).map(r=>({id:r[0],name:r[1],
title:r[2],x:+r[3],z:+r[4],y:Z(R(+r[3],+r[4])),yaw:+r[5],lines:r.slice(8,11),
commission:{id:"commission_"+r[0],title:r[6],targetId:r[7],reward:80}})),
getMonumentSite=id=>MONUMENT_SITES.find(s=>s.id===id)||null,
sampleWindVector=(x,z,w=1)=>{let h=.72+.9*(2*fbm2D(.0016*x+41.3,.0016*z-17.8,2)-1),
b=5.2+4.2*fbm2D(.0032*x-8.4,.0032*z+23.1,2)
let a=N(h)*b,c=-C(h)*b,u=0,v=0,jx=0,jz=0,s=0,j=null
for(let r of JETSTREAM_ROUTES){let p=r.points
for(let i=1;i<p.length;i++){let[l,m]=p[i-1],e=p[i][0]-l,d=p[i][1]-m,
q=e*e+d*d||1,t=clamp(((x-l)*e+(z-m)*d)/q,0,1),o=H(x-l-e*t,z-m-d*t),f=1-K(23,47,o)
if(f>s){let g=V(q),k=r.boost*f/g;s=f;j=r.id;u=e*k;v=d*k;jx=e/g;jz=d/g}}}
a=(a+u)*w;c=(c+v)*w;s=0;let lf=0,tid=null
for(let c of THERMAL_COLUMNS){let t=1-K(.55*c.radius,c.radius,H(x-c.x,z-c.z))
if(t>s){s=t;tid=c.id;lf=c.lift*t}}return{x:a,z:c,speed:H(a,c),lift:lf,
jetstreamId:j,thermalId:tid,jx,jz}},
bakeTerrainCanvas=(w,h,b,s,y=.012)=>{
let v=document.createElement("canvas");v.width=w;v.height=h
let x=v.getContext("2d");if(!x)return v
let m=x.createImageData(w,h),p=m.data,q=new Float32Array(w),u=[2,24,48,76,104]
for(let r=0;r<h;r++)for(let c=0;c<w;c++){
let e=R((c+.5)/w*2200-1100,(r+.5)/h*2200-1200),l=c?q[c-1]:e,a=r?q[c]:e,d=0,f=0
for(let t of u){let i=e>=t;d+=i;f|=i^l>=t|i^a>=t}
let g=b[D(d,b.length-1)],z=1+clamp(y*(l+a-2*e),-.16,.16),o=4*(r*w+c)
for(let k=3;k--;)p[o+k]=clamp(f?.24*g[k]*z+.76*s[k]:g[k]*z,0,255);p[o+3]=255;q[c]=e}
x.putImageData(m,0,0);return v}
