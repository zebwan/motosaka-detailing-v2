# -*- coding: utf-8 -*-
"""v4. The wording is shared by v2, v3 and v4: edit wording.py in "Motosaka Revamp", then run python3 build.py"""
import os, sys
_here = os.path.dirname(os.path.abspath(__file__))
for _p in ("..", "../Motosaka Revamp"):
    if os.path.exists(os.path.join(_here, _p, "wording.py")): sys.path.insert(0, os.path.join(_here, _p)); break
import wording as T
from wording import WA, WA_TEXT, WA_PHOTO, IG, TT, MAPS, MAIL, PHONE, TITLE, DESC, H1, ABOUT, FAQ

URL = "https://zebwan.github.io/motosaka-detailing-v2/v4/"
BAR = T.STRIP
HERO_LOOP = 2.6  # seconds: the lights are on from here, the film loops back to this point
NAV = [("Packages", "#packages"), ("Price list", "#prices"), ("Services", "#services"), ("Our work", "#work"), ("Reviews", "#reviews"), ("FAQ", "#faq")]
RING, RING_LABELS = T.PROMISE, T.PROMISE_LABELS

ALTS = ['Clean motorcycle wheel after a detailing wash',
        'BMW sport motorcycle after a wash and sealant treatment',
        'Red Ducati motorcycle after carnauba wax detailing',
        'Red motorcycle tank after paint correction',
        'Polished motorcycle exhaust headers',
        'Silver Vespa scooter after full restoration']
PACKAGES = [p + (a,) for p, a in zip(T.PACKAGES, ALTS)]
# prefix, number, suffix, label
NUMBERS = [("", "5.0", "", "Google rating"), ("", "92", "", "Google reviews"), ("RM", "50", "", "Starting price"),
           ("", "6", "", "Detailing packages"), ("", "95", "%", "Swirl correction, up to about"), ("", "45", " min", "Quickest package")]

# services film: labels that point at the bike at each stop
# (across, down) in shares of the film picture, label, side the label sits on
PINS = {
 "premium-plus": [(.545, .35, "Snow foam", "r"), (.625, .72, "Wheels and chain", "r")],
 "gold-class": [(.625, .24, "Carnauba wax finish", "l"), (.585, .57, "Deeper wheel cleaning", "l")],
 "level-3": [(.56, .27, "Swirls and light scratches", "l"), (.47, .72, "Three-stage polishing", "l")],
 "signature": [(.565, .66, "Leather care", "l"), (.70, .40, "Exterior sealant", "l")],
 "exhaust": [(.69, .47, "Heat stains and oxidation", "r"), (.53, .55, "Polished metal", "l")],
 "restoration": [(.555, .36, "Paint and ceramic protection", "r"), (.40, .56, "Hard-to-reach areas", "l")],
}
SERVICES = [(k, short, title, text, PINS[k]) for k, short, _, title, text in T.SERVICES]
WORK = [("t1", "Vintage scooter", "Silver vintage scooter after detailing"), ("t2", "Cafe racer", "Green cafe racer after detailing"),
        ("t3", "Naked bike", "White naked motorcycle after detailing"), ("t4", "Adventure bike", "Adventure motorcycle after detailing"),
        ("t5", "Race replica", "Blue race replica motorcycle after detailing"), ("t6", "Streetfighter", "Red streetfighter motorcycle after detailing"),
        ("t7", "Sport bike", "Black sport motorcycle after polishing"), ("t8", "Superbike", "White and blue superbike after detailing")]

REVIEWS = [(n, p, d, full) for n, p, d, _, _, full in T.REVIEWS]
# extra words the package finder understands
FIND = {"premium-plus": "wash clean dirty mud dust foam snow chain wheel cheap basic regular scooter", "signature": "wash sealant leather seat shine groom",
        "gold-class": "wax carnauba gloss shine protect shampoo", "level-3": "swirl swirls scratch scratches paint polish dull marks correction engine",
        "exhaust": "exhaust pipe header rust heat stain chrome titanium stainless metal oxidation", "restoration": "old restore restoration neglected ceramic coating full panels deep vintage used"}
