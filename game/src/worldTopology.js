// SOLSTRATA topology (offline ES module): terrain, physics, 2D map source of truth.
// +X East,-Z North,+Y Up; yaw=0 faces North(-Z); forward=(sin,0,-cos); right=(cos,0,sin); bearing=atan2(dx,-dz).
// Pier on mesa ellipse at pierAngle; carved ramp [pierAngle,+1.25], d in [.80,1.06], y 2.2->topY. Floor -36, cloud sea 0.
import{clamp,smoothstep,fbm2D}from'./seededRandom.js';
const BASE_Y=-36,PIER_Y=2.2,CLIFF=1.04,PLATEAU=.78,TAU=Math.PI*2;
const r2=v=>Math.round(v*100)/100,wrapPi=a=>a-TAU*Math.floor((a+Math.PI)/TAU);
const rows=s=>s.split('\n').map(l=>l.split('|'));

const MESA_TABLE=`quillstead|Quillstead Quay|-90|560|175|135|.25|40|2|-.55|Home Harbor|Three windmills guard the workshop.
blossom|Blossom Terraces|390|280|130|105|1.05|56|4|3|Petal Carillon|Four cherry terraces ring the Carillon.
bellstone|Bellstone Arch|-490|210|125|100|.55|52|2|.05|Singing Gate|Twin arches cradle a singing bell.
colossus|Sleeping Colossus|70|-70|185|125|.18|68|3|1.45|Titan's Sundial|A mossy guardian sleeps by the plaza.|15,-55,22
saltglass|Saltglass Citadel|610|-240|130|110|.85|44|2|2.45|Crystal Barometer|Salt citadel of three golden hoops.
rookery|Rookery Needle|-640|-290|78|74|0|112|4|.05|Crane Sanctuary|Sheer needle loud with circling cranes.
canopy|Elder Sun-Banyan|-280|-520|145|115|.45|62|3|.65|Sun-Banyan Canopy|Lantern boughs and slow amber sap.
aqueduct_w|Broken Span West|300|-610|100|82|.3|78|3|2.15|Shattered Viaduct|West arches face a fifty-two pace gap.
aqueduct_e|Broken Span East|530|-690|92|80|.7|78|3|1.4|Shattered Viaduct|East arches reach across empty sky.
crownspire|Crownspire Astrolabe|-30|-960|165|125|.1|122|4|1.52|Finale Summit|Northern summit of the great astrolabe.`;
const makeMesa=([id,name,x,z,rx,rz,rot,topY,tiers,pa,role,lore,extra])=>{
  const a=+pa,e=(extra||'').split(',').map(Number),co=Math.cos(+rot),si=Math.sin(+rot),ux=Math.sin(a),uz=-Math.cos(a);
  const k=Math.hypot((ux*co+uz*si)/+rx,(uz*co-ux*si)/+rz);
  return{id,name,x:+x,z:+z,rx:+rx,rz:+rz,rot:+rot,topY:+topY,tiers:+tiers,pierAngle:a,role,lore,
    pads:e[2]?[{x:+x,z:+z,r:16},{x:e[0],z:e[1],r:e[2]}]:[{x:+x,z:+z,r:16}],
    pier:{x:r2(+x+ux/k),z:r2(+z+uz/k),yaw:a,y:PIER_Y},cos:co,sin:si};
};
export const MESA_REGIONS=rows(MESA_TABLE).map(makeMesa);
const MIDS=MESA_REGIONS.map(m=>m.id);

const warpAtt=da=>da>-.25&&da<1.45?0:smoothstep(0,.55,da>=1.45?da-1.45:-.25-da);
const rampMask=(da,d)=>{const a=smoothstep(-.12,0,da)*(1-smoothstep(1.25,1.38,da));return a>0&&d>PLATEAU&&d<1.06?a*(1-smoothstep(1.02,1.06,d)):0;};
const ellipseD=(m,x,z)=>{const dx=x-m.x,dz=z-m.z;return Math.hypot((dx*m.cos+dz*m.sin)/m.rx,(dz*m.cos-dx*m.sin)/m.rz);};
function mesaHeight(m,x,z){
  const dx=x-m.x,dz=z-m.z,r=Math.max(m.rx,m.rz);
  if(dx*dx+dz*dz>r*r*1.42)return BASE_Y;const d0=ellipseD(m,x,z);if(d0>1.19)return BASE_Y;
  const da=wrapPi(Math.atan2(dx,-dz)-m.pierAngle),att=warpAtt(da);
  const d=d0/(1+(att?(fbm2D(x*.013+19.1,z*.013-7.7,3)*2-1)*.13*att:0));
  if(d>=CLIFF)return BASE_Y;let h=m.topY;
  if(d>PLATEAU){const u=(CLIFF-d)/(CLIFF-PLATEAU)*m.tiers,i=Math.min(m.tiers-1,Math.floor(u));h=BASE_Y+(m.topY-BASE_Y)*((i+smoothstep(.16,.84,u-i))/m.tiers);}
  for(const p of m.pads){const px=x-p.x,pz=z-p.z;if(px*px+pz*pz<p.r*p.r)h+=(m.topY-h)*smoothstep(p.r,p.r*.62,Math.hypot(px,pz));}
  if(da>-.12&&da<1.38&&d>PLATEAU&&d<1.06){const rw=rampMask(da,d);if(rw)h+=(PIER_Y+(m.topY-PIER_Y)*clamp(da/1.22,0,1)-h)*rw;}
  return h;
}
export function sampleTerrainHeight(x,z){let h=BASE_Y;for(const m of MESA_REGIONS){const mh=mesaHeight(m,x,z);if(mh>h)h=mh;}return h;}
export function isOnRampRoad(x,z){let b=0;for(const m of MESA_REGIONS){const d=ellipseD(m,x,z);if(d<=PLATEAU||d>=1.06)continue;const da=wrapPi(Math.atan2(x-m.x,m.z-z)-m.pierAngle);if(da>-.12&&da<1.38)b=Math.max(b,rampMask(da,d));}return b;}
export function sampleTerrainNormal(x,z,eps=.75){const nx=sampleTerrainHeight(x-eps,z)-sampleTerrainHeight(x+eps,z),nz=sampleTerrainHeight(x,z-eps)-sampleTerrainHeight(x,z+eps),l=Math.hypot(nx,2*eps,nz)||1;return{x:nx/l,y:2*eps/l,z:nz/l};}
export function findNearestPier(x,z,maxDist=28){let b=null,q=maxDist*maxDist;for(const m of MESA_REGIONS){const dx=x-m.pier.x,dz=z-m.pier.z,d=dx*dx+dz*dz;if(d<=q){q=d;b=m;}}if(!b)return null;const p=b.pier;return{mesaId:b.id,name:b.name,x:p.x,z:p.z,yaw:p.yaw,y:p.y,dist:Math.sqrt(q),pier:p,mesa:b};}

const JET_TABLE=`js_east_arc|East Arc|80,440;230,390;220,240;100,100
js_west_arc|West Arc|-230,450;-340,340;-320,190;-250,-40;-160,-390
js_crystal_run|Crystal Run|440,140;520,-20;460,-160;410,-390;250,-500
js_summit_spine|Summit Spine|-110,-180;-145,-360;-80,-610;-20,-790
js_needle_draft|Needle Draft|-520,60;-530,-130;-520,-280;-420,-470;-290,-380`;
export const JETSTREAM_ROUTES=rows(JET_TABLE).map(([id,name,pts])=>({id,name,width:46,boost:18,points:pts.split(';').map(p=>p.split(',').map(Number))}));
const THERMAL_TABLE=`th1|Quillstead|-210|460|115
th2|East Shelf|235|110|135
th3|Bellstone|-340|120|130
th4|Colossus|240|-160|140
th5|Rookery Base|-535|-240|175
th6|Rookery Top|-590|-400|175
th7|Broken Span|415|-650|155
th8|Crownspire|-110|-780|190`;
export const THERMAL_COLUMNS=rows(THERMAL_TABLE).map(([id,n,x,z,topY])=>({id,name:n+' Thermal',x:+x,z:+z,radius:26,lift:19.5,topY:+topY}));
const MON_TABLE=`blossom|Petal Carillon|1|390|280
bellstone|Singing Gate|2|-490|210
colossus|Titan's Sundial|3|15|-55
saltglass|Crystal Barometer|4|585|-225
canopy|World-Tree Canopy|6|-255|-500
aqueduct|Shattered Viaduct|7|335|-620`;
export const MONUMENT_SITES=rows(MON_TABLE).map(([id,name,m,xs,zs],i)=>{const x=+xs,z=+zs;return{id,num:i+1,name,mesaId:MIDS[+m],x,z,y:r2(sampleTerrainHeight(x,z)),targetYaw:Math.atan2(-30-x,960+z),target:{x:-30,y:176,z:-960},reward:120};});
const VANE_TABLE=`vane_01|Harbor Tern|0|-150|610
vane_02|Cedar Pennant|0|0|505
vane_03|Petal Vane|1|355|215
vane_04|Chime Bird|2|-540|250
vane_05|Titan's Plumb|3|130|-140
vane_06|Moss Rooster|3|-10|-20
vane_07|Crystal Plover|4|680|-200
vane_08|Crane's Needle|5|-665|-255
vane_09|Lantern Owl|6|-350|-575
vane_10|West Swift|7|250|-590
vane_11|East Gull|8|565|-725
vane_12|Astrolabe Wren|9|-80|-900`;
export const WEATHER_VANES=rows(VANE_TABLE).map(([id,name,m,xs,zs])=>{const x=+xs,z=+zs;return{id,kind:'vane',name,mesaId:MIDS[+m],x,z,y:r2(sampleTerrainHeight(x,z)+2.8),reward:35};});
const BOTTLE_TABLE=`wb_01|Whistle|0|-40|620|Every sail that left rides this breeze.
wb_02|Linen|0|-135|500|Mended sails and salt air, kept for luck.
wb_03|Petal|1|435|330|One petal, one chime, one sunrise.
wb_04|Graft|1|340|320|Gardeners taught this wind four blooms.
wb_05|Bronze|2|-425|240|Cast from a fallen star; it hums first.
wb_06|Sigh|3|0|-120|The sleeper breathes; the valley warms.
wb_07|Moss|3|145|-95|Green gold grows where giants meet rain.
wb_08|Prism|4|560|-270|Stormlight in brine, split seven ways.
wb_09|Feather|5|-675|-315|A sky-crane trusted you to climb.
wb_10|Updraft|5|-615|-260|Courage kept for the next wind tide.
wb_11|Amber|6|-330|-485|Slow banyan honey, warm as a lantern.
wb_12|Wick|6|-230|-490|Each pod wakes at the first star.
wb_13|West Key|7|255|-650|Half a bridge remembers the whole.
wb_14|East Key|8|495|-650|The far arch hums half a breath late.
wb_15|Ash|9|-15|-1010|Brass dust from a thousand turnings.`;
export const WIND_BOTTLES=rows(BOTTLE_TABLE).map(([id,name,m,xs,zs,lore],index)=>{const x=+xs,z=+zs;return{id,kind:'bottle',name,mesaId:MIDS[+m],x,z,y:r2(sampleTerrainHeight(x,z)+1.1),lore,index,reward:25};});
const ringList=s=>s.split(';').map(p=>{const[x,y,z]=p.split(',').map(Number);return{x,y,z};});
const m3=(gold,silver,bronze)=>({gold,silver,bronze});
export const RING_TRIALS=[
  {id:'trial_skiff_canal',name:'Skiff Canal Run',mode:'skiff',ringRadius:6,reward:90,medals:m3(34,44,58),launch:{x:92,z:435},mesaId:'quillstead',
    rings:ringList('140,6,470;172,6,405;195,6,335;205,6,265;212,6,190;215,6,110;240,6,45;288,6,-25')},
  {id:'trial_broken_span',name:'Broken Span Thermal Kite Run',mode:'glide',ringRadius:5.5,reward:90,medals:m3(22,30,42),launch:{x:318,z:-575},mesaId:'aqueduct_w',
    rings:ringList('340,86,-590;368,94,-615;392,110,-635;415,134,-650;442,148,-655;475,126,-668;512,104,-682;558,88,-672')},
  {id:'trial_grand_loop',name:'Grand Jetstream Loop',mode:'skiff',ringRadius:6,reward:90,medals:m3(48,62,80),launch:{x:80,z:430},mesaId:'quillstead',
    rings:ringList('60,6,410;-170,6,380;-340,6,340;-320,6,190;-250,6,-40;100,6,100;220,6,240;230,6,390')},
];
const WONDER_TABLE=`wonder_astrolabe|Crownspire Great Astrolabe|9|-30|176|-960|Three gilded rings wheel round a captive sun.
wonder_colossus|Sleeping Colossus|3|46|98|-78|Moss-mantled guardian crowned in stone rays.
wonder_broken_span|Broken Span Aqueduct|7|415|79|-650|Twin falls pour through a shattered arch.
wonder_rookery_spire|Rookery Needle|5|-640|148|-290|A limestone needle stitched with walkways.
wonder_banyan|Elder Sun-Banyan|6|-280|126|-520|A giant banyan lit by lantern pods.
wonder_pagoda|Blossom Terraces Pagoda|1|390|88|280|Tiered cherry eaves and brass wind-chimes.
wonder_singing_arch|Bellstone Singing Arch|2|-490|116|210|Twin stone arches framing a bronze bell.
wonder_crystal_spire|Saltglass Crystal Spire|4|610|130|-240|Cyan crystal spires ringed by gold hoops.`;
export const SCENIC_WONDERS=rows(WONDER_TABLE).map(([id,name,m,xs,ys,zs,description])=>({id,kind:'wonder',name,mesaId:MIDS[+m],x:+xs,y:+ys,z:+zs,description,reward:40}));
const NPC_TABLE=`vela|Vela|Harbor-Mistress|0|-118|528|-.65|The Petal Bearing|blossom|Welcome to Quillstead Quay, Cartographer.|Align Blossom's Carillon to Crownspire.|The Carillon sings. Your beam hits the Astrolabe.
orin|Orin|Plaza Surveyor|3|24|-50|-1.06|Titan's Reckoning|colossus|Mind the moss. The giant sleeps deep.|Turn Titan's Sundial north to wake the shelf.|The sundial woke. He slept on. Fine work.
taro|Taro|Saltglass Keeper|4|570|-215|2.02|Crystal True|saltglass|Salt on the wind, shards in your pocket.|Aim the Crystal Barometer north to spin the hoops.|Clean as cut crystal. The Spire rings true.
maren|Maren|Span Mason|7|315|-600|1.11|Mend the Span|aqueduct|Careful: fifty paces of sky between arches.|Aim the Viaduct's mirror at the Astrolabe.|Both halves speak again. The gap is only sky.`;
export const NPC_CHARACTERS=rows(NPC_TABLE).map(([id,name,title,m,xs,zs,yaw,commTitle,targetId,...lines])=>({id,name,title,mesaId:MIDS[+m],x:+xs,z:+zs,y:r2(sampleTerrainHeight(+xs,+zs)),yaw:+yaw,lines,commission:{id:'commission_'+id,title:commTitle,goalKind:'monument',targetId,reward:80}}));
export const getMonumentSite=id=>MONUMENT_SITES.find(s=>s.id===id)||null;

export function sampleWindVector(x,z,weatherMult=1){
  const a=.72+(fbm2D(x*.0016+41.3,z*.0016-17.8,2)*2-1)*.9,b=5.2+4.2*fbm2D(x*.0032-8.4,z*.0032+23.1,2);
  let wx=Math.sin(a)*b,wz=-Math.cos(a)*b,jx=0,jz=0,bk=0,jid=null;
  for(const r of JETSTREAM_ROUTES)for(let i=0;i<r.points.length-1;i++){
    const[ax,az]=r.points[i],ex=r.points[i+1][0]-ax,ez=r.points[i+1][1]-az,l=ex*ex+ez*ez||1,t=clamp(((x-ax)*ex+(z-az)*ez)/l,0,1);
    const k=1-smoothstep(23,47,Math.hypot(x-ax-ex*t,z-az-ez*t));
    if(k>bk){const s=r.boost*k/Math.sqrt(l);bk=k;jid=r.id;jx=ex*s;jz=ez*s;}
  }
  wx=(wx+jx)*weatherMult;wz=(wz+jz)*weatherMult;
  let lift=0,tid=null,tk=0;
  for(const t of THERMAL_COLUMNS){const k=1-smoothstep(t.radius*.55,t.radius,Math.hypot(x-t.x,z-t.z));if(k>tk){tk=k;tid=t.id;lift=t.lift*k;}}
  return{x:wx,z:wz,speed:Math.hypot(wx,wz),lift,jetstreamId:jid,thermalId:tid};
}
