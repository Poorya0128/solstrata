import{MESA_REGIONS as t,THERMAL_COLUMNS as r,sampleTerrainHeight as o,
sampleTerrainNormal as i,sampleWindVector as n,findNearestPier as a,
smoothstep as Q,clamp as P,W as Y}from"./worldTopology.js"
let e=e=>{if(!e||"object"!=typeof e)return createTraversalState()
e._prev||={},e.events||={...C},e.mode=e.mode===l||e.mode===s?e.mode:d
for(let t in G)e[t]=j(e[t],G[t])
e.verticalSpeed=j(e.verticalSpeed,e.vy),e.groundY=j(e.groundY,e.y)
e.boostCharge=j(e.boostCharge,100)
for(let t of["coyoteTimer","airTime","flapCooldown"])e[t]=j(e[t],0)
for(let t of["boostActive","onGround","docked","inJetstream","inThermal"])
e[t]=!!e[t]
return e.gliding=e.mode===s,e.pierId||=e.activePierId||c,
e.activePierId||=e.pierId,e.nearPier??=null,e.cameraYaw=j(e.cameraYaw,e.yaw),e.jetstreamId||=null,
e.thermalId||=null,e.windSpeed=I(0,e.windSpeed),e}
let{PI:m,sin:h,cos:g,abs:x,min:z,max:I,hypot:S,atan2:T,floor:b}=Math,
d="skiff",s="glide",l="foot",c="quillstead",u="jumpOrBoost",
f="ShiftLeft",y="ShiftRight",v="sprinting",w="Space",
j=(e,t)=>Number.isFinite(e)?e:t,
k=(e,t,r)=>t>e?z(e+r,t):I(e-r,t),A=(e,t)=>o(e,t)>3.5,
C={dock:!1,board:!1,jump:!1,glideOpen:!1,kiteFlap:!1,boost:!1,
splashCatch:!1,step:!1,land:!1,whistle:!1,fastSail:!1},
G={x:92,y:.55,z:435,yaw:-.18,pitch:0,roll:0,speed:0,vx:0,vz:0,vy:0,windSpeed:0,windBonus:0,
_stepAccum:0,stamina:100,thermalLift:0,windState:"calm"},
F=(e,...t)=>t.some(r=>{try{return e?.isDown?.(r)}catch{}}),_=e=>F(e,f,y),
D=(e,t,r,o)=>{if(!t?.isDown)return!!t?.consumeAction?.(r)
let i=F(t,...o),n=e._prev[r];return e._prev[r]=i,i&&!n},K=e=>P(e,-1092,1092),N=e=>P(e,-1192,992),
O=e=>{e.inJetstream=e.inThermal=!1,e.jetstreamId=e.thermalId=null,e.windState="calm"},
J=e=>{e.speed=e.vx=e.vz=e.vy=e.verticalSpeed=e.roll=e.pitch=0,
e.boostActive=e.gliding=e.onGround=e.docked=!1,e.coyoteTimer=e.airTime=e.flapCooldown=0,O(e)},
B=(e,t)=>{let r=e.nearPier=a(e.x,e.z,t);r&&(e.activePierId=r.mesaId)},
L=(e,t)=>{let r=o(e,t);return r<2.2&&a(e,t,24)?2.2:r},
R=(e,t)=>{let r=P(.35*e.speed,0,28);J(e),e.mode=d,e.y=e.groundY=.55,
e.speed=r,e.vx=h(e.yaw)*r,e.vz=-g(e.yaw)*r,t.splashCatch=!0,B(e,30)},
q=(e,t)=>{let r=h(t.yaw),o=-g(t.yaw),i=8
for(;i<48&&A(t.x+r*i,t.z+o*i);)i+=4;
J(e),e.mode=d,e.x=t.x+r*i,e.z=t.z+o*i,e.y=e.groundY=.55,e.yaw=Y(t.yaw),
e.cameraYaw=e.yaw,t.mesaId&&(e.activePierId=e.pierId=t.mesaId),e.nearPier=a(e.x,e.z,34)},
U=(e,t,r,n,a)=>{let d=S(r,n)
if(d<=1e-7)return[e,t,0]
let s,l,c=(e,t)=>(s=K(e),l=N(t),!a(s,l))
if(c(e+r,t+n))return[s,l,0]
let p=i(s,l),m=p.x,u=p.z,f=S(m,u)
if(f<1e-4&&(m=o(s-.8,l)-o(s+.8,l),u=o(s,l-.8)-o(s,l+.8),f=S(m,u)),f<1e-4)return[e,t,1]
m/=f,u/=f
let y=r*m+n*u,v=r-y*m,w=n-y*u
if(c(e+v,t+w))return[s,l,1]
let h=S(v,w)
return h>1e-5&&c(e+v*d*.85/h,t+w*d*.85/h)||x(r)>1e-6&&c(e+r,t)||
x(n)>1e-6&&c(e,t+n)?[s,l,1]:[e,t,1]},W=e=>t.find(t=>t.id===e)||t[0]
let E=e=>({mesaId:(e=W(e)).id,...e.pier})
export let createTraversalState=t=>{
let r=W(t),o=e({x:92,y:.55,z:435,yaw:-.18,activePierId:r.id,pierId:r.id})
r.id!==c&&(o.x=r.pier.x+8*h(r.pier.yaw),o.z=r.pier.z-8*g(r.pier.yaw),
o.yaw=o.cameraYaw=Y(r.pier.yaw))
let i=n(o.x,o.z,1)
return o.inJetstream=!!i.jetstreamId,o.jetstreamId=i.jetstreamId||null,
o.windSpeed=I(0,j(i.speed,0)),B(o,30),o},
stepTraversalPhysics=(t,o,d,c,p)=>{t=e(t),d=P(j(d,0),0,.05),p=P(j(p,1),.1,3)
let m=t.events,W=n(t.x,t.z,p)
t.windSpeed=I(0,j(W.speed,0)),t.windBonus=0
if(Object.assign(m,C),d<=0)return t
let b=[j(c?.skiffSpeed,0),j(c?.jetstreamBonus,0),j(c?.boostPower,1),
j(c?.boostRegen,1),j(c?.windAlign,0),j(c?.glideSinkMult,1),
j(c?.glideSpeed,0),j(c?.thermalLiftMult,1),!!c?.canKiteFlap],
G={forward:P(+(o?.axes?.forward)||0,-1,1),right:P(+(o?.axes?.right)||0,-1,1)}
return t.x=K(t.x),t.z=N(t.z),t.mode===l?((e,t,r,o,n,d)=>{
let{x:l,z:c,y:p,yaw:m,vx:x,vz:z,vy:b,onGround:j,coyoteTimer:A,_stepAccum:C}=e
let M=n.forward,G=n.right,K=e.cameraYaw
let N=h(K)*M+g(K)*G,J=-g(K)*M+h(K)*G
let q=S(N,J)
q>1&&(N/=q,J/=q)
let sp=F(t,f,y,"Shift",v)
let a=sp&&!e._exh,W=a?12.5:7.2,E=(q>.001?44:36)*r
e.stamina=a&&q>.05?I(0,e.stamina-14*r):P(e.stamina+28*r,0,100)
e._exh=e.stamina>=22?0:e.stamina<=1?1:e._exh
x=k(x,N*W,E),z=k(z,J*W,E)
q>.05&&(m=Y(m+P(Y(T(N,-J)-m),-12*r,12*r)))
let H=D(e,t,u,[w,u])
e._prev.flap=_(t)
let Q=j,V=l,X=c,[Z,$,ee]=U(V,X,x*r,z*r,(e,t)=>{let r=L(e,t)-p
return r>1.6||!Q&&r>.16||r>.28&&i(e,t).y<.54||p>105&&S(e+30,t+960)<32.5})
l=Z,c=$,ee&&(x=(Z-V)/r,z=($-X)/r),e.x=l,e.z=c,e.vx=x,e.vz=z,e.yaw=m
let te=L(l,c)
if(e.groundY=te,Q&&(H||p-.7>te?(j=!1,H?(b=10.5,A=e.airTime=0,d.jump=!0):A=.14):(p=te,b=0,j=!0)),!j){
if(H&&A>0&&(b=10.5,A=e.airTime=0,d.jump=!0),H&&!d.jump&&p-te>2.4)return e.mode=s,e.speed=31+o[6],
e.roll=e.pitch=e.airTime=e.flapCooldown=0,O(e),d.glideOpen=!0,
e.vy=I(b,0),e.docked=!1,e.nearPier=a(l,c,28),e.y=p,e.onGround=j,void(e.coyoteTimer=A)
e.airTime+=r,A=I(0,A-r),b-=24*r,p+=b*r
let t=L(l,c)
if(e.groundY=t,t>=p&&t>1.2)p=t,b=0,j=!0,e.airTime=A=0,d.land=!0
else if(p<=1.2)return e.y=p,e.vy=b,e.coyoteTimer=A,void R(e,d)}
e.y=p,e.vy=b,e.onGround=j,e.coyoteTimer=A,e.verticalSpeed=b,
e.pitch=e.roll=0,e.gliding=!1,O(e),e.speed=S(x,z),
j&&e.speed>1.2&&(C+=S(l-V,c-X),C>=2.2&&(C=0,d.step=!0)),e._stepAccum=C,B(e,28)
})(t,o,d,b,G,m):t.mode===s?((e,t,o,i,n,a)=>{let{x:d,z:s,y:c,yaw:p,speed:m,vy:u,roll:w,pitch:b}=e
let j=n.right,A=31+i[6],Z=P(A-7*n.forward,22,A+9)
m=m<4?Z:k(m,Z,9*o)
x(j)>.01&&(p=Y(p+(1.18+(n.forward>.1?.42:0))*j*o))
w+=(.5*-j-w)*z(1,4.5*o)
let C=0,M=0,G=null
for(let e of r){let t=S(d-e.x,s-e.z),r=e.topY-c
if(e.radius>=t&&r>0){let o=P(r/2.5,0,1)*(1-.35*P((t-.55*e.radius)/(.45*e.radius),0,1));
o>C&&(C=o,M=e.lift,G=e.id)}}O(e),e.inThermal=!!G,e.thermalId=G
let F=2.6*P(i[5],.35,1.25)*(n.forward<-.1?2.35:n.forward>.1?.92:1)
u+=(I(-F,M*i[7]*I(.15,C)-F)-u)*z(1,3.2*o),e.flapCooldown=I(0,e.flapCooldown-o),
D(e,t,"flap",[f,y,"Shift","flap",v])&&i[8]&&e.flapCooldown<=0&&
(u+=12,m=I(m,A+3.2),e.flapCooldown=4.5,a.kiteFlap=!0),b=P(.6*T(u,I(6,m)),-.4,.4),e.onGround=!1
let _=h(p),K=-g(p),N=_*m*o,q=K*m*o,[W,E,H]=U(d,s,N,q,(e,t)=>{let r=L(e,t);return r>1.2&&r>c+.12})
H&&(m*=.9),d=W,s=E,c+=u*o,e.airTime+=o,e.x=d,e.y=c,e.z=s,e.yaw=p,
e.speed=m,e.roll=w,e.pitch=b,e.verticalSpeed=u,e.vy=u,e.thermalLift=u,
e.vx=_*m,e.vz=K*m
let Q=L(d,s)
if(e.groundY=Q,Q>=c&&Q>1.2){let t=z(x(m),12.5)
return J(e),e.mode=l,e.onGround=!0,e.y=e.groundY=Q,e.speed=t,
e.vx=_*t,e.vz=K*t,a.land=!0,void B(e,28)}c>1.2?B(e,28):R(e,a)
})(t,o,d,b,G,m):((e,t,r,o,i,a,d)=>{let{x:s,z:l,yaw:c,roll:p,speed:m,boostCharge:f,boostActive:y}=e
let v=28+o[0],S=34+o[0],b=o[2],j=S+14*b,k=i,C=!!k.jetstreamId
let hx=h(c),hz=-g(c),wv=0,ws="calm",sl=!1
if(C){let al=hx*k.jx+hz*k.jz
if(al>.2){wv=(22+o[1])*Q(.2,.75,al);ws="slipstream";sl=!0}
else if(al<-.25){wv=-7.5*(1-P(o[4]*1.6,0,.75))*Q(-.25,-.8,al);ws="headwind"}}
else{let al=k.speed>.01?(hx*k.x+hz*k.z)/k.speed:0
if(al>.35){wv=3.5;ws="tailwind"}}
let M=F(t,w,u)||t?.boost
O(e),e.inJetstream=C,e.jetstreamId=k.jetstreamId||null,
e.docked=e.gliding=e.onGround=!1,!y&&M&&f>=12&&(y=!0,d.boost=!0),
y?(f-=34*r,M&&f>0||(f=I(0,f),y=!1)):f=z(100,f+(13*o[3]+(sl?22:0))*r)
let D=a.forward,K=a.right,N=(y?j:S)+wv
let J=y?N:D>.05?v*D+wv:D<-.05?7.5*D:0
J=P(J,-7.5,N)
let L=P(m,-7.5,N+48)
if(J>L+1e-4){let e=(y?26*b:15)+(C?6:0)
if((D>.05||y)&&k.speed>.01){let t=h(c),r=-g(c),i=(t*k.x+r*k.z)/k.speed
i>0&&(e+=7*(1+I(0,o[4]))*i*P(k.speed/14,.25,1.35))}
L=z(J,L+e*r)}else if(L-1e-4>J){let e=x(D)>.05||y?15*(J<0?.8:1):1.1*(.75*x(L)+1.5);L=I(J,L-e*r)}
let R=P(x(L)/v,0,1.12),q=z(1,R),W=.35+.65*q
x(K)>.7&&L>38&&(L*=1-.14*r)
x(K)>.01&&(c=Y(c+(1.55+.45*P((L-28)/40,0,1))*(-.4>L?-K:K)*W*r)),
p+=(.34*-K*q-p)*z(1,5.5*r)
let E=h(c),H=-g(c),q1=E*L*r,V=H*L*r,X=A(s,l),[Z,$,ee]=U(s,l,q1,V,A)
s=Z,l=$,ee&&(A(Z,$)&&(s-=q1,l-=V,L=0),L*=.94,p+=(.09-p)*z(1,4*r)),
X&&!ee&&(L*=.9),e.x=s,e.z=l,e.yaw=c,e.roll=p,e.boostCharge=f,
e.boostActive=y,e.windState=ws,e.speed=L,e.vx=E*L,e.vz=H*L,e.vy=e.verticalSpeed=0,
e.y=e.groundY=.55,e.pitch=e.airTime=e.coyoteTimer=e.flapCooldown=0,e._prev.flap=_(t),B(e,30),
e.windBonus=wv
})(t,o,d,b,W,G,m),t.speed=j(t.speed,0),t.vy=j(t.vy,0),
t.verticalSpeed=j(t.verticalSpeed,t.vy),t.gliding=t.mode===s,t.inThermal&&=t.gliding,t},
dockOrBoardSkiff=t=>{if((t=e(t)).mode===d){let e=a(t.x,t.z,34)||t.nearPier
if(!e)return t
let r=e.pier||e,o=e.mesaId||t.activePierId||c
return J(t),t.mode=l,t.docked=!0,t.onGround=!0,
t.activePierId=t.pierId=o,t.x=r.x,t.z=r.z,t.y=t.groundY=2.2,
t.yaw=Y(j(r.yaw,0)+m/2),t.cameraYaw=t.yaw,B(t,34),t.events.dock=!0,t}
let r=a(t.x,t.z,1e9),o=t.mode===s
return q(t,r),t.events.board=!0,o&&(t.events.land=!1),t},
whistleSkiffToPier=t=>((t=e(t)).mode===d||(q(t,a(t.x,t.z,1e9)),
t.events.whistle=t.events.board=!0),t),fastSailToPier=(t,r)=>{let o=(t=e(t)).mode===d
return q(t,E("string"==typeof r&&r?r:t.activePierId||c)),
t.events.fastSail=!0,o||(t.events.board=!0),t}
