#!/usr/bin/env node
// Dev-only verification harness for SOLSTRATA. Lives outside game/ and is never
// part of dossier.text. Run with Node 22: node scripts/verify-game.mjs --phase N
import { readFileSync, readdirSync, statSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const pIdx = argv.indexOf('--phase');
const PHASE = pIdx >= 0 ? Number(argv[pIdx + 1]) : 0;
const VENDOR_SHA = 'dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129';
let failed = 0;
const notes = [];
function check(name, ok, detail = '') {
  if (!ok) failed++;
  const tag = ok ? 'PASS' : 'FAIL';
  console.log(`${tag} ${name}${detail ? ' — ' + detail : ''}`);
}
function note(msg) { notes.push(msg); console.log(`INFO ${msg}`); }
function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}
function sha256(buf) { return createHash('sha256').update(buf).digest('hex'); }
function contrast(hexA, hexB) {
  const lum = h => {
    const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const a = lum(hexA), b = lum(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// ---- static repository and dossier checks ----
const vendorPath = join(ROOT, 'vendor/makefun-game.ts');
const vendorSha = sha256(readFileSync(vendorPath));
check('vendor/makefun-game.ts unchanged', vendorSha === VENDOR_SHA, vendorSha);
const threePath = join(ROOT, 'game/vendor/three.module.min.js');
check('three.module.min.js present', existsSync(threePath),
  existsSync(threePath) ? statSync(threePath).size + ' B' : 'missing');

const gameDir = join(ROOT, 'game');
const srcDir = join(gameDir, 'src');
const jsFiles = readdirSync(srcDir).filter(f => f.endsWith('.js')).sort()
  .map(f => 'src/' + f);
const sourceRels = ['index.html', ...jsFiles, 'styles.css'];
check('19 source files under game/', sourceRels.length === 19, String(sourceRels.length));
let rawBytes = 0, maxChars = 0, maxBytesLine = 0, maxFile = '', maxFileLines = 0;
const texts = new Map();
for (const rel of sourceRels) {
  const full = join(gameDir, rel);
  const buf = readFileSync(full);
  const text = buf.toString('utf8');
  texts.set(rel, text);
  rawBytes += buf.length;
  const lines = text.split('\n');
  if (lines.length > maxFileLines) { maxFileLines = lines.length; maxFile = rel; }
  for (const line of lines) {
    const ch = line.length;
    const by = Buffer.byteLength(line, 'utf8');
    if (ch > maxChars) { maxChars = ch; maxFile = rel; }
    if (by > maxBytesLine) maxBytesLine = by;
  }
}
note(`raw source: ${rawBytes} B across ${sourceRels.length} files`);
note(`max line: ${maxChars} chars / ${maxBytesLine} B (${maxFile})`);
note(`max file lines: ${maxFileLines}`);
if (PHASE >= 1) {
  check('every game/ line <= 100 chars and <= 240 B',
    maxChars <= 100 && maxBytesLine <= 240,
    `${maxChars} chars / ${maxBytesLine} B`);
  check('every game/ file <= 300 lines', maxFileLines <= 300, maxFileLines + ' lines');
} else {
  note('line/file caps enforced from Phase 1 (<=100 chars, <=240 B, <=300 lines)');
}
const grp = names => names.reduce((s, n) => s + statSync(join(gameDir, n)).size, 0);
const byteGroups = [
  ['SA-1 world/physics/audio', [
    'src/gameConfig.js', 'src/worldTopology.js', 'src/traversalPhysics.js',
    'src/cameraHorizonRig.js', 'src/inputController.js',
    'src/expeditionTasks.js', 'src/workshopAndCodex.js',
    'src/soundscapeSynth.js'], 43040],
  ['SA-2 visuals/landmarks', [
    'src/proceduralTextures.js', 'src/terrainMesh.js',
    'src/skyAndCloudSea.js', 'src/landmarkMonuments.js',
    'src/foliageAndWindFx.js', 'src/explorerAndSkiffMesh.js'], 47540],
  ['SA-3 HUD/atlas', ['src/minimapAndHud.js', 'src/worldAtlasMap.js'], 25870],
  ['SA-4 core/styles', ['src/main.js', 'index.html', 'styles.css'], 31760],
];
for (const [name, files, cap] of byteGroups) {
  const bytes = grp(files);
  note(`${name}: ${bytes} B / cap ${cap} B`);
  if (PHASE >= 1) check(`${name} <= ${cap} B`, bytes <= cap, bytes + ' B');
}
const gameFilesAll = walk(gameDir);
const gameBytesAll = gameFilesAll.reduce((s, p) => s + statSync(p).size, 0);
check('game/ entry and byte caps', gameFilesAll.length <= 993 && gameBytesAll <= 50331648,
  `${gameFilesAll.length} files, ${gameBytesAll} B`);
check('index.html <= 1 MiB', statSync(join(gameDir, 'index.html')).size <= 1048576,
  statSync(join(gameDir, 'index.html')).size + ' B');

const outDir = '/tmp/sol-verify-out';
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
const run = spawnSync(process.execPath, ['main.ts'], {
  cwd: ROOT, env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir }, encoding: 'utf8'
});
check('main.ts exits 0', run.status === 0, run.stderr.trim().slice(0, 160));
let dossierText = '', dossierBytes = 0, dossierJsonBytes = 0;
if (run.status === 0 && existsSync(join(outDir, 'dossier.json'))) {
  const dj = readFileSync(join(outDir, 'dossier.json'));
  dossierJsonBytes = dj.length;
  const parsed = JSON.parse(dj.toString('utf8'));
  dossierText = parsed.text || '';
  dossierBytes = Buffer.byteLength(dossierText, 'utf8');
}
const dossierCaps = { 0: 150000, 1: 144500, 2: 145200, 3: 147000, 4: 148500, 5: 150000 };
const cap = dossierCaps[Math.min(PHASE, 5)];
if (PHASE === 0) {
  check('baseline dossier.text = 149,633 B', dossierBytes === 149633, dossierBytes + ' B');
}
check(`dossier.text <= ${cap} B`, dossierBytes > 0 && dossierBytes <= cap, dossierBytes + ' B');
check('dossier.text has no truncation marker', dossierText.length > 0 &&
  !dossierText.includes('[Cut at'), dossierBytes + ' B');
check('dossier.json <= 1.5 MiB', dossierJsonBytes > 0 && dossierJsonBytes <= 1572864,
  dossierJsonBytes + ' B');
check('game/ has 4 JPEG screenshots', readdirSync(join(ROOT, 'screenshots'))
  .filter(f => f.endsWith('.jpg')).length === 4);

// ---- module parse and offline/reference checks ----
let parseOk = true, parseBad = '';
for (const rel of jsFiles) {
  const src = texts.get(rel);
  const pr = spawnSync(process.execPath, ['--input-type=module', '--check'], {
    input: src, encoding: 'utf8'
  });
  if (pr.status !== 0) { parseOk = false; parseBad = rel; break; }
}
check('all game/src modules parse as ESM', parseOk, parseBad || `${jsFiles.length} modules`);
let extHits = [];
const banned = [/https?:\/\//, /\beval\s*\(/, /new\s+Function\b/, /document\.cookie/,
  /serviceWorker/, /\bfetch\s*\(/, /XMLHttpRequest/];
for (const [rel, text] of texts) {
  for (const re of banned) if (re.test(text)) extHits.push(`${rel}:${re}`);
}
check('no external URLs, eval, Function, cookie, SW, fetch', extHits.length === 0,
  extHits.slice(0, 3).join(', '));
const html = texts.get('index.html');
check('offline import map maps three to local vendor',
  /"three"\s*:\s*"\.\/vendor\/three\.module\.min\.js"/.test(html));

// ---- pure module logic checks ----
const imp = name => import('../game/src/' + name);
const W = await imp('worldTopology.js');
const TP = await imp('traversalPhysics.js');
const EX = await imp('expeditionTasks.js');
const WK = await imp('workshopAndCodex.js');
const IC = await imp('inputController.js');

function wrapAngle(a) {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}
function makeInput(held = new Set()) {
  return {
    axes: { forward: 0, right: 0 },
    isDown: k => held.has(k),
    consumeAction: () => false,
  };
}
function progress(tier = 0) {
  const p = WK.createProgressionState();
  p.upgrades = { skiff: tier, kite: tier, instruments: tier };
  p.discoveredPiers = new Set(W.MESA_REGIONS.map(m => m.id));
  return p;
}
function runTrial(id, tier) {
  const trial = W.RING_TRIALS.find(t => t.id === id);
  const exp = EX.createExpeditionState();
  const start = EX.startRingTrial(exp, id);
  if (!start.ok) return { ok: false };
  const prog = progress(tier);
  const mods = WK.getTraversalModifiers(prog);
  const tr = TP.createTraversalState(trial.mesaId || 'quillstead');
  tr.mode = trial.mode;
  tr.x = trial.launch.x;
  tr.z = trial.launch.z;
  tr.y = trial.mode === 'glide' ? 85 : 0.55;
  tr.speed = trial.mode === 'glide' ? 31 : 0;
  tr.boostCharge = 100;
  tr.docked = false;
  tr.onGround = false;
  if (trial.mode === 'glide') {
    const r0 = trial.rings[0];
    tr.yaw = Math.atan2(r0.x - tr.x, -(r0.z - tr.z));
    tr.cameraYaw = tr.yaw;
    tr.gliding = true;
  }
  const held = new Set();
  const input = makeInput(held);
  let steps = 0;
  while (exp.activeTrial && steps < 60 * 120) {
    const ring = exp.activeTrial.nextRing ||
      trial.rings[exp.activeTrial.ringIndex];
    const err = wrapAngle(Math.atan2(ring.x - tr.x, -(ring.z - tr.z)) - tr.yaw);
    input.axes.right = Math.max(-1, Math.min(1, err * 2.5));
    if (trial.mode === 'skiff') {
      input.axes.forward = 1;
      held.add('Space');
    } else if (ring.y > tr.y + 4 && (tr.flapCooldown || 0) <= 0) {
      held.add('ShiftLeft');
    } else {
      held.delete('ShiftLeft');
    }
    TP.stepTraversalPhysics(tr, input, 1 / 60, mods, 1);
    EX.stepExpedition(exp, tr, input, 1 / 60, prog, null);
    steps++;
  }
  return {
    ok: !exp.activeTrial,
    time: exp.completedTrials[id]?.bestTime,
    medal: exp.medals[id],
  };
}

const pierChecks = W.MESA_REGIONS.every(m =>
  Math.abs(W.sampleTerrainHeight(m.pier.x, m.pier.z) - 2.2) < 0.05 &&
  W.isOnRampRoad(m.pier.x, m.pier.z) > 0.5);
check('10 Sky-Piers sit at y=2.2 on ramp entrances', pierChecks);
for (const trial of W.RING_TRIALS) {
  const r0 = runTrial(trial.id, 0);
  const r3 = runTrial(trial.id, 3);
  check(`trial ${trial.id} T0 gold`, r0.ok && r0.medal === 'gold',
    `time=${r0.time}s medal=${r0.medal}`);
  check(`trial ${trial.id} T3 gold`, r3.ok && r3.medal === 'gold',
    `time=${r3.time}s medal=${r3.medal}`);
}
check('skiff canal T0 <= 22s', (runTrial('trial_skiff_canal', 0).time || 99) <= 22);
check('skiff canal T3 <= 18s', (runTrial('trial_skiff_canal', 3).time || 99) <= 18);

const extra = await import('./verify-logic.mjs');
await extra.runExtraChecks({ texts, PHASE, check });
if (failed > 0) {
  console.log(`\nVERIFY FAILED: ${failed} check(s)`);
  process.exitCode = 1;
} else {
  console.log('\nVERIFY OK');
}
