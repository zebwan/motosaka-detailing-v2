# -*- coding: utf-8 -*-
"""ONE set of wording for v2, v3, v4 and v5, so the three can be compared by looks alone.
Edit here, then run build.py in each version."""

WA = "60124058765"
PHONE = "+60 12-405 8765"
MAIL = "motosakadetailing@gmail.com"
IG = "https://www.instagram.com/motosakadetailing"
TT = "https://www.tiktok.com/@motosakadetailing"
MAPS = "https://www.google.com/maps/search/?api=1&query=Motosaka+Detailing+Studio+Johor+Bahru"
WA_TEXT = "Hi Motosaka, I would like to book a detailing appointment for my motorcycle."
WA_PHOTO = "Hi Motosaka, I am not sure which package suits my motorcycle. Here is a photo:"

TITLE = "Motorcycle Detailing in Johor Bahru | Motosaka Detailing"
DESC = ("Premium motorcycle detailing in Johor Bahru from RM50. Snow foam wash, paint correction, exhaust "
        "polishing and wax protection, by appointment. Book on WhatsApp.")

# ---------------------------------------------------------------- top of page
H1 = ["Premium motorcycle", "detailing in Johor Bahru"]
LEAD = "A by-appointment studio for riders who expect an exceptional finish."
FACTS = ["Rated 5.0 on Google", "By appointment", "From RM50"]
STRIP = ("By appointment", "Motorcycle detailing in Johor Bahru from RM50", "Book now")
ABOUT = ("Motosaka Detailing is a motorcycle detailing studio in Johor Bahru. We wash, correct, polish and protect "
         "scooters, sport bikes and superbikes by appointment, so every motorcycle receives our full attention.")
# the sentence in v4's ring; (word, key) lights up with that part of the ring
PROMISE = [["We", ("wash", "a"), "every motorcycle,"], [("correct", "b"), "the paint and", ("protect", "c")], ["the finish, by appointment."]]
PROMISE_LABELS = [("a", "Snow foam wash"), ("b", "Paint correction"), ("c", "Wax protection")]

# ---------------------------------------------------------------- buttons
B_BOOK = "Book an appointment"
B_BOOK_SHORT = "Book now"
B_WA = "Book on WhatsApp"
B_PHOTO = "Send a photo"
B_PACKAGES = "View packages"
B_SEND = "Send on WhatsApp"

# ---------------------------------------------------------------- headings: small label, heading, sentence
PK_K, PK_H = "Packages and prices", ["Motorcycle detailing", "packages from RM50"]
PK_P = "Six packages, from a maintenance wash to full restoration. Your price is confirmed before work begins."
SV_K, SV_H = "Our services", ["Motorcycle detailing", "services"]
SV_P = "Every treatment is chosen for the condition of the paint, metal and leather in front of us."
WK_K, WK_H = "Our work", ["Recently detailed", "motorcycles"]
WK_P = "Scooters, sport bikes and superbikes, finished at our Johor Bahru studio."
RV_K, RV_H = "Google reviews", ["Rated 5.0 by", "our customers"]
RV_P = "5.0 from 92 Google reviews"
FQ_K, FQ_H = "FAQ", ["Motorcycle detailing", "questions"]
FQ_P = "Prices, treatments and appointments at our Johor Bahru studio."
HELP_H = "Not sure which package suits your motorcycle?"
HELP_P = "Send a photo of the paint, wheels or exhaust. We will recommend the right treatment and confirm the price."
CT_K, CT_H = "Appointments", ["Book your motorcycle", "detailing appointment"]
CT_P = "Share your motorcycle model and preferred package. We reply on WhatsApp to confirm the price and your appointment."
FORM_P = "WhatsApp opens with your details filled in. No payment is taken here."
FORM = dict(package="Choose a package", unsure="Please advise me", name="Your name", bike="Motorcycle model",
            bike_ph="For example Yamaha Y16", when="Preferred day", when_ph="For example Saturday morning",
            need="Please add your name and motorcycle model.")
FOOT = ("Motosaka Detailing provides motorcycle detailing in Johor Bahru, including snow foam washing, paint correction, "
        "exhaust polishing, wax protection and full restoration.")
PLACE = "Johor Bahru, Malaysia"
COPY = "© 2026 Motosaka Detailing"

# ---------------------------------------------------------------- packages
# key, name, price, "from"?, treatment, time, what is included
PACKAGES = [
 ("premium-plus", "Premium Plus+", "RM50", False, "Snow foam wash and wax", "45 min to 1 hour",
  ["pH-neutral snow foam wash", "Wheels, chain and key areas cleaned", "Hand-dried with a ceramic wax finish", "Leather conditioned, engine dressed"]),
 ("signature", "Signature Treatment", "RM80", False, "Wash and paint sealant", "1 hour to 1 hour 45 min",
  ["Everything in Premium Plus+", "Exterior sealant and focused grooming", "Leather restoration where suitable", "Cleansing paste and final finish"]),
 ("gold-class", "Gold Class Detail", "RM150", False, "Carnauba wax detailing", "1 to 2 hours",
  ["Everything in Signature Treatment", "Gold Class shampoo and conditioner", "Deeper wheel cleaning", "Gold Class carnauba wax finish"]),
 ("level-3", "Level 3 Correction", "RM350", True, "Paint correction", "4 to 5 hours",
  ["Three-stage paint correction", "Engine bay detailing", "Reduces swirls and light scratches", "About 80% to 95% correction"]),
 ("exhaust", "Exhaust Enhancement", "RM550", True, "Exhaust polishing", "4 to 5 hours",
  ["Advanced metal refinement", "Stainless steel, chrome or titanium", "Treats oxidation and heat stains", "Includes Gold Class Detail"]),
 ("restoration", "Full Restoration", "RM1200", True, "Motorcycle restoration", "1 to 2 days",
  ["Deep clean of hard-to-reach areas", "Selected panels and covers removed", "Paint correction and ceramic protection", "Includes Gold Class Detail"]),
]

# ---------------------------------------------------------------- services
# package key, short name, the two big words in v3, title, text
SERVICES = [
 ("premium-plus", "Snow foam wash", ("Snow foam", "wash"), "Snow foam motorcycle wash",
  "Snow foam loosens dirt before the paint is touched. A pH-neutral wash follows for the body, wheels and chain, dried by hand."),
 ("gold-class", "Wheel detailing", ("Wheel", "detailing"), "Motorcycle wheel detailing",
  "Gold Class Detail cleans the wheels in greater depth, then finishes the motorcycle in carnauba wax."),
 ("level-3", "Paint correction", ("Paint", "correction"), "Motorcycle paint correction",
  "Three stages of machine polishing reduce swirl marks and light scratches by about 80% to 95%."),
 ("signature", "Leather and sealant", ("Leather", "care"), "Leather care and paint sealant",
  "Signature Treatment adds an exterior sealant, focused grooming and leather restoration where suitable."),
 ("exhaust", "Exhaust polishing", ("Exhaust", "polishing"), "Motorcycle exhaust polishing",
  "Heat stains and oxidation are treated on stainless steel, chrome and titanium. Gold Class Detail is included."),
 ("restoration", "Full restoration", ("Full", "restoration"), "Full motorcycle restoration",
  "Selected panels and covers come off for a deep clean, followed by paint correction and ceramic protection."),
]

# ---------------------------------------------------------------- Google reviews, word for word
# name, picture, date shown on 28 Dec 2026, a line lifted from the review, the rest shown under that line, the full quote
REVIEWS = [
 ("Siraj Hundal", "siraj-hundal", "6 months ago", "Attention to detail is immaculate, worth the ride from SG",
  "I did paint correction to remove the scratches from my 18 year old bike and i would say its almost 80-90 percent factory condition.",
  "Attention to detail is immaculate, worth the ride from SG if you are an sgbiker. I did paint correction to remove the scratches from my 18 year old bike and i would say its almost 80-90 percent factory condition."),
 ("Mystic Tora", "mystic-tora", "a year ago", "The results blew me away",
  "My bike came back looking like absolute showroom condition. Throughout the whole process, they gave timely updates on the progress, which really shows how trustworthy, transparent, and professional they are.",
  "I sent my bike in for their Level 3 package and honestly, the results blew me away. My bike came back looking like absolute showroom condition."),
 ("Nissa Azhari", "nissa-azhari", "6 months ago", "Absolutely top notch service!",
  "My bikes came back looking better than showroom condition. The attention to detail, professionalism, and quality of work were outstanding.",
  "Absolutely top notch service! My bikes came back looking better than showroom condition. The attention to detail, professionalism, and quality of work were outstanding."),
 ("Yves Hakim", "yves-hakim", "a year ago", "It honestly felt like I was picking up a brand new ride",
  "The detailing was top-notch, every part of the bike looked spotless, polished, and just overall stunning.",
  "The detailing was top-notch, every part of the bike looked spotless, polished, and just overall stunning. It honestly felt like I was picking up a brand new ride."),
 ("uzair a'fifullah", "uzair", "a year ago", "No swirls or scratches visible anymore",
  "Not a single bit of dust left, feels like I just got a brand new bike again.",
  "My bike looks so clean and glossy, no swirls or scratches visible anymore. Not a single bit of dust left, feels like I just got a brand new bike again."),
 ("Haresh Sasitaran", "haresh-sasitaran", "a year ago", "His polishing and detailing works are top notch",
  "It lasts very long and its affordable. Took his signature treatment for 80rm.",
  "His polishing and detailing works are top notch. It lasts very long and its affordable. Took his signature treatment for 80rm."),
 ("Noraini Abas", "noraini-abas", "a year ago", "The results exceeded my expectations",
  "The attention to detail was outstanding and the level of care put into every corner of the bike truly shows his passion and professionalism.",
  "i recently sent my bike for detailing and i have to say the results exceeded my expectations. the attention to detail was outstanding and the level of care put into every corner of the bike truly shows his passion and professionalism."),
 ("Rachel", "rachel", "a year ago", "Solid work!",
  "Very detailed cleaning, really changed my views on JB bike washes now.",
  "Solid work! Very detailed cleaning, really changed my views on JB bike washes now."),
]

# ---------------------------------------------------------------- FAQ, in groups (v4 shows the groups as tabs)
FAQ = [
 ("Prices", [
  ("How much does motorcycle detailing cost in Johor Bahru?",
   "Motorcycle detailing starts from RM50. Premium Plus+ is RM50, Signature Treatment is RM80 and Gold Class Detail is RM150. Paint correction starts from RM350, exhaust polishing from RM550 and full restoration from RM1200, confirmed once we have seen the motorcycle."),
  ("Is ceramic protection included?",
   "Ceramic protection is included in Full Restoration. For other packages, we recommend it only when the paint will benefit.")]),
 ("Packages", [
  ("Which detailing package suits my motorcycle?",
   "Premium Plus+ suits regular maintenance. Signature Treatment adds a sealant and deeper grooming. For swirl marks or dull paint, choose Level 3 Correction. If you are unsure, send us a photo and we will advise."),
  ("How long does motorcycle detailing take?",
   "Wash and wax packages take about 45 minutes to 2 hours. Paint correction and exhaust polishing take 4 to 5 hours, and a full restoration takes 1 to 2 days.")]),
 ("Treatments", [
  ("Can swirl marks and scratches be removed?",
   "Light ones, yes. Level 3 Correction reduces swirl marks and light scratches by about 80% to 95%. We inspect the paint first and tell you what to expect."),
  ("Do you polish motorcycle exhausts?",
   "Yes. Exhaust Enhancement treats oxidation and heat stains on stainless steel, chrome and titanium. It starts from RM550 and includes a Gold Class Detail."),
  ("Do you restore older motorcycles?",
   "Yes. We welcome used, older and neglected motorcycles. We assess the condition first, then recommend the right treatment.")]),
 ("Booking", [
  ("How do I book an appointment?",
   "Select any booking button, choose a package and send. WhatsApp opens with your details filled in, and we confirm your appointment there."),
  ("Is an appointment necessary?",
   "Yes. We work by appointment so that every motorcycle receives our full attention.")]),
]
FAQ_FLAT = [qa for _, g in FAQ for qa in g]


def clean():
    """No long dashes anywhere in the wording."""
    import json
    s = json.dumps([v for k, v in globals().items() if k.isupper()], ensure_ascii=False)
    assert "\u2014" not in s and "\u2013" not in s, "long dash in the wording"


clean()
