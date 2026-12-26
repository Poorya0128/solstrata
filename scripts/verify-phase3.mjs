// Phase 3 gameplay checks: directional wind, alignment, stamina, kite, routes, audio.
export async function runPhase3Checks({ texts, check }) {
  const imp = n => import('../game/src/' + n);
  const W = await imp('worldTopology.js');
  const TP = await imp('traversalPhysics.js');
  const EX = await imp('expeditionTasks.js');
  const WK = await imp('workshopAndCodex.js');
  const D = 1 / 60;
  const noKeys = () => ({ axes: { forward: 0, right: 0 }, isDown: () => false,
    consumeAction: () => false, consumeOrbit: () => ({ yaw: 0, pitch: 0 }) });
  const input = (forward = 0, right = 0, held = new Set(), interact = false) => ({
    get axes() { return { forward, right }; },
    isDown: k => held.has(k),
    consumeAction: k => interact && k === 'interact',
    consumeOrbit: () => ({ yaw: 0, pitch: 0 }),
  });
  const prog = () => {
    const p = WK.createProgressionState();
    p.upgrades = { skiff: 0, kite: 0, instruments: 0 };
    return p;
  };
  const mods = WK.getTraversalModifiers(prog());

  // Directional wind vector + skiff slipstream/headwind/boost recharge.
  {
    const r = W.JETSTREAM_ROUTES[0], a = r.points[0], b = r.points[1];
    const x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2;
    const wv = W.sampleWindVector(x, z, 1);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const seg = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    check('P3 wind vector returns unit jetstream tangent',
      Math.abs(Math.hypot(wv.jx, wv.jz) - 1) < 1e-3 &&
      Math.abs(wv.jx - seg[0]) + Math.abs(wv.jz - seg[1]) < 1e-3, `${wv.jx},${wv.jz}`);
    const run = yaw => {
      const tr = TP.createTraversalState('quillstead');
      Object.assign(tr, { mode: 'skiff', x, y: .55, z, yaw, cameraYaw: yaw,
        speed: 30, vx: Math.sin(yaw) * 30, vz: -Math.cos(yaw) * 30,
        boostCharge: 50, jetstreamId: wv.jetstreamId, _prev: {} });
      const inp = input(1, 0);
      for (let i = 0; i < 60; i++) TP.stepTraversalPhysics(tr, inp, D, mods, 1.2);
      return tr;
    };
    const fwd = run(Math.atan2(wv.jx, -wv.jz));
    const rev = run(Math.atan2(-wv.jx, wv.jz));
    check('P3 tailwind slipstream adds speed and boost recharge',
      fwd.windState === 'slipstream' && fwd.speed > 40 && fwd.boostCharge > 80,
      `${fwd.windState} speed=${fwd.speed.toFixed(1)} boost=${fwd.boostCharge.toFixed(1)}`);
    check('P3 headwind pushes back skiff',
      rev.windState === 'headwind' && rev.speed < 30,
      `${rev.windState} speed=${rev.speed.toFixed(1)}`);
  }
  // Directional routing: East Arc forward only, Summit Spine reverse rejected.
  {
    const arc = W.JETSTREAM_ROUTES[0].points;
    const e0 = { x: arc[0][0], z: arc[0][1] };
    const e1 = { x: arc.at(-1)[0], z: arc.at(-1)[1] };
    const ef = EX.computeRouteComparison(e0, e1);
    const er = EX.computeRouteComparison(e1, e0);
    const n0 = { x: 15, z: -55 }, n1 = { x: -30, z: -960 };
    const nf = EX.computeRouteComparison(n0, n1);
    const nr = EX.computeRouteComparison(n1, n0);
    check('P3 routing uses flowing jetstream forward, rejects reverse',
      ef.jetstream.usesJetstream === true && er.jetstream.usesJetstream === false &&
      nf.jetstream.usesJetstream === true && nr.jetstream.usesJetstream === false,
      `east=${ef.jetstream.usesJetstream}/${er.jetstream.usesJetstream} ` +
      `spine=${nf.jetstream.usesJetstream}/${nr.jetstream.usesJetstream}`);
  }
  // Interactive Heliostat alignment: start offset, turn, hold lock, +120, event.
  {
    const exp = EX.createExpeditionState(), p = prog();
    const site = W.getMonumentSite('colossus');
    const tr = { x: site.x, y: site.y, z: site.z, mode: 'foot', yaw: 0 };
    const start = EX.interactWithWorld(exp, tr, p);
    const a = exp.aligning;
    check('P3 alignment starts offset ~0.52 rad',
      start.handled && !!a && Math.abs(Math.abs(a.offsetRad) - .52) < 1e-6,
      a ? String(a.offsetRad) : 'null');
    let ev = null, n = 0;
    while (exp.aligning && n++ < 240) {
      const right = Math.abs(exp.aligning.offsetRad) < .1 ? 0 :
        exp.aligning.offsetRad > 0 ? 1 : -1;
      const r = EX.stepExpedition(exp, tr, input(0, right), D, p, null);
      const e = (r.events || []).find(x => x.type === 'monumentLocked');
      if (e) ev = e;
    }
    check('P3 alignment hold locks at ±0.12 rad, +120, emits event',
      exp.alignedMonuments.has('colossus') && p.sunShards === 160 &&
      ev && ev.monumentId === 'colossus' && exp.aligning === null,
      `n=${n} shards=${p.sunShards} ev=${ev && ev.type}`);
    const e2 = EX.createExpeditionState();
    EX.interactWithWorld(e2, tr, prog());
    EX.stepExpedition(e2, tr, input(0, 0, new Set(['Escape'])), D, prog(), null);
    check('P3 alignment cancels on Escape', e2.aligning === null &&
      !e2.alignedMonuments.has('colossus'));
    const e3 = EX.createExpeditionState();
    EX.interactWithWorld(e3, tr, prog());
    e3.aligning.offsetRad = .08;
    const r3 = EX.stepAlignment(e3, input(0, 0, new Set(), true), D, prog());
    check('P3 [E] locks at >=88% and save filter drops aligning', !!r3 &&
      e3.alignedMonuments.has('colossus'), r3 ? r3.type : 'null');
    const oldLS = globalThis.localStorage, store = new Map();
    globalThis.localStorage = { setItem: (k, v) => store.set(k, v) };
    try {
      const e4 = EX.createExpeditionState();
      EX.interactWithWorld(e4, tr, prog());
      WK.saveProgress(prog(), e4);
      const saved = JSON.parse([...store.values()][0] || '[]')[1] || {};
      check('P3 saveProgress omits aligning state', !('aligning' in saved));
    } finally {
      if (oldLS === undefined) delete globalThis.localStorage;
      else globalThis.localStorage = oldLS;
    }
  }
  // Foot stamina drain/regen + glide dive/flare.
  {
    const tr = TP.createTraversalState('colossus');
    const gy = W.sampleTerrainHeight(15, -55);
    Object.assign(tr, { mode: 'foot', x: 15, y: gy, z: -55, yaw: 0,
      speed: 0, onGround: true, groundY: gy, stamina: 100, _prev: {} });
    const held = new Set(['ShiftLeft']);
    const inp = input(1, 0, held);
    for (let i = 0; i < 60; i++) TP.stepTraversalPhysics(tr, inp, D, mods, 1);
    const sprintSpeed = tr.speed, afterSprint = tr.stamina;
    held.delete('ShiftLeft');
    for (let i = 0; i < 30; i++) TP.stepTraversalPhysics(tr, input(0), D, mods, 1);
    check('P3 foot sprint drains 14/s and regen 28/s', sprintSpeed > 12 &&
      afterSprint < 89 && afterSprint > 85 && tr.stamina > afterSprint + 7,
      `speed=${sprintSpeed.toFixed(1)} sprint=${afterSprint.toFixed(1)} ` +
      `rest=${tr.stamina.toFixed(1)}`);
    const glide = fw => {
      const g = TP.createTraversalState('quillstead');
      Object.assign(g, { mode: 'glide', x: -800, y: 200, z: 800, yaw: 0,
        cameraYaw: 0, speed: 31, vy: 0, thermalLift: 0, gliding: true, _prev: {} });
      const gi = input(fw, 0);
      for (let i = 0; i < 45; i++) TP.stepTraversalPhysics(g, gi, D, mods, 1);
      return g;
    };
    const dive = glide(-1), flat = glide(0), flare = glide(1);
    check('P3 kite dive adds speed & sink, flare slows',
      dive.speed > flat.speed + 2 && dive.vy < flat.vy - 1.5 &&
      flare.speed < flat.speed - 2 && Math.abs(flare.thermalLift - flare.vy) < 1e-9,
      `dive=${dive.speed.toFixed(1)}/${dive.vy.toFixed(1)} ` +
      `flat=${flat.speed.toFixed(1)}/${flat.vy.toFixed(1)} ` +
      `flare=${flare.speed.toFixed(1)}`);
  }
  // Pier-to-ramp route and wide crane range.
  {
    const site = W.getMonumentSite('colossus');
    const tr = { x: 92, y: .55, z: 435, mode: 'skiff' };
    const base = EX.computeRouteComparison(tr, site);
    const route = EX.buildPierAwareRoute(tr, site);
    const pts = route.recommendedPoints, last = pts[pts.length - 1];
    check('P3 skiff route ends with pier ramp arc to mesa target',
      pts.length >= base.recommendedPoints.length + 6 &&
      last[0] === site.x && last[1] === site.z,
      `base=${base.recommendedPoints.length} route=${pts.length}`);
    const seaTarget = { x: -800, z: 800 };
    const sea = EX.buildPierAwareRoute(tr, seaTarget);
    const baseSea = EX.computeRouteComparison(tr, seaTarget);
    check('P3 non-mesa target keeps direct route', sea.recommendedPoints.length ===
      baseSea.recommendedPoints.length);
  }
  // 6-family audio event synthesis with minimal WebAudio stub.
  {
    const oldWin = globalThis.window, oldDoc = globalThis.document;
    const made = { osc: [], src: [], filt: [] };
    const param = () => ({ value: 0, setTargetAtTime() {},
      setValueAtTime() {}, exponentialRampToValueAtTime() {} });
    class Node { connect(d) { return d; } disconnect() {} }
    class Gain extends Node { constructor() { super(); this.gain = param(); } }
    class Osc extends Node {
      constructor() { super(); this.frequency = param(); made.osc.push(this); }
      start() {} stop() {} }
    class Buf extends Node { constructor() { super(); made.src.push(this); }
      start() {} stop() {} }
    class Filt extends Node {
      constructor() { super(); this.frequency = param(); this.Q = { value: 0 };
        made.filt.push(this); } }
    const buf = () => ({ getChannelData: () => new Float32Array(22050) });
    class Ctx {
      constructor() { this.currentTime = 0; this.state = 'running';
        this.destination = {}; }
      createGain() { return new Gain(); }
      createOscillator() { return new Osc(); }
      createBuffer() { return buf(); }
      createBufferSource() { return new Buf(); }
      createBiquadFilter() { return new Filt(); }
      resume() { return Promise.resolve(); }
    }
    globalThis.window = { AudioContext: Ctx, addEventListener() {} };
    globalThis.document = { hidden: false };
    try {
      const SS = await import('../game/src/soundscapeSynth.js?p3');
      const s = SS.createSoundscapeSynth({ gestureUnlock: false });
      const unlocked = s.unlock();
      const counts = {};
      const events = ['step', 'boost', 'glideOpen', 'kiteFlap', 'dock', 'board',
        'vane', 'bottle', 'ringPass', 'wonderCatalog', 'upgradeBuy',
        'surveyLock', 'finaleAurora', 'uiClick'];
      for (const ev of events) {
        const o = made.osc.length, b = made.src.length;
        const ok = s.playEvent(ev);
        counts[ev] = { ok, osc: made.osc.length - o, src: made.src.length - b };
      }
      const okAll = unlocked && events.every(e => counts[e].ok);
      const families = counts.step.src === 1 && counts.step.osc === 0 &&
        counts.boost.src === 1 && counts.boost.osc === 0 &&
        counts.dock.osc === 1 && counts.vane.osc === 2 &&
        counts.surveyLock.osc === 4 && counts.uiClick.osc === 1;
      s.applySettings({ masterVol: 2, muted: true });
      s.updateContinuous({ speed: 30, y: 80, inJetstream: true }, 'gale', false);
      check('P3 audio unlocks and covers 6 acoustic families',
        okAll && families, JSON.stringify(counts));
    } finally {
      if (oldWin === undefined) delete globalThis.window;
      else globalThis.window = oldWin;
      if (oldDoc === undefined) delete globalThis.document;
      else globalThis.document = oldDoc;
    }
  }
  // Static integration checks for three.js visual hooks + main wiring.
  const lm = texts.get('src/landmarkMonuments.js') || '';
  const fx = texts.get('src/foliageAndWindFx.js') || '';
  const mn = texts.get('src/main.js') || '';
  check('P3 sighting mirror hook exported with 160u sighting ray',
    /export function setAligningMirror/.test(lm) && lm.includes('160'));
  check('P3 ambient 3 skiffs and 10 instanced cranes wired',
    /JETSTREAM_ROUTES/.test(fx) && /InstancedMesh/.test(fx) &&
    /\b10\b/.test(fx));
  check('P3 main wires alignment mirror, pier route, locked event',
    mn.includes('setAligningMirror') && mn.includes('buildPierAwareRoute') &&
    mn.includes('monumentLocked') && mn.includes('consumeOrbit'));
}
