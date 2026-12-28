# -*- coding: utf-8 -*-
"""All wording for v4. Edit here, then run: python3 build.py"""
WA = "60124058765"
WA_TEXT = "Hi Motosaka, I'd like to book my bike in."
WA_PHOTO = "Hi Motosaka, I'm not sure which package I need. Here's a photo of my bike:"
IG = "https://www.instagram.com/motosakadetailing"
TT = "https://www.tiktok.com/@motosakadetailing"
MAPS = "https://www.google.com/maps/search/?api=1&query=Motosaka+Detailing+Studio+Johor+Bahru"
MAIL = "motosakadetailing@gmail.com"
PHONE = "+60 12-405 8765"
URL = "https://zebwan.github.io/motosaka-detailing-v2/v4/"
TITLE = "Motorcycle Detailing in Johor Bahru | Motosaka Detailing"
DESC = ("Motorcycle detailing in Johor Bahru from RM50. Snow foam wash, paint correction, exhaust polishing "
        "and wax protection by appointment. Book on WhatsApp.")

BAR = ("By appointment", "Motorcycle detailing in Johor Bahru from RM50", "Book a slot")
NAV = [("Packages", "#packages"), ("Price list", "#prices"), ("Services", "#services"), ("Our work", "#work"), ("Reviews", "#reviews"), ("FAQ", "#faq")]
H1 = ["Motorcycle detailing", "in Johor Bahru"]

# ring sentence: plain words, or (word, key) for the ones that light up
RING = [["We", ("wash", "a"), "your bike,"], [("correct", "b"), "the paint and", ("protect", "c")], ["the finish, by appointment."]]
RING_LABELS = [("a", "Wash and detail"), ("b", "Paint correction"), ("c", "Wax and protection")]

# key, name, price, "from"?, treatment, time, inclusions, photo alt
PACKAGES = [
 ("premium-plus", "Premium Plus+", "RM50", False, "Snow foam wash and wax", "45 min to 1 hour",
  ["pH-neutral wash with snow foam", "Wheels, chain and key areas cleaned", "Hand-dried with ceramic wax finish", "Leather conditioning and engine dressing"], "Clean motorcycle wheel after a detailing wash"),
 ("signature", "Signature Treatment", "RM80", False, "Wash and sealant", "1 hour to 1 hour 45 min",
  ["Everything in Premium Plus+", "Exterior sealant and focused grooming", "Leather restoration where suitable", "Cleansing paste and final finish"], "BMW sport motorcycle after a wash and sealant treatment"),
 ("gold-class", "Gold Class Detail", "RM150", False, "Carnauba wax detailing", "1 to 2 hours",
  ["Everything in Signature Treatment", "Gold Class shampoo and conditioner", "Deeper wheel cleaning", "Gold Class carnauba wax finish"], "Red Ducati motorcycle after carnauba wax detailing"),
 ("level-3", "Level 3 Correction", "RM350", True, "Paint correction", "4 to 5 hours",
  ["Three-stage paint correction", "Engine bay detailing", "Targets swirls, marks and light scratches", "About 80% to 95% correction"], "Red motorcycle tank after paint correction"),
 ("exhaust", "Exhaust Enhancement", "RM550", True, "Exhaust polishing", "4 to 5 hours",
  ["Advanced metal refinement", "Stainless steel, chrome or titanium", "Treats oxidation and heat stains", "Includes Gold Class Detail"], "Polished motorcycle exhaust headers"),
 ("restoration", "Full Restoration", "RM1200", True, "Motorcycle restoration", "1 to 2 days",
  ["Deep clean of hard-to-reach areas", "Selected panels and covers removed", "Paint correction and ceramic protection", "Includes Gold Class Detail"], "Silver Vespa scooter after full restoration"),
]
# prefix, number, suffix, label
NUMBERS = [("", "5.0", "", "Google rating"), ("", "92", "", "Google reviews"), ("RM", "50", "", "Starting price"),
           ("", "6", "", "Detailing packages"), ("", "95", "%", "Swirl correction, up to about"), ("", "45", " min", "Quickest wash")]
ABOUT = ("Motosaka is a motorcycle detailing studio in Johor Bahru. We wash, polish, correct and restore bikes by appointment, "
         "from scooters to superbikes. Prices are confirmed before we start.")

# services film: package key, short name (list), title, what we do, then the labels that point at the bike:
# (across, down) in shares of the film picture at that stop, label, side the label sits on
SERVICES = [
 ("premium-plus", "Wash", "Snow foam motorcycle wash", "Snow foam lifts the dirt before we touch the paint. Then a pH-neutral wash for the body, wheels and chain, dried by hand.",
  [(.545, .35, "Snow foam", "r"), (.625, .72, "Wheels and chain", "r")]),
 ("gold-class", "Wheels", "Wheel and rim cleaning", "Gold Class Detail cleans deeper into the wheels, then finishes the bike with a carnauba wax coat.",
  [(.625, .24, "Carnauba wax finish", "l"), (.585, .57, "Deeper wheel cleaning", "l")]),
 ("level-3", "Paint", "Paint correction", "Three-stage machine polishing for swirl marks and light scratches. It removes about 80% to 95% of them.",
  [(.56, .27, "Swirls and light scratches", "l"), (.47, .72, "Three-stage polishing", "l")]),
 ("signature", "Seat and tank", "Leather care and paint sealant", "Signature Treatment adds an exterior sealant and leather restoration where suitable to the full wash.",
  [(.565, .66, "Leather care", "l"), (.70, .40, "Exterior sealant", "l")]),
 ("exhaust", "Exhaust", "Motorcycle exhaust polishing", "We remove heat stains and oxidation from stainless steel, chrome and titanium. Gold Class Detail is included.",
  [(.69, .47, "Heat stains and oxidation", "r"), (.53, .55, "Polished metal", "l")]),
 ("restoration", "Full bike", "Full motorcycle restoration", "Selected panels and covers come off for a deep clean, then paint correction and ceramic protection.",
  [(.555, .36, "Paint and ceramic protection", "r"), (.40, .56, "Hard-to-reach areas", "l")]),
]
WORK_H = ["Motorcycles detailed at", "our Johor Bahru studio."]
WORK = [("t1", "Vintage scooter", "Silver vintage scooter after detailing"), ("t2", "Cafe racer", "Green cafe racer after detailing"),
        ("t3", "Naked bike", "White naked motorcycle after detailing"), ("t4", "Adventure bike", "Adventure motorcycle after detailing"),
        ("t5", "Race replica", "Blue race replica motorcycle after detailing"), ("t6", "Streetfighter", "Red streetfighter motorcycle after detailing"),
        ("t7", "Sport bike", "Black sport motorcycle after polishing"), ("t8", "Superbike", "White and blue superbike after detailing")]

# Google reviews, word for word (whole sentences). name, picture, date shown on 28 Dec 2026, text
REVIEWS = [
 ("Siraj Hundal", "siraj-hundal", "6 months ago", "Attention to detail is immaculate, worth the ride from SG if you are an sgbiker. I did paint correction to remove the scratches from my 18 year old bike and i would say its almost 80-90 percent factory condition."),
 ("Nissa Azhari", "nissa-azhari", "6 months ago", "Absolutely top notch service! My bikes came back looking better than showroom condition. The attention to detail, professionalism, and quality of work were outstanding."),
 ("Haresh Sasitaran", "haresh-sasitaran", "a year ago", "His polishing and detailing works are top notch. It lasts very long and its affordable. Took his signature treatment for 80rm."),
 ("Yves Hakim", "yves-hakim", "a year ago", "The detailing was top-notch, every part of the bike looked spotless, polished, and just overall stunning. It honestly felt like I was picking up a brand new ride."),
 ("brandon lim", "brandon-lim", "5 months ago", "went for gold class detail. when they said this guy doesn’t miss a spot, he DOESNT miss a spot!"),
 ("Mohamad nurFitri Zulkifli", "nurfitri-zulkifli", "a year ago", "Locally owned business, absolutely professional and did an outstanding job! I had a bike accident and got a deep scratch But they made it look like a brand new!"),
 ("Rachel", "rachel", "a year ago", "Solid work! Very detailed cleaning, really changed my views on JB bike washes now."),
 ("Adrian Ching", "adrian-ching", "a year ago", "Return customer. Consistent, Quality cleaning and polishing services. Friendly and professional. Appointment follow up with timely update."),
]
FAQ = [
 ("Prices", [
  ("How much does motorcycle detailing cost in Johor Bahru?", "Our motorcycle detailing starts from RM50. Premium Plus+ is RM50, Signature Treatment is RM80 and Gold Class Detail is RM150. Paint correction starts from RM350, exhaust polishing from RM550 and full restoration from RM1200, confirmed after we see the bike."),
  ("Is ceramic protection included?", "Ceramic protection is included in Full Restoration. For other packages, we will recommend it if your paint needs it.")]),
 ("Packages", [
  ("Which detailing package is right for my bike?", "Premium Plus+ suits regular maintenance. Signature Treatment adds sealant and deeper grooming. For swirl marks or dull paint, choose Level 3 Correction. If you are not sure, send us a photo."),
  ("How long does motorcycle detailing take?", "Wash and maintenance packages usually take one to two hours. Paint correction takes 4 to 5 hours, and a full motorcycle restoration takes one to two days.")]),
 ("Treatments", [
  ("Can you remove swirl marks and scratches?", "Yes, light ones. Level 3 Correction removes about 80% to 95% of swirls, marks and light scratches. We check the paint first and tell you what to expect."),
  ("Do you polish motorcycle exhausts?", "Yes. Exhaust Enhancement treats oxidation and heat stains on stainless steel, chrome and titanium. It starts from RM550 and includes a Gold Class Detail."),
  ("Do you restore old or neglected motorcycles?", "Yes. We accept used and older bikes. We check the condition first, then recommend the right treatment.")]),
 ("Booking", [
  ("How do I book an appointment?", "Tap any booking button, choose a package and send. WhatsApp opens with your message ready, and we confirm your slot there."),
  ("Do I need an appointment?", "Yes, we work by appointment. Message us on WhatsApp with your bike model and preferred day.")]),
]
# extra words the package finder understands
FIND = {"premium-plus": "wash clean dirty mud dust foam snow chain wheel cheap basic regular scooter", "signature": "wash sealant leather seat shine groom",
        "gold-class": "wax carnauba gloss shine protect shampoo", "level-3": "swirl swirls scratch scratches paint polish dull marks correction engine",
        "exhaust": "exhaust pipe header rust heat stain chrome titanium stainless metal oxidation", "restoration": "old restore restoration neglected ceramic coating full panels deep vintage used"}
