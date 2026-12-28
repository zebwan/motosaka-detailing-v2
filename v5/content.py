# -*- coding: utf-8 -*-
"""v5. The wording is shared by all versions: edit wording.py in "Motosaka Revamp", then run python3 build.py"""
import os, sys
_here = os.path.dirname(os.path.abspath(__file__))
for _p in ("..", "../Motosaka Revamp"):
    if os.path.exists(os.path.join(_here, _p, "wording.py")): sys.path.insert(0, os.path.join(_here, _p)); break
import wording as T
from wording import *

URL = "https://zebwan.github.io/motosaka-detailing-v2/v5/"
NAV = [("Packages", "#packages"), ("Services", "#services"), ("Our work", "#work"), ("Google reviews", "#reviews"), ("FAQ", "#faq"), ("Appointments", "#book-steps")]
ALTS = ['Motorcycle covered in snow foam during a wash', 'White BMW motorcycle after a wash and sealant treatment', 'Red Ducati motorcycle after carnauba wax detailing',
        'Machine polishing during paint correction', 'Polished motorcycle exhaust headers', 'Silver Vespa scooter after full restoration']
# label, number, decimals, before, after
NUMBERS = [("Google rating", 5, 1, "", ""), ("Google reviews", 92, 0, "", ""), ("Detailing packages", 6, 0, "", ""), ("Starting price", 50, 0, "RM", "")]
# reviews shown inside the light rings, each followed by two photos
RINGS = ["siraj-hundal", "nissa-azhari", "yves-hakim", "rachel"]
PHOTOS = [("w1", "White and blue superbike after detailing", "Superbike"), ("w2", "Steam cleaning a Ducati sport motorcycle", "Steam cleaning"),
          ("w3", "Blue race replica motorcycle after detailing", "Race replica"), ("w4", "Polished exhaust headers on a motorcycle", "Exhaust polishing"),
          ("w5", "Black sport motorcycle after detailing", "Sport bike"), ("w6", "Wiping down a red BMW sport motorcycle by hand", "Hand finish"),
          ("w7", "Two motorcycles after detailing", "Naked bikes"), ("w8", "Dark red sport motorcycle after detailing", "Sport bike")]
FAQ_PICS = [("f1", "Motorcycle detailing studio in Johor Bahru"), ("f2", "Yellow scooter after detailing"), ("f3", "Hand detailing a white BMW motorcycle"), ("f4", "Working on a motorcycle inside the studio")]
STEPS = [T.FORM["package"], T.FORM["bike"], T.FORM["when"], T.B_SEND]
