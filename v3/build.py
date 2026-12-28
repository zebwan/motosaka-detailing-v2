#!/usr/bin/env python3
"""content.py -> index.html"""
import json, html, re, time, urllib.parse as U
from content import *
L = json.load(open('assets/logo.json')); e = html.escape
wa = lambda t: f"https://wa.me/{WA}?text={U.quote(t)}"
V = str(int(time.time()))
ARROW = '<svg class="ar" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.2 8.8 8.6 1.4M2.6 1.4h6v6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def logo(cls, title=''):
    a = f'role="img" aria-label="{title}"' if title else 'aria-hidden="true"'
    return f'<svg class="{cls}" viewBox="0 0 {L["w"]} {L["h"]}" {a}><use href="#logo"/></svg>'
def cta(text, attr, cls=''):
    tag = 'a' if 'href=' in attr else 'button type="button"'
    return f'<{tag} class="cta {cls}" {attr}><span class="cta-fill"></span><span class="cta-t">{text}</span><span class="cta-a">{ARROW}</span></{tag.split()[0]}>'
def media(m, cls, alt=''):
    if m.endswith('.webp'): return f'<img class="{cls}" src="assets/img/{m}" alt="{e(alt)}" loading="lazy" decoding="async">'
    return f'<video class="{cls}" data-src="assets/video/{m}.mp4" poster="assets/img/{m}.webp" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>'
pill = lambda t, c: f'<span class="pill {c}"><span class="pill-m"><span class="pill-t">{e(t)}</span></span></span>'
def header(label, text, cls=''):
    return f'<header class="sh {cls}"><p class="lab">{label}</p><div class="hw"><h2 class="h2">{text}</h2><span class="h2 h2s" aria-hidden="true">{text}</span></div></header>'

slides = ''.join(f'<div class="slide">{media(n if t=="v" else n+".webp","",SLIDE_ALT.get(n,""))}</div>' for t, n in SLIDES)
cards = ''
for i, (k, n, p, fr, line, tm, inc, alt) in enumerate(PACKAGES, 1):
    price = (f'<small>from</small>' if fr else '') + f'<b>{p}</b>'
    say = f'{"From " if fr else ""}{p}, {line.lower()}, {tm}. Book {n}'
    cards += f'''<li><button type="button" class="card" data-book="{k}" aria-label="{e(say)}"><span class="card-in">
<span class="ph"><img class="ph-a" src="assets/img/p{i}a.webp" alt="{e(alt)}" loading="lazy" decoding="async" width="800" height="1080"><svg class="ph-s" viewBox="0 0 709 1012" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="m{i}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1109" height="1412"><path class="br-m" d="@BRUSH@" fill="none" stroke="#fff" stroke-linecap="round"/></mask></defs><path class="br-c" d="@BRUSH@" fill="none" stroke="#e6e6e6" stroke-linecap="round"/><g mask="url(#m{i})"><image href="assets/img/p{i}b.webp" width="709" height="1012" preserveAspectRatio="xMidYMid slice"/></g></svg></span>
<span class="cd"><span class="price{" fr" if fr else ""}">{price}</span><span class="cd-h"><span class="cd-n">{e(n)}</span><span class="cd-b"><span class="cd-t">{e(line)}<i>{e(tm)}</i></span><span class="cd-a">{ARROW}</span></span></span></span></span></button></li>'''
B = "M650 10C560 330 350 60 130 140C-120 235 150 420 395 435C700 455 650 700 385 705C60 712 10 930 330 1000"
cards = cards.replace('@BRUSH@', B)
layers = ''.join(f'<li class="layer"><div class="sb s{i}"><span class="sw">{a}</span><span class="si">{media(m,"")}</span>{f"<span class=sw>{b}</span>" if b else ""}<p class="sn">{e(n)}</p></div></li>' for i, (a, b, m, n) in enumerate(SERVICES, 1))
revs = ''.join(f'<li class="tc"><blockquote class="tc-in"><p class="tc-h">{e(h)}</p><div class="tc-b"><footer class="who"><img class="av" src="assets/img/reviewers/{f}.webp" alt="" width="96" height="96" decoding="async"><span class="wi"><cite>{e(n)}</cite><span>Google review</span></span></footer><p class="tc-p">{e(t)}</p></div></blockquote></li>' for n, f, h, t in REVIEWS)
faqs = ''.join(f'<li class="fq"><button type="button" class="q" aria-expanded="{"true" if i==0 else "false"}" aria-controls="a{i}"><span>{e(q)}</span></button><div class="ab" id="a{i}"><p class="an">{e(a)}</p><span class="fl" aria-hidden="true">{logo("lg")}</span></div></li>' for i, (q, a) in enumerate(FAQ))
chips = ''.join(f'<label class="chip"><input type="radio" name="package" value="{k}"><span>{e(n)} <b>{"from " if f else ""}{p}</b></span></label>' for k, n, p, f, *_ in PACKAGES) + '<label class="chip"><input type="radio" name="package" value="unsure" checked><span>Not sure yet</span></label>'
PK = {k: dict(n=n, p=("From " if f else "") + p, t=t, i=inc) for k, n, p, f, _, t, inc, _a in PACKAGES}
rib = ''.join(f'{e(t)}  •  ' for t in RIBBON)
faq_ld = json.dumps({"@context": "https://schema.org", "@graph": [
  {"@type": "AutoRepair", "name": "Motosaka Detailing", "url": URL, "image": URL + "assets/img/og.jpg", "telephone": "+" + WA, "email": MAIL, "priceRange": "RM50 - RM1200",
   "address": {"@type": "PostalAddress", "addressLocality": "Johor Bahru", "addressRegion": "Johor", "addressCountry": "MY"}, "sameAs": [IG, TT],
   "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n}, "price": p[2:], "priceCurrency": "MYR"} for _, n, p, *_ in PACKAGES]},
  {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}]})
# logo symbol: pieces grouped so the loader can move each one
def grp(o):
    x, y, w, h = o['b']
    if o['a'] < 1500 and y > 640: return 'tag'
    if y >= 680: return 'tag'
    if y > 420 and 600 < x < 1350 and h < 200: return 'foam'
    if w > 600 and h < 200: return 'arc'
    return 'let'
pieces = ''.join(f'<path class="lp {grp(o)}" d="{o["d"]}"/>' for o in L['p'])
sym = f'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="logo" viewBox="0 0 {L["w"]} {L["h"]}"><path fill="currentColor" d="{"".join(o["d"] for o in L["p"])}"/></symbol></svg>'
t = open('template.html').read()
ctx = dict(**{k: e(getattr(T, k)) for k in 'FORM_P FOOT PLACE COPY HELP_P PK_P'.split()}, **{'F_' + k: e(v) for k, v in T.FORM.items()}, V=V, TITLE=TITLE, DESC=DESC, URL=URL, LD=faq_ld, SYMBOL=sym, PIECES=pieces, LW=L['w'], LH=L['h'], NAVLOGO=logo('lg', 'Motosaka Detailing'), LOGO=logo('lg'),
  HERO=HERO, HP1=pill(HERO_PILLS[0], 'p1'), HP2=pill(HERO_PILLS[1], 'p2'), HP3=pill(HERO_PILLS[2], 'p3'), RIBBON=rib,
  ABOUT=e(ABOUT), AP=''.join(pill(x, f'a{i}') for i, x in enumerate(ABOUT_PILLS, 1)), SLIDES=slides, CARDS=cards, END=END,
  EP=''.join(pill(x, f'e{i}') for i, x in enumerate(END_PILLS, 1)), LAYERS=layers, REVS=revs, FAQS=faqs, CHIPS=chips, PK=json.dumps(PK),
  CTA_NAV=cta(T.B_BOOK_SHORT, 'data-book'), CTA_HERO=cta(T.B_BOOK, 'data-book', 'big'), CTA_END=cta(T.B_PHOTO, f'href="{wa(WA_PHOTO)}" target="_blank" rel="noopener"', 'big'),
  CTA_FOOT=cta(T.B_BOOK_SHORT, 'data-book'), CTA_MENU=cta(T.B_BOOK_SHORT, 'data-book'), CTA_BAR=cta(T.B_WA, f'href="{wa(WA_TEXT)}" target="_blank" rel="noopener"', 'big'),
  CTA_SEND='<button type="submit" class="cta big inv"><span class="cta-fill"></span><span class="cta-t">' + T.B_SEND + '</span><span class="cta-a">' + ARROW + '</span></button>',
  H_PK=header(T.PK_K, ' '.join(T.PK_H)), H_SV=header(T.SV_K, ' '.join(T.SV_H)), H_RV=header(T.RV_K, ' '.join(T.RV_H)), H_FQ=header(T.FQ_K, ' '.join(T.FQ_H), 'faqh'),
  WA=wa(WA_TEXT), WAN=WA, IG=IG, TT=TT, MAPS=MAPS, MAIL=MAIL, PHONE=PHONE, AR=ARROW)
out = re.sub(r'\{\{(\w+)\}\}', lambda m: str(ctx[m[1]]), t)
open('index.html', 'w').write(out); print('index.html', len(out))
