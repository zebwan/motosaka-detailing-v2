# -*- coding: utf-8 -*-
"""All wording lives here. Edit, then run: python3 build.py"""
WA = "60124058765"
WA_TEXT = "Hi Motosaka, I'd like to book my bike in."
WA_PHOTO = "Hi Motosaka, I'm not sure which package I need. Here's a photo of my bike:"
IG = "https://www.instagram.com/motosakadetailing"
TT = "https://www.tiktok.com/@motosakadetailing"
MAPS = "https://www.google.com/maps/search/?api=1&query=Motosaka+Detailing+Johor+Bahru"
MAIL = "motosakadetailing@gmail.com"
PHONE = "+60 12-405 8765"
URL = "https://zebwan.github.io/motosaka-detailing-v2/v3/"
TITLE = "Motosaka Detailing | Motorcycle Detailing in Johor Bahru"
DESC = ("Motorcycle detailing in Johor Bahru. Snow foam wash, paint correction, exhaust polishing and full "
        "restoration, by appointment. From RM50. Book on WhatsApp.")

HERO = "Looks like you just bought it"
HERO_PILLS = ["Johor Bahru", "By appointment", "From RM50"]
RIBBON = ["Clean enough to stare at", "Rated 5.0 on Google", "By appointment in Johor Bahru", "From RM50"]
ABOUT = ("Every bike gets its own slot. We check the condition, foam off the grime, clean the parts you can't "
         "reach and hand it back looking new again.")
ABOUT_PILLS = ["Nothing is rushed", "5.0 on Google", "Swirls don't scare us"]

SLIDES = [("v", "s-cbr"), ("i", "g-triumph"), ("v", "s-steam"), ("i", "g-street"),
          ("v", "s-pipe"), ("i", "g-black"), ("v", "s-paint"), ("i", "g-gp")]
SLIDE_ALT = {"g-triumph": "Green Triumph after detailing", "g-street": "White naked bike after detailing",
             "g-black": "Black sport bike after detailing", "g-gp": "Blue race replica after detailing"}

# key, name, price, "from"?, line, time, what's included, alt text
PACKAGES = [
 ("premium-plus", "Premium Plus+", "RM50", False, "Regular upkeep", "45 min to 1 hour",
  ["pH-neutral wash with snow foam", "Wheels, chain and key areas cleaned", "Hand-dried with ceramic wax finish", "Leather conditioning and engine dressing"], "Bike covered in snow foam"),
 ("signature", "Signature Treatment", "RM80", False, "Most requested", "1 hour to 1 hour 45 min",
  ["Everything in Premium Plus+", "Exterior sealant and focused grooming", "Leather restoration where suitable", "Cleansing paste and final finish"], "Steam cleaning a sport bike"),
 ("gold-class", "Gold Class Detail", "RM150", False, "For deeper gloss", "1 to 2 hours",
  ["Everything in Signature Treatment", "Gold Class shampoo and conditioner", "Deeper wheel cleaning", "Gold Class carnauba wax finish"], "Wax applied by hand"),
 ("level-3", "Level 3 Correction", "RM350", True, "For swirls and scratches", "4 to 5 hours",
  ["Three-stage paint correction", "Engine bay detailing", "Targets swirls, marks and light scratches", "About 80% to 95% correction"], "Machine polishing yellow paintwork"),
 ("exhaust", "Exhaust Enhancement", "RM550", True, "For tired metal", "4 to 5 hours",
  ["Advanced metal refinement", "Stainless steel, chrome or titanium", "Treats oxidation and heat stains", "Includes Gold Class Detail"], "Exhaust headers before polishing"),
 ("restoration", "Full Restoration", "RM1200", True, "For neglected bikes", "1 to 2 days",
  ["Deep clean of hard-to-reach areas", "Selected panels and covers removed", "Paint correction and ceramic protection", "Includes Gold Class Detail"], "Restored front end of a touring bike"),
]
END = "Not sure which one? Just send a photo."
END_PILLS = ["Dusty is fine", "Honest answer", "No judging"]

# left word, right word, media, note
SERVICES = [
 ("Snow", "foam", "v-foam", "A pH-neutral wash lifts the dirt before anyone touches the paint."),
 ("Steam", "clean", "v-steam", "Steam gets into the tight spots a sponge can't reach."),
 ("Wheel", "detail", "t-wheel.webp", "Rims, chain and calipers, cleaned one by one."),
 ("Exhaust", "", "v-exhaust", "Heat stains and dullness polished back to bright metal."),
 ("Engine", "bay", "t-engine.webp", "Cleaned, dried and dressed, not just sprayed."),
 ("Paint", "correction", "v-paint", "Three stages to take out swirls and light scratches."),
 ("Wax", "finish", "t-wax.webp", "The last layer, for gloss you notice from across the road."),
]
# Google reviews, word for word (whole sentences only)
REVIEWS = [
 ("Mystic Tora", "The results blew me away",
  "My bike came back looking like absolute showroom condition. Throughout the whole process, they gave timely updates on the progress, which really shows how trustworthy, transparent, and professional they are."),
 ("Yves Hakim", "It honestly felt like I was picking up a brand new ride",
  "The detailing was top-notch, every part of the bike looked spotless, polished, and just overall stunning. The person behind Motosaka was incredibly humble and friendly."),
 ("uzair a'lfullah", "No swirls or scratches visible anymore",
  "Not a single bit of dust left, feels like I just got a brand new bike again. Totally worth it and highly recommended!"),
 ("Md Shahz", "Affordable and best detailing ever",
  "He is super friendly, accommodating and detailed in his work."),
 ("Noraini Abas", "The results exceeded my expectations",
  "The attention to detail was outstanding and the level of care put into every corner of the bike truly shows his passion and professionalism. I'll definitely be returning for future treatments."),
]
FAQ = [
 ("Which package suits my bike?", "For regular upkeep, start with Premium Plus+. If you want more shine and protection, most riders go for Signature Treatment. Still not sure? Send us a photo."),
 ("How long will it take?", "Washes and maintenance packages usually take one to two hours. Correction takes 4 to 5 hours, and a full restoration takes one to two days."),
 ("Do I need to book first?", "Yes. We work by appointment, so every bike gets the time it needs."),
 ("Can you fix swirls and scratches?", "Yes, light ones. Level 3 Correction removes about 80% to 95% of swirls, marks and light scratches. We check the paint first and tell you what to expect."),
 ("Is the price fixed?", "Premium Plus+, Signature and Gold Class are fixed prices. Correction, exhaust and restoration work starts from the price shown, and we confirm it after seeing the bike."),
 ("Is ceramic protection included?", "Not in every package. It comes with Full Restoration, and we'll recommend it when the paint needs it."),
 ("Do you take older or neglected bikes?", "Yes. Used bikes and tired finishes are welcome. We'll look at the condition and tell you what makes sense."),
 ("How do I book?", "Tap any Book button, pick a package and send. It opens WhatsApp with your message ready."),
]
