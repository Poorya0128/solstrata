import*as i from"three";import{createMeshKit as kit}from"./proceduralTextures.js";
import{MESA_REGIONS as a,JETSTREAM_ROUTES as l,
THERMAL_COLUMNS as d,sampleTerrainHeight as p,sampleTerrainNormal as m,
isOnRampRoad as f,createSeededStream as u}from"./worldTopology.js";
let{Mesh:y,InstancedMesh:x,BufferGeometry:h,CatmullRomCurve3:z,
BufferAttribute:A,Float32BufferAttribute:S,DoubleSide:U}=i,
{grp:w,matStd:MS,matBasic:tt,box,cyl:k,cone:D,sph,tor}=kit();
function t(t,e){for(let n=22;n--;){let n=t()*V,o=.84*t()**.5,
s=e.x+j(n)*o*e.rx,r=e.z+_(n)*o*e.rz,i=p(s,r);if(i<e.topY-2.2||m(s,r,1.2).y<.9||
f(s,r)>=.08||q(s-e.x,r-e.z)<ot[a.indexOf(e)]||q(s-e.pier.x,r-e.pier.z)<15||
(e.pads||[]).some(t=>q(s-t.x,r-t.z)<t.r+16))continue;let c=6.875,
u=s-(s+1100)%c,v=r-(r+1200)%c,h=[p(u,v),p(u+c,v),p(u,v+c),p(u+c,v+c)];
if(L(...h)-i<1.2&&i-H(...h)<1.2)return{x:s,y:i,z:r}}}
function e(e,n,o,s,i=0){for(let r=0;i<n&&r++<45*n;){let n=t(e,o());n&&s(n,i++)}return i}
function n(t,e,n,o,s=!0){let r=new x(e,n,o);return r.castShadow=s,
r.receiveShadow=!0,r.frustumCulled=!1,r.userData.f=o,t.add(r),r}
function o(t,e,n,o,s,r,i,a,c,l=0,h=0){P(X).set(n.x,n.y+o,n.z),
R(X).set(l,a,h),W(X).set(s,r,i),Um(X,t,e),c&&t.setColorAt(e,Z.set(c))}
function s(t,e,n,o,s,r,i=1,a=1,c=1,l=0){let d=new y(e,n);return P(d).set(o,s,r),
W(d).set(i,a,c),R(d).x=l,t.add(d),d}
let M=Math,B=M.PI,V=2*B,_=M.sin,j=M.cos,q=M.hypot,H=M.min,L=M.max,
Y=i.Vector3,J=new Y(0,1,0),X=w(),Z=new i.Color,K=new Y,Q=new Y,
$=(t,e,n={})=>MS(t,e,{flatShading:!0,...n}),
P=o=>o.position,R=o=>o.rotation,W=o=>o.scale,G=o=>(o.needsUpdate=!0),
Tg=(c,u)=>(c.getPointAt(u,K),c.getTangentAt(u,Q).normalize()),
Um=(m,g,i)=>(m.updateMatrix(),g.setMatrixAt(i,m.matrix)),FA=Float32Array,
RO=(o,v)=>(o.renderOrder=v),
et="position",nt="catmullrom",ot=[80,58,64,58,54,48,52,54,54,60],st=new h;
st.setAttribute(et,new S([0,0,-1.8,0,0,1.5,2.3,.08,-1.65,4.95,.28,-.55,4.2,.2,
1,2.1,.05,1.4],3)),st.setIndex([0,2,1,2,5,1,2,3,5,3,4,5]),
st.computeVertexNormals();
let rt=new i.IcosahedronGeometry(1,0),it=sph(1,10),at=D(1,1,6),
ct=k(.2,.36,1,6),pt=tor(1,.055,28);
export function buildFoliageAndWindFx(t,Gi){let m=w();m.name="foliage-fx",
t.add(m);let b=u(20261224),S={group:m,dense:!0,rnd:b},
v=()=>a[M.floor(b()*a.length)],C=$(7031350,.92),F=$("#FFF",.9),
T=n(m,ct,C,560),O=n(m,at,F,560),I=n(m,at,F,560),E=n(m,ct,C,500),
N=n(m,rt,F,500),q=n(m,rt,F,260,!1),ot=[3825211,4811586,5929032,3232312,6716747],
mt=[15774376,16173244,16441300,15244948],
ft=[10587260,12034443,9273720,12824215];
C=e(b,560,v,(t,e)=>{let n=.72+.78*b(),a=b()*V,rz=.04+.07*b(),rx=-.05+.1*b(),
u=.78+.47*b(),w=.78+.47*b();
o(T,e,t,-.6*n,n,6.8*n,n,a,0,rx,rz),
o(O,e,t,3.4*n,1.9*n*u,4.2*n,1.9*n*w,a,ot[e%5],rx,rz),
o(I,e,t,5.65*n,1.28*n*w,3.1*n,1.28*n*u,a,ot[(2*e+2)%5],rx,rz)});
F=e(b,500,()=>b()<.46?a[1]:v(),(t,e)=>{let n=.74+.66*b(),s=b()*V;
o(E,e,t,-.9*n,.9*n,6.2*n,.9*n,s),
o(N,e,t,3.25*n,2.3*n*1.25,2.3*n*.72,2.3*n*1.05,s,mt[e%4])});
ot=e(b,260,v,(t,e)=>{let n=.55+1.85*b(),s=.42+1.35*b(),r=.55+1.85*b();
o(q,e,t,.28*s,n,s,r,b()*V,ft[e%4])});
S.flora=[T,O,I,E,N,q];
for(let t of S.flora)t.count=t.userData.f=t===q?ot:t===E||t===N?F:C;
let ut=$(16110202,.46,{emissive:10246674,emissiveIntensity:.5,side:U}),
wt=$(15632914,.38,{emissive:12603908,emissiveIntensity:.72,metalness:.12,side:U});
S.ma=[[122,23,238,-.28,.4,1.4,.18],[224,44,330,-.55,1.3,2.4,.14],
[-318,60,172,1.02,2.5,2.8,.12],[452,68,-138,1.75,3.4,3,.13]].map((t,e)=>((t,e,n,o,r)=>{
let i=w();i.name="sky-manta"+(r?"-"+r:""),P(i).fromArray(o),
R(i).order="YXZ",R(i).y=-o[3],W(i).setScalar(1.5),
s(i,it,e,0,0,0,1.1,.46,2.8),s(i,it,n,0,.24,.1,.52,.26,2.25),
s(i,at,e,0,0,-3.3,.6,1.7,.6,-B/2),s(i,at,e,0,0,4.7,.14,5,.14,B/2);
let a=[.55,-.55].map(t=>{let e=w(),o=new y(st,n);return P(e).set(t,0,.15),
W(o).x=t>0?1:-1,e.add(o),i.add(e),e});return t.add(i),
{g:i,l:a[0],r:a[1],d:o}})(m,ut,wt,t,e));
let sw=$(6837544,.86),sm=$(3486228,.9),ss=$(16050127,.82),
slamp=tt(16775650,1),sb=box(2.2,.7,6.2),sc=D(2.6,5.4,3)
S.skiffs=[0,1,2].map((e,r)=>{
let c=new z(l[e].points.map(([x,z])=>new Y(x,.65,z)),!1,nt,.45),g=w()
g.name="trade-skiff-"+r,m.add(g)
for(let x of[-1.45,1.45])s(g,sb,sw,x,0,0)
s(g,k(.16,.22,7.4,6),sm,0,3.7,0)
let a=s(g,sc,ss,0,5.2,0);W(a).z=.3;R(a).y=.35
s(g,sph(.28,8),slamp,0,1.45,3);return{g,c,o:[.12,.58,.35][r]}})
let craneGeo=new h,cp=new FA([0,0,.7,-3.8,.5,-.4,-.25,0,-.5,
-3.8,.5,-.4,-5.6,1.1,-1.2,-.25,0,-.5,0,0,.7,.25,0,-.5,3.8,.5,-.4,
3.8,.5,-.4,.25,0,-.5,5.6,1.1,-1.2])
craneGeo.setAttribute(et,new A(cp,3));craneGeo.computeVertexNormals()
S.cranes={m:n(m,craneGeo,$(5598067,.92,{side:U}),10,!1),n:10}
S.streams=l.map((t,e)=>{let n=new z(t.points.map(([t,e])=>new Y(t,
L(3.2,p(t,e)+3.2),e)),!1,nt,.45),o=tt(16769154,.22,{side:U,
blending:i.AdditiveBlending});o.forceSinglePass=!0;
let s=new y(new i.TubeGeometry(n,32,.62,5,!1),o);RO(s,2),m.add(s);
return{m:o,p:1.3*e,c:n}});
let xt=tt(11072255,.32,{side:U,fog:!0});xt.forceSinglePass=!0;
let vm=n(m,pt,xt,d.length*7,!1),vi=0;
S.vortices=d.map((t,e)=>{let o=L(64,t.topY-8),s=[];for(let r=0;r<7;r++){
let i=(r+.5)/7;
s.push({i:vi++,y:i*o,p:.85*r+e,r:t.radius*(.68+.36*_(i*B))})}
return{k:t.id,r:s,s:o,b:0,p:e,x:t.x,z:t.z,vm}});
let ht=new FA(294),gt=[];for(let t=0;t<48;t++){
let e=2*t;gt.push(e,e+2,e+1,e+1,e+2,e+3)}
let bt=new h;bt.setAttribute(et,new A(ht,3)),bt.setIndex(gt),
bt.setDrawRange(0,0);let Mt=tt(16106577,.56,{side:U});Mt.forceSinglePass=!0;
let zt=new y(bt,Mt);zt.frustumCulled=!1,zt.visible=!1,RO(zt,3),m.add(zt);
S.ri={m:zt,g:bt,p:ht,t:Mt,x:48,k:""};
let wg=new h,wp=new FA(116*3),wc=new FA(116*4),wi=[];
for(let t=0;t<28;t++)for(let e=0;e<2;e++){let b=e*58+2*t;
wi.push(b,b+2,b+1,b+1,b+2,b+3)}
for(let e=0;e<2;e++)for(let t=0;t<29;t++)for(let r=0;r<2;r++){
let k=(e*58+2*t+r)*4;wc[k]=wc[k+1]=wc[k+2]=1,
wc[k+3]=.9*(1-t/28)**.6}
wg.setAttribute(et,new A(wp,3)),wg.setAttribute("color",new A(wc,4));
wg.setIndex(wi);
let wm=new i.MeshBasicMaterial({color:16777215,transparent:!0,depthWrite:!1,
side:U,vertexColors:!0,fog:!1});wm.forceSinglePass=!0;
let wM=new y(wg,wm);wM.frustumCulled=!1,wM.visible=!1,RO(wM,5),m.add(wM);
S.wk={g:wg,p:wp,m:wM};
return S}
export function updateRouteRibbon3D(t,e){let n=t&&t.ri;if(!n)return;
let o=(Array.isArray(e)?e:[]).map(t=>Array.isArray(t)?[+t[0],+t[1]]:[+t?.x,+t?.z])
.filter(t=>isFinite(t[0])&&isFinite(t[1])),rem=18;
while(o.length>1&&rem>0){let a=o[o.length-1],b=o[o.length-2],
l=M.hypot(a[0]-b[0],a[1]-b[1]);
if(l<=rem)o.pop(),rem-=l;else a[0]-=(a[0]-b[0])/l*rem,a[1]-=(a[1]-b[1])/l*rem,rem=0}
let s=o.length>1?""+o.flat().map(M.round):"";if(s===n.k)return;
if(n.k=s,o.length<2){n.m.visible=!1;return}
let pts=o.map(t=>{let e=p(t[0],t[1]);return new Y(t[0],e>8?e+2.4:2.4,t[1])}),
r=new z(pts,!1,nt,.35);
let i=H(n.x,L(12,2*(o.length-1))),d=n.p;
for(let t=0;t<=i;t++){let e=t/i;Tg(r,e);
let n=q(Q.x,Q.z)||1,o=-Q.z/n,s=Q.x/n,a=t<2||t>i-2?.45:.9,h=6*t;
d[h]=K.x+o*a,d[h+1]=K.y,d[h+2]=K.z+s*a,
d[h+3]=K.x-o*a,d[h+4]=K.y,d[h+5]=K.z-s*a}
G(n.g.attributes.position),n.g.setDrawRange(0,6*i),n.m.visible=!0}
export function setWeatherDensity(t,e){if(t){t.dense=!1!==e;
for(let e of t.flora)e.count=e.userData.f*(t.dense?1:.55)|0}}
export function updateWindAndParticles(t,e,n,o,s,i,a){if(!t)return;
let c=H(.06,L(0,+e||0)),l=+n||0;
for(let e of t.ma){let[t,n,o,s,r,i,a]=e.d,c=.34*_(1.55*l+r);
P(e.g).set(t+4.5*_(l*a+r),n+_(.72*l+r)*i,o+3.5*j(l*a*.8+r)),
R(e.g).set(.07*_(.62*l+r),-s+.18*_(.21*l+r),.1*_(.9*l+r)),
R(e.l).z=R(e.r).z=.1+c}
t.skiffs.forEach((s,i)=>{s.g.visible=t.dense||!i;
Tg(s.c,(l*.018+s.o)%1);P(s.g).set(K.x,.65,K.z);
R(s.g).y=M.atan2(Q.x,-Q.z)})
let cr0=t.cranes
if(cr0){for(let e=0;e<cr0.n;e++){
let a=l*(.25+.035*(e%5))+e*2.37,r=56+(e*17)%39
P(X).set((e<5?-640:-30)+j(a)*r,136+(e*13)%27+.8*_(l*1.9+a),
(e<5?-290:-960)+_(a)*r)
R(X).set(-.12*_(l*2.2+a),-a,.22*_(a*2)+.12)
W(X).setScalar(1.15),Um(X,cr0.m,e)}
G(cr0.m.instanceMatrix)}
for(let e of t.streams)e.m.opacity=.22+.04*_(1.4*l+e.p);
let d=a?.id||a||"";
for(let e of t.vortices){e.b+=(+(d===e.k)-e.b)*H(1,4.5*c);
for(let r of e.r){let y=8+(r.y+l*(8+5*e.b))%e.s,
n=(y-8)/e.s,o=H(1,5*n,4*(1-n)),
s=.38*r.r*(1+.06*_(2.4*l+r.p))*(.6+.4*o);
P(X).set(e.x,y,e.z),R(X).set(B/2+(r.i&1?.14:-.14),0,0),W(X).set(s,s,1),
Um(X,e.vm,r.i)}G(e.vm)}
let p=t.ri;p.t.opacity=.56+.04*_(3.6*l);
let m=t.wk;
if(m){let{mode:e="skiff",yaw:n=0,speed:s=0,x:r=0,y:i=0,z:a=0}=o||{},
d=M.abs(+s||0),on="skiff"===e&&d>2.5;m.m.visible=on;
if(on){let h=_(n),g=j(n),y0=.65;
for(let e=0;e<2;e++){let sd=e?1:-1;
for(let t=0;t<29;t++){let u=t/28,v=u**.7,dist=u*34,il=sd*(.08+.72*v),
ol=sd*(.4+1.7*v),b=e*58+2*t;
for(let q=0;q<2;q++){let lat=q?ol:il,k=(b+q)*3;
m.p[k]=r-h*dist+g*lat;m.p[k+1]=y0;m.p[k+2]=a+g*dist+h*lat}}}
G(m.g.attributes.position)}}}
