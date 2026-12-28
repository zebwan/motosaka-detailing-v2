#!/usr/bin/env python3
"""content.py + template.html -> index.html"""
import json, html, re, time, math, urllib.parse as U
from content import *
e = html.escape; V = str(int(time.time()))
L = json.load(open('assets/logo.json'))
wa = lambda t: f"https://wa.me/{WA}?text={U.quote(t)}"
AR = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11.4M9 3.4 13.6 8 9 12.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
PL = '<svg class="plus" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5v13M1.5 8h13" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
roll = lambda t: f'<span class="r"><span class="ri"><span>{t}</span><span aria-hidden="true">{t}</span></span></span>'
def btn(text, attr, cls):
    tag = 'a' if 'href=' in attr else 'button'
    return f'<{tag} class="{cls} hb" {attr}{"" if tag=="a" else " type=button"}><i class="wp"></i>{roll(text)}{AR}</{tag}>'
ext = 'target="_blank" rel="noopener"'
ml = lambda lines: ''.join(f'<span class="ml"><span>{e(x)}</span></span>' for x in lines)
price = lambda p, f: ('From ' if f else '') + p
logo = lambda c, t='': f'<svg class="{c}" viewBox="0 0 {L["w"]} {L["h"]}" ' + (f'role="img" aria-label="{t}"' if t else 'aria-hidden="true"') + '><use href="#logo"/></svg>'

def ring_line(ws):
    o = []
    for w in ws:
        if isinstance(w, tuple): o.append(f'<em data-k="{w[1]}"><span class="w">{w[0]}</span></em>')
        else: o += [f'<span class="w rest">{x}</span>' for x in w.split()]
    return '<span class="ln"><span>' + ' '.join(o) + '</span></span>'

cards = ''.join(f'''<li class="card"><button type="button" data-book="{k}" aria-label="Book {e(n)}, {price(p,f)}"><span class="cm"><span class="tag">{e(l)}</span><img src="assets/img/c{i}a.webp" alt="{e(alt)}" width="800" height="770" loading="lazy" decoding="async" draggable="false"><img class="ch" src="assets/img/c{i}b.webp" alt="" width="800" height="770" loading="lazy" decoding="async" draggable="false"><span class="cg">Book this package{AR}</span></span><span class="cb"><span class="ct"><b>{e(n)}</b><span>{e(t)}</span></span><span class="dose">{'<small>From</small>' if f else '<small>Price</small>'}<b>{p}</b></span></span></button></li>''' for i, (k, n, p, f, l, t, inc, alt) in enumerate(PACKAGES, 1))
nums = ''.join(f'<li class="fst"><b data-n="{n}" data-a="{a}" data-z="{z}">{a}{n}{z}</b><span>{e(l)}</span></li>' for a, n, z, l in NUMBERS)
rows = ''.join(f'''<li class="acc"><button type="button" class="row" aria-expanded="false" aria-controls="x-{k}"><b>{e(n)}</b><span class="c2">{e(l)}</span><span class="c3">{e(t)}</span><span class="c4"><i class="chip">{price(p,f)}</i></span>{PL}</button><div class="more" id="x-{k}" inert><div><div class="mi"><ul>{''.join(f"<li>{e(x)}</li>" for x in inc)}</ul><div class="docs"><a class="doc hb" href="{wa(f"Hi Motosaka, can you advise if {n} suits my bike? Here's a photo:")}" {ext}><i class="wp"></i><span>{roll("Send a photo first")}<small>We tell you if this package suits your bike</small></span>{AR}</a><button type="button" class="doc dk hb" data-book="{k}"><i class="wp"></i><span>{roll("Book this package")}<small>WhatsApp opens with your message ready</small></span>{AR}</button></div></div></div></div></li>''' for k, n, p, f, l, t, inc, _ in PACKAGES)
def tick(i, n=96):
    a = 2*math.pi*i/n; r0, r1 = (46, 49) if i % 8 == 0 else (47, 49)
    return f'<line x1="{math.sin(a)*r0:.2f}" y1="{-math.cos(a)*r0:.2f}" x2="{math.sin(a)*r1:.2f}" y2="{-math.cos(a)*r1:.2f}"/>'
ticks = ''.join(tick(i) for i in range(96))
svc = ''.join(f'<li{" class=on" if i==0 else ""}><button type="button" data-line="{e(l)}" data-ex="{e(x)}">{e(n)}</button></li>' for i, (n, l, x) in enumerate(SERVICES))
svc_text = ''.join(f'<li>{e(n)}: {e(l)} {e(x)}</li>' for n, l, x in SERVICES)
CELL = ['1/1', '1/2', '1/4', '2/2', '2/3', '2/4', '3/1', '3/2']
tiles = ''.join(f'<li class="tile" style="--c:{CELL[i]}"><button type="button" data-book aria-label="Book detailing for your {e(n.lower())}"><img src="assets/img/{f}.webp" alt="{e(a)}" width="820" height="502" loading="lazy" decoding="async"><span>{e(n)}</span><em>Book yours{AR}</em></button></li>' for i, (f, n, a) in enumerate(WORK))
STAR = '<svg class="stars" viewBox="0 0 88 16" role="img" aria-label="5 out of 5 stars">' + ''.join(f'<path transform="translate({i*18} 0)" d="M8 .8l2.2 4.6 5 .7-3.6 3.5.9 5L8 12.200l-4.500 2.400.9-5L.8 6.100l5-.7z"/>' for i in range(5)) + '</svg>'
revs = ''.join(f'<li class="rev"><figure><figcaption><img src="assets/img/reviewers/{p}.webp" alt="" width="96" height="96" loading="lazy" decoding="async" draggable="false"><span><b>{e(n)}</b><small>{e(d)} on Google</small></span></figcaption><blockquote>{e(t)}</blockquote>{STAR}</figure></li>' for n, p, d, t in REVIEWS)
tabs = ''.join(f'<button type="button" role="tab" id="tb{i}" aria-controls="tp{i}" aria-selected="{"true" if i==0 else "false"}" tabindex="{0 if i==0 else -1}">{e(t)}</button>' for i, (t, _) in enumerate(FAQ))
faqs = ''.join(f'<div class="fl{"" if i==0 else " off"}" id="tp{i}" role="tabpanel" aria-labelledby="tb{i}"{"" if i==0 else " inert"}>' + ''.join(f'<div class="fq"><h3><button type="button" aria-expanded="false"><span>{e(q)}</span>{PL}</button></h3><div class="more" inert><div><p>{e(a)}</p></div></div></div>' for q, a in qs) + '</div>' for i, (t, qs) in enumerate(FAQ))
PK = {k: dict(n=n, p=price(p, f), t=t, l=l, i=inc, s=FIND[k], m=f'c{i}a') for i, (k, n, p, f, l, t, inc, _) in enumerate(PACKAGES, 1)}
chips = ''.join(f'<label><input type="radio" name="package" value="{k}"><span><b>{e(n)}</b><small>{price(p,f)}</small></span></label>' for k, n, p, f, *_ in PACKAGES) + '<label><input type="radio" name="package" value="unsure" checked><span><b>Not sure yet</b><small>We will advise</small></span></label>'
ld = json.dumps({"@context": "https://schema.org", "@graph": [
  {"@type": "AutoRepair", "name": "Motosaka Detailing", "url": URL, "image": URL + "assets/img/og.jpg", "telephone": "+" + WA, "email": MAIL, "priceRange": "RM50 - RM1200",
   "address": {"@type": "PostalAddress", "addressLocality": "Johor Bahru", "addressRegion": "Johor", "addressCountry": "MY"}, "sameAs": [IG, TT],
   "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n + ", " + l}, "price": p[2:], "priceCurrency": "MYR"} for _, n, p, f, l, *_ in PACKAGES]},
  {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for _, qs in FAQ for q, a in qs]}]})
sym = f'<svg width="0" height="0" class="defs" aria-hidden="true"><symbol id="logo" viewBox="0 0 {L["w"]} {L["h"]}"><path fill="currentColor" d="{"".join(o["d"] for o in L["p"])}"/></symbol></svg>'
def grp(o):  # wordmark pieces, left to right, so they can rise one by one
    return f'<path d="{o["d"]}"/>'
wm = ''.join(grp(o) for o in sorted(L['p'], key=lambda o: o['b'][0]))
ctx = dict(V=V, TITLE=TITLE, DESC=DESC, URL=URL, LD=ld, SYM=sym, AR=AR, LOGO=logo('lg', 'Motosaka Detailing'), FLOGO=logo('flg', 'Motosaka Detailing'), LW=L['w'], LH=L['h'], WM=wm,
  BAR=f'<span class="b1"><i></i>{BAR[0]}</span><span class="b2">{BAR[1]}</span><span class="b3">{BAR[2]}</span>',
  PILL=''.join(f'<a href="{h}">{roll(t)}</a>' for t, h in NAV), MENU=''.join(f'<li><a href="{h}"><i class="wp"></i><span class="mt"><span>{t}</span></span></a></li>' for t, h in NAV),
  H1=''.join(f'<span class="ml"><span>{x}</span></span>' for x in H1), NAVBTN=btn('Book now', 'data-book', 'nb'),
  HCTA=btn('Book on WhatsApp', 'data-book', 'big'), CCTA=btn('Book on WhatsApp', 'data-book', 'big wh'), PKALL=btn('See price list', 'href="#prices"', 'mid'), RXALL=btn('Book on WhatsApp', 'data-book', 'mid'),
  RING=''.join(ring_line(x) for x in RING), LABS=''.join(f'<button type="button" class="lab l{k}" data-k="{k}" tabindex="-1"><span>{t}</span></button>' for k, t in RING_LABELS),
  CARDS=cards, NPK=len(PACKAGES), NUMS=nums, ABOUT=e(ABOUT), ROWS=rows, TICKS=ticks, SVC=svc, SVCT=svc_text, SL=e(SERVICES[0][1]), SX=e(SERVICES[0][2]), NSV=len(SERVICES),
  WORKH=ml(WORK_H), TILES=tiles, REVS=revs, TABS=tabs, FAQS=faqs, PK=json.dumps(PK), CHIPS=chips, WA=wa(WA_TEXT), WAP=wa(WA_PHOTO), WAN=WA, IG=IG, TT=TT, MAPS=MAPS, MAIL=MAIL, PHONE=PHONE, EXT=ext,
  FNAV=''.join(f'<a href="{h}">{t}</a>' for t, h in NAV), SEND='<button type="submit" class="big wh hb"><i class="wp"></i>' + roll('Send on WhatsApp') + AR + '</button>', BARCTA=btn('Book on WhatsApp', 'data-book', 'big'))
t = open('template.html').read(); miss = set(re.findall(r'\{\{(\w+)\}\}', t)) - set(ctx); assert not miss, miss
out = re.sub(r'\{\{(\w+)\}\}', lambda m: str(ctx[m[1]]), t)
open('index.html', 'w').write(out); print('index.html', len(out))
