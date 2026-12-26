import{sampleTerrainHeight as t,clamp as f,W as l}from"./worldTopology.js"
let{sin:a,cos:r,exp:e,max:n,hypot:y,asin:c,atan2:p}=Math,
 d=(o,t)=>Number.isFinite(o)?o:t,u={x:0,y:0,z:0},m="skiff",X=Object.assign,
 z={foot:[1.85,11.2,2.75,.04,2.25,.9],skiff:[3.4,24.5,4.6,-.055,4.2,3],
 glide:[1.8,16.5,2.9,.08,2.2,1.8]},
 $=(o,t=u)=>({x:d(+(o?.x),t.x),y:d(+(o?.y),t.y),z:d(+(o?.z),t.z)}),
 x=(o,t,s,i)=>{if(!o)return;let a=o.position
 a&&(a.set?a.set(t.x,t.y,t.z):X(a,t)),
 o.lookAt?.(s.x,s.y,s.z),o.fov=i,o.updateProjectionMatrix?.()},
 o=(o,t,sn)=>{let{pos:s,lookAt:i,fov:a}=t,r=i.x-s.x,e=i.y-s.y,n=i.z-s.z,
 d=y(r,e,n)||1,l={x:r/d,y:e/d,z:n/d},u=r*r+n*n>1e-12?p(r,-n):o.yaw,z=c(f(e/d,-1,1))
 return X(o,{yaw:u,pitch:z,fov:a,dist:d,distTarget:d,focus:i,
 origin:s,dir:l}),x(o.camera,s,i,a),{ray:{origin:s,dir:l},yaw:u,pitch:z,
 dist:d,fov:a,spyglassActive:!1,focus:i,mode:o.mode||m,snap:!!sn}}
export let createCameraHorizonRig=o=>({camera:o||null,mode:null,ready:!1,yaw:0,
 pitch:0,fov:54,dist:17,distTarget:17,zoom:1,orbitYaw:0,orbitPitch:0,pitchOffset:0,spy:0,
 h:0,tt:0,focus:u,origin:u,dir:{x:0,y:0,z:-1},snap:null}),
snapCameraForShot=(t,s,i,a)=>{let r=$(s),e={pos:r,lookAt:$(i,{...r,z:r.z-30}),
 fov:f(d(+a,t.fov||54),20,100)};return t.snap=e,t.ready=!0,o(t,e,1)},
updateCameraHorizonRig=(s,i,y,c,p)=>{if(!s||!i)return null
if(s.snap)return i.cameraYaw=s.yaw,o(s,s.snap,1)
p||={};if(p.titleMode){let t=s.tt=d(s.tt,0)+d(c,0),
 E={x:108+10*a(t*.12),y:14.5,z:468},L={x:-15,y:22,z:40},
 q=o(s,{pos:E,lookAt:L,fov:52})
 return s.spy=0,q.mode=m,i.cameraYaw=q.yaw,q}
c=f(d(c,0),0,.05)
let D=!!p.spyglassActive,T=f(d(+s.spy,0)+(D?7:-7)*c,0,1),
 I=T*T*(3-2*T),N=f(d(+p.baseFov,54),48,68),
 V=p.reducedMotion?0:f((d(+i.speed,0)-28)/36,0,1)*(i.boostActive?6:3.5),
 S=N+(f(d(+p.spyglassFov,18),10,30)-N)*I+V
if(p.alignTarget){let M=$(p.alignTarget),dx=-30-M.x,dz=-960-M.z,
 l=(dx*dx+dz*dz)**.5||1,k=9.5/l,j=3.4/l,w=d(+i.y,0),
 E={x:M.x-dx*k-dz*j,y:w+4.8,z:M.z-dz*k+dx*j},
 L={x:M.x+dx*.25,y:44+.75*M.y,z:M.z+dz*.25},
 q=o(s,{pos:E,lookAt:L,fov:S})
 return s.spy=T,q.mode=i.mode||m,q.spyglassActive=D,i.cameraYaw=q.yaw,q}
let u=z[i.mode]?.[0]?i.mode:m,g=z[u],h=d(+i.x,0),w=d(+i.y,0),v=d(+i.z,0),b=l(d(+i.yaw,0)),
{yaw:O,pitchOffset:A,zoom:j,dist:k,distTarget:M,h:_}=s
if(!s.ready)O=b,k=M=g[1],_=g[0]+g[2]+(u===m?4.75:0)
else if(s.mode!==u)O=b,A=0,j=1
let F=y?.consumeOrbit?.(c)??y?.orbit,P=p.reducedMotion?.4:1,Y=d(+F?.yaw,0),C=d(+F?.pitch,0),
H=f(d(+p.sensitivity,1),.25,2.5),R=f(d(+(y?.consumeZoom?.()??y?.zoomDelta),0),-4,4),
W=1-e(-5*c*P)
Y=f(Y*H,-.75,.75),C=f(C*H,-.6,.6),O=l(O+Y),A=f(A+C,-.5,.56),
"foot"!==u&&(O=l(O+l(b-O)*(1-e(-(u===m?1.6:1.3)*c*P)))),
j=f(j+.12*R*P,.55,1.55),M=g[1]*j,k+=(M-k)*W,
_+=(g[0]+g[2]+(u===m?4.75:0)-_)*W
let Z=a(O),q=-r(O),B=(g[5]+k)*I-k,
E={x:h+Z*B,y:w+_*(1-I)+g[4]*I,z:v+q*B}
E.y=n(E.y,3.2,t(E.x,E.z)+3.5)
F=t(h+Z*B/2,v+q*B/2)+.5,E.y=n(E.y,2*F-(w+g[0]-.6))
let G=f(g[3]+A+(.02-g[3])*I,-.78,.86),J=r(G),K={x:Z*J,y:a(G),z:q*J}
x(s.camera,E,{x:E.x+30*K.x,y:E.y+30*K.y,z:E.z+30*K.z},S)
let L={x:h,y:w+g[0],z:v},Q={...E}
return X(s,{mode:u,ready:!0,yaw:O,pitch:G,fov:S,dist:k,distTarget:M,zoom:j,
pitchOffset:A,spy:T,focus:L,origin:Q,dir:K,orbitYaw:l(O-b),orbitPitch:A,h:_}),i.cameraYaw=O,
{ray:{origin:Q,dir:K},yaw:O,pitch:G,dist:k,fov:S,spyglassActive:D,focus:L,mode:u}}
