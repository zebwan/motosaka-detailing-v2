#!/usr/bin/env python3
"""content.py + template.html -> index.html"""
import json, html, re, time, math, urllib.parse as U
from content import *
e = html.escape; V = str(int(time.time())); L = json.load(open('assets/logo.json'))
wal = f"https://wa.me/{WA}?text={U.quote(WA_TEXT)}"; wap = f"https://wa.me/{WA}?text={U.quote(WA_PHOTO)}"
ico = lambda d: f'<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="{d}" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
AR, AL, AU, X = ico("M2 8h11.4M9 3.4 13.6 8 9 12.6"), ico("M14 8H2.600M7 3.400 2.400 8 7 12.600"), ico("M8 14V2.600M3.400 7 8 2.400 12.600 7"), ico("M3 3l10 10M13 3 3 13")
roll = lambda t: f'<span class="r"><span class="ri"><span>{e(t)}</span><span aria-hidden="true">{e(t)}</span></span></span>'
def btn(t, attr, cls=''):
    tag = 'a' if 'href=' in attr else 'button'
    return f'<{tag} class="btn hb {cls}" {attr}{"" if tag=="a" else " type=button"}><i class="wp"></i>{roll(t)}{AR}</{tag}>'
ext = ' target="_blank" rel="noopener"'
price = lambda p, f: ('From ' if f else '') + p
logo = f'<svg class="lg" viewBox="0 0 {L["w"]} {L["h"]}" aria-hidden="true"><use href="#logo"/></svg>'
two = lambda h: '<br>'.join(e(x) for x in h)
rows3 = ["Premium motorcycle", "detailing in", "Johor Bahru"]
assert " ".join(rows3) == " ".join(H1)
h1 = ' '.join(f'<span class="row"><i>{e(x)}</i></span>' for x in ["Premium", "motorcycle", "detailing in", "Johor Bahru"])
def promise():
    o = []
    for ws in PROMISE:
        for w in ws:
            if isinstance(w, tuple): o.append(f'<span class="w hl">{e(w[0])}</span>')
            else: o += [f'<span class="w">{e(x)}</span>' for x in w.split()]
    return ' '.join(o)
reels = ''.join(f'<div class="reel"><video muted loop playsinline preload="none" poster="assets/img/{n}.webp" data-src="assets/video/{n}.mp4" aria-label="{a}"></video></div>' for n, a in (("r1", "Steam and foam washing at the studio"), ("r3", "Finished motorcycles at the studio"), ("r2", "Polishing work at the studio")))
nums = ''.join(f'<li><b data-to="{n}" data-dec="{d}" data-a="{a}" data-z="{z}">{a}{n:.{d}f}{z}</b><span>{l}</span></li>' for l, n, d, a, z in NUMBERS)
cards = ''.join(f'''<li class="pc"><button type="button" data-book="{k}" aria-label="Book {e(n)}, {price(p,f)}"><img src="assets/img/p{i}.webp" alt="{e(ALTS[i-1])}" width="760" height="1056" loading="lazy" decoding="async" draggable="false"><span class="pt">{price(p,f)}</span><span class="pd"><b>{e(n)}</b><small>{e(l)}<br>{e(t)}</small><span class="pi"><span>{"".join(f"<em>{e(x)}</em>" for x in inc)}</span></span><span class="pg">{B_BOOK_SHORT}{AR}</span></span></button></li>''' for i, (k, n, p, f, l, t, inc) in enumerate(PACKAGES, 1))
cards += f'<li class="pc cta"><div><h3>{e(HELP_H)}</h3><p>{e(HELP_P)}</p>{btn(B_PHOTO, f"href={json.dumps(wap)}{ext}")}</div></li>'
INFO = {k: (n, price(p, f), t) for k, n, p, f, l, t, _ in PACKAGES}
rows = ''.join(f'<li class="ti"><div class="tn"><b>{e(INFO[k][1])}</b><span>{e(INFO[k][0])}<br>{e(INFO[k][2])}</span></div><div class="tx"><h3>{e(t)}</h3><p>{e(d)}</p><button type="button" class="lk" data-book="{k}" aria-label="Book {e(INFO[k][0])}">{roll(B_BOOK_SHORT)}{AR}</button></div></li>' for k, s, _, t, d in SERVICES)
RV = {r[1]: r for r in REVIEWS}
STAR = '<svg class="stars" viewBox="0 0 88 16" role="img" aria-label="5 out of 5 stars">' + ''.join(f'<path transform="translate({i*18} 0)" d="M8 .8l2.2 4.6 5 .7-3.6 3.5.9 5L8 12.2l-4.5 2.4.9-5L.8 6.1l5-.7z"/>' for i in range(5)) + '</svg>'
hexp = lambda r: ' '.join(f'{500+r*math.cos(math.radians(60*i)):.1f},{500+r*math.sin(math.radians(60*i)):.1f}' for i in range(6))
ring = f'<svg class="ring" viewBox="0 0 1000 1000" aria-hidden="true"><polygon class="rg" points="{hexp(485)}"/><polygon class="rc" points="{hexp(485)}"/></svg>'
world = ''
for i, s in enumerate(RINGS):
    n, pic, d, t, rest, full = RV[s]
    world += f'<div class="it" data-k="ring" data-g="{i}">{ring}</div><div class="it" data-k="txt" data-g="{i}" data-n="{e(n)}"><figure class="gt">{STAR}<blockquote><b>{e(t)}</b><span>{e(rest)}</span></blockquote><figcaption><img src="assets/img/reviewers/{pic}.webp" alt="" width="96" height="96" loading="lazy" decoding="async"><span>{e(n)}<small>{e(d)} on Google</small></span></figcaption></figure></div>'
    for j in (0, 1):
        f, a, l = PHOTOS[i*2+j]
        world += f'<div class="it" data-k="photo" data-g="{i}" data-s="{-1 if j==0 else 1}"><div class="fp"><img src="assets/img/{f}.webp" alt="{e(a)}" width="900" height="1125" loading="lazy" decoding="async"><span>{e(l)}</span></div></div>'
panels = ''.join(f'<article class="pn{" on" if i==0 else ""}"><img src="assets/img/{FAQ_PICS[i][0]}.webp" alt="{e(FAQ_PICS[i][1])}" width="960" height="1200" loading="lazy" decoding="async"><h3><button type="button" class="pb" aria-expanded="{"true" if i==0 else "false"}" aria-controls="pn{i}">{e(g)}<i class="pm"></i></button></h3><div class="qa" id="pn{i}"{"" if i==0 else " inert"}><div>' + ''.join(f'<div class="q{" on" if j==0 else ""}"><h4><button type="button" aria-expanded="{"true" if j==0 else "false"}">{e(q)}<i class="pm"></i></button></h4><div class="a"{"" if j==0 else " inert"}><div><p>{e(a)}</p></div></div></div>' for j, (q, a) in enumerate(qs)) + '</div></div></article>' for i, (g, qs) in enumerate(FAQ))
steps = ''.join(f'<li>{e(s)}</li>' for s in STEPS)
HX = '<svg viewBox="0 0 26 24"><path d="M7 1h12l6 11-6 11H7L1 12z" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
mq = (f'<span>Motorcycle detailing in Johor Bahru</span>{HX}<span>From RM50</span>{HX}<span>By appointment</span>{HX}') * 4
# footer: the studio's hexagon ceiling lights, with a light running along them
R = 120; pts = {}; edges = set()
key = lambda x, y: (round(x), round(y))
for c in range(-1, 9):
    for r in range(-1, 6):
        cx, cy = c*R*1.5, r*R*math.sqrt(3) + (c % 2)*R*math.sqrt(3)/2
        v = [key(cx+R*math.cos(math.radians(60*i)), cy+R*math.sin(math.radians(60*i))) for i in range(6)]
        for i in range(6): edges.add(tuple(sorted((v[i], v[(i+1) % 6]))))
nb = {}
def near(p): return min(nb, key=lambda q: (q[0]-p[0])**2+(q[1]-p[1])**2)
ed = set()
for a, b in edges:
    m = lambda p: next((q for q in nb if abs(q[0]-p[0]) < 4 and abs(q[1]-p[1]) < 4), p)
    a2 = m(a); nb.setdefault(a2, set()); b2 = m(b); nb.setdefault(b2, set()); nb[a2].add(b2); nb[b2].add(a2); ed.add(tuple(sorted((a2, b2))))
def path(a, b):
    from collections import deque
    q = deque([a]); pr = {a: None}
    while q:
        u = q.popleft()
        if u == b: break
        for w in sorted(nb[u], key=lambda w: (w[0]-b[0])**2+(w[1]-b[1])**2):
            if w not in pr: pr[w] = u; q.append(w)
    o = []; u = b
    while u is not None: o.append(u); u = pr[u]
    return o[::-1]
stops = [near(p) for p in ((60, 830), (420, 560), (760, 640), (1080, 380), (1390, 90))]
rt = [stops[0]]
for a, b in zip(stops, stops[1:]): rt += path(a, b)[1:]
hexmap = '<path class="net" d="' + ''.join(f'M{a[0]} {a[1]}L{b[0]} {b[1]}' for a, b in sorted(ed)) + '"/><path class="route" pathLength="1" d="M' + 'L'.join(f'{x} {y}' for x, y in rt) + '"/>' + ''.join(f'<circle class="nd" cx="{x}" cy="{y}" r="6"/>' for x, y in stops)
chips = ''.join(f'<label><input type="radio" name="package" value="{k}"><span><b>{e(n)}</b><small>{price(p,f)}</small></span></label>' for k, n, p, f, *_ in PACKAGES) + f'<label><input type="radio" name="package" value="unsure" checked><span><b>Not sure yet</b><small>{e(FORM["unsure"])}</small></span></label>'
ld = json.dumps({"@context": "https://schema.org", "@graph": [
  {"@type": "AutoRepair", "name": "Motosaka Detailing", "url": URL, "image": URL + "assets/img/og.jpg", "telephone": "+" + WA, "email": MAIL, "priceRange": "RM50 - RM1200",
   "address": {"@type": "PostalAddress", "addressLocality": "Johor Bahru", "addressRegion": "Johor", "addressCountry": "MY"}, "sameAs": [IG, TT],
   "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n + ", " + l}, "price": p[2:], "priceCurrency": "MYR"} for _, n, p, f, l, *_ in PACKAGES]},
  {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ_FLAT]}]})
ctx = dict(V=V, TITLE=TITLE, DESC=DESC, URL=URL, LD=ld, LOGO=logo, LW=L['w'], LH=L['h'], WA=WA, PHONE=PHONE, MAIL=MAIL, IG=IG, TT=TT, MAPS=e(MAPS), WAL=wal, PLACE=PLACE, COPY=COPY, FOOT=e(FOOT),
  SYM=f'<svg width="0" height="0" class="vh" aria-hidden="true"><symbol id="logo" viewBox="0 0 {L["w"]} {L["h"]}"><path d="{"".join(o["d"] for o in L["p"])}"/></symbol></svg>',
  LINES='<div class="lines" aria-hidden="true">' + '<i></i>'*7 + '</div>', AR=AR, AL=AL, AU=AU, X=X,
  R_WA=roll(B_WA), R_SHORT=roll(B_BOOK_SHORT), R_BOOK=roll(B_BOOK), B_BOOK=B_BOOK, H1=h1, H1T=' '.join(H1), LEAD=e(LEAD), FACTS=', '.join(FACTS[:1]+[x.lower() if x[0]=='B' else x[0].lower()+x[1:] for x in FACTS[1:]]),
  HB1=btn(B_BOOK, 'data-book'), HB2=btn(B_PACKAGES, 'href="#packages"', 'gh'), PROMISE=promise(), ABOUT=e(ABOUT), MB=btn(B_PACKAGES, 'href="#packages"', 'gh'),
  WK_K=WK_K, WK_H=two(WK_H), WK_P=e(WK_P), REELS=reels, FB=btn(B_BOOK, 'data-book'), NUMS=nums, PK_K=PK_K, PK_H=two(PK_H), PK_P=e(PK_P), CARDS=cards,
  SV_K=SV_K, SV_H=two(SV_H), SV_P=e(SV_P), ROWS=rows, RV_K=RV_K, RV_H=two(RV_H), WORLD=world, TICKS='<i><b></b></i>'*len(RINGS), FCTA=btn('Read all reviews', f'href="{e(MAPS)}"{ext}', 'gh sm'),
  FQ_K=FQ_K, FQ_H=two(FQ_H), FQ_P=e(FQ_P), PANELS=panels, CT_K=CT_K, CT_H=two(CT_H), CT_P=e(CT_P), STEPS=steps, GB1=btn(B_BOOK, 'data-book'), MQ=mq,
  POSTER=''.join(f'<span class="pl"><span>{e(x)}</span></span>' for x in rows3), HELP_H=e(HELP_H), HELP_P=e(HELP_P), F1=btn(B_BOOK, 'data-book', 'dk'), F2=btn(B_PHOTO, f'href="{wap}"{ext}', 'gh dk2'),
  MENU=''.join(f'<a href="{h}"><span>{e(n)}</span></a>' for n, h in NAV), FNAV=''.join(f'<a href="{h}">{e(n)}</a>' for n, h in NAV), HEXMAP=hexmap,
  FORM_P=e(FORM_P), CHIPS=chips, NEED=FORM['need'], SEND=f'<button type="submit" class="btn hb"><i class="wp"></i>{roll(B_SEND)}{AR}</button>',
  PKJ=json.dumps({k: dict(n=n, p=price(p, f)) for k, n, p, f, *_ in PACKAGES}), **{'F_'+k: e(v) for k, v in FORM.items()})
t = open('template.html').read()
t = re.sub(r'\{\{(\w+)\}\}', lambda m: str(ctx[m[1]]), t)
t = t.replace('{{', '')
assert '\u2014' not in t and '\u2013' not in t, 'long dash'
open('index.html', 'w').write(t); print(len(t))
