import*as e from"three";
import{PALETTE as t,TIME_PRESETS as n,WEATHER_PRESETS as o}from"./gameConfig.js";
import{MESA_REGIONS as a,createSeededStream as r}from"./worldTopology.js";
let i=t=>new e.Color(t),u=(...t)=>new e.Vector3(...t),s=Math.PI,c=Math.sin,l=Math.cos,
W=i(16777215),
p=e=>{let t={};for(let n in e)t[n]={value:e[n]};return t};
export function createSkyAndCloudSea(o,G){
let X=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);\
return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);\
return M(M(h(i),h(i+vec2(1,0)),f.x),M(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`,
N=`#define S smoothstep
#define M mix
`,
R=`#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
let f=new e.ShaderMaterial({uniforms:p({A:i(),B:i(),C:i(),D:i(),E:u(),
SC:i(),F:0,G:1,H:0}),vertexShader:`varying vec3 vD;void main(){vD=position;\
gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,
fragmentShader:`${N}uniform vec3 A,B,C,D,E,SC;uniform float F,G,H;varying vec3 vD;
${X}
void main(){vec3 d=normalize(vD);float y=d.y;
float hz=S(-.35,0.,y);
vec3 c=M(M(M(A,B,S(-.02,.13,y)),C,S(.06,.42,y)),A*(1.-.08*hz),1.-hz);
float sd=max(dot(d,normalize(E)),0.);
c+=D*G*(pow(sd,6.)*.22+pow(sd,40.)*.45+pow(sd,160.)*.8)*\
(.65+.35*(1.-clamp(y,0.,1.)));
c+=D*pow(sd,3.)*exp(-max(y,0.)*7.)*.2*G;
c+=SC*S(.45,.82,n(d.xz/(max(y,.08)+.12)*1.4+H*.006))*\
S(.04,.32,y)*(1.-S(.45,.88,y))*.22;
c+=vec3(.96,.86,.72)*S(.55,.92,n(vec2(d.x*5.5+d.z*2.,d.y*34.)))*\
S(.08,.42,y)*(1.-S(.55,.9,y))*.07;
c+=vec3(.98,.74,.36)*(pow(sd,4.)*.08+pow(sd,18.)*.26)*G*\
(.6+.4*(1.-clamp(y,0.,1.)));
c=M(c,D*2.2+vec3(.42,.36,.28),S(.9988,.9995,sd)*step(-.02,y));
vec2 q=vec2(atan(d.z,d.x+.00001),asin(clamp(y,-1.,1.)))*vec2(46.,30.);
vec2 w=fract(q)-.5;float st=step(.955,h(floor(q)))*S(.08,.01,length(w));
c+=st*F*1.5*S(.01,.3,y)*(.6+.4*sin(H*2.+h(floor(q)+3.)*40.));
gl_FragColor=vec4(c,1.);
${R}}`,side:e.BackSide,depthWrite:!1,depthTest:!1,fog:!1}),
d=new e.Mesh(new e.SphereGeometry(4800,32,20),f);
d.renderOrder=-10,d.frustumCulled=!1;
let v=new e.ShaderMaterial({uniforms:p({A:i(),D:i(),E:u(),SC:i(),
I:i(t.cloudLit),J:i(t.cloudShade),K:i(t.cloudDeep),L:u(),H:0,O:1,P:1,G:1,Q:4150}),
vertexShader:`varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);\
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${N}\
uniform vec3 A,D,E,SC,I,J,K,L;\
uniform float H,O,P,G,Q;varying vec3 vP;
${X}
float f(vec2 p){return .5*n(p)+.25*n(p*2.1+7.)+.125*n(p*4.3+3.);}
void main(){
vec2 p=vP.xz*.018+H*.018*O*vec2(1.,.45);
p+=1.35*vec2(f(p),f(p+vec2(5.2,1.3)));
float c=f(p)+f(p*1.9+vec2(3.7,-2.1))*.34+f(p*3.1+11.4)*.14,
d=f(p*2.4+vec2(7.1,3.4)),e=.025,x=f(p+vec2(e,0.)),y=f(p+vec2(0.,e));
vec3 nr=normalize(vec3((c-x)*20.,.5,(c-y)*20.)),\
l=normalize(vec3(E.x,max(E.y,.24),E.z));
float nd=clamp(dot(nr,l),0.,1.),cr=S(.38,.82,c+d*.26-.14),\
sp=pow(max(dot(reflect(normalize(vP-L),nr),normalize(E)),0.),16.)*.65;
vec3 cl=M(M(K,J,S(.42,.95,c+d*.22)),I,clamp(pow(cr,2.2)*nd*1.5,0.,1.));\
cl*=.36+.72*nd;cl+=pow(nd,2.5)*cr*SC*.9;
cl*=1.+sin(p.x*2.4-p.y*1.1+c*4.)*.04;
cl+=D*sp*(.2+.5*cr)*.9*G;
float r=length(vP.xz+vec2(0.,100.))/Q,hf=S(.68,.97,r+(c-.5)*.05),\
ai=S(2000.,4000.,length(vP-L))*.5*P;
gl_FragColor=vec4(M(cl,A,max(hf,ai)),1.);
${R}}`,fog:!1}),
h=new e.Mesh(new e.PlaneGeometry(8500,8500),v);
h.rotation.x=-s/2,h.position.set(0,0,-100),h.renderOrder=-2;
let S=new e.MeshBasicMaterial({map:G.ms,transparent:!0,depthWrite:!1,
opacity:.36,fog:!1}),m=new e.PlaneGeometry(1,1),M=new e.InstancedMesh(m,S,24),
x=r(84675089),y=new e.Object3D,pa=new Float32Array(540),pi=0;
M.frustumCulled=!1;
let C=(m,i,x,yy,z,rx,ry,sx,sy)=>{y.position.set(x,yy,z),
y.rotation.set(rx,ry,0),y.scale.set(sx,sy,1),
y.updateMatrix(),m.setMatrixAt(i,y.matrix)};
a.forEach(e=>{for(let t=0;t<18;t++){
let n=t/18*s*2+(x()-.5)*.28,q=1.06+.12*x();
for(;;){let r=l(n)*e.rx*q,i=c(n)*e.rz*q,b=e.x+r*e.cos-i*e.sin,
d=e.z+r*e.sin+i*e.cos;
if(Math.hypot(b-e.pier.x,d-e.pier.z)<24){n+=.15;continue}
pa[pi++]=b,pa[pi++]=.6+3.9*x(),pa[pi++]=d;break}}});
let pg=new e.BufferGeometry;pg.setAttribute("position",new e.BufferAttribute(pa,3));
let g=new e.Points(pg,new e.PointsMaterial({map:G.ms,color:0xffffff,size:46,
opacity:.38,transparent:!0,depthWrite:!1,sizeAttenuation:!0,fog:!1}));
g.frustumCulled=!1;
for(let t=0;t<24;t++){
let n=t/24*s*2+(x()-.5)*.1,q=950+950*x(),
b=l(n)*q,d=c(n)*q*.95-100;
C(M,t,b,12+22*x(),d,0,-(n+s/2),95,32)}
M.instanceMatrix.needsUpdate=!0;
let D=new e.HemisphereLight("#C8E0FF","#E8A87E",1.25),
F=new e.DirectionalLight("#FFD8A8",2.7);
F.castShadow=!0,F.shadow.mapSize.set(2048,2048);
let P=F.shadow.camera;
P.left=P.bottom=-260,P.right=P.top=260,P.near=10,P.far=1200,P.updateProjectionMatrix(),
F.shadow.bias=-3e-4,F.shadow.normalBias=.18;
let L=new e.Fog("#F7CCA2",260,2200);
o.fog=L,o.add(d,h,g,M,D,F,F.target);
let T={};for(let e in n){let t=n[e];
T[e]={h:i(t.horizon),m:i(t.midSky),z:i(t.zenith),s:i(t.sun),x:i(t.hemiSky),
y:i(t.hemiGround),w:u(...t.sunDir).normalize()}}
let E={k:f,c:v,i:S,u:g.material,h:D,sunLight:F,fog:L,p:T};
return updateAtmosphere(E,0,"morning","clear",u(0,0,-100),u(0,24,180)),E}
export function updateAtmosphere(e,t,a,r,i,u){if(!e)return;
let s=n[a=n[a]?a:"morning"],c=e.p[a],l=o[r]||o.clear,
p=e.k.uniforms,f=e.c.uniforms;
for(let m of[p,f])m.A.value=c.h,m.D.value=c.s,m.E.value=c.w,m.SC.value=c.s;
p.B.value=c.m,p.C.value=c.z,p.F.value=s.stars,p.G.value=s.glowBoost,
p.H.value=t,f.H.value=t,f.O.value=l.cloudSpeed,f.P.value=l.fogScale,
f.G.value=s.glowBoost,u&&f.L.value.set(u.x,u.y,u.z);
for(let m of[e.i,e.u])m.color.copy(c.h).lerp(W,.55);
e.fog.color=c.h,e.fog.near=s.fogNear/l.fogScale,e.fog.far=s.fogFar/l.fogScale,
e.h.color=c.x,e.h.groundColor=c.y,e.h.intensity=s.hemiIntensity;
let S=e.sunLight;S.color.copy(c.s),S.intensity=s.sunIntensity;
let d=i?i.x:0,h=i?i.y:0,m=i?i.z:0,v=c.w;
S.target.position.set(d,h,m),S.position.set(d+460*v.x,h+460*v.y,m+460*v.z)}
