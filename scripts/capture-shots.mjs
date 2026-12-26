#!/usr/bin/env node
// Dev-only capture harness for the four genuine SOLSTRATA screenshots. It serves game/ via
// serve.ts, drives a headless 1280x800 Chromium through the game's own __solstrataApp handle,
// and writes untouched Page.captureScreenshot JPEGs into screenshots/. It never ships in game/.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { createServer } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS_DIR = join(ROOT, 'screenshots');
const CHROME = process.env.CHROME_PATH || '/home/ubuntu/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome';
const NODE = process.execPath;
const W = 1280, H = 800, MAX_BYTES = 245000, QUALITIES = [ 88, 85, 82, 78, 74 ];
const sleep = ms => new Promise(r => setTimeout(r, ms));

const freePort = () => new Promise((res, rej) => {
  const s = createServer();
  s.once('error', rej);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); });
});

class CDP {
  constructor(url) { this.url = url; this.id = 0; this.pending = new Map(); this.listeners = []; }
  async open() {
    this.ws = new WebSocket(this.url);
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', () => rej(new Error('CDP websocket error')), { once: true });
    });
    this.ws.addEventListener('message', ev => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString('utf8'));
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) {
          this.pending.delete(msg.id);
          if (msg.error) p.reject(new Error('CDP ' + msg.error.message + ' ' + (msg.error.data || '')));
          else p.resolve(msg.result);
        }
      } else if (msg.method) for (const fn of this.listeners) fn(msg);
    });
    this.ws.addEventListener('close', () => {
      for (const p of this.pending.values()) p.reject(new Error('CDP closed'));
      this.pending.clear();
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }
  on(fn) { this.listeners.push(fn); }
  close() { try { this.ws.close(); } catch {} }
}

function jpegInfo(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    if (len < 2) break;
    i += 2 + len;
  }
  return null;
}

const ALL_PIERS = [ 'quillstead', 'blossom', 'bellstone', 'colossus', 'saltglass',
  'rookery', 'canopy', 'aqueduct_w', 'aqueduct_e', 'crownspire' ];

const COMMON = `
const app = window.__solstrataApp;
const $ = id => document.getElementById(id);
const allPiers = ${JSON.stringify(ALL_PIERS)};
const setOf = (v, arr) => { v.clear(); for (const x of arr) v.add(x); };
const txt = id => { const e = $(id); return e ? e.textContent : null; };
const rect = id => { const r = $(id).getBoundingClientRect();
  return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10); };
const r3 = v => Array.from(v, n => Math.round(n * 100) / 100);
function resetScene({ aligned, shards, upgrades }) {
  setOf(app.exp.alignedMonuments, aligned);
  setOf(app.prog.discoveredPiers, allPiers);
  setOf(app.prog.ownedLiveries, ["dawn"]);
  app.prog.activeLivery = "dawn";
  app.prog.sunShards = shards;
  app.prog.upgrades = { skiff: 0, kite: 0, instruments: 0, ...upgrades };
  app.prog.trialBests = {};
  Object.assign(app.prog.settings, { baseFov: 54, sensitivity: 1, masterVol: .75,
    ambienceVol: .7, sfxVol: .85, muted: false, minimapRotate: false,
    highDensity: true, reducedMotion: false });
  for (const id of ["vela", "orin", "taro", "maren"]) app.exp.commissions[id] = "available";
  app.exp.dialogue = null;
  app.exp.aligning = null;
  app.exp.activeTrial = null;
  app.exp.completedTrials = {};
  app.exp.medals = {};
  app.exp.customWaypoint = null;
  app.exp.nearInteractable = null;
  app.exp.promptText = "";
  app.exp.finaleUnlocked = false;
  app.exp.finaleActive = false;
  app.exp.spyglassAim = null;
  app.exp.events.length = 0;
  app.exp.elapsed = 0;
  app.exp.collectedVanes.clear();
  app.exp.collectedBottles.clear();
  app.exp.catalogedWonders.clear();
  app.atlas.pin = null; app.atlas.sel = null; app.atlas.cmp = null; app.atlas.fast = null;
  app.atlas.layers = { jetstreams: true, thermals: true, beams: true, collectibles: true, trials: true };
}
const TRAV_BASE = { mode: "skiff", x: 92, y: .55, z: 435, yaw: -.18, pitch: 0, roll: 0,
  speed: 0, vx: 0, vz: 0, vy: 0, verticalSpeed: 0, windSpeed: 0, windBonus: 0,
  windState: "calm", stamina: 100, thermalLift: 0, boostCharge: 100, boostActive: false,
  inJetstream: false, jetstreamId: null, inThermal: false, thermalId: null,
  docked: false, gliding: false, onGround: false, nearPier: null,
  activePierId: "quillstead", pierId: "quillstead", cameraYaw: -.18, groundY: .55,
  airTime: 0, coyoteTimer: 0, flapCooldown: 0 };
function resetTraversal(extra) {
  const state = { ...TRAV_BASE, ...extra };
  if (extra.cameraYaw === undefined) state.cameraYaw = state.yaw;
  if (extra.groundY === undefined) state.groundY = state.y;
  Object.assign(app.tr, state);
  Object.assign(app.tr.events || (app.tr.events = {}), { dock: false, board: false,
    jump: false, glideOpen: false, kiteFlap: false, boost: false, splashCatch: false,
    step: false, land: false, whistle: false, fastSail: false });
}
function hudRead() {
  const m = $("hud-mode"), v2 = $("hud-stat2-val"), task = $("hud-task");
  return {
    taskKind: task.dataset.kind, taskKicker: txt("task-kicker"),
    taskTitle: txt("task-title"), taskDetail: txt("task-detail"),
    taskProgress: txt("task-progress"),
    shards: txt("hud-shards"), compass: txt("compass-heading"), caption: txt("minimap-caption"),
    mode: txt("hud-mode"), modeState: m.dataset.mode, speed: txt("hud-speed"),
    stat1Label: txt("hud-stat1-label"), altHidden: $("hud-alt").hidden, alt: txt("hud-alt-val"),
    stat2Label: txt("hud-stat2-label"), stat2: txt("hud-stat2-val"), stat2State: v2.dataset.state,
    meterLabel: txt("hud-meter-label"), boost: txt("hud-boost-label"),
    promptHidden: $("hud-prompt").hidden, dialogueHidden: $("dialogue-panel").hidden,
    toastShown: $("hud-toast").classList.contains("show"), toastTitle: txt("toast-title"),
    hudHidden: $("hud-root").hidden, titleHidden: $("title-overlay").hidden,
    cancelTrialHidden: $("btn-cancel-trial").hidden, folioHidden: $("folio-overlay").hidden
  };
}
`;

const SHOTS = [
  {
    file: '1-horizon-voyage.jpg',
    name: 'horizon',
    setup: `(() => {
      ${COMMON}
      app.setTimeWeather("morning", "clear");
      app.startPlay();
      resetScene({ aligned: ["blossom", "bellstone"], shards: 180,
        upgrades: { skiff: 1, kite: 1, instruments: 2 } });
      app.exp.customWaypoint = { x: 15, z: -55, label: "Titan's Sundial",
        monumentId: "colossus", mesaId: "colossus" };
      const yaw = 0.28, speed = 46;
      resetTraversal({ mode: "skiff", x: -292, y: 0.55, z: 114, yaw,
        pitch: 0, roll: 0, speed, vx: Math.sin(yaw) * speed, vz: -Math.cos(yaw) * speed,
        boostCharge: 82, inJetstream: true, jetstreamId: "js_west_arc",
        windState: "slipstream", windSpeed: 26, windBonus: 24, docked: false,
        gliding: false, onGround: false, nearPier: null });
      app.syncWorld();
      for (let i = 0; i < 45; i++) app.stepVisuals(0.032);
      const manta = app.fx.ma[0];
      manta.d[0] = -165; manta.d[1] = 52; manta.d[2] = -35;
      manta.g.scale.setScalar(1.7);
      const skiff = app.fx.skiffs[1];
      let bestU = 0, bestD = 1e9, nowU = 0, nowD = 1e9;
      const sp = skiff.g.position;
      for (let i = 0; i <= 4000; i++) {
        const u = i / 4000, p = skiff.c.getPointAt(u);
        const d = Math.hypot(p.x + 245, p.z + 75);
        if (d < bestD) { bestD = d; bestU = u; }
        const dn = Math.hypot(p.x - sp.x, p.z - sp.z);
        if (dn < nowD) { nowD = dn; nowU = u; }
      }
      skiff.o = ((skiff.o + bestU - nowU) % 1 + 1) % 1;
      app.stepVisuals(0);
      app.snapCamera({ x: -306, y: 12.8, z: 148 }, { x: -48, y: 26, z: -340 }, 52);
      app.setTimeWeather("morning", "clear");
      app.render();
      return {
        viewport: [innerWidth, innerHeight, devicePixelRatio],
        hud: hudRead(),
        rects: { task: rect("hud-task"), compass: rect("hud-compass"),
          minimap: rect("hud-minimap"), bottom: rect("hud-bottom-bar") },
        camera: { pos: r3(app.camera.position), fov: app.camera.fov },
        tr: { x: app.tr.x, y: app.tr.y, z: app.tr.z, yaw: app.tr.yaw,
          speed: app.tr.speed, boost: app.tr.boostCharge, windState: app.tr.windState,
          windSpeed: app.tr.windSpeed, windBonus: app.tr.windBonus,
          inJetstream: app.tr.inJetstream, jetstreamId: app.tr.jetstreamId },
        manta: r3(manta.g.position), mantaScale: manta.g.scale.x,
        tradeSkiff: r3(skiff.g.position), wakeVisible: app.fx.wk.m.visible,
        ribbon: { visible: app.fx.ri.m.visible, points: app.fx.ri.g.drawRange.count / 6 },
        beacon: app.landmarks.beacon.group.visible,
        skiffPos: r3(app.skiff.group.position),
        explorerPos: r3(app.explorer.group.position),
        titleHidden: $("title-overlay").hidden
      };
    })()`
  },
  {
    file: '2-world-atlas-route.jpg',
    name: 'atlas',
    setup: `(() => {
      ${COMMON}
      app.setTimeWeather("morning", "clear");
      app.startPlay();
      resetScene({ aligned: ["blossom", "bellstone"], shards: 180,
        upgrades: { skiff: 1, kite: 1, instruments: 2 } });
      resetTraversal({ mode: "skiff", x: -450, y: 0.55, z: -600, yaw: 2.45,
        speed: 0, vx: 0, vz: 0, windSpeed: 10 });
      const pin = { x: 15, z: -55, label: "Sleeping Colossus",
        monumentId: "colossus", mesaId: "colossus" };
      app.exp.customWaypoint = { ...pin };
      app.atlas.pin = { ...pin };
      app.atlas.sel = "colossus";
      app.atlas.cmp = null;
      app.syncWorld();
      app.stepVisuals(0.016);
      app.snapCamera({ x: -461, y: 8.5, z: -613 }, { x: -444, y: 4.5, z: -592 }, 54);
      app.setTimeWeather("morning", "clear");
      app.openFolio("atlas");
      app.render();
      return {
        viewport: [innerWidth, innerHeight, devicePixelRatio],
        hud: hudRead(),
        atlasOpen: app.atlas.isOpen, activeTab: app.atlas.activeTab,
        shell: rect("folio-shell"), canvas: rect("atlas-canvas"),
        canvasDom: [$("atlas-canvas").width, $("atlas-canvas").height],
        sidebar: rect("atlas-sidebar"),
        camera: { pos: r3(app.camera.position), fov: app.camera.fov },
        shardsText: $("folio-shards").textContent,
        shardsColor: getComputedStyle($("folio-shards")).color,
        shardsParentColor: getComputedStyle(document.querySelector(".folio-shards")).color,
        waypoint: txt("waypoint-readout"),
        route: $("route-compare").innerText,
        svBg: getComputedStyle(document.querySelector("#route-compare .sv")).backgroundColor,
        savedPill: app.atlas.cmp?._tag ? "-" + app.atlas.cmp._tag[2] + "s" : null,
        fastSail: txt("btn-fastsail"), fastSailDisabled: $("btn-fastsail").disabled,
        fastSailNote: txt("fastsail-note"),
        layers: [...document.querySelectorAll("#atlas-layers input")].map(x => [x.id, x.checked]),
        selected: [...document.querySelectorAll("#monument-list button")]
          .filter(x => x.getAttribute("aria-pressed") === "true").map(x => x.innerText),
        cmp: app.atlas.cmp ? { directM: app.atlas.cmp.direct.distMeters,
          directS: app.atlas.cmp.direct.estSeconds,
          jetM: app.atlas.cmp.jetstream.distMeters,
          jetS: app.atlas.cmp.jetstream.estSeconds,
          uses: app.atlas.cmp.jetstream.usesJetstream,
          saved: app.atlas.cmp.jetstream.timeSavedSec,
          stream: app.atlas.cmp.jetstream.streamName } : null,
        trialButtons: [...document.querySelectorAll("#trial-list button")].map(x => x.innerText),
        hudRootHidden: $("hud-root").hidden
      };
    })()`
  },
  {
    file: '3-onfoot-landmark-task.jpg',
    name: 'onfoot',
    setup: `(() => {
      ${COMMON}
      app.setTimeWeather("noon", "clear");
      app.startPlay();
      resetScene({ aligned: ["blossom", "bellstone"], shards: 180,
        upgrades: { skiff: 1, kite: 1, instruments: 2 } });
      app.exp.commissions.orin = "active";
      app.exp.aligning = { monumentId: "colossus", name: "Titan's Sundial",
        offsetRad: 0.14, holdSec: 0.1, pct: 88 };
      resetTraversal({ mode: "foot", x: 10, y: 68, z: -47, yaw: -0.35,
        speed: 0, vx: 0, vz: 0, vy: 0, verticalSpeed: 0, windSpeed: 9,
        stamina: 100, onGround: true, groundY: 68, gliding: false, docked: false });
      app.syncWorld();
      app.snapCamera({ x: -4, y: 72.8, z: -26 }, { x: 22, y: 83, z: -95 }, 55);
      app.stepVisuals(0.016);
      app.setTimeWeather("noon", "clear");
      app.render();
      return {
        viewport: [innerWidth, innerHeight, devicePixelRatio],
        hud: hudRead(),
        rects: { task: rect("hud-task"), compass: rect("hud-compass"),
          minimap: rect("hud-minimap"), dialogue: rect("dialogue-panel"),
          bottom: rect("hud-bottom-bar") },
        dialogue: { hidden: $("dialogue-panel").hidden,
          speaker: txt("dialogue-speaker"), role: txt("dialogue-role"),
          text: txt("dialogue-text"), align: txt("dialogue-alignment-value"),
          action: txt("dialogue-action-label"),
          actionText: $("btn-dialogue-action").innerText,
          alignHidden: $("dialogue-alignment").hidden,
          fill: $("dialogue-alignment-fill").style.width },
        camera: { pos: r3(app.camera.position), fov: app.camera.fov },
        tr: { mode: app.tr.mode, x: app.tr.x, y: app.tr.y, z: app.tr.z,
          yaw: app.tr.yaw, speed: app.tr.speed, stamina: app.tr.stamina,
          onGround: app.tr.onGround, windSpeed: app.tr.windSpeed },
        aligning: app.exp.aligning,
        mirror: app.landmarks.al,
        rayVisible: app.landmarks.mo.colossus.ry.visible,
        explorerPos: r3(app.explorer.group.position),
        skiffPos: r3(app.skiff.group.position),
        skiffVisible: app.skiff.group.visible,
        titleHidden: $("title-overlay").hidden
      };
    })()`
  },
  {
    file: '4-thermal-glide-twilight.jpg',
    name: 'glide',
    setup: `(() => {
      ${COMMON}
      app.setTimeWeather("twilight", "petals");
      app.startPlay();
      resetScene({ aligned: ["blossom", "bellstone", "colossus", "saltglass", "canopy"],
        shards: 260, upgrades: { skiff: 2, kite: 2, instruments: 2 } });
      const yaw = -0.52, speed = 34;
      resetTraversal({ mode: "glide", x: 491, y: 147, z: -419, yaw,
        pitch: 0.14, roll: -0.18, speed, vx: Math.sin(yaw) * speed,
        vz: -Math.cos(yaw) * speed, vy: 12.4, verticalSpeed: 12.4,
        thermalLift: 12.4, inThermal: true, thermalId: "th7", flapCooldown: 0,
        gliding: true, onGround: false, windSpeed: 36, boostCharge: 64 });
      app.syncWorld();
      app.snapCamera({ x: 506, y: 149, z: -392 }, { x: 280, y: 118, z: -720 }, 54);
      app.stepVisuals(0.016);
      app.setTimeWeather("twilight", "petals");
      app.render();
      return {
        viewport: [innerWidth, innerHeight, devicePixelRatio],
        hud: hudRead(),
        rects: { task: rect("hud-task"), compass: rect("hud-compass"),
          minimap: rect("hud-minimap"), bottom: rect("hud-bottom-bar") },
        camera: { pos: r3(app.camera.position), fov: app.camera.fov },
        tr: { mode: app.tr.mode, x: app.tr.x, y: app.tr.y, z: app.tr.z,
          yaw: app.tr.yaw, pitch: app.tr.pitch, roll: app.tr.roll,
          speed: app.tr.speed, vy: app.tr.vy, thermalLift: app.tr.thermalLift,
          inThermal: app.tr.inThermal, thermalId: app.tr.thermalId,
          flapCooldown: app.tr.flapCooldown, windSpeed: app.tr.windSpeed },
        explorerPos: r3(app.explorer.group.position),
        kiteVisible: app.explorer.kiteGroup.visible,
        kiteScale: r3(app.explorer.kiteGroup.scale),
        kiteRot: r3(app.explorer.kiteGroup.rotation.toArray().slice(0, 3)),
        skiffVisible: app.skiff.group.visible,
        toastShown: hudRead().toastShown,
        promptHidden: $("hud-prompt").hidden,
        titleHidden: $("title-overlay").hidden
      };
    })()`
  }
];

async function attachPage(cdp, contextId, gamePort) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank', browserContextId: contextId });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const events = { consoleErrors: [], pageErrors: [], logErrors: [], requests: [],
    failures: [], responses: [], external: [] };
  const localPrefixes = [ `http://127.0.0.1:${gamePort}/`, `http://localhost:${gamePort}/` ];
  cdp.on(msg => {
    if (msg.sessionId !== sessionId) return;
    const p = msg.params || {};
    if (msg.method === 'Runtime.consoleAPICalled' && p.type === 'error') {
      events.consoleErrors.push(p.args.map(a => a.value ?? a.description ?? a.type).join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      const d = p.exceptionDetails || {};
      events.pageErrors.push((d.exception && (d.exception.description || d.exception.value)) || d.text || 'exception');
    } else if (msg.method === 'Log.entryAdded' && p.entry && p.entry.level === 'error') {
      events.logErrors.push(p.entry.text + ' ' + (p.entry.url || ''));
    } else if (msg.method === 'Network.requestWillBeSent') {
      const url = p.request.url;
      events.requests.push(url);
      if (!(localPrefixes.some(pre => url.startsWith(pre)) || url.startsWith('data:') || url === 'about:blank')) {
        events.external.push(url);
      }
    } else if (msg.method === 'Network.loadingFailed') {
      events.failures.push((p.errorText || 'failed') + ' ' + (p.requestId || ''));
    } else if (msg.method === 'Network.responseReceived') {
      if (p.response && p.response.status >= 400) events.responses.push(p.response.status + ' ' + p.response.url);
    }
  });
  const S = (method, params) => cdp.send(method, params, sessionId);
  return Promise.all([
    S('Page.enable'), S('Runtime.enable'), S('Log.enable'), S('Network.enable'),
    S('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1,
      mobile: false, screenWidth: W, screenHeight: H }),
    S('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.__nativeRAF = raf;
      window.requestAnimationFrame = function () { return 0; };
      window.__waitPaint = () => new Promise(r => raf(() => raf(r)));
    })();` })
  ]).then(() => ({ targetId, sessionId, events, S }));
}

function errorCount(events) {
  return events.consoleErrors.length + events.pageErrors.length + events.logErrors.length +
    events.failures.length + events.responses.length + events.external.length;
}
function throwIfErrors(events, when) {
  if (errorCount(events) > 0) {
    throw new Error('runtime/network errors during ' + when + ': ' + JSON.stringify({
      consoleErrors: events.consoleErrors, pageErrors: events.pageErrors,
      logErrors: events.logErrors, failures: events.failures,
      httpErrors: events.responses, external: events.external
    }, null, 2));
  }
}

async function main() {
  mkdirSync(SHOTS_DIR, { recursive: true });
  const gamePort = await freePort();
  const debugPort = await freePort();
  const profileDir = mkdtempSync(join(tmpdir(), 'solstrata-capture-'));
  const server = spawn(NODE, [ 'serve.ts', '--port', String(gamePort) ], { cwd: ROOT, stdio: [ 'ignore', 'pipe', 'pipe' ] });
  let serverLog = '';
  server.stdout.on('data', d => { serverLog += d; });
  server.stderr.on('data', d => { serverLog += d; });
  const waitServer = Date.now();
  while (!serverLog.includes(`game/ is on http://localhost:${gamePort}`)) {
    if (Date.now() - waitServer > 15000) throw new Error('serve.ts did not start: ' + serverLog);
    await sleep(80);
  }

  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--mute-audio',
    '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--autoplay-policy=no-user-gesture-required', '--force-device-scale-factor=1', '--window-size=1280,800',
    `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profileDir}`, 'about:blank'
  ], { stdio: [ 'ignore', 'ignore', 'pipe' ] });
  let chromeErr = '';
  chrome.stderr.on('data', d => { chromeErr += d; });

  let cdp;
  const results = [];
  try {
    let version;
    const waitChrome = Date.now();
    for (;;) {
      try {
        const r = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
        if (r.ok) { version = await r.json(); break; }
      } catch {}
      if (Date.now() - waitChrome > 30000) throw new Error('Chromium debugging port did not open: ' + chromeErr.slice(-1200));
      await sleep(100);
    }
    cdp = new CDP(version.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'deny' }).catch(() => {});

    for (const shot of SHOTS) {
      const { browserContextId } = await cdp.send('Target.createBrowserContext', { disposeOnDetach: true });
      const { targetId, events, S } = await attachPage(cdp, browserContextId, gamePort);
      const evaluate = (expression, awaitPromise = false) =>
        S('Runtime.evaluate', { expression, returnByValue: true, awaitPromise });
      try {
        await S('Page.navigate', { url: `http://127.0.0.1:${gamePort}/index.html` });
        const bootStart = Date.now();
        let booted = false;
        while (Date.now() - bootStart < 120000) {
          throwIfErrors(events, 'boot ' + shot.file);
          try {
            const r = await evaluate('!!(window.__solstrataBooted && window.__solstrataApp)');
            if (r.result && r.result.value === true) { booted = true; break; }
          } catch {}
          await sleep(120);
        }
        if (!booted) throw new Error('game did not boot in 120s for ' + shot.file + ' chrome=' + chromeErr.slice(-600));
        throwIfErrors(events, 'boot ' + shot.file);

        const setupRes = await evaluate(shot.setup);
        if (setupRes.exceptionDetails) throw new Error('setup exception: ' + JSON.stringify(setupRes.exceptionDetails));
        const info = setupRes.result.value;
        throwIfErrors(events, 'setup ' + shot.file);

        await evaluate('window.__waitPaint()', true);
        throwIfErrors(events, 'paint ' + shot.file);

        let chosen = null;
        for (const quality of QUALITIES) {
          const cap = await S('Page.captureScreenshot', { format: 'jpeg', quality,
            fromSurface: true, captureBeyondViewport: false });
          const buf = Buffer.from(cap.data, 'base64');
          const ji = jpegInfo(buf);
          if (!ji || ji.width !== W || ji.height !== H) {
            throw new Error(shot.file + ': invalid JPEG ' + JSON.stringify(ji) + ' (' + buf.length + ' B)');
          }
          chosen = { quality, buf, width: ji.width, height: ji.height };
          if (buf.length <= MAX_BYTES) break;
        }
        if (!chosen || chosen.buf.length > MAX_BYTES) {
          throw new Error(shot.file + ' over ' + MAX_BYTES + ' B at lowest quality (' + (chosen && chosen.buf.length) + ' B)');
        }
        const dest = join(SHOTS_DIR, shot.file);
        writeFileSync(dest, chosen.buf);
        const disk = statSync(dest).size;
        if (disk !== chosen.buf.length) throw new Error(shot.file + ': size mismatch after write');
        const reset = await evaluate('(() => { window.__solstrataApp.camRig.snap = null; return true; })()');
        if (reset.exceptionDetails) throw new Error('snap reset failed: ' + JSON.stringify(reset.exceptionDetails));
        await sleep(40);
        throwIfErrors(events, 'capture ' + shot.file);

        const record = {
          file: shot.file, bytes: chosen.buf.length, quality: chosen.quality,
          width: chosen.width, height: chosen.height, requests: events.requests.length,
          external: 0, consoleErrors: 0, pageErrors: 0, info
        };
        results.push(record);
        console.log('CAPTURED ' + shot.file + ' ' + chosen.buf.length + ' B q' + chosen.quality);
        console.log(JSON.stringify(info));
      } finally {
        await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
        await cdp.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
      }
    }
    await cdp.send('Browser.close').catch(() => {});
  } finally {
    cdp?.close();
    try { chrome.kill('SIGKILL'); } catch {}
    try { server.kill('SIGKILL'); } catch {}
    try { rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }

  if (results.length !== SHOTS.length) throw new Error('captured ' + results.length + ' of ' + SHOTS.length + ' shots');
  const files = results.map(r => ({ file: r.file, bytes: r.bytes, quality: r.quality,
    width: r.width, height: r.height }));
  const bad = files.filter(f => f.bytes > MAX_BYTES || f.width !== W || f.height !== H);
  if (bad.length) throw new Error('screenshot validation failed: ' + JSON.stringify(bad));
  console.log('CAPTURED ' + JSON.stringify(files));
}

main().catch(err => { console.error(err.stack || err.message || String(err)); process.exitCode = 1; });
