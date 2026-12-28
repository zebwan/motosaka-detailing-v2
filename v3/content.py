# -*- coding: utf-8 -*-
"""v3. The wording is shared by v2, v3 and v4: edit wording.py in "Motosaka Revamp", then run python3 build.py"""
import os, sys
_here = os.path.dirname(os.path.abspath(__file__))
for _p in ("..", "../Motosaka Revamp"):
    if os.path.exists(os.path.join(_here, _p, "wording.py")): sys.path.insert(0, os.path.join(_here, _p)); break
import wording as T
from wording import WA, WA_TEXT, WA_PHOTO, IG, TT, MAPS, MAIL, PHONE, TITLE, DESC, ABOUT

URL = "https://zebwan.github.io/motosaka-detailing-v2/v3/"
HERO = " ".join(T.H1)
HERO_PILLS = T.FACTS
RIBBON = ["Motorcycle detailing in Johor Bahru"] + [s for _, s, *_ in T.SERVICES]
ABOUT_PILLS = [w for _, w in T.PROMISE_LABELS]

SLIDES = [("v", "s-cbr"), ("i", "g-triumph"), ("v", "s-steam"), ("i", "g-street"),
          ("v", "s-pipe"), ("i", "g-black"), ("v", "s-paint"), ("i", "g-gp")]
SLIDE_ALT = {"g-triumph": "Green Triumph motorcycle after detailing in Johor Bahru", "g-street": "White naked motorcycle after detailing",
             "g-black": "Black sport motorcycle after polishing", "g-gp": "Blue superbike after detailing"}

PK_ALT = ['Motorcycle covered in snow foam during a wash', 'Steam cleaning a sport motorcycle', 'Carnauba wax for motorcycle detailing', 'Machine polishing motorcycle paint to remove swirls', 'Motorcycle exhaust headers being polished', 'Touring motorcycle after full restoration']
PACKAGES = [p + (a,) for p, a in zip(T.PACKAGES, PK_ALT)]
END = T.HELP_H
END_PILLS = ["Any condition", "Reply on WhatsApp", "Price confirmed first"]

# picture or film beside each service, in the order of wording.py
MEDIA = ["v-foam", "t-wheel.webp", "v-paint", "t-wax.webp", "v-exhaust", "v-steam"]
SERVICES = [(w[0], w[1], m, text) for (_, _, w, _, text), m in zip(T.SERVICES, MEDIA)]
REVIEWS = [(n, p, h, rest) for n, p, _, h, rest, _ in T.REVIEWS]
FAQ = T.FAQ_FLAT
