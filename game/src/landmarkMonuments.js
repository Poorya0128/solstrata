import*as o from"three";import{createMeshKit as t}from"./proceduralTextures.js";
import{MESA_REGIONS as s,MONUMENT_SITES as e,WEATHER_VANES as n,WIND_BOTTLES as r,
RING_TRIALS as a,sampleTerrainHeight as i}from"./worldTopology.js";
let V3=o.Vector3,Ms=o.Mesh,Sp=o.Sprite,c=Math.PI,l=2*c,p=Math.sin,d=Math.cos,
f=Math.atan2,u=new V3(0,1,0),y=new o.Matrix4,m=o.DoubleSide,g=o.AdditiveBlending,
Xo=new o.Object3D,Co=o.Color,{box:b,cyl:x,sph:v,tor:w,cone:z,mesh:M,matBasic:U,grp}=t(),
Rt=o=>o.rotation,Po=o=>o.position,Qu=o=>o.quaternion,Sc=o=>o.scale,Bg=o.BufferGeometry,
Gr=o=>o.group,Sh=(o,t)=>(o.castShadow=o.receiveShadow=t,o),fs={flatShading:!0},
Se=(m,i,x,y,z,rx=0,ry=0,rz=0,s=1)=>(Xo.position.set(x,y,z),
Xo.rotation.set(rx,ry,rz,"YXZ"),Xo.scale.setScalar(s),Xo.updateMatrix(),
m.setMatrixAt(i,Xo.matrix),m.instanceMatrix.needsUpdate=!0),
S=t=>new o.IcosahedronGeometry(t),h=x(1,1,1,6),A=(o,t,...s)=>{for(let[e,...r]of s)M(o,e,t,...r)},
E=(t,s=0,e=0,n=0,r=0)=>{let a=grp(s,e,n);return Rt(a).order="YXZ",Rt(a).y=-r,t.add(a),a},
k=(t,s,e,n,r,a,i,c,l)=>{let p=M(t,h,s),d=new V3(a-e,i-n,c-r),f=d.length()||1;
return Po(p).set((e+a)/2,(n+i)/2,(r+c)/2),
Qu(p).setFromUnitVectors(u,d.normalize()),Sc(p).set(l,f,l),p},
T=(t,s,e,n,sh=1)=>{let r=new o.InstancedMesh(s,e,n);return Sh(r,!!sh),t.add(r),r},
F=(o,t,s,e,n=0)=>{y.makeTranslation(s,e,n),o.setMatrixAt(t,y)},
I=t=>new o.MeshStandardMaterial(t),
G=(t,s,e)=>{let r=U(t,s,{fog:!1,side:m,blending:e?g:1});return r.forceSinglePass=!0,r},
q=(o,t=0,s=0,e)=>I({color:o,emissive:t,emissiveIntensity:s,...e}),Ba=o.BufferAttribute,
C=b(2.9,11,.22);C.translate(1.45,5.5,0);
export function buildAllLandmarks(t,h){
let y=grp();y.name="landmarks",t.add(y);let O=I({map:h.ct}),R=I({map:h.tp}),
Y=I({map:h.sl.dawn,side:m}),L=q(13130312),V=q(2915462),
B=q(16773080),D=q(4863272),P=q(14198346),
U=q(14328648,4861450,.3,{metalness:.72,roughness:.34}),
W=q(16768104,16756264,.95,{metalness:.55,roughness:.3}),
X=q("#7CE0F0","#1B7A96",.42,{transparent:!0,opacity:.92,...fs}),
H=q(7118412,0,0,fs),Q=q(11071743,0,0,{transparent:!0,opacity:.55}),
Z=G("#FFF5D6",.78),J=G("#F2BE54",.26,1),K=G("#78D8EC",.07,1);K.fog=!0;
let N=[["#DFF8FF",.82],["#5EC8DA",.42]].map(([o,t])=>G(o,t));
N.forEach(o=>o.map=h.wf);
let $=new o.SpriteMaterial({map:h.gl,color:16770206,transparent:!0,opacity:.44,
blending:g,depthWrite:!1,fog:!1}),_=G(16759098,.55,1),oo=G(16770688,1,1),
to=G(16771488,.16,1),lamp=q(16769178,16769178,1.25,{roughness:.32}),
rm=G(16766720,.55,1),
so={mo:{},monList:[],vn:[],bt:[],vm:{},bm:{},tr:{},
p:[],w:[],falls:[],fm:N,aR:null,nT:-1,au:{k:0,target:0},fA:!1,
tm:{idle:_,next:oo,passed:to},al:null,rm},
ps=(o,a,s)=>(o.userData.nd=1,so.p.push({o,a,s})),
ws=(o,s,p)=>(o.userData.nd=1,so.w.push({o,a:"z",b:0,m:.13,s,p})),
eo=(t,s,e,n,r,a=0)=>{let i=n-e,q=E(y,t,(n+e)/2,s);Rt(q).z=a;
let l0=E(q);Rt(l0).y=r;l0.userData.nd=1;
for(let t=0;t<2;t++){let s0=i*(1-.035*t),e0=5+2.2*t,
o0=new Ms(x(e0,1.16*e0,s0,10,!0,-.68,1.36),N[t]);Po(o0).y=(i-s0)/2;
o0.renderOrder=8+t,o0.castShadow=!1,l0.add(o0)}
so.falls.push({inn:l0,y:r,p:1.7*so.falls.length})};
[[-112,584,.25],[-66,586,-.15]].forEach(([o,t,s],e)=>{let n=E(y,o,i(o,t),t,s);
M(n,x(2.5,4.4,34,8),O,0,2.5),M(n,z(3.4,4.3,8),L,0,21.4);
let r=E(n,0,18.4,-4.1);M(r,v(.8),U);
for(let o=0;o<4;o++)M(r,C,Y,0,0,0,0,0,o*c/2);ps(r,"z",.55+.14*e)});
{let{x:o,z:t}=s[1],e=E(y,o,i(o,t),t,.35);M(e,b(15,18.2,15),O,0,-5.8);let n=3.1;
[[11,5.4,9.6,2.7],[8,4.6,7.6,2.5],[5.8,4.2,6,2.4]].forEach(([o,t,s,r],a)=>{
M(e,b(o,t,o),B,0,n+t/2),M(e,z(s,r,4),1&a?L:V,0,n+t+r/2,0,0,c/4),n+=t+r});
eo(292,280,-32,56,-c/2,-.36)}
{let o=i(15,-55),t=E(y),bm=q("#5E5046",0,0,fs),mm=q("#8C7458",0,0,fs),
dm=q("#2A221C",0,0,{roughness:.92,...fs}),ln=q("#F5BE54","#F5BE54",.95,{roughness:.3}),
st=I({color:"#C9B496",roughness:.88,...fs}),cx=88,cz=-82;
M(t,x(42,54,24,6),O,cx,o+7,cz,0,c/6),M(t,x(25,40,16,6),O,cx,o+24.5,cz,0,c/6);
M(t,x(29,25,4,6),H,cx,o+32.2,cz,0,c/6);
let cg=E(t,cx,o+20,cz,f(-73,-27));
for(let s of[-1,1])M(cg,b(14,14,7),O,13*s,-4,-34,0,0,.04*s);
let e=E(t,46,o+24,-78);Rt(e).set(0,-f(-31,-23),.09);
Sc(M(e,x(10.5,13.8,22,8),st,0,2.5,0)).set(.92,1,.78);
Sc(M(e,x(11.2,8.6,10,6),st,0,-8,-1.5)).z=.68;
M(e,x(11.8,12.6,3.4,10),bm,0,-12.4,0);
M(e,x(.9,1.8,7.2,4),st,0,3.2,-11.4,-.12),M(e,b(16,1.8,2.2),dm,0,3.3,-10.3);
for(let s of[-1,1])M(e,b(2.4,.55,.4),ln,4.4*s,3.4,-11.5);
M(e,b(15.5,2.2,3),mm,0,7.1,-10.1),M(e,b(11.2,1.5,2.6),mm,0,8.9,-9.9);
M(e,b(16.2,.55,3.3),U,0,8.05,-10.2),M(e,w(14.5,1.15,18,c),O,0,-.8,4);
let sm=I({color:16777215,roughness:.55,metalness:.34}),cc=new Co,
sp=T(e,z(1.35,8.2,4),sm,7);
for(let s=0;s<7;s++){let a=(s+1)*c/8;
Se(sp,s,d(a)*18.6,-.8+p(a)*18.6,4,0,0,a-c/2);sp.setColorAt(s,cc.set(1&s?14328648:"#D2BE9A"))}
sp.instanceColor.needsUpdate=!0;
M(t,x(18,18.8,3.2,24),O,15,o-1.5,-55);
M(t,x(18.2,18.2,.16,24),B,15,o+.16,-55);
M(t,w(18.5,.45,24),O,15,o+.18,-55,c/2);
for(let s of[15.4,9.2])M(t,w(s,.09,32),U,15,o+.28,-55,c/2);
let tk=T(t,b(.28,.08,3.6),U,12);
for(let s=0;s<12;s++){let e=s*c/6;Se(tk,s,15+14.5*p(e),o+.28,14.5*d(e)-55,0,e,0)}}
{let{x:o,z:t}=s[4],e=E(y,o,i(o,t),t);
M(e,x(15.5,17.5,19,6),O,0,-4.5),M(e,w(16,.55,20),U,0,5.2,0,c/2),
A(e,X,[x(.6,5.2,82,6),0,46.4],[z(.6,6,6),0,90.4]);
for(let o=0;o<3;o++){let t=o*l/3+.35,s=7.6+2.4*(1&o),n=28+8*o;
M(e,x(.25,1.7,n,5),X,d(t)*s,3.6+n/2,p(t)*s,.22*p(t),0,-.22*d(t));
let a=o*l/3+.8;M(e,x(.45,1.5,11,5),X,d(a)*10,4+o,p(a)*10,.38*d(a),0,-.38*d(a))}
let n=0;
for(let[o,t,s,r]of[[13.4,50,.7,.5],[10.8,63,.58,-.72]]){let a=E(e,0,t);
Rt(a).set(c/2-.45-.1*n,2.1*n++,0),M(a,w(o,s,16),W),ps(a,"y",r)}}
{let{x:o,z:t}=s[5],e=i(o,t),n=E(y,o,e,t);
A(n,O,[x(7.2,8.8,18,8),0,-5],[x(4.6,6.4,32,8),0,20]),
M(n,x(7.4,6.2,1.5,8),R,0,35.4),M(n,z(6.2,7.4,8),V,0,39.7);
M(n,b(9.2,1,9),O,0,32,10),M(n,b(8.4,.55,8.4),R,0,32.8,10);
for(let o of[-1,1])k(n,R,3.4*o,20,2.8,3.2*o,31.6,9.8,.32)}
{let{x:o,z:t}=s[6],e=E(y,o,i(o,t),t),bk=q(16777215,"#5A3822",.7,{map:h.bk,roughness:.9});
M(e,x(4.2,8.2,55,9),bk,0,22);
for(let o=0;o<4;o++){let t=o*c/2+.35;k(e,bk,2.5*p(t),9,2.5*d(t),13*p(t),-1,13*d(t),1.1)}
let cd=T(e,S(1),q(16777215,"#1E3B16",.55,fs),7),cc2=new Co,
dm2=[[13,60,4,14,10,13],[-12,59,-6,13,10,12],[1,65,-2,16,11,15],
[7,55,8,11,8,11],[-6,56,7,10,8,10],[2,60,-9,12,9,12],[-10,62,-1,9,8,9]],
cl2=["#4A763C","#618E48","#7BA355"];
dm2.forEach((a,o)=>{let[t,n,s,r,i,l]=a;Xo.position.set(t,n,s),Xo.scale.set(r,i,l),
Xo.updateMatrix(),cd.setMatrixAt(o,Xo.matrix),cd.setColorAt(o,cc2.set(cl2[o%3]))});
cd.instanceColor.needsUpdate=!0}
{let o=300,t=-610,s=530,e=-690,n=Math.hypot(s-o,e-t),r=(s-o)/n,a=(e-t)/n,
i=E(y,(o+s)/2,0,(t+e)/2,-f(-a,r));
let l=(n/2-26)/6,u=T(i,b(15.8,1.6,10.5),O,12),h=T(i,b(15.8,1.3,8.6),O,12),
m=T(i,w(7.9,1.55,10,c),O,12),g=T(i,b(7,105,12),O,4);
[-n/2+24,-23.4,23.4,n/2-24].forEach((o,t)=>F(g,t,o,32.5));
for(let o=0;o<2;o++)for(let t=0;t<6;t++){let s=(o?1:-1)*(26+(t+.5)*l),e=6*o+t;
F(u,e,s,79),F(h,e,s,85.6),F(m,e,s,69.5)}
let x=[392.6,-640.7],v=[438.3,-656.6];
eo(x[0],x[1],0,77,.3,-.1),eo(v[0],v[1],0,77,-.3,-.1)}
{let{x:t,z:e}=s[9],n=i(t,e),r=E(y,t,0,e);
A(r,O,[x(30,31,18,20),0,n-7],[x(26,26,24,16),0,n+14]);
let a=T(r,x(1.4,1.65,24,6),O,8);
for(let o=0;o<8;o++){let t=o*c/4;F(a,o,26.8*d(t),n+14,26.8*p(t))}
let l=176,f=E(r,0,l);M(f,S(6.5),W);
for(let[o,t,s,e,n,r,a]of[[28,1.3,.32,.2,.55,"x",.55],[22,1.1,1.15,.28,0,"y",-.72],
[16,.95,.48,.8,.22,"x",.98]]){let i=E(f);Rt(i).set(s,e,n),M(i,w(o,t,24),W),ps(i,r,a)}
let u=new Sp($);Sc(u).set(46,46,1),f.add(u);
let h=x(.95,1.6,48,8);h.translate(0,24,0);
let m=E(f);Rt(m).set(0,.7,-.72),M(m,h,U),ps(m,"y",.14);
let g0=G("#FFD878",.12,1);g0.fog=!0;
let b2=G("#FFBD52",.24),v2=G("#FFF7DC",.5),z2=E(r,0,l+130);
for(let[t,s,e]of[[x(4.2,5.5,260,12,1),g0,4],[x(1.4,1.8,260,8,1),b2,5],
[x(.55,.75,260,6,1),v2,6]]){let n=new Ms(t,s);n.renderOrder=e,z2.add(n)}
let k=so.au,I=E(r);I.visible=!1,k.group=I;
let am=new o.ShaderMaterial({uniforms:{uT:{value:0},uK:{value:0}},transparent:!0,
side:o.DoubleSide,depthWrite:!1,
vertexShader:`varying vec2 vUv;uniform float uT;void main(){vUv=uv;vec3 p=position;
p.x+=sin(uv.y*16.+uT+position.z*.03)*2.8;p.z+=cos(uv.y*11.+uT+position.x*.03)*2.8;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
fragmentShader:`uniform float uT,uK;varying vec2 vUv;void main(){vec3 c=mix(mix(
vec3(.03,.55,.42),vec3(.85,.42,.06),smoothstep(.14,.44,vUv.y)),
vec3(.22,.09,.78),smoothstep(.60,.90,vUv.y));float f=pow(sin(vUv.y*3.14159265),.9),
r=.65+.35*sin(vUv.x*28.+uT*1.1);gl_FragColor=vec4(c*(.85+.25*r),.38*uK*f*r);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});k.m=am;
for(let[t,s]of[[95,255],[145,272]]){let n=new Ms(x(t,t,220,40,!0,-1.6,3.2),am);
Po(n).y=s,n.renderOrder=4,I.add(n)}}
let ro=new V3(-30,176,-960),mg=new o.LatheGeometry(
[[0,-.14],[2.24,-.14],[2.34,-.1],[2.5,0],[2.34,.1],[2.24,.14],[0,.14]]
.map(([x,y])=>new o.Vector2(x,y)),18),mp=mg.attributes.position,ma=mp.array,
mc=new Float32Array(mp.count*3),cl=new Co;
for(let i=0;i<mp.count;i++){let x=ma[3*i],z=ma[3*i+2];
cl.set(x*x+z*z>5.2?"#5C4024":"#FFF2C6"),mc[3*i]=cl.r,mc[3*i+1]=cl.g,mc[3*i+2]=cl.b}
mg.setAttribute("color",new Ba(mc,3));
let gm=q(16777215,"#D99B38",.32,{vertexColors:!0,roughness:.18,metalness:.45,side:m});
e.forEach((t,s)=>{let e=E(y,t.x,t.y,t.z);
let n=M(e,w(4.5,.28,12),Z,0,.25,0,c/2);n.visible=!1,Sh(n,!1);
let r="aqueduct"===t.id?16:"saltglass"===t.id||"blossom"===t.id?4:0,
l0=t.y+("colossus"===t.id?5.8:7.5+r);
if("colossus"===t.id){M(e,x(2.2,3.4,10.4,8),O,0,-1.85,0);
for(let o of[-1,1])M(e,x(.14,.2,2.7,6),U,2.5*o,4.5,0);
M(e,w(2.5,.13,20),U,0,5.8,0,c/2)}
else M(e,x(1.7,3.2,21.8,8),O,0,-4.1);
r&&M(e,x(.8,1.15,1.5+r,8),O,0,6.75+r/2,0);
let a=E(e,0,l0-t.y);a.userData.nd=1;M(a,mg,gm);
let i=grp();i.visible=!1,y.add(i);
let p=ro.x,d0=ro.y,f0=ro.z,
h=k(i,Z,t.x,l0,t.z,p,d0,f0,.28),m=k(i,J,t.x,l0,t.z,p,d0,f0,.85),
g=k(i,K,t.x,l0,t.z,p,d0,f0,1.8);
for(let[o,t]of[[g,4],[h,5],[m,6]])Sh(o,!1),o.renderOrder=t;
let b=(new o.Quaternion).setFromUnitVectors(u,
new V3(p-t.x,d0-l0,f0-t.z).normalize());
Qu(a).copy(b);
let ray=new Ms(x(.45,.45,160,8),rm);
Po(ray).y=80,ray.visible=!1,Sh(ray,!1),a.add(ray);
let v={id:t.id,group:e,mirror:a,beam:i,rg:n,sv:!1,p:1.7*s,q:b,ry:ray};
so.mo[t.id]=v,so.monList.push(v)});
let cr=0,sr=0,pd=T(y,b(7,.6,18),R,10),pst=T(y,x(.18,.22,4.2,6),U,10),
pb=T(y,v(.34,8),lamp,10,0);
s.forEach(({pier:o},i)=>{cr=d(o.yaw),sr=p(o.yaw);
Se(pd,i,o.x+6*sr,o.y-.3,o.z-6*cr,0,-o.yaw,0);
let px=o.x+14.2*sr,pz=o.z-14.2*cr;
Se(pst,i,px,o.y+2.1,pz,0,-o.yaw,0),Se(pb,i,px,o.y+4.45,pz)});
let vp=T(y,x(.2,.32,17.8,6),R,12),va=T(y,b(.15,.15,2.6),D,12),
vv=T(y,z(.42,1,4),W,12);
n.forEach((o,t)=>{let s0=i(o.x,o.z),r={id:o.id,i:t,x:o.x,y:o.y+.1,z:o.z,
gy:s0,p:1.3*t,ang:0,hid:0};Se(vp,t,r.x,s0-6.1,r.z),
Se(va,t,r.x,r.y,r.z),Se(vv,t,r.x,r.y,r.z-1.65,-c/2,0),so.vn.push(r),so.vm[o.id]=r});
let bp=T(y,b(.9,15,.9),O,15),bgl=T(y,x(.22,.48,1.05,6),Q,15),
bck=T(y,v(.18,8),P,15);
r.forEach((t,s)=>{let e=i(t.x,t.z),c0={id:t.id,i:s,x:t.x,y:e,z:t.z,p:.9*s,hid:0};
Se(bp,s,t.x,e-7,t.z),Se(bgl,s,t.x,e+1.1,t.z),Se(bck,s,t.x,e+1.75,t.z);
so.bt.push(c0),so.bm[t.id]=c0});
so.vg={p:vp,a:va,v:vv},so.bg={p:bp,g:bgl,c:bck};
let ao=E(y);ao.name="trialRings",
a.forEach(o=>{let t=so.tr[o.id]=[];
o.rings.forEach((s,e)=>{let n=E(ao,s.x,s.y,s.z),r=o.rings[e+1],a=o.rings[e-1];
r?n.lookAt(r.x,r.y,r.z):n.lookAt(2*s.x-a.x,2*s.y-a.y,2*s.z-a.z),n.visible=!1;
let i=E(n),c=M(i,w(o.ringRadius,.34,14),_);
Sh(c,!1),c.renderOrder=3,t.push({g:n,s:i,m:[c],b:1})})});
let io=grp();io.name="objective-beacon",io.visible=!1;
let co=G(16772536,.58),lo=grp();io.add(lo);
let po=M(lo,S(1),co);Sc(po).set(2,3.6,2),Po(po).y=52;
let ho=M(lo,w(4.6,.22,14),co,0,52,0),
fo=M(io,x(.35,1.4,52,8,!0),G(16770728,.34),0,26,0);
for(let o of[po,ho,fo])Sh(o,!1);
y.add(io);so.beacon={group:io,s:lo,m:co,b:0};
let Bm=new Map,Rm=[],Wm=(n,s)=>{s=s||n.userData.nd||!n.visible;
if(n.isMesh&&!n.isInstancedMesh&&!s){let g=n.geometry;
g=g.index?g.toNonIndexed():g.clone();g.applyMatrix4(n.matrixWorld);
let a=Bm.get(n.material);a||Bm.set(n.material,a=[]);a.push(g);Rm.push(n)}
for(let c of n.children)Wm(c,s)};
y.updateMatrixWorld(!0);Wm(y,0);for(let n of Rm)n.parent.remove(n);
for(let[m,gs]of Bm){let z=0;for(let x of gs)z+=x.attributes.position.count;
let P=new Float32Array(z*3),N=new Float32Array(z*3),U=new Float32Array(z*2),i=0;
for(let x of gs){let a=x.attributes,c=a.position;P.set(c.array,i*3);
a.normal&&N.set(a.normal.array,i*3);a.uv&&U.set(a.uv.array,i*2);i+=c.count}
let g2=new Bg;g2.setAttribute("position",new Ba(P,3));
g2.setAttribute("normal",new Ba(N,3));g2.setAttribute("uv",new Ba(U,2));
let me=new Ms(g2,m);Sh(me,!0);y.add(me)}return so}
export let updateLandmarks=(o,t,s)=>{for(let t of o.p)Rt(t.o)[t.a]+=t.s*s;
for(let s of o.w)Rt(s.o)[s.a]=s.b+s.m*p(t*s.s+s.p);
for(let s of o.monList){let a=o.al&&o.al.id===s.id;s.ry.visible=!!a;
a||s.sv||(Qu(s.mirror).copy(s.q),s.mirror.rotateY(.26*p(.27*t+1.9*s.p)),
s.mirror.rotateX(.05*p(.5*t+s.p)))}
o.rm.opacity=.55*(.78+.22*p(4.2*t));let e=o.beacon;
e&&Gr(e).visible&&(Rt(e.s).y=1.15*t,Po(Gr(e)).y=e.b+1.6*p(1.6*t),
e.m.opacity=.52+.16*p(2.2*t));
let n=o.au;if(n.target&&(Gr(n).visible=!0),Gr(n).visible){let o=n.target-n.k;
n.k+=Math.sign(o)*Math.min(Math.abs(o),.55*s);n.m.uniforms.uK.value=n.k;
n.m.uniforms.uT.value=t;n.k<.001&&!n.target&&(Gr(n).visible=!1)}
let f=o.fm;f&&(f[0].opacity=.82+.07*p(2.6*t),f[1].opacity=.42+.07*p(1.9*t+1),
f[0].map.offset.y+=s*.65);
for(let s of o.falls){Rt(s.inn).y=s.y+.055*p(.9*t+s.p);
let o=1+.028*p(2.2*t+s.p);Sc(s.inn).set(o,1+.025*p(2.2*t+s.p+.8),o)}
let vg=o.vg;if(vg)for(let e of o.vn){if(e.hid)continue;
e.ang+=s*(.5+.4*p(.6*t+e.p));let a=e.ang;
Se(vg.a,e.i,e.x,e.y,e.z,0,a,0),
Se(vg.v,e.i,e.x-1.65*p(a),e.y,e.z-1.65*d(a),-c/2,a,0)}
let bg=o.bg;if(bg)for(let e of o.bt){if(e.hid)continue;
let b=.25*p(1.7*t+e.p),r=.9*t+e.p;
Se(bg.g,e.i,e.x,e.y+1.1+b,e.z,0,r,0),Se(bg.c,e.i,e.x,e.y+1.75+b,e.z,0,r,0)}
let r=o.aR;if(r)for(let s=0;s<r.length;s++)Rt(r[s].s).z=.55*t+s,
Sc(r[s].g).setScalar(s===o.nT?r[s].b*(1+.07*p(5*t)):r[s].b)};
export function setAligningMirror(o,t,s){if(!o)return!1;let e=t!=null&&o.mo[t];
if(!e){o.al=null;for(let n of o.monList)n.ry.visible=!1;return!1}
for(let n of o.monList)n.ry.visible=n===e;
Qu(e.mirror).copy(e.q);e.mirror.rotateOnWorldAxis(u,+s||0);
o.al={id:e.id,offsetRad:+s||0};return!0}
export let setMonumentSurveyed=(o,t,s)=>{let e=o.mo[t&&t.id||t];
return!!e&&(e.sv=!!s,e.beam.visible=e.rg.visible=e.sv,Qu(e.mirror).copy(e.q),
e.sv||e.mirror.rotateY(.12),!0)};
export let setCollectibleHidden=(o,t,s,e=!0)=>{let v=/van/i.test(t||""),
n=(v?o.vm:o.bm)[s];if(!n)return!1;n.hid=n.hidden=!!e;let k=e?0:1;
if(v){let g=o.vg;Se(g.p,n.i,n.x,n.gy-6.1,n.z,0,0,0,k);
let a=n.ang;Se(g.a,n.i,n.x,n.y,n.z,0,a,0,k),
Se(g.v,n.i,n.x-1.65*p(a),n.y,n.z-1.65*d(a),-c/2,a,0,k)}
else{let g=o.bg;Se(g.p,n.i,n.x,n.y-7,n.z,0,0,0,k),
Se(g.g,n.i,n.x,n.y+1.1,n.z,0,0,0,k),Se(g.c,n.i,n.x,n.y+1.75,n.z,0,0,0,k)}
return!0};
export let setActiveTrialRings=(o,t,s=0)=>{let e=t&&(t.id||t.trialId)||t;
if(Object.values(o.tr).flat().forEach(o=>o.g.visible=!1),
o.aR=null,o.nT=-1,!e||!o.tr[e])return!1;
let n=o.tr[e],r=0|s,a=o.tm;return n.forEach((o,t)=>{o.g.visible=!0,
o.m.forEach(o=>o.material=t<r?a.passed:t===r?a.next:a.idle),
o.b=t<r?.72:1,Sc(o.g).setScalar(o.b)}),o.aR=n,o.nT=r,!0};
export let triggerFinaleAurora=(o,t)=>{let s=o.au;
return s.target=t?1:0,t&&(Gr(s).visible=!0),o.fA=!!t,s};
export let setActiveObjectiveBeacon=(o,t,p)=>{let s=o&&o.beacon;
if(!s)return!1;if(!t||!isFinite(+t.x)||!isFinite(+t.z))return Gr(s).visible=!1,!1;
let e=+t.x,n=+t.z,r=isFinite(+t.y)?+t.y:i(e,n);return s.b=r,Po(Gr(s)).set(e,r,n),
Gr(s).visible=!(p&&isFinite(p.x)&&isFinite(p.z)&&Math.hypot(p.x-e,p.z-n)<=55)};
