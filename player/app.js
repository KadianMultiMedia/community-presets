'use strict';
{
const $ = id => document.getElementById(id);
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RAW = 'https://raw.githubusercontent.com/KadianMultiMedia/community-presets/main/';

let packs = [];
let pack = null;            // the open pack: {info, zip, files, presets, extras}
let shown = [];             // indexes into pack.presets that match the search
const picked = new Set();   // selected preset indexes
let current = -1;           // the preset in the preview, and the keyboard position
let anchor = -1;            // where a shift range starts
let opening = 0;

const size = n => n >= 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
const plural = n => n.toLocaleString() + (n === 1 ? ' preset' : ' presets');
let toastTimer;
function toast(text) {
  $('toast').textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').textContent = ''; }, 5000);
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ---------- Packs ---------- */

// The apps read full raw.githubusercontent.com links. Here the same file sits
// next to this page, so use that copy.
const packURL = url => url.startsWith(RAW) ? url.slice(RAW.length) : url;

async function loadIndex() {
  try {
    const r = await fetch('index.json', { cache: 'no-cache' });
    if (r.status === 404) packs = [];
    else if (!r.ok) throw new Error('status ' + r.status);
    else packs = ((await r.json()).packs || []).filter(p => p && p.id && p.name && p.url);
  } catch (e) {
    $('pack-list').replaceChildren(el('p', 'note', 'The pack list could not be loaded. Reload the page to try again.'));
    return;
  }
  if (!packs.length) {
    $('pack-list').replaceChildren(el('p', 'note', 'No packs have been published yet.'));
    return;
  }
  $('pack-list').replaceChildren(...packs.map(p => {
    const b = el('button', 'pack');
    b.dataset.id = p.id;
    b.append(el('b', '', p.name));
    if (p.author) b.append(el('span', '', 'by ' + p.author));
    b.append(el('span', '', [p.presets && plural(p.presets), p.bytes && size(p.bytes)].filter(Boolean).join(', ')));
    b.onclick = () => openPack(p);
    return b;
  }));
  const wanted = decodeURIComponent(location.hash.slice(1));
  openPack(packs.find(p => p.id === wanted) || packs[0], true);
}

async function fetchBytes(url, total, onProgress) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('The pack file could not be downloaded.');
  if (!r.body) return new Uint8Array(await r.arrayBuffer());
  const parts = [];
  let got = 0;
  const reader = r.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    onProgress(total ? size(got) + ' of ' + size(total) : size(got));
  }
  const out = new Uint8Array(got);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

const unzip = data => new Promise((ok, no) => fflate.unzip(data, (e, files) => e ? no(e) : ok(files)));

async function openPack(info, first) {
  const turn = ++opening;
  for (const b of document.querySelectorAll('.pack')) b.setAttribute('aria-current', b.dataset.id === info.id);
  if (!first) history.replaceState(null, '', '#' + encodeURIComponent(info.id));
  pack = null; shown = []; picked.clear(); current = anchor = -1;
  $('find').value = '';
  $('group').hidden = true;
  $('pack-name').textContent = info.name;
  $('pack-about').textContent = [info.description, info.licence && 'Licence: ' + info.licence + '.'].filter(Boolean).join(' ');
  const wait = el('p', 'note', 'Loading presets…');
  $('list').replaceChildren(wait);
  update();
  try {
    const zip = await fetchBytes(packURL(info.url), info.bytes, t => { if (turn === opening) wait.textContent = 'Loading presets, ' + t; });
    if (info.sha256 && self.crypto && crypto.subtle) {
      const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', zip))].map(b => b.toString(16).padStart(2, '0')).join('');
      if (sum !== info.sha256.toLowerCase()) throw new Error('The pack file does not match its checksum, so it was not opened.');
    }
    const files = await unzip(zip);
    if (turn !== opening) return;
    const real = Object.keys(files).filter(f => !f.endsWith('/') && !/(^|\/)(__MACOSX|\._|\.DS_Store)/.test(f));
    const presets = real.filter(f => /\.milk$/i.test(f))
      .map(path => {
        // Presets/Dancer/Glowsticks/name.milk is in the category "Dancer".
        const parts = path.replace(/^Presets\//i, '').split('/');
        return { path, name: parts.pop().replace(/\.milk$/i, ''), group: parts[0] || '' };
      })
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    pack = { info, zip, files, presets, extras: real.filter(f => !/\.milk2?$/i.test(f) && !/^Playlists\//i.test(f)) };
    drawGroups();
    drawList();
    shareTextures();
    if (presets.length) setCurrent(0);
  } catch (e) {
    if (turn === opening) wait.textContent = e.message || 'This pack could not be opened.';
  }
}

/* ---------- Preset picker ---------- */

function drawGroups() {
  const n = new Map();
  for (const p of pack.presets) n.set(p.group, (n.get(p.group) || 0) + 1);
  $('group').replaceChildren(new Option('All categories (' + pack.presets.length + ')', '*'),
    ...[...n].sort((a, b) => a[0].localeCompare(b[0])).map(([g, c]) => new Option((g || 'No category') + ' (' + c + ')', g)));
  $('group').hidden = n.size < 2;
}

const rowOf = i => $('list').querySelector('[data-i="' + i + '"]');

function drawList() {
  const words = $('find').value.toLowerCase().split(/\s+/).filter(Boolean);
  const group = $('group').hidden ? '*' : $('group').value;
  shown = [];
  const frag = document.createDocumentFragment();
  pack.presets.forEach((p, i) => {
    if (group !== '*' && p.group !== group) return;
    const name = p.name.toLowerCase();
    if (!words.every(w => name.includes(w))) return;
    shown.push(i);
    const r = el('div', 'row');
    r.id = 'p' + i;
    r.dataset.i = i;
    r.setAttribute('role', 'option');
    r.append(el('i'), el('span', '', p.name));
    frag.append(r);
  });
  $('list').replaceChildren(shown.length ? frag : el('p', 'note', pack.presets.length ? 'No presets match.' : 'This pack has no .milk presets.'));
  if (!shown.includes(anchor)) anchor = -1;
  update();
}

function update() {
  for (const r of $('list').querySelectorAll('.row')) {
    const i = +r.dataset.i;
    r.setAttribute('aria-selected', picked.has(i));
    r.classList.toggle('on', i === current);
  }
  if (current >= 0 && rowOf(current)) $('list').setAttribute('aria-activedescendant', 'p' + current);
  else $('list').removeAttribute('aria-activedescendant');
  const n = picked.size;
  const hidden = n - shown.filter(i => picked.has(i)).length;
  $('count').textContent = n ? plural(n) + ' selected' + (hidden ? ' (' + hidden + ' not in view)' : '') : 'Nothing selected';
  $('get-some').disabled = !n;
  $('none').disabled = !n;
  $('all').disabled = !shown.length;
  $('get-all').disabled = !pack;
  $('get-all').textContent = pack ? 'Download whole set (' + plural(pack.presets.length) + ', ' + size(pack.zip.length) + ')' : 'Download whole set';
  $('prev').disabled = $('next').disabled = shown.length < 2;
}

function setCurrent(i) {
  if (i === current) return;
  current = i;
  update();
  const r = rowOf(i), box = $('list');
  if (r) {
    const a = r.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top) box.scrollTop -= b.top - a.top;
    else if (a.bottom > b.bottom) box.scrollTop += a.bottom - b.bottom;
  }
  player.show(i);
}

function selectRange(to, add) {
  if (!add) picked.clear();
  const a = shown.indexOf(anchor), b = shown.indexOf(to);
  for (let k = Math.min(a, b); k <= Math.max(a, b); k++) picked.add(shown[k]);
}

function pick(i, { range, toggle }) {
  if (range && anchor >= 0) {
    selectRange(i, toggle);
  } else if (toggle) {
    if (!picked.delete(i)) picked.add(i);
    anchor = i;
  } else {
    picked.clear();
    picked.add(i);
    anchor = i;
  }
  if (i === current) update(); else setCurrent(i);
}

// Pressing, not clicking: control-click on a Mac opens a menu and never clicks.
$('list').addEventListener('mousedown', e => {
  const r = e.target.closest('.row');
  if (!r || !(e.button === 0 || (e.button === 2 && e.ctrlKey))) return;
  e.preventDefault();
  $('list').focus({ preventScroll: true });
  player.wake();
  pick(+r.dataset.i, { range: e.shiftKey, toggle: e.ctrlKey || e.metaKey || e.target.tagName === 'I' });
});
$('list').addEventListener('contextmenu', e => { if (e.ctrlKey) e.preventDefault(); });

$('list').addEventListener('keydown', e => {
  if (!shown.length) return;
  const cmd = e.ctrlKey || e.metaKey;
  const at = shown.indexOf(current);
  const page = Math.max(1, Math.floor($('list').clientHeight / 44) - 1);
  const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: shown.length - 1, PageDown: at + page, PageUp: at - page }[e.key];
  if (to !== undefined) {
    const i = shown[Math.max(0, Math.min(shown.length - 1, to))];
    player.wake();
    if (e.shiftKey) {
      if (anchor < 0) anchor = at >= 0 ? current : i;
      selectRange(i, false);
      if (i === current) update(); else setCurrent(i);
    } else if (cmd) setCurrent(i);
    else pick(i, {});
  } else if (cmd && e.key.toLowerCase() === 'a') selectAll();
  else if (e.key === ' ' && at >= 0) pick(current, { toggle: true });
  else if (e.key === 'Escape') { picked.clear(); update(); }
  else return;
  e.preventDefault();
});

function selectAll() { shown.forEach(i => picked.add(i)); update(); }
$('all').onclick = selectAll;
$('none').onclick = () => { picked.clear(); anchor = -1; update(); };
$('group').onchange = $('find').oninput = () => { if (pack) drawList(); };
$('hint').textContent = matchMedia('(pointer: coarse)').matches
  ? 'Tap a preset to preview it. Tap its box to add it to your selection.'
  : 'Shift-click selects a run. ' + (isMac ? 'Control-click or Command-click' : 'Control-click') + ' adds or removes one.';

function step(d) {
  if (!shown.length) return;
  player.wake();
  const at = shown.indexOf(current);
  setCurrent(shown[at < 0 ? 0 : (at + d + shown.length) % shown.length]);
}
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);

/* ---------- Downloads ---------- */

// A host page can supply its own window.saveFile(name, blob).
const saveFile = window.saveFile || ((name, blob) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
});
const safeName = s => s.replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim() || 'presets';

async function save(name, data, type) {
  try {
    await saveFile(name, new Blob([data], { type }));
    toast('Saved ' + name);
  } catch (e) { toast('The download did not go through. Please try again.'); }
}

$('get-all').onclick = () => save(safeName(pack.info.name) + '.zip', pack.zip, 'application/zip');

$('get-some').onclick = () => {
  const from = pack;
  const list = [...picked].sort((a, b) => a - b).map(i => from.presets[i]);
  // Bring along only the pictures these presets use. "rand" samplers can draw any.
  const text = list.map(p => new TextDecoder().decode(from.files[p.path])).join('\n').toLowerCase();
  const anyPicture = /sampler_(\w\w_)?rand\d/.test(text);
  const extras = from.extras.filter(f => !isImage(f) || anyPicture || text.includes(f.split('/').pop().replace(/\.\w+$/, '').toLowerCase()));
  if (list.length === 1 && !extras.some(isImage)) {
    save(safeName(list[0].name) + '.milk', from.files[list[0].path], 'application/octet-stream');
    return;
  }
  // Same layout as a full pack, so the apps can import it.
  const out = {};
  for (const f of extras) out[f] = from.files[f];
  for (const p of list) out[p.path] = from.files[p.path];
  $('get-some').disabled = true;
  fflate.zip(out, { level: 6 }, (e, data) => {
    update();
    if (e) toast('The zip could not be made. Please try again.');
    else save(safeName(from.info.name) + ' (' + plural(list.length) + ').zip', data, 'application/zip');
  });
};

/* ---------- Preview player: projectM compiled to WebAssembly ---------- */

const isImage = f => /\.(jpe?g|png|bmp|tga|dds)$/i.test(f);

const player = (() => {
  let m = null, canvas = null, pcm = 0, playing = !calm, loaded = -1, loadedPack = null, last = 0, clock = 0, raf = 0, starting = false;
  let bpm = 120;
  const say = t => { $('screen-note').textContent = t; };
  const RATE = 44100, MAX = 4410;   // up to a tenth of a second of sound a frame, so slow computers keep the tempo

  // A plain four-on-the-floor beat, so that audio-reactive presets move.
  // Position is counted in beats, so a tempo change carries on from where it is.
  const synth = (() => {
    let t = 0, ph = 0, beat = 0;
    const notes = [110, 130.8, 98, 146.8];
    return (out, at, frames) => {
      for (let k = 0; k < frames; k++, t++) {
        const T = t / RATE, spb = 60 / bpm;
        beat += 1 / (spb * RATE);
        // seconds since the last kick, hi-hat and snare
        const bt = beat % 1 * spb, hh = beat % 0.5 * spb, sn = (beat + 1) % 2 * spb;
        ph += 2 * Math.PI * (45 + 110 * Math.exp(-bt * 30)) / RATE;
        const kick = 0.7 * Math.exp(-bt * 9) * Math.sin(ph), nz = Math.random() * 2 - 1;
        const hat = (0.18 * Math.exp(-hh * 45) + 0.3 * Math.exp(-sn * 16)) * nz;
        const f = notes[Math.floor(beat / 4) % 4];
        let mid = 0;
        for (let q = 1; q < 6; q++) mid += 0.09 / q * Math.sin(4 * Math.PI * f * q * T);
        const lead = 0.12 * Math.sin(2 * Math.PI * f * (4 + Math.floor(beat * 2) % 3) * T);
        out[at + 2 * k] = kick + hat + mid + lead;
        out[at + 2 * k + 1] = kick + hat * 0.8 + mid - lead * 0.6;
      }
      $('beat').classList.toggle('hit', beat % 1 < 0.25);
    };
  })();

  function fit() {
    if (!canvas) return;
    const b = $('screen').getBoundingClientRect(), s = Math.min(devicePixelRatio || 1, 1280 / Math.max(b.width, 1), 2);
    const w = Math.max(16, Math.round(b.width * s)), h = Math.max(16, Math.round(b.height * s));
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w; canvas.height = h;
    if (m) m._pm_size(w, h);
  }

  async function start() {
    if (m || starting) return;
    starting = true;
    say('Loading the preview player…');
    if (canvas) canvas.remove();
    canvas = el('canvas');
    canvas.id = 'pm-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Live preview of the current preset');
    $('screen').prepend(canvas);
    fit();
    try {
      const mod = await createProjectM({ locateFile: f => 'player/' + f, print() {}, printErr() {} });
      const bad = mod.ccall('pm_init', 'number', ['string', 'number', 'number'], ['#pm-canvas', canvas.width, canvas.height]);
      if (bad) throw new Error('no WebGL2');
      m = mod;
      pcm = m._malloc(MAX * 8);
      m.FS.mkdir('/textures');
      say('');
      canvas.addEventListener('webglcontextlost', crash);
      loaded = -1; loadedPack = null;
      shareTextures();
      if (current >= 0) show(current);
      fit();
    } catch (e) {
      m = null;
      say('Previews need WebGL 2, which this browser does not offer. Downloads still work.');
    }
    starting = false;
  }

  function crash() {
    m = null;
    cancelAnimationFrame(raf); raf = 0;
    say('This preset stopped the preview. Pick another one to carry on.');
  }

  function textures() {
    if (!m || !pack || loadedPack === pack) return;
    loadedPack = pack;
    for (const f of m.FS.readdir('/textures')) if (f[0] !== '.') m.FS.unlink('/textures/' + f);
    for (const f of pack.extras.filter(isImage)) m.FS.writeFile('/textures/' + f.split('/').pop(), pack.files[f]);
    m._pm_textures();
  }

  function show(i) {
    const p = pack.presets[i];
    $('now').textContent = p.name;
    if (!m) { if ($('screen-note').textContent.startsWith('This preset stopped')) start(); return; }
    if (loaded === p) return;
    loaded = p;
    // Always a hard cut: projectM's fades stall in the browser build.
    try {
      const err = m.ccall('pm_load', 'string', ['string', 'number'], [new TextDecoder().decode(pack.files[p.path]), 0]);
      say(err ? 'This preset could not be previewed. It can still be downloaded.' : '');
      if (!playing) for (let k = 0; k < 45; k++) draw(1 / 30);   // a still, a second and a half in
      run();
    } catch (e) { crash(); }
  }

  function draw(dt) {
    const frames = Math.min(MAX, Math.max(1, Math.round(dt * RATE)));
    synth(m.HEAPF32, pcm >> 2, frames);
    m._pm_pcm(pcm, frames);
    m._pm_frame();
  }

  function tick(now) {
    raf = 0;
    if (!m || !playing) return;
    try { draw(Math.min(0.1, Math.max(0.001, (now - last) / 1000))); } catch (e) { crash(); return; }
    last = now;
    raf = requestAnimationFrame(tick);
  }
  function run() { if (playing && m && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function setPlaying(on) { playing = on; $('play').textContent = on ? 'Pause' : 'Play'; run(); }

  new ResizeObserver(fit).observe($('screen'));
  for (const r of document.querySelectorAll('[name=bpm]')) {
    if (r.checked) bpm = +r.value;   // some browsers restore the last choice
    r.onchange = () => { bpm = +r.value; };
  }
  $('play').onclick = () => setPlaying(!playing);
  $('play').textContent = playing ? 'Pause' : 'Play';
  if (document.fullscreenEnabled) $('full').onclick = () => $('screen').requestFullscreen().catch(() => toast('Full screen is not available here.'));
  else $('full').hidden = true;
  return { start, show, textures, wake() { if (!playing && !calm) setPlaying(true); } };
})();
const shareTextures = () => player.textures();

loadIndex();
player.start();
}
