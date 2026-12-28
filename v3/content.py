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
TITLE = "Motorcycle Detailing in Johor Bahru | Motosaka Detailing"
DESC = ("Motorcycle detailing in Johor Bahru from RM50. Snow foam wash, paint correction, exhaust polishing "
        "and full restoration by appointment. Book on WhatsApp.")

HERO = "Motorcycle detailing in Johor Bahru"
HERO_PILLS = ["Rated 5.0 on Google", "By appointment", "From RM50"]
RIBBON = ["Motorcycle detailing in Johor Bahru", "Snow foam wash", "Paint correction", "Exhaust polishing", "Motorcycle restoration"]
ABOUT = ("Motosaka is a motorcycle detailing studio in Johor Bahru. We wash, polish, correct and restore bikes "
         "by appointment, from scooters to superbikes.")
ABOUT_PILLS = ["pH-neutral wash", "Paint correction", "Exhaust polishing"]

SLIDES = [("v", "s-cbr"), ("i", "g-triumph"), ("v", "s-steam"), ("i", "g-street"),
          ("v", "s-pipe"), ("i", "g-black"), ("v", "s-paint"), ("i", "g-gp")]
SLIDE_ALT = {"g-triumph": "Green Triumph motorcycle after detailing in Johor Bahru", "g-street": "White naked motorcycle after detailing",
             "g-black": "Black sport motorcycle after polishing", "g-gp": "Blue superbike after detailing"}

# key, name, price, "from"?, line, time, what's included, alt text
PACKAGES = [
 ("premium-plus", "Premium Plus+", "RM50", False, "Snow foam wash and wax", "45 min to 1 hour",
  ["pH-neutral wash with snow foam", "Wheels, chain and key areas cleaned", "Hand-dried with ceramic wax finish", "Leather conditioning and engine dressing"], "Motorcycle covered in snow foam during a wash"),
 ("signature", "Signature Treatment", "RM80", False, "Wash and sealant", "1 hour to 1 hour 45 min",
  ["Everything in Premium Plus+", "Exterior sealant and focused grooming", "Leather restoration where suitable", "Cleansing paste and final finish"], "Steam cleaning a sport motorcycle"),
 ("gold-class", "Gold Class Detail", "RM150", False, "Carnauba wax detailing", "1 to 2 hours",
  ["Everything in Signature Treatment", "Gold Class shampoo and conditioner", "Deeper wheel cleaning", "Gold Class carnauba wax finish"], "Carnauba wax for motorcycle detailing"),
 ("level-3", "Level 3 Correction", "RM350", True, "Paint correction", "4 to 5 hours",
  ["Three-stage paint correction", "Engine bay detailing", "Targets swirls, marks and light scratches", "About 80% to 95% correction"], "Machine polishing motorcycle paint to remove swirls"),
 ("exhaust", "Exhaust Enhancement", "RM550", True, "Exhaust polishing", "4 to 5 hours",
  ["Advanced metal refinement", "Stainless steel, chrome or titanium", "Treats oxidation and heat stains", "Includes Gold Class Detail"], "Motorcycle exhaust headers being polished"),
 ("restoration", "Full Restoration", "RM1200", True, "Motorcycle restoration", "1 to 2 days",
  ["Deep clean of hard-to-reach areas", "Selected panels and covers removed", "Paint correction and ceramic protection", "Includes Gold Class Detail"], "Touring motorcycle after full restoration"),
]
END = "Need help choosing? Send us a photo."
END_PILLS = ["Any condition", "Reply on WhatsApp", "Price confirmed first"]

# left word, right word, media, note
SERVICES = [
 ("Snow", "foam", "v-foam", "A pH-neutral motorcycle wash that lifts dirt before the paint is touched."),
 ("Steam", "cleaning", "v-steam", "Steam cleaning for tight areas a sponge cannot reach."),
 ("Wheel", "cleaning", "t-wheel.webp", "Rims, chain and calipers cleaned separately."),
 ("Exhaust", "", "v-exhaust", "Exhaust polishing to remove heat stains and oxidation."),
 ("Engine", "bay", "t-engine.webp", "Engine bay detailing: cleaned, dried and dressed."),
 ("Paint", "correction", "v-paint", "Three-stage correction for swirl marks and light scratches."),
 ("Wax", "finish", "t-wax.webp", "A wax layer for added gloss and paint protection."),
]
# Google reviews, word for word (whole sentences only)
REVIEWS = [
 ("Mystic Tora", "mystic-tora", "The results blew me away",
  "My bike came back looking like absolute showroom condition. Throughout the whole process, they gave timely updates on the progress, which really shows how trustworthy, transparent, and professional they are."),
 ("Yves Hakim", "yves-hakim", "It honestly felt like I was picking up a brand new ride",
  "The detailing was top-notch, every part of the bike looked spotless, polished, and just overall stunning. The person behind Motosaka was incredibly humble and friendly."),
 ("uzair a'fifullah", "uzair", "No swirls or scratches visible anymore",
  "Not a single bit of dust left, feels like I just got a brand new bike again. Totally worth it and highly recommended!"),
 ("Md Shahz", "md-shahz", "Affordable and best detailing ever",
  "He is super friendly, accommodating and detailed in his work."),
 ("Noraini Abas", "noraini-abas", "The results exceeded my expectations",
  "The attention to detail was outstanding and the level of care put into every corner of the bike truly shows his passion and professionalism. I'll definitely be returning for future treatments."),
]
FAQ = [
 ("How much does motorcycle detailing cost in Johor Bahru?", "Our motorcycle detailing starts from RM50. Premium Plus+ is RM50, Signature Treatment is RM80 and Gold Class Detail is RM150. Paint correction starts from RM350, exhaust polishing from RM550 and full restoration from RM1200, confirmed after we see the bike."),
 ("Which detailing package is right for my bike?", "Premium Plus+ suits regular maintenance. Signature Treatment adds sealant and deeper grooming. For swirl marks or dull paint, choose Level 3 Correction. If you are not sure, send us a photo."),
 ("How long does motorcycle detailing take?", "Wash and maintenance packages usually take one to two hours. Paint correction takes 4 to 5 hours, and a full motorcycle restoration takes one to two days."),
 ("Can you remove swirl marks and scratches?", "Yes, light ones. Level 3 Correction removes about 80% to 95% of swirls, marks and light scratches. We check the paint first and tell you what to expect."),
 ("Do you polish motorcycle exhausts?", "Yes. Exhaust Enhancement treats oxidation and heat stains on stainless steel, chrome and titanium. It starts from RM550 and includes a Gold Class Detail."),
 ("Is ceramic protection included?", "Ceramic protection is included in Full Restoration. For other packages, we will recommend it if your paint needs it."),
 ("Do you restore old or neglected motorcycles?", "Yes. We accept used and older bikes. We check the condition first, then recommend the right treatment."),
 ("How do I book an appointment?", "Tap any booking button, choose a package and send. WhatsApp opens with your message ready, and we confirm your slot there."),
]
