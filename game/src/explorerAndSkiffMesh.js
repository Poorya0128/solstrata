import*as i from"three";
import{createMeshKit as a}from"./proceduralTextures.js";
let{MeshStandardMaterial:n,MeshBasicMaterial:r,PlaneGeometry:s,SphereGeometry:d,
Sprite:l,SpriteMaterial:c,DoubleSide:p,AdditiveBlending:m}=i,
K=Math,f=K.PI,u=2*f,h=K.sin,g=K.cos,y=K.min,x=K.max,v=K.abs,
b="#DAA348",R="#F4E7CF",A="#E04E37",L="#286B76",M="#E6BE9C",E="#3A2608",
k="#FFF2C8",w="#FFB84A",F="#F3E7CE",C="#E8D093",z="#8A5A3C",B="YXZ",S="orin",
{box:I,cyl:X,sph:G,tor:P,cone:Y,mesh:q,grp:D,matStd:N}=a(),
Z=(...t)=>q(null,...t),H=o=>o.rotation,J=o=>o.position,Q=[-1,1],
T=N(b,.32,{metalness:.82,emissive:E,emissiveIntensity:.2}),
V=N("#2B2118",.82),j=N(A,.76,{side:p}),
cs=(t,e,o,a,y,d)=>{let l=q(t,new s(1,1).rotateX(-f/2),
new r({map:e?.ms,color:"#1A1410",transparent:!0,opacity:d,depthWrite:!1}),0,o,0);
return l.scale.set(a,y,1),l.castShadow=l.receiveShadow=!1,l};
function t(t,e,o,i,a,n,r,d,l){let c=((t,e)=>{let o=new s(t,e);
return o.translate(0,e/2,0),o.rotateX(f/2),o})(e,o),p=[],m=D(n,r,d);
H(m).x=l,t.add(m);let u=m;for(let t=0;t<i;t++){if(t){
let t=D(0,0,o);u.add(t),u=t}u.add(Z(c,a)),p.push(u)}return p}
function e(t){let e=D(),o=D();H(e).order=B,e.add(o);
let i=Q.map(e=>{let i=D(.2*e,t.hip,0),a=D(0,-.46,0);
return q(i,X(.125,.108,.86,7),t.leg,0,-.42,0),i.add(a),o.add(i),{h:i,k:a}}),
a=Q.map(e=>{let i=D(t.armX*e,1.8,0),a=D(0,-.41,0);
return q(i,X(.105,.118,.82,7),t.arm,0,-.4,0),i.add(a),o.add(i),{q:i,e:a}}),
n=D(0,t.headY,0);o.add(n),q(n,G(t.headR,12),t.skin);
return{r:e,b:o,e:n,l:i[0],j:i[1],m:a[0],f:a[1]}}
function o(t,e,o,i,a,n,r,s,d,l=0,c=0,p=0){if(t)for(let m=0;m<t.length;m++){
let f=t[m];H(f).x=o+i*h(a*e-n*m+c)*(m||!l?1:l),
H(f).y=r*h(s*e-d*m+p)}}
export function createExplorerRig(o){let i=N(L,.84,{side:p,
emissive:"#3A2C22",emissiveIntensity:.14}),
a=N("#2B3A6B",.82,{side:p}),n=N(z,.8),d=N(C,.76),
{r:l,b:c,e:m,l:u,j:h,m:y,f:x}=e({hip:.95,armX:.46,
headY:2.18,headR:.34,eye:.038,skin:N(M,.75),leg:a,shin:n,arm:a,fore:a});
c.add(Z(X(.33,.6,1.15,10,!0),i,0,1.425,0),
Z(P(.6,.038,18),T,0,.865,0,f/2));
q(c,Y(.5,.28,12),N("#E3B15B",.72,{metalness:.28,roughness:.52}),0,1.78,0);
let b=D(0,.2,0);m.add(b),q(b,X(.95,.98,.07,20),d),q(b,Y(.5,.34,16),d,0,.2,0);
let R=D(0,1.5,.38);c.add(R),q(R,I(.56,.62,.3),n);
let A=t(c,.2,.32,2,j,.15,2.02,.16,.16),
E=new r({map:o?.kl?.dawn,side:p,fog:!1,toneMapped:!1}),k=D(0,2.65,0);
k.visible=!1,H(k).x=.64,l.add(k);let w=q(k,(()=>{
let t=new s(6.8,3,7,5),e=t.attributes.position;
for(let t=0;t<e.count;t++){let o=e.getX(t)/3.4,i=K.floor(t/8)/5,
a=1.5*(.58+.42*g(o*f/2));e.setY(t,.5-.95*v(o)**1.7),
e.setZ(t,.32*o*o-a+2*a*i-.82*K.exp(-o*o*14)*i)}
return t.computeVertexNormals(),t})(),E);q(k,I(.07,.07,2.2),V,0,.5,.05);
let B=N("#FF8066",.6,{emissive:"#FF4A28",emissiveIntensity:.95,side:p}),
sh=cs(l,o,.06,1.75,1.75,.42);
return{group:l,b:c,l:u,r:h,m:y,f:x,h:m,s:A,kiteGroup:k,k:E,
i:t(k,.22,.65,2,B,3.4,-.42,.35,0),
j:t(k,.22,.65,2,B,-3.4,-.42,.35,0),p:0,shadow:sh}}
export function createCloudSkiffRig(e){let o=D();H(o).order=B,
o.name="wing-skiff";let i=N("#E3B78A",.82,{map:e?.tp}),a=N(R,.72),
r=N(b,.3,{metalness:.8,emissive:E,emissiveIntensity:.28}),
d=N(k,.3,{emissive:w,emissiveIntensity:1.9});
for(let t of Q){let e=D(2.1*t,0,0);o.add(e),
e.add(Z(I(1.1,1.15,9.5),i,0,.55,.05),Z(I(1.14,.24,9.2),a,0,.98,.08),
Z(Y(.58,2.25,8),i,0,1.16,-4.62,-1.12))}
q(o,I(3.15,.22,8.4),i,0,1.05,.25),q(o,I(2.35,.17,7.9),a,0,1.22,.2);
q(o,I(4.1,.16,.42),i,0,.98,-3.4);
o.add(Z(X(.17,.27,11.5,10),i,0,6.95,-.6));
let y=new n({map:e?.sl?.dawn,roughness:.8,metalness:.02,side:p,
emissive:"#8A6A40",emissiveMap:e?.sl?.dawn,emissiveIntensity:.5}),
x=D(0,6.68,-.6);o.add(x);let v=new s(6.8,8.8,8,10),M=v.attributes.position;
for(let t=0;t<M.count;t++){let e=M.getX(t)/6.8+.5,o=M.getY(t)/8.8+.5;
M.setZ(t,-1.2*h(f*e)*h(f*o)+.12*h(3*f*o)*h(f*e))}
v.computeVertexNormals();let F=q(x,v,y);
let C=t(o,.5,1.35,2,N(A,.75,{side:p}),0,12.1,-.6,.18),z=D(0,2.2,4.1);
o.add(z),q(z,P(1.3,.065,26),r,0,0,.08);for(let t=0;t<2;t++){
let e=D(0,0,.08);H(e).z=t*u/5,
q(e,I(.3,1.22,.08),r,0,.63,0,0,0,.16),z.add(e)}
return q(o,G(.26,10),d,0,2.6,4.18),
{group:o,p:x,m:F,a:y,n:C,u:z,
shadow:cs(o,e,.08,7.5,11.5,.24)}}
export function applyLiveryTextures(t,e,o,i){let a=i||"dawn",
n=o?.sl?.[a]||o?.sl?.dawn||null,
r=o?.kl?.[a]||o?.kl?.dawn||null;
for(let[o,i,a]of[[e?.a,n,1],[t?.k,r]])
o&&i&&(o.map=i,a&&(o.emissiveMap=i),o.needsUpdate=!0)}
export function animateCloudSkiffRig(t,e,o,i,a=!1){if(!t||!t.group)return;
let n=t.group,r=e||{},s=+r.yaw||0,d=v(+r.speed||0),l=i||0,c=a?.2:1;
J(n).set(+r.x||0,(+r.y||0)+.065*c*h(1.55*l+.03*(r.x||0)),+r.z||0),
H(n).order=B,H(n).set(+r.pitch||0,-s,+r.roll||0);
let sh=t.shadow;sh&&(H(sh).set(0,0,0),J(sh).set(0,.08-n.position.y,0));
H(t.u).z=l*(2.2+.13*d),
H(t.p).y=c*(.045*h(1.9*l)+.02*h(.7*l)),
H(t.p).x=-.035-y(.12,.0026*d)+.012*c*h(2.6*l),
t.m.scale.set(1,1+.012*c*h(2.3*l),1+y(.25,.006*d));
for(let e=0;e<t.n.length;e++){let o=5.2*l-.85*e;
H(t.n[e]).set((e?0:.18)+.14*c*h(o),.18*c*h(1.1*o),0)}}
let U=(t,e,o)=>{t&&(H(t.h).x=e,H(t.k).x=o)},
W=(t,e,o,i=0)=>{t&&(H(t.q).set(e,0,i),H(t.e).x=o)};
export function animateExplorerRig(t,e,i,a,n=!1){if(!t||!t.group)return;
let r=t.group,s=e||{},d=s.mode||"foot",l=+s.yaw||0,c=v(+s.speed||0),p=a||0,
m=n?.2:1,f=y(.05,x(0,i||.016));
let X=+s.x||0,Y=+s.y||0,Z=+s.z||0,R=+s.roll||0;
t.shadow&&(t.shadow.visible="foot"===d&&!!s.onGround);
if(H(r).order=B,t.kiteGroup.visible="glide"===d,"skiff"===d)
J(r).set(X-2.3*h(l)+.55*g(l),Y+1.28+.065*m*h(1.55*p+.03*X),
Z+2.3*g(l)+.55*h(l)),
H(r).set(0,-l,.5*R),H(t.b).x=.04+.02*m*h(1.7*p),
H(t.b).z=.03*m*h(1.1*p),U(t.l,-.12,-.18),U(t.r,.12,-.18),
W(t.m,-1.72,-.35,-.12),W(t.f,-1.72,-.35,.12),
H(t.h).y=.16*m*h(.8*p),o(t.s,p,.16,.16*m,4.6,.9,.2*m,5.4,.8,.4);
else if("glide"===d)J(r).set(X,Y,Z),
H(r).set(.55*(+s.pitch||0),-l,R),
H(t.b).x=.04*m*h(2.4*p)-.48,H(t.b).z=.04*m*h(1.8*p),
U(t.l,.52,.35),U(t.r,.52,.35),
W(t.m,-2.55,-.22,-.42),W(t.f,-2.55,-.22,.42),
H(t.h).y=.12*m*h(1.1*p),o(t.s,p,1.4,.24*m,6,.8,.26*m,5.2,.7),
o(t.i,p,0,.25*m,6.2,.8,.2*m,5.1,.6),o(t.j,p,0,.25*m,6.2,.8,.2*m,5.1,.6),
H(t.kiteGroup).x=1.05+.06*m*h(2.2*p),
H(t.kiteGroup).z=.16+.06*m*h(2.1*p);else{
J(r).set(X,Y,Z),H(r).set(0,-l,0);
let e=y(1,c/7.5);let i=t.p||0;e>.04&&(i+=f*(5.2+.72*c)),t.p=i;
let a=.55*h(i)*e,n=.55*g(i)*e;H(t.b).x=.05+.09*e+.015*m*h(1.5*p),
H(t.b).z=.035*m*h(i)*e,U(t.l,a,.7*-x(0,-h(i))*e-.05),
U(t.r,-a,.7*-x(0,h(i))*e-.05),W(t.m,.65*-n,-.25-.18*e,-.06),
W(t.f,.65*n,-.25-.18*e,.06),H(t.h).y=.1*m*h(.7*p),
o(t.s,p,.16+.2*e,.1*m,4.1,.8,.14*m,4.8,.7)}
J(t.h).y=2.18+.012*m*h(1.8*p)}
export function createSurveyorNpcRig(t,tex){let o=t&&t.id||"npc",
i={vela:[L,R,A,b],orin:["#9A6A3E",R,L,C],taro:["#2C5E86","#E8E2CE","#8BE8FF",b],
maren:["#8A4A32","#EFE2C8",b,L]}[o]||["#5A6E7C",R,A,b],
a=N(i[0],.86,{side:p}),n=N(i[1],.78),r=N(i[2],.7),
s=N(i[3],.34,{metalness:.65,emissive:E,emissiveIntensity:.18}),
l=N(M,.76),c=D();H(c).order=B,c.name="npc-"+o;
c.add(Z(X(.36,.62,1.18,10,!0),a,0,1.42,0),
Z(G(.35,12),l,0,2.2,0),Z(I(.36,.55,.3),N("#3A3440",.85),0,.28,0),
Z(I(.98,.16,.18),a,0,1.42,0),
Z(I(.52,.55,.26),N(z,.82),-.42,1.18,.08));
o===S?c.add(Z(Y(.56,1.15,8),r,0,1.78,0)):
c.add(Z(G(.38,12),r,0,2.28,0));
cs(c,tex,.06,1.85,1.85,.42);return{group:c,id:o}}
