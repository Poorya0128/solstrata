let e="Space",t="ShiftLeft",n="BracketLeft",r="BracketRight",
i={interact:"KeyE",whistle:"KeyF",atlas:"KeyM",codex:"KeyJ",
workshop:"KeyU",spyglass:"KeyV",timeCycle:"KeyT",weatherCycle:"KeyG",
toggleHud:"KeyH",pause:"Escape",jumpOrBoost:e,confirm:"Enter",cancelTrial:"KeyX"},
o=RegExp("^(Key[WASDEFMJUVTGHQZX]|Arrow(Up|Down|Left|Right)|"+
"(Shift|Bracket)(Left|Right)|Escape|Space|Enter)$"),
a={" ":e,Shift:t,Esc:"Escape","[":n,"]":r},l=/^(button|a|summary|link|menuitem|checkbox)$/i,
F=Number.isFinite,s=(e,t)=>F(e)?e:t,
c=e=>{let t=e?.key||"";return e?.code||a[t]||(t[1]?t:"Key"+t.toUpperCase())},
d=e=>e&&/^(INPUT|TEXTAREA|SELECT)$/i.test(e.tagName)|e.isContentEditable,
u=(t,n)=>!!t&&(n===e||n=="Enter")&&(l.test(t.tagName)||
l.test(t.getAttribute?.("role"))||t.hasAttribute?.("data-ui")||
!!t.closest?.("button,a,[role=button],[role=link],[data-ui]"))
export let createInputController=e=>{let a=e?.ownerDocument||globalThis.document||null,
l=a?.defaultView||globalThis.window||null,p=new Set,g=new Set,y={yaw:0,pitch:0},
w={clientX:0,clientY:0,down:!1,dragging:!1,pointerId:-1,lastX:0,lastY:0},h=0,m=!0,
f=(...e)=>e.some(p.has,p),K=()=>f(t,"ShiftRight"),b=(e,t,n,r)=>{e?.addEventListener(t,n,r)},
E=()=>{p.clear(),g.clear(),y.yaw=y.pitch=h=0,w.down=w.dragging=!1,w.pointerId=-1},
X=e=>{w.clientX=s(e.clientX,0),w.clientY=s(e.clientY,0)},
A=e=>{void 0!==e?.pointerId&&e.pointerId!==w.pointerId||(w.down=w.dragging=!1,w.pointerId=-1)}
b(l,"keydown",e=>{if(!m)return
let t=c(e)
if(!t||!o.test(t))return
let n=a?.activeElement
d(e.target)||d(n)||u(e.target,t)||u(n,t)||e.ctrlKey||e.metaKey||
e.altKey||e.repeat||(e.preventDefault?.(),p.add(t),Object.values(i).includes(t)&&g.add(t))
})
b(l,"keyup",e=>{p.delete(c(e))})
b(l,"blur",E)
b(a,"visibilitychange",()=>{a?.hidden&&E()})
b(e,"pointerdown",e=>{m&&!e.button&&(X(e),w.down=w.dragging=!0,
w.pointerId=e.pointerId??1,w.lastX=w.clientX,w.lastY=w.clientY,e.preventDefault?.())})
b(l,"pointermove",t=>{if(!m||!w.dragging)return;X(t)
let n=w.clientX-w.lastX,r=w.clientY-w.lastY
w.lastX=w.clientX,w.lastY=w.clientY,y.yaw+=.0032*n,y.pitch-=.0024*r})
b(l,"pointerup",A)
b(l,"pointercancel",A)
b(e,"wheel",e=>{m&&!d(e.target)&&(e.preventDefault?.(),
h+=s(e.deltaY,0)*([.01,.16,1][e.deltaMode]||.01))},{passive:!1})
let S=e=>g.delete(i[e]||e),Y=e=>(m=!!e,m||E(),m)
return{down:p,pressed:g,pointer:w,isDown(e){let t=i[e]||e
return"Shift"==t?K():p.has(t)},consumeAction:S,
get axes(){return{forward:+f("KeyW","ArrowUp")-+f("KeyS","ArrowDown"),
right:+f("KeyD","ArrowRight")-+f("KeyA","ArrowLeft")}},
consumeOrbit(e){let t=F(e)&&e>0?e:0,
i=+f("KeyZ",r)-+f("KeyQ",n),o={...y,yaw:y.yaw+1.9*i*t}
return y.yaw=y.pitch=0,o},consumeZoom(){let e=h;return h=0,e},setEnabled:Y}}