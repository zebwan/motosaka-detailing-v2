/* The bike film that plays by scroll. It comes in small files of H.264 pictures and the page decodes them itself, sixteen at a time, keeping only a small
   window around the reader. Browsers that cannot do that get WebP pictures (every fourth). The nearest stretch loads first, then the rest, ahead of the reader.
   The canvas is drawn BETWEEN two pictures, so a slow scroll never steps.  Reel(canvas, dir, version, {upright, onready}) -> {to(frame), near(bool), size()} */
window.Reel = (cv, DIR, VER, opt) => {
  const ctx = cv.getContext('2d', { alpha: false }), PAR = 4;
  let PK, N, G, C, set, S, at0, mode, files, bmps, tiny, gops, decoder, jobs = 0, busy = 0, gen = 0, cur = 0, pos = 0, dir = 1, shown = -1, still = -99, near = false, asked = false, drawn = false, strikes = 0, lost = 0, pace = 0, took = .3, tick = 0, last = 0, AHEAD = 22, BEHIND = 6;
  const free = (l, i) => { const b = l[i]; if (b && b.close) b.close(); l[i] = null; };
  const ok = b => b && typeof b !== 'string';
  const sums = l => { let o = 0; return l.map(n => (o += n) - n); };
  const setup = () => ({ codec: S.codec, description: Uint8Array.from(S.avcc.match(/../g), h => parseInt(h, 16)), codedWidth: S.w, codedHeight: S.h, optimizeForLatency: true });
  const video = async () => { try { return !/[?&]nogl/.test(location.search) && !!window.VideoDecoder && !strikes && (await VideoDecoder.isConfigSupported(setup())).supported; } catch (e) { return false; } };
  const start = async () => {
    const g = ++gen; if (bmps) { bmps.forEach((b, i) => free(bmps, i)); tiny.forEach((b, i) => free(tiny, i)); }
    if (decoder && decoder.state !== 'closed') decoder.close();
    set = opt.upright() ? 'm' : 'd'; S = PK[set]; [AHEAD, BEHIND] = set === 'm' ? [16, 4] : [22, 6]; decoder = null; jobs = busy = 0; shown = -1; still = -99; files = null;
    bmps = new Array(N).fill(null); tiny = new Array(S.small.length).fill(null); gops = {};
    cv.width = S.w; cv.height = S.h;                                   // only here: setting the size wipes the picture
    const v = await video(); if (g !== gen) return; mode = v ? 'v' : 'w';
    const per = v ? C : 16 * PK.wstep, len = v ? S.len : S.web, step = v ? 1 : PK.wstep; at0 = sums(len);
    files = { per, len, step, small: { name: 'j', st: 0, tries: 0 }, c: Array.from({ length: Math.ceil(N / per) }, (_, i) => ({ name: (v ? '' : 'f') + String(i).padStart(2, '0'), st: 0, tries: 0 })) };
    pump();
  };
  const here = () => files.c[Math.floor(cur / files.per)];
  const next = () => {
    const l = files.c, open = f => f && !f.st, late = Math.min(3, Math.floor(pace * took / files.per)), c = Math.floor(cur / files.per) + (late > 0 ? late * dir : 0);
    for (const f of [l[c], l[c + dir], files.small]) if (open(f)) return f;
    for (let d = 2; d < l.length; d++) if (open(l[c + d * dir])) return l[c + d * dir]; else if (d % 2 === 0 && open(l[c - d / 2 * dir])) return l[c - d / 2 * dir];
    return l.find(open);
  };
  const pump = () => {
    const g = gen; if (!files || !near) return;
    while (busy < (here().st === 2 ? PAR : 2)) {
      const f = next(); if (!f) return;
      f.st = 1; busy++; const t0 = performance.now();
      fetch(`${DIR}${set}-${f.name}.bin${VER}`, { priority: f === here() ? 'high' : 'auto' }).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => { if (g !== gen) return; busy--; f.st = 2; f.data = b; took = took * .6 + (performance.now() - t0) / 1000 * .4; warm(); pump(); },
        () => { if (g !== gen) return; busy--; f.tries++; f.st = f.tries < 5 ? 0 : 3; setTimeout(() => g === gen && pump(), 800 * f.tries); });
    }
  };
  const bytes = i => { const f = files.c[Math.floor(i / files.per)], k = i / files.step, k0 = Math.floor(i / files.per) * files.per / files.step; return f && f.st === 2 ? new Uint8Array(f.data, at0[k] - at0[k0], files.len[k]) : null; };
  const keep = (g, i, b) => { if (g !== gen || !near || Math.abs(i - cur) > AHEAD + 3 * G) return b.close(); free(bmps, i); bmps[i] = b; if (Math.abs(i - shown) < G || !drawn) shown = -1; };
  const copy = f => createImageBitmap(f).catch(() => { const c = new OffscreenCanvas(S.w, S.h); c.getContext('2d').drawImage(f, 0, 0, S.w, S.h); return c.transferToImageBitmap(); });
  const fail = g => { if (g !== gen) return; decoder = null; jobs = 0; gops = {}; lost++; if (lost > 4) { strikes = 1; start(); } else setTimeout(() => g === gen && warm(), 60); };      // a phone may take the decoder away: make a new one, after a few times use the pictures
  const decode = k => {
    const g = gen, a = k * G, z = Math.min(N, a + G), wait = [];
    if (!decoder || decoder.state !== 'configured') {
      decoder = new VideoDecoder({ output: f => { const i = f.timestamp / 1000; decode.wait.push(copy(f).then(b => keep(g, i, b)).finally(() => f.close())); }, error: () => fail(g) });
      decoder.configure(setup());
    }
    decode.wait = wait; jobs++; gops[k] = 1;
    try {
      for (let i = a; i < z; i++) decoder.decode(new EncodedVideoChunk({ type: i === a ? 'key' : 'delta', timestamp: i * 1000, data: bytes(i) }));
      decoder.flush().then(() => Promise.all(wait)).then(() => { if (g !== gen) return; jobs--; if (near) gops[k] = 2; else delete gops[k]; warm(); }, () => { if (g === gen && gops[k] === 1) gops[k] = 0; });
    } catch (e) { fail(g); }
  };
  const warm = () => {
    if (!near || !files) return;
    const g = gen, lo = Math.max(0, cur - (dir > 0 ? BEHIND : AHEAD)), hi = Math.min(N - 1, cur + (dir > 0 ? AHEAD : BEHIND));
    if (mode === 'v') {
      const k0 = Math.floor(lo / G), k1 = Math.floor(hi / G), k = Math.floor(cur / G);
      for (const q in gops) if (gops[q] === 2 && (q < Math.floor((lo - 5) / G) || q > Math.floor((hi + 5) / G))) { for (let i = q * G; i < q * G + G && i < N; i++) free(bmps, i); delete gops[q]; }
      if (!jobs) for (let d = 0; d <= k1 - k0; d++) { const q = [k + d * dir, k - d * dir].find(q => q >= k0 && q <= k1 && !gops[q] && bytes(q * G)); if (q !== undefined) { decode(q); break; } }
    } else {
      const s = files.step, c = Math.round(cur / s) * s;
      for (let i = 0; i < N; i += s) if (ok(bmps[i]) && (i < lo - 24 || i > hi + 24)) free(bmps, i);
      for (let d = 0; d <= AHEAD + 8; d += s) for (const i of [c + d, c - d]) if (i >= 0 && i < N && !bmps[i] && bytes(i)) { bmps[i] = 'making'; createImageBitmap(new Blob([bytes(i)], { type: 'image/webp' })).then(b => { bmps[i] = null; keep(g, i, b); }, () => {}); }
    }
    const f = files.small; if (f.st === 2) {                           // small pictures around the reader, for straight after a jump
      const c = Math.round(cur / 32); f.at = f.at || sums(S.small);
      tiny.forEach((b, i) => { if (ok(b) && Math.abs(i - c) > 2) free(tiny, i); });
      for (const i of [c, c + dir, c - dir]) if (i >= 0 && i < tiny.length && !tiny[i]) { tiny[i] = 'making'; createImageBitmap(new Blob([new Uint8Array(f.data, f.at[i], S.small[i])], { type: 'image/webp' })).then(b => { if (g !== gen) return b.close(); tiny[i] = b; }, () => {}); }
    }
  };
  const seek = (i, s, reach) => { for (let k = i, c = 0; k >= 0 && k < N && c < reach; k += s, c++) if (ok(bmps[k])) return k; return -1; };
  const put = (im, a) => { ctx.globalAlpha = a; ctx.drawImage(im, 0, 0, cv.width, cv.height); };
  const seen = p => { shown = p; if (!drawn) { drawn = true; opt.onready && opt.onready(); } };
  const draw = () => {
    if (!files) return;
    let a = seek(Math.floor(pos), -1, 12), b = seek(Math.ceil(pos), 1, 12);
    if (a < 0 && b < 0) { const j = Math.round(pos / 32); if (ok(tiny[j]) && Math.abs(pos - still) > Math.abs(pos - j * 32) + 6) { put(tiny[j], 1); ctx.globalAlpha = 1; still = j * 32; if (!drawn) seen(-1); } return; }
    if (a < 0) a = b; if (b < 0) b = a;
    let t = b > a ? (pos - a) / (b - a) : 0;
    if (b - a > files.step || (shown >= 0 && Math.abs(pos - shown) > 1.5)) { if (t < .5) b = a; else a = b; t = 0; }      // fast, or a gap: one clean picture, never a double one
    put(bmps[a], 1); if (b !== a && t > .004) put(bmps[b], t); ctx.globalAlpha = 1; still = t < .5 ? a : b; seen(pos);
  };
  return {
    to(p, now) {
      if (!PK) return; pos = Math.max(0, Math.min(N - 1, p)); if (!near) return;
      const f = Math.round(pos), dt = now - tick; tick = now; if (dt > 0 && dt < 200) pace = pace * .94 + Math.abs(pos - last) / dt * 60; last = pos;
      if (f !== cur) { dir = f > cur ? 1 : -1; cur = f; warm(); pump(); }
      if (Math.abs(pos - shown) > .002) draw();
    },
    near(on) {
      if (on === near) return; near = on;
      if (on && !asked) { asked = true; fetch(DIR + 'pack.json' + VER).then(r => r.json()).then(j => { PK = j; N = j.total; G = j.gop; C = j.chunk; start(); }, () => { asked = near = false; }); return; }
      if (on) { shown = -1; warm(); pump(); } else if (bmps) { gen++; bmps.forEach((b, i) => free(bmps, i)); gops = {}; jobs = busy = 0; if (decoder && decoder.state !== 'closed') decoder.close(); decoder = null; files && files.c.concat(files.small).forEach(f => { if (f.st === 1) f.st = 0; }); }
    },
    size() { if (PK && opt.upright() !== (set === 'm')) start(); },
    get info() { return { mode, set, shown, pos, cur, drawn, loaded: files ? files.c.filter(f => f.st === 2).length + '/' + files.c.length : 0 }; }
  };
};
