const B=-36,M=Math,IM=M.imul,FL=M.floor,HT=M.hypot,CO=M.cos,SI=M.sin,AT=M.atan2,MA=M.max,MI=M.min,SQ=M.sqrt;
const rh=v=>M.round(v*100)/100,P=s=>s.split("\n").map(r=>r.split("|")),PT=s=>s.split(";").map(r=>r.split(",").map(Number));
export const clamp = (v,lo,hi)=>v<lo?lo:v>hi?hi:v;
export function smoothstep(a,b,x){let t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
const SS=smoothstep,ST=sampleTerrainHeight,WA=a=>a-M.PI*2*FL((a+M.PI)/(M.PI*2)),Q=a=>a*a*a*(a*(6*a-15)+10),LR=(a,b,t)=>a+(b-a)*t;
function LH(gx,gy){let m=IM(gx^2654435769,668265261)^IM(374761393+(gy|0),2246822507);m=IM(m^(m>>>15),739982445);m=IM(m^(m>>>12),695872825);return((m^(m>>>15))>>>0)/2**32}
function VN(x,y){const cx=FL(x),cy=FL(y),lx=Q(x-cx),ly=Q(y-cy),a=LH(cx,cy),b=LH(cx+1,cy),c=LH(cx,cy+1),d=LH(cx+1,cy+1);return LR(LR(a,b,lx),LR(c,d,lx),ly)}
export function fbm2D(x,y,o=4){const n=MA(1,o|0);let t=0,a=.5,w=0;for(let i=0;i<n;i++){t+=a*VN(x,y);w+=a;a*=.5;x=2.03*x+11.7;y=2.03*y-7.3}return t/w}
export function createSeededStream(seed=1){let s=seed>>>0||2654435769;return()=>{s=(s+1831565813)>>>0;let v=s;v=IM(v^(v>>>15),1|v);v^=v+IM(v^(v>>>7),61|v);return((v^(v>>>14))>>>0)/2**32}}
export const MESA_REGIONS = P(`quillstead|Quillstead Quay|-90|560|175|135|.25|40|2|-.55|Home Harbor
blossom|Blossom Terraces|390|280|130|105|1.05|56|4|3|Petal Carillon
bellstone|Bellstone Arch|-490|210|125|100|.55|52|2|.05|Singing Gate
colossus|Sleeping Colossus|70|-70|185|125|.18|68|3|1.45|Titan's Sundial|15,-55,22
saltglass|Saltglass Citadel|610|-240|130|110|.85|44|2|2.45|Crystal Barometer
rookery|Rookery Needle|-640|-290|78|74|0|112|4|.05|Crane Sanctuary
canopy|Elder Sun-Banyan|-280|-520|145|115|.45|62|3|.65|Sun-Banyan Canopy
aqueduct_w|Broken Span West|300|-610|100|82|.3|78|3|2.15|Shattered Viaduct
aqueduct_e|Broken Span East|530|-690|92|80|.7|78|3|1.4|Shattered Viaduct
crownspire|Crownspire Astrolabe|-30|-960|165|125|.1|122|4|1.52|Finale Summit`).map(r=>{
 const id=r[0],name=r[1],x=+r[2],z=+r[3],rx=+r[4],rz=+r[5],o=+r[6],topY=+r[7],tiers=+r[8],a=+r[9],role=r[10],e=r[11]?r[11].split(",").map(Number):null,c=CO(o),s=SI(o),q=SI(a),u=-CO(a),n=HT((q*c+u*s)/rx,(u*c-q*s)/rz),b={x,z,r:16},p=e?[b,{x:e[0],z:e[1],r:e[2]}]:[b];
 return{id,name,x,z,rx,rz,topY,tiers,pierAngle:a,role,pads:p,pier:{x:rh(x+q/n),z:rh(z+u/n),yaw:a,y:2.2},cos:c,sin:s};
});
const ED=(m,dx,dz)=>HT((dx*m.cos+dz*m.sin)/m.rx,(dz*m.cos-dx*m.sin)/m.rz),RI=(a,d)=>SS(-.12,0,a)*(1-SS(1.25,1.38,a))*(1-SS(1.02,1.06,d));
function TH(m,x,z){const X=x-m.x,Z=z-m.z,r=HT(m.rx,m.rz);if(X*X+Z*Z>r*r*1.42)return B;const d=ED(m,X,Z);if(d>1.19)return B;const a=WA(AT(X,-Z)-m.pierAngle),u=SS(0,.55,a>=1.45?a-1.45:-.25-a),e=d/(1+.13*(2*fbm2D(.013*x+19.1,.013*z-7.7,3)-1)*u);if(e>=1.04)return B;let h=m.topY;if(e>.78){const q=(1.04-e)/.26*m.tiers,i=MI(m.tiers-1,FL(q)),s=SS(.16,.84,q-i);h=B+(m.topY-B)*((i+s)/m.tiers)}for(const p of m.pads){const A=x-p.x,C=z-p.z;if(A*A+C*C<p.r*p.r)h+=(m.topY-h)*SS(p.r,.62*p.r,HT(A,C))}if(e>.78){const v=RI(a,e);if(v){const w=2.2+(m.topY-2.2)*clamp(a/1.22,0,1);h+=(w-h)*v}}return h}
export function sampleTerrainHeight(x,z){let h=B;for(const m of MESA_REGIONS){const v=TH(m,x,z);h=v>h?v:h}return h}
export function isOnRampRoad(x,z){let r=0;for(const m of MESA_REGIONS){const X=x-m.x,Z=z-m.z,d=ED(m,X,Z);if(d<=.78)continue;const a=WA(AT(X,-Z)-m.pierAngle),w=RI(a,d);r=MA(r,w)}return r}
export function sampleTerrainNormal(x,z,s=.75){const a=ST(x-s,z)-ST(x+s,z),b=ST(x,z-s)-ST(x,z+s),m=HT(a,2*s,b)||1;return{x:a/m,y:2*s/m,z:b/m}}
export function findNearestPier(x,z,d=28){let p=null,n=d*d;for(const m of MESA_REGIONS){const X=x-m.pier.x,Z=z-m.pier.z,q=X*X+Z*Z;if(q<=n){n=q;p=m}}if(!p)return null;const r=p.pier;return{mesaId:p.id,name:p.name,...r,dist:SQ(n),pier:r,mesa:p}}
export const JETSTREAM_ROUTES = P(`js_east_arc|East Arc|80,440;230,390;220,240;100,100
js_west_arc|West Arc|-230,450;-340,340;-320,190;-250,-40;-160,-390
js_crystal_run|Crystal Run|440,140;520,-20;460,-160;410,-390;250,-500
js_summit_spine|Summit Spine|-110,-180;-145,-360;-80,-610;-20,-790
js_needle_draft|Needle Draft|-520,60;-530,-130;-520,-280;-420,-470;-290,-380`).map(r=>({id:r[0],name:r[1],boost:18,points:PT(r[2])}));
export const THERMAL_COLUMNS = [[-210,460,115],[235,110,135],[-340,120,130],[240,-160,140],[-535,-240,175],[-590,-400,175],[415,-650,155,38],[-110,-780,190]].map(([x,z,t,r],i)=>({id:`th${i+1}`,x,z,radius:r||26,lift:19.5,topY:t}));
export const MONUMENT_SITES = [["blossom",1,390,280],["bellstone",2,-490,210],["colossus",3,15,-55],["saltglass",4,585,-225],["canopy",6,-255,-500],["aqueduct",7,335,-620]].map(([id,mi,x,z])=>{const m=MESA_REGIONS[mi];return{id,name:mi===6?"World-Tree Canopy":m.role,mesaId:m.id,x,z,y:rh(ST(x,z)),reward:120}});
export const WEATHER_VANES = P(`Harbor Tern|0|-150|610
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
Astrolabe Wren|9|-80|-900`).map((r,i)=>{const x=+r[2],z=+r[3];return{id:"vane_"+(i<9?"0":"")+(i+1),name:r[0],mesaId:MESA_REGIONS[+r[1]].id,x,z,y:rh(ST(x,z)+2.8),reward:35}});
export const WIND_BOTTLES = [["Whistle",0,-40,620,"Wind"],["Linen",0,-135,500,"Sail"],["Petal",1,435,330,"Petal"],["Graft",1,340,320,"Graft"],["Bronze",2,-425,240,"Star"],["Sigh",3,0,-120,"Sigh"],["Moss",3,145,-95,"Gold"],["Prism",4,560,-270,"Prism"],["Feather",5,-675,-315,"Gift"],["Updraft",5,-615,-260,"Tide"],["Amber",6,-330,-485,"Honey"],["Wick",6,-230,-490,"Pod"],["West Key",7,255,-650,"Key"],["East Key",8,495,-650,"Arch"],["Ash",9,-15,-1010,"Ash"]].map(([name,mi,x,z,lore],i)=>({id:"wb_"+(i<9?"0":"")+(i+1),name,mesaId:MESA_REGIONS[mi].id,x,z,y:rh(ST(x,z)+1.1),lore,index:i,reward:25}));
export const RING_TRIALS = P(`trial_skiff_canal|Skiff Canal Run|skiff|6|34|44|58|92|435|quillstead|140,6,470;172,6,405;195,6,335;205,6,265;212,6,190;215,6,110;240,6,45;288,6,-25
trial_broken_span|Broken Span Thermal Kite Run|glide|8|22|30|42|318|-575|aqueduct_w|340,85,-590;368,83,-615;392,83,-635;415,95,-650;442,112,-655;475,118,-668;512,116,-682;558,112,-672
trial_grand_loop|Grand Jetstream Loop|skiff|6|48|62|80|80|430|quillstead|60,6,410;-170,6,380;-340,6,340;-320,6,190;-250,6,-40;100,6,100;220,6,240;230,6,390`).map(r=>({id:r[0],name:r[1],mode:r[2],ringRadius:+r[3],reward:90,medals:{gold:+r[4],silver:+r[5],bronze:+r[6]},launch:{x:+r[7],z:+r[8]},mesaId:r[9],rings:PT(r[10]).map(([x,y,z])=>({x,y,z}))}));
export const SCENIC_WONDERS = P(`wonder_astrolabe|Crownspire Great Astrolabe|9|-30|176|-960|Suns
wonder_colossus|Sleeping Colossus|3|46|98|-78|Guardian
wonder_broken_span|Broken Span Aqueduct|7|415|79|-650|Falls
wonder_rookery_spire|Rookery Needle|5|-640|148|-290|Spire
wonder_banyan|Elder Sun-Banyan|6|-280|126|-520|Banyan
wonder_pagoda|Blossom Terraces Pagoda|1|390|88|280|Pagoda
wonder_singing_arch|Bellstone Singing Arch|2|-490|116|210|Arch
wonder_crystal_spire|Saltglass Crystal Spire|4|610|130|-240|Hoops`).map(r=>({id:r[0],name:r[1],mesaId:MESA_REGIONS[+r[2]].id,x:+r[3],y:+r[4],z:+r[5],description:r[6],reward:40}));
export const NPC_CHARACTERS = P(`vela|Vela|Harbor-Mistress|-118|528|-.65|The Petal Bearing|blossom|Welcome to Quillstead|Align Blossom to Crownspire|The Carillon sings
orin|Orin|Plaza Surveyor|24|-50|-1.06|Titan's Reckoning|colossus|Mind the moss|Turn the Sundial north|The Sundial wakes
taro|Taro|Saltglass Keeper|570|-215|2.02|Crystal True|saltglass|Salt on the wind|Aim the Barometer north|The Spire rings true
maren|Maren|Span Mason|315|-600|1.11|Mend the Span|aqueduct|Mind the gap|Aim the Viaduct north|Both halves speak`).map(r=>{const x=+r[3],z=+r[4];return{id:r[0],name:r[1],title:r[2],x,z,y:rh(ST(x,z)),yaw:+r[5],lines:r.slice(8,11),commission:{id:"commission_"+r[0],title:r[6],targetId:r[7],reward:80}}});
export function getMonumentSite(id){return MONUMENT_SITES.find(s=>s.id===id)||null}
export function sampleWindVector(x,z,w=1){const h=.72+.9*(2*fbm2D(.0016*x+41.3,.0016*z-17.8,2)-1),b=5.2+4.2*fbm2D(.0032*x-8.4,.0032*z+23.1,2);let a=SI(h)*b,c=-CO(h)*b,u=0,v=0,s=0,j=null;for(const r of JETSTREAM_ROUTES){const p=r.points;for(let i=1;i<p.length;i++){const l=p[i-1][0],m=p[i-1][1],e=p[i][0]-l,d=p[i][1]-m,q=e*e+d*d||1,t=clamp(((x-l)*e+(z-m)*d)/q,0,1),o=HT(x-l-e*t,z-m-d*t),f=1-SS(23,47,o);if(f>s){const g=r.boost*f/SQ(q);s=f;j=r.id;u=e*g;v=d*g}}}a=(a+u)*w;c=(c+v)*w;s=0;let lf=0,tid=null;for(const c of THERMAL_COLUMNS){const t=1-SS(.55*c.radius,c.radius,HT(x-c.x,z-c.z));if(t>s){s=t;tid=c.id;lf=c.lift*t}}return{x:a,z:c,speed:HT(a,c),lift:lf,jetstreamId:j,thermalId:tid}}
export function bakeTerrainCanvas(w,h,b,s,ct=.012){const v=document.createElement("canvas");v.width=w;v.height=h;const x=v.getContext("2d");if(!x)return v;const m=x.createImageData(w,h),p=m.data,q=new Float32Array(w),u=[2,24,48,76,104];for(let r=0;r<h;r++)for(let c=0;c<w;c++){const e=ST((c+.5)/w*2200-1100,(r+.5)/h*2200-1200),l=c?q[c-1]:e,a=r?q[c]:e;let d=0,f=0;for(const t of u){const i=e>=t;d+=i?1:0;f|=i!==(l>=t)||i!==(a>=t)?1:0}const g=b[MI(d,b.length-1)],z=1+clamp(ct*(l+a-2*e),-.16,.16),o=4*(r*w+c);for(let k=0;k<3;k++)p[o+k]=clamp(f?.24*g[k]*z+.76*s[k]:g[k]*z,0,255);p[o+3]=255;q[c]=e}x.putImageData(m,0,0);return v}
