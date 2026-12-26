function e(){let e=y(256),t=a(707),o=["#DFCDAE","#D4C0A0","#C7B08E","#E8DBC0"];
k(e,0,0,256,256,"#927E66"),[[38,86,0],[94,86,43],[150,64,0],[206,86,32]]
.forEach(([r,a,n])=>{for(let s=-n;s<256;s+=a){let i=o[4*t()|0];
k(e,s+2,r+2,a-4,52,i),k(e,s+2,r+2,a-4,1,"#f4ead82e"),
k(e,s+2,r+2,1,52,"#f4ead81f"),k(e,s+2,r+50,a-4,2,"#4a382633"),
k(e,s+a-2,r+2,1,52,"#4a382633")}});
for(let o=0;o<18;o++){let n=12+13*o+9*t();
k(e,n,34+58*t(),2+2*t(),44+76*t(),"rgba(62,48,36,0.08)")}
let s=e.createLinearGradient(0,0,0,32);
s.addColorStop(0,"#E3B266"),s.addColorStop(1,"#BE8038"),k(e,0,0,256,32,s),
k(e,0,0,256,3,"#F6DCA0"),k(e,0,30,256,3,"#7C4E24");
for(let t=10;t<256;t+=32)k(e,t,9,8,13,"#8C5A2A");return B(e,!0)}
function t(){let e=y(256),t=a(808),o=["#9C653E","#B87D4E","#A96F44","#B07648"];
for(let r=0;r<4;r++){let a=64*r;
k(e,0,a,256,64,o[r]),k(e,0,a,256,6,"#ffd6a429"),k(e,0,a+52,256,12,"#2c160a3d");
for(let o=0;o<2;o++){let r=a+12+38*t();A(e,0,r,256,r+4*(t()-.5),o?"#f4c48a26":"#4a28182e",1.2)}
k(e,0,a,256,3,"#2a160ab8");for(let t of[16,240])w(e,t,a+32,3,"#2E2620")}return B(e,!0)}
function o(){let e=y(128),t=[[62,64,60],[40,54,42],[88,52,40],[54,90,36],
[82,88,38]];for(let[o,r,a]of t){let t=e.createRadialGradient(o,r,0,o,r,a);
t.addColorStop(0,"#FFFBF4"),t.addColorStop(.5,"#FFF8EE88"),
t.addColorStop(1,"#FFF4E800"),e.fillStyle=t,e.fillRect(0,0,128,128)}return B(e)}
function gl(){let e=y(128),t=e.createRadialGradient(64,64,0,64,64,64);
t.addColorStop(0,"#FFFFFF"),t.addColorStop(.28,"#FFE6A88C"),
t.addColorStop(.62,"#FFB85C26"),t.addColorStop(1,"#FFB85C00");
return e.fillStyle=t,e.fillRect(0,0,128,128),B(e)}
function wf(){let e=y(128,256),t=e.createLinearGradient(0,0,0,256),o=a(909);
t.addColorStop(0,"#4ABED0"),t.addColorStop(1,"#9CE8F2"),
e.fillStyle=t,e.fillRect(0,0,128,256);
for(let t=0;t<14;t++){let s=2+5*o(),i=(t+.5)*128/14+(o()-.5)*6;
e.fillStyle="rgba(244,252,255,"+(.35+.5*o())+")",e.fillRect(i,0,s,256)}
return B(e,!0)}
function bk(){let e=y(128),t=a(606);
e.fillStyle="#5C3E2B",e.fillRect(0,0,128,128);
for(let o=0;o<28;o++){let s=(o+.5)*128/28+(t()-.5)*5,p=2+3*t();
K(e,t()<.58?"#3B2518":"#78543C",p),e.beginPath(),e.moveTo(s,0);
for(let o=0;o<=8;o++)e.lineTo(s+4*Math.sin(o*.9+s*.1),o*16);e.stroke()}
return B(e,!0)}
import*as r from"three";
import{createSeededStream as a}from"./worldTopology.js";
let n=2*Math.PI,s=512,l="#DAA348",i="#F4E7CF",c="#EA7B66",f="#8BE8FF",d="#286B76",
h="#F6D7C8",p="#CFE9EC",S="#F6D265",C="#FFF3C4",F="#FFE07A",u="#D4693F",m="#2B2F3A",
y=(e,t=e)=>{let o=document.createElement("canvas");
return o.width=e,o.height=t,o.getContext("2d")},
B=(e,t)=>{let o=new r.CanvasTexture(e.canvas);
return o.colorSpace=r.SRGBColorSpace,
o.wrapS=o.wrapT=t?r.RepeatWrapping:r.ClampToEdgeWrapping,o.anisotropy=4,o},
k=(e,t,o,r,a,n)=>{e.fillStyle=n,e.fillRect(t,o,r,a)},
K=(e,t,o)=>{e.strokeStyle=t,e.lineWidth=o},
w=(e,t,o,r,a,s,l)=>{e.beginPath(),e.arc(t,o,r,0,n),a&&(e.fillStyle=a,e.fill()),
s&&(K(e,s,l),e.stroke())},
A=(e,t,o,r,a,n,s)=>{K(e,n,s),e.beginPath(),e.moveTo(t,o),
e.lineTo(r,a),e.stroke()},
M=(e,t,o,r,a)=>{e.beginPath(),t.forEach((t,o)=>o?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),
e.closePath(),o&&(e.fillStyle=o,e.fill()),r&&(K(e,r,a),e.stroke())},
g=[[i,u,c,"#3B2418",101],[p,d,f,"#143B44",202],[h,c,S,"#47231C",303],
[m,l,F,"#0E1118",404]],
v=[[i,u,l,d,C,"#2A1B14",511],[p,d,f,i,"#E8FBFF","#10323C",522],
[h,c,S,"#B84A5C","#FFF0C2","#3D1F22",533],[m,l,F,f,C,"#0C0F16",544]],
D=["dawn","saltglass","blossom","astrolabe"];
export function createProceduralTexturePack(){let r={},i={};
return D.forEach((e,t)=>{r[e]=(e=>{let[t,o,r,i]=e,c=y(s),f=a(e[4]);
k(c,0,0,s,s,t);
for(let e=0;e<s;e+=32)k(c,0,e,s,2,"#140e0a12"),k(c,e,0,2,s,"#ffffff10");
for(let e of[34,454]){k(c,0,e,s,24,o),k(c,0,e-4,s,4,l),k(c,0,e+24,s,4,l);
for(let t=0;t<10;t++){let o=12+50*t;M(c,[[o,e+5],[o+18,e+5],[o+9,e+19]],r,i,2)}}
for(let e of[104,256,408]){k(c,8,e,496,14,"#D8B474"),k(c,8,e,496,2,"#F1D899"),
k(c,8,e+12,496,2,"#8A5F34")}
c.save(),c.translate(256,256),w(c,0,0,144,null,i,8),w(c,0,0,132,null,l,5),
K(c,l,3),c.beginPath();
for(let e=0;e<16;e++){let t=e*n/16;
c.moveTo(26*Math.cos(t),26*Math.sin(t)),e%2==0&&c.lineTo(114*Math.cos(t),114*Math.sin(t))}
c.stroke();for(let e=0;e<4;e++)c.save(),c.rotate(e*n/4-Math.PI/2),
M(c,[[22,0],[46,-12],[122,0],[46,12]],e%2?r:l,i,3),c.restore();
return w(c,0,0,28,l,i,4),w(c,0,0,12,r,i,2),c.restore(),
K(c,i,5),c.strokeRect(2.5,2.5,507,507),B(c)})(g[t]),
i[e]=(e=>{let[t,o,r,a,l,i]=e,c=y(s);
k(c,0,0,s,s,t);
for(let e=0;e<3;e++){let t=32+66*e,n=42+38*e,s=[o,r,a][e];
for(let e of[0,256])M(c,[[e,t],[e+n,t],[e+n+58,t+28],[e,t+28]],s,i,5),
M(c,[[e,512-t],[e+n,512-t],[e+n+58,484-t],[e,484-t]],s,i,5)}
A(c,256,4,256,508,i,11),A(c,16,256,496,256,i,8),A(c,242,12,14,438,i,6),
A(c,270,12,498,438,i,6),c.save(),c.translate(256,256),w(c,0,0,110,i);
let f=[r,o,a];
for(let e=0;e<12;e++)c.beginPath(),c.moveTo(0,0),
c.arc(0,0,102,e/12*n,(e+1)/12*n),c.closePath(),c.fillStyle=f[e%3],c.fill(),
K(c,i,4),c.stroke();
return w(c,0,0,56,l,i,7),w(c,0,0,16,r,i,3),c.restore(),
K(c,i,9),c.strokeRect(5,5,502,502),B(c)})(v[t])}),
{sl:r,kl:i,ct:e(),tp:t(),ms:o(),gl:gl(),wf:wf(),bk:bk()}}
let hg=new Map,hk=(k,C,a)=>{let s=k+a,o=hg.get(s);
return o||(o=new C(...a),hg.set(s,o)),o};
export function createMeshKit(){return{
box:(...a)=>hk("b",r.BoxGeometry,a),
cyl:(e,t,o,a=8,s=!1,l=0,i=n)=>hk("c",r.CylinderGeometry,[e,t,o,a,1,s,l,i]),
sph:(e,t=10)=>hk("s",r.SphereGeometry,[e,t,Math.max(6,t>>1)]),
tor:(e,t,o=16,a=n)=>hk("t",r.TorusGeometry,[e,t,6,o,a]),
cone:(e,t,o=8,a=!1,s=0,l=n)=>hk("o",r.ConeGeometry,[e,t,o,1,a,s,l]),
mesh(e,t,o,a=0,n=0,s=0,l=0,i=0,c=0,f=-1){let m=new r.Mesh(t,o);
m.position.set(a,n,s),(l||i||c)&&m.rotation.set(l,i,c),m.receiveShadow=!0;
let h=t.boundingSphere||(t.computeBoundingSphere(),t.boundingSphere);
return m.castShadow=f<0?h.radius>4.5:!!f,e&&e.add(m),m},
grp(e=0,t=0,o=0){let a=new r.Group;return a.position.set(e,t,o),a},
matStd:(e,t=.8,o={})=>new r.MeshStandardMaterial({color:e,roughness:t,...o}),
matBasic:(e,t=1,o={})=>new r.MeshBasicMaterial({color:e,transparent:!0,opacity:t,
depthWrite:!1,toneMapped:!1,...o})}}
