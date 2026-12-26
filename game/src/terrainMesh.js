import*as e from"three";import{PALETTE as o}from"./gameConfig.js";
import{MESA_REGIONS as r,sampleTerrainHeight as t,isOnRampRoad as a,
fbm2D as n,smoothstep as l}from"./worldTopology.js";let i=o=>new e.Color(o),s=e=>i(e).toArray(),
m=(e,o,r)=>e.map((e,t)=>e+(o[t]-e)*r),f=Math,
c="#include <common>",d="#include <begin_vertex>",u="#include <color_fragment>";
export function createStrataMaterial(){
let f0=new e.Color("#F7CCA2"),r=new e.MeshStandardMaterial({vertexColors:!0,
flatShading:!1,roughness:.93,
onBeforeCompile(e){let r=e.uniforms;
r.uFog={value:f0},r.uB={value:o.strata.map(i)},r.uM={value:i(o.cliffMist)},
r.uFG={value:i(o.wildflowerGold)},r.uFC={value:i(o.wildflowerCoral)},
e.vertexShader=e.vertexShader.replace(c,c+`
varying vec3 vSolWorldPos,vSolWorldNormal;`).replace(d,d+`
vSolWorldPos=(modelMatrix*vec4(transformed,1.0)).xyz;\
vSolWorldNormal=normalize(mat3(modelMatrix)*objectNormal);`),
e.fragmentShader=e.fragmentShader.replace(c,c+`
#define Y vec2
#define M float
#define S smoothstep
#define W vSolWorldPos
#define N vSolWorldNormal
#define D diffuseColor
#define T S(0.,.06,
uniform vec3 uB[6],uM,uFG,uFC,uFog;varying vec3 W,N;\
M h(Y p){return fract(sin(dot(p,Y(12.9898,78.233)))*43758.5453);}\
M n(Y p){Y i=floor(p),f=fract(p);f*=f*(3.-2.*f);\
return mix(mix(h(i),h(i+Y(1.,0.)),f.x),\
mix(h(i+Y(0.,1.)),h(i+Y(1.,1.)),f.x),f.y);}`).replace(u,u+`
M c=S(.06,.24,1.-clamp(N.y,0.,1.)),d=n(W.xz*.016),\
e=W.y+(d-.5)*3.+n(W.xz*.0045)*5.;M g=fract(e/10.5),i=T g)*T 1.-g);\
int i0=int(mod(floor(e/10.5),6.)),i1=int(mod(float(i0+1),6.));\
vec3 f=mix(uB[i0],uB[i1],S(.52,1.,g));\
f*=(.74+.26*i)*(.9+.17*(.5+.5*sin(e*4.6+n(Y(e*1.45,(W.x+W.z)*.021))*6.+d*3.)))\
*(.86+.2*n(Y(W.x*.085+W.z*.085,W.y*.014)))\
*(1.-.18*S(.58,.85,n(Y(W.x*.16-W.z*.14,W.y*.025))))\
*(.93+.12*n(Y((W.x+W.z)*.07,W.y*.018)));\
vec3 j=mix(D.rgb,f,c);\
j=mix(j,uM,clamp((1.-S(-5.,8.,W.y))*(.82+.18*n(W.xz*.028+Y(3.1,7.7))),0.,.95));\
j=mix(j,vec3(.91,.831,.706),S(.55,.85,N.y)*(1.-S(.86,.96,N.y))*.35);\
M t=S(.86,.95,N.y);j*=mix(1.,.88+.22*n(W.xz*.12),t);\
j=mix(j,vec3(.82,.72,.48),t*.2);\
j*=1.-.16*c*(.55+.45*n(Y(W.x*.3,W.y*.2)));\
j=mix(j,uFog,clamp(S(320.,1850.,length(W-cameraPosition))*.42,0.,.42));\
Y o=W.xz*1.15,q=floor(o),p=fract(o)-.2-.6*Y(h(q+Y(1.7,9.2)),h(q+Y(8.3,2.9)));\
M s=h(q+Y(4.1,6.3));\
D.rgb=mix(j,mix(uFC,uFG,step(.9,s)),(1.-S(.04,.18,length(p)))*step(.8,s)\
*T D.g-D.r)*S(.88,.975,N.y)*S(4.,9.,W.y)*.85);
`)}});
return r.uniforms={uFog:{value:f0}},r.customProgramCacheKey=()=>"solstrata-strata",r}
export function buildMesaTerrainMesh(){
let i=new e.PlaneGeometry(2200,2200,256,256).rotateX(-f.PI/2)
.translate(0,0,-100),c=i.attributes.position.array,d=new Float32Array(c.length),
[u,p,x,h,S,v,g,W,Y,y,M,w,N]=[...o.grass,o.saltFlat,13231592,16053996,15590348,
14012866,o.rampRoad,15388582,15714728,13141850,7300200].map(s);
for(let e=0;e<c.length;e+=3){let o=c[e],i=c[e+2],s=c[e+1]=t(o,i);let j=null,z=9;
for(let e of r){let r=o-e.x,t=i-e.z,a=f.hypot((r*e.cos+t*e.sin)/e.rx,(t*e.cos-r*e.sin)/e.rz);
a<z&&(z=a,j=e)}let C=n(.014*o+7.3,.014*i-3.1,2),b=n(.05*o-2.2,.05*i+5.5,2);
let F=m(p,u,f.min(1,1.1*C+.25*b));
if(F=m(F,x,f.min(.36,f.max(0,.9*(b-.38)))),j===r[4]&&z<.98&&s>j.topY-14){
let e=m(m(h,S,.55+.45*n(.08*o,.08*i,2)),v,1.8*f.max(0,b-.52));
F=m(F,e,l(.98,.84,z))}
else j===r[9]&&z<.9&&s>j.topY-16?F=m(F,m(g,W,.7*C+.3*b),l(.9,.72,z)):
j===r[1]&&z<.92&&s>j.topY-12&&(F=m(F,M,.24*l(.92,.7,z)*b));
j&&z>.74&&z<1.09&&s<j.topY-2&&s>-14&&(F=m(F,w,.85*l(.74,1.02,z))),
s<-18&&(F=m(F,N,.92*l(-18,-36,s))),
a(o,i)>.22&&(F=m(F,m(Y,y,.3+.5*n(.09*o+1.7,.09*i,1)),.94*l(.22,.88,a(o,i)))),
d.set(F,e)}
i.setAttribute("color",new e.BufferAttribute(d,3)),i.computeVertexNormals();
let j=createStrataMaterial(),z=new e.Mesh(i,j);
z.receiveShadow=!0;
z.onBeforeRender=(e,t)=>t.fog&&j.uniforms.uFog.value.copy(t.fog.color);
return{mesh:z,material:j,setFogColor:e=>(j.uniforms.uFog.value.set(e),j)}}
