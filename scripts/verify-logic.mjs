// Extra Phase 0 verification checks: drag orbit, contrast, route, pier, collectible.
export async function runExtraChecks({ texts, PHASE, check }) {
  const imp = name => import('../game/src/' + name);
  const W = await imp('worldTopology.js');
  const EX = await imp('expeditionTasks.js');
  const WK = await imp('workshopAndCodex.js');
  const IC = await imp('inputController.js');
  const TP = await imp('traversalPhysics.js');

  function expectedBug(name, ok, fixedPhase, detail = '') {
    if (PHASE < fixedPhase) {
      const tag = ok ? 'UNEXPECTED-PASS' : 'KNOWN-BUG';
      console.log(`${tag} ${name}${detail ? ' — ' + detail : ''}`);
    } else check(name, ok, detail);
  }
  function makeInput() {
    return { axes: { forward: 0, right: 0 }, isDown: () => false,
      consumeAction: () => false };
  }
  function progress() {
    const p = WK.createProgressionState();
    p.upgrades = { skiff: 0, kite: 0, instruments: 0 };
    return p;
  }

  // C-1: pointer drag must update orbit yaw/pitch.
  const listeners = new Map();
  const win = { addEventListener: (t, f) => listeners.set('w:' + t, f) };
  const doc = { addEventListener: (t, f) => listeners.set('d:' + t, f),
    defaultView: win, hidden: false, activeElement: null };
  const canvas = { ownerDocument: doc,
    addEventListener: (t, f) => listeners.set('c:' + t, f) };
  const input = IC.createInputController(canvas);
  listeners.get('c:pointerdown')({ button: 0, clientX: 100, clientY: 100,
    pointerId: 1, preventDefault() {} });
  listeners.get('w:pointermove')({ clientX: 400, clientY: 220, pointerId: 1 });
  const drag = input.consumeOrbit(1 / 60);
  expectedBug('C-1 mouse drag orbit yaw>0.9 pitch<-0.25',
    drag.yaw > 0.9 && drag.pitch < -0.25, 2, JSON.stringify(drag));

  // C-5: a nearby pier prompt must not replace the active Field Objective.
  {
    const exp = EX.createExpeditionState();
    const pier = W.MESA_REGIONS[0].pier;
    const tr = { x: pier.x, y: pier.y, z: pier.z, mode: 'skiff', yaw: 0 };
    EX.stepExpedition(exp, tr, makeInput(), 1 / 60, progress(), null);
    const s = EX.getActiveObjectiveSummary(exp, tr);
    expectedBug('C-5 near-pier preserves Field Objective',
      s.kind !== 'pier' && s.target != null, 2,
      `kind=${s.kind} target=${s.target == null ? 'null' : 'set'}`);
  }

  // Collectible interaction: both families update state and pay shards.
  {
    const items = [W.WEATHER_VANES[0], W.WIND_BOTTLES[0]];
    let ok = true;
    let detail = '';
    for (const v of items) {
      const exp = EX.createExpeditionState();
      const p = progress();
      const tr = { x: v.x, y: v.y, z: v.z, mode: 'foot', yaw: 0 };
      const r = EX.interactWithWorld(exp, tr, p);
      const got = exp.collectedVanes.has(v.id) || exp.collectedBottles.has(v.id);
      if (!r.handled || !got || p.sunShards <= 40) {
        ok = false;
        detail = `${v.id} handled=${r.handled} got=${got}`;
        break;
      }
    }
    check('collectibles collect and pay Sun-Shards', ok, detail);
  }

  // C-8: reverse traversal of Summit Spine must not be recommended.
  {
    const up = EX.computeRouteComparison({ x: -30, z: -960 }, { x: 15, z: -55 });
    expectedBug('C-8 reverse Summit Spine not recommended',
      up.jetstream.usesJetstream === false, 3,
      `uses=${up.jetstream.usesJetstream} save=${up.jetstream.timeSavedSec}`);
  }

  // WCAG AA contrast for known HUD/folio text pairs (C-14 fixed from Phase 2).
  function lum(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    const x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  const css = texts.get('styles.css') || '';
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map(m => ({ sel: m[1], body: m[2] }));
  const bodyMatch = re => rules.filter(r => re.test(r.sel))
    .map(r => r.body).join(';');
  function hexIn(body, prop) {
    const re = new RegExp('(?:^|[;{\\s])' + prop +
      '\\s*:\\s*[^;}]*?(#[0-9a-fA-F]{6})', 'g');
    let v = null;
    for (const m of body.matchAll(re)) v = m[1];
    return v;
  }
  const folio = bodyMatch(/\.folio-shards\b/);
  const caption = bodyMatch(/#minimap-caption\b/);
  const footRe = /#hud-mode\[data-mode=["']?foot["']?\]/;
  const glideRe = /#hud-mode\[data-mode=["']?glide["']?\]/;
  const foot = bodyMatch(footRe);
  const glide = bodyMatch(glideRe);
  const pairs = [
    ['folio-shards', hexIn(folio, 'color') || '#f5d28a', '#e7d6b4'],
    ['minimap-caption', '#faf4e8', hexIn(caption, 'background')],
    ['hud-mode-foot', hexIn(foot, 'color') || '#fff8ea',
      hexIn(foot, 'background') || '#2f7e8a'],
    ['hud-mode-glide', hexIn(glide, 'color') || '#fff8ea',
      hexIn(glide, 'background') || '#c84630'],
  ];
  for (const [name, fg, bg] of pairs) {
    const ratio = bg ? contrast(fg, bg) : 0;
    if (PHASE < 2) {
      console.log(`INFO contrast ${name}: ${fg} on ${bg || 'none'} = ` +
        `${ratio.toFixed(2)}:1`);
    } else {
      check(`WCAG AA ${name} >= 4.5:1`, ratio >= 4.5,
        `${fg} on ${bg || 'none'} = ${ratio.toFixed(2)}:1`);
    }
  }

  // C-10: dynamic skiff turn scaling and high-speed carve trim.
  {
    const mods = WK.getTraversalModifiers(progress());
    const drive = (speed, right) => {
      const tr = TP.createTraversalState('quillstead');
      Object.assign(tr, { mode: 'skiff', x: -800, y: .55, z: 800,
        yaw: 0, cameraYaw: 0, speed, vx: 0, vz: speed });
      tr._prev = {};
      const input = makeInput();
      input.axes = { forward: 1, right };
      for (let i = 0; i < 10; i++)
        TP.stepTraversalPhysics(tr, input, 1 / 60, mods, 1);
      return tr;
    };
    const slow = drive(30, 1), fast = drive(68, 1);
    const straight = drive(60, 0), carving = drive(60, 1);
    const scale = fast.yaw / slow.yaw;
    check('C-10 dynamic skiff turn scales with speed', scale > 1.15,
      `ratio=${scale.toFixed(2)}`);
    check('C-10 high-speed carve trims speed',
      carving.speed < straight.speed - .5,
      `straight=${straight.speed.toFixed(2)} carve=${carving.speed.toFixed(2)}`);
  }

  // C-16: Crownspire Altar always detects, counts locked Heliostats, wakes at 6/6.
  {
    const ids = ['blossom', 'bellstone', 'colossus', 'saltglass', 'canopy', 'aqueduct'];
    const tr = { x: -30, y: 122, z: -960, mode: 'skiff', yaw: 0 };
    const altar = n => {
      const exp = EX.createExpeditionState();
      for (const id of ids.slice(0, n)) exp.alignedMonuments.add(id);
      const p = progress();
      EX.stepExpedition(exp, tr, makeInput(), 1 / 60, p, null);
      return { prompt: exp.promptText, res: EX.interactWithWorld(exp, tr, p), exp };
    };
    const a0 = altar(0), a2 = altar(2), a6 = altar(6);
    check('C-16 Altar locked prompt counts remaining Heliostats',
      a0.prompt.includes('(0/6 Heliostats)') && a0.res.locked === true &&
      /Align 6 more/.test(a0.res.message) && a2.prompt.includes('(2/6 Heliostats)') &&
      /Align 4 more/.test(a2.res.message),
      `${a0.prompt} | ${a0.res.message}`);
    check('C-16 6/6 Altar wakes Crownspire Aurora',
      a6.prompt === '[E] Wake Altar' && a6.exp.finaleActive === true &&
      a6.res.event === 'finaleAurora', `${a6.prompt} | ${a6.res.event}`);
  }

  // P3 gameplay, wind, alignment, kite, route and audio checks.
  if (PHASE >= 3) {
    const P3 = await import('./verify-phase3.mjs');
    await P3.runPhase3Checks({ texts, check });
  }

  // S-1: all 10 pier aprons meet terrain flat at y=2.2 after widening ramp transition.
  {
    let ok = true, bad = '';
    for (const m of W.MESA_REGIONS) {
      const p0 = m.pier;
      for (const [dx, dz] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [3, 4]]) {
        const h = W.sampleTerrainHeight(p0.x + dx, p0.z + dz);
        if (Math.abs(h - 2.2) > .05 || W.isOnRampRoad(p0.x, p0.z) < .5) {
          ok = false; bad = `${m.id} h=${h}`; break;
        }
      }
      if (!ok) break;
    }
    check('S-1 10 Sky-Pier aprons meet terrain at y=2.2', ok, bad);
  }

  // S-2: midpoint terrain pull-in keeps camera crane clear of cliff walls.
  {
    const CR = await imp('cameraHorizonRig.js');
    const EYE = { foot: 1.35, skiff: 2.8 };
    let checked = 0, worstMid = 99, worstCam = 99;
    for (const m of W.MESA_REGIONS.slice(0, 4)) {
      for (const ang of [0, 1.9, 4.4]) {
        const x = m.x + Math.cos(ang) * m.rx * 1.01;
        const z = m.z + Math.sin(ang) * m.rz * 1.01;
        const y = W.sampleTerrainHeight(x, z);
        if (y < 2.5) continue;
        for (const mode of ['foot', 'skiff']) {
          for (const yaw of [0, 2.4]) {
            const cam = { position: { x: 0, y: 0, z: 0,
              set(a, b, c) { this.x = a; this.y = b; this.z = c; } },
              lookAt() {}, updateProjectionMatrix() {}, fov: 54 };
            const rig = CR.createCameraHorizonRig(cam);
            const tr = { mode, x, y, z, yaw };
            const input = { consumeOrbit: () => ({ yaw: 0, pitch: 0 }),
              consumeZoom: () => 0 };
            const opts = { baseFov: 54, sensitivity: 1, reducedMotion: true };
            for (let i = 0; i < 25; i++)
              CR.updateCameraHorizonRig(rig, tr, input, 1 / 60, opts);
            const camClear = cam.position.y -
              (W.sampleTerrainHeight(cam.position.x, cam.position.z) + 3.5);
            const mx = (x + cam.position.x) / 2, mz = (z + cam.position.z) / 2;
            const midClear = (cam.position.y + y + EYE[mode]) / 2 -
              W.sampleTerrainHeight(mx, mz);
            worstCam = Math.min(worstCam, camClear);
            worstMid = Math.min(worstMid, midClear);
            checked++;
          }
        }
      }
    }
    check('S-2 camera keeps endpoint and midpoint terrain clearance',
      checked > 0 && worstCam >= -.02 && worstMid >= .48,
      `n=${checked} cam=${worstCam.toFixed(2)} mid=${worstMid.toFixed(2)}`);
  }

  // S-4: corrupted save loads with guarded defaults, never throws.
  {
    const oldLS = globalThis.localStorage;
    const store = new Map();
    globalThis.localStorage = {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k)
    };
    try {
      store.set('solstrata_save_v1',
        '[{"sunShards":null,"upgrades":null,"settings":null},' +
        '{"alignedMonuments":null,"commissions":null}]');
      const p = WK.createProgressionState(), exp = EX.createExpeditionState();
      const loaded = WK.loadProgress(p, exp);
      const ok = loaded === true && p.sunShards === 40 &&
        p.upgrades.skiff === 0 && p.upgrades.kite === 0 &&
        p.upgrades.instruments === 0 && Object.keys(exp.commissions).length === 4 &&
        exp.alignedMonuments instanceof Set;
      check('S-4 corrupted save loads safe defaults', ok,
        `loaded=${loaded} shards=${p.sunShards} upgrades=${JSON.stringify(p.upgrades)}`);
    } finally {
      if (oldLS === undefined) delete globalThis.localStorage;
      else globalThis.localStorage = oldLS;
    }
  }
}
