# -*- coding: utf-8 -*-
"""v2. The wording is shared by v2, v3 and v4: edit wording.py, then run python3 build.py in each version.
Only the parts that exist in this design alone (process, before and after films, aftercare) are written here."""
import wording as T

_wa = f"https://wa.me/{T.WA}"
BRAND = {"name": "MOTOSAKA", "full": "Motosaka Detailing", "phone_display": T.PHONE, "phone_raw": T.WA, "email": T.MAIL,
         "wa_text": T.WA_TEXT, "title": T.TITLE, "description": T.DESC}

NAV = [("Services", "#services"), ("Packages", "#packages"), ("Our work", "#work"), ("Reviews", "#reviews"), ("FAQ", "#faq"), ("Contact", "#contact")]
# label, href, small count (None = no count), reads as the current place
MENU = [("Home", "#top", None, True)] + [(t, h, None, False) for t, h in NAV]
MENU_FOOT = {"follow_label": "Follow us", "socials": [("Instagram", T.IG), ("TikTok", T.TT), ("WhatsApp", _wa)],
             "place": "Johor Bahru", "timezone": "Asia/Kuala_Lumpur"}

HERO = {
    "slogan_1": T.FACTS[1], "slogan_2": T.FACTS[2],
    "headline": "Premium *motorcycle detailing* in Johor Bahru",      # words wrapped in * are white
    "cta_title": "Motosaka Detailing", "cta_sub": T.LEAD, "cta_label": T.B_WA,
    "stats": [("5.0", "", "Google rating", "92 reviews"), ("RM50", "", "Starting price", "Premium Plus+")],
    "card_title": T.PACKAGES[1][1], "card_sub": T.PACKAGES[1][4], "card_video": "assets/video/reel2.mp4",
}
INTRO = T.ABOUT

WORK = {
    "label": T.WK_K, "headline": " ".join(T.WK_H), "body": T.WK_P, "note": "",
    "feature": {"kicker": T.PACKAGES[3][1], "title": T.SERVICES[2][3], "body": T.SERVICES[2][4], "img": "assets/img/gallery5.webp"},
    "wide": {"kicker": T.PACKAGES[0][1], "title": T.SERVICES[0][3], "body": T.SERVICES[0][4], "img": "assets/img/gallery12.webp"},
    "tiles": [("Race replica", "assets/img/gallery1.webp"), ("Cafe racer", "assets/img/gallery4.webp"), ("Sport bike", "assets/img/gallery7.webp"),
              ("Adventure bike", "assets/img/gallery11.webp"), ("Vintage scooter", "assets/img/gallery14.webp"), ("Superbike", "assets/img/gallery10.webp")],
    "marquee": "Motorcycle detailing in Johor Bahru", "cta": ("More on Instagram", T.IG),
}

PROCESS = {
    "label": "Our process", "headline": "How we detail your motorcycle",
    "body": "We wash every motorcycle, correct the paint and protect the finish, by appointment.", "note": "",
    "panels": [
        ("Inspection", "We check the paint, metal and leather first, then confirm the right treatment and the price.", "assets/img/gallery2.webp"),
        ("Snow foam wash", T.SERVICES[0][4], "assets/img/gallery6.webp"),
        ("Paint correction", T.SERVICES[2][4], "assets/img/gallery13.webp"),
        ("Wax protection", "A wax, sealant or ceramic layer is applied, depending on the package you choose.", "assets/img/gallery17.webp"),
    ],
    "cta": (T.B_PHOTO, _wa),
}

EXHAUST = {
    "label": T.SERVICES[4][1], "headline": T.SERVICES[4][3], "body": T.SERVICES[4][4],
    "sets": [("Before and after polishing", "Oxidation and heat stains treated across the headers.", "assets/video/exhaustbefore1.mp4", "assets/video/exhaustafter1.mp4"),
             ("Dull metal, brightened", "Built-up residue removed for a cleaner, brighter finish.", "assets/video/exhaustbefore2.mp4", "assets/video/exhaustafter2.mp4"),
             ("Shine restored", "Refined by hand and machine until the metal reflects again.", "assets/video/exhaustbefore3.mp4", "assets/video/exhaustafter3.mp4")],
    "spec": [("From RM550", T.PACKAGES[4][1]), ("4 to 5 hours", "Time needed"), ("Metals", "Stainless steel, chrome or titanium"), ("Included", "Gold Class Detail")],
    "cta": (T.B_BOOK, "#contact"),
}

REELS = {
    "label": "Inside the studio", "headline": "Motorcycle detailing in progress", "body": T.LEAD,
    "clips": [f"assets/video/reel{i}.mp4" for i in range(1, 7)], "cta": ("Follow our work on Instagram", T.IG),
}

_img = ["premiumplus", "signaturestandard", "goldclass", "level3correction", "signatureexhaust", "bespokefull"]
PACKAGES = {
    "label": T.PK_K, "headline": " ".join(T.PK_H), "body": T.PK_P, "note": "",
    "plans": [{"name": n, "price": p, "prefix": "From" if f else "", "blurb": line, "duration": t, "img": f"assets/img/svc-{im}.webp",
               "features": inc, "cta": T.B_BOOK_SHORT, "featured": k == "signature"} for (k, n, p, f, line, t, inc), im in zip(T.PACKAGES, _img)],
    "cta": (T.HELP_H + " " + T.B_PHOTO, _wa),
}

FAQ = {
    "label": T.FQ_K, "headline": " ".join(T.FQ_H), "body": T.FQ_P, "items": T.FAQ_FLAT,
    "aside": {"title": T.HELP_H, "body": T.HELP_P, "cta": T.B_PHOTO},
    "marquee": "Motorcycle detailing in Johor Bahru \u00b7 ",
}

_price = {k: (n, ("From " if f else "") + p, t) for k, n, p, f, _, t, _ in T.PACKAGES}
SERVICES = {
    "label": T.SV_K, "headline": " ".join(T.SV_H), "body": T.SV_P,
    "items": [(title, "{1} \u00b7 {0} \u00b7 {2}".format(*_price[k]), text, f"assets/img/sv-{im}.webp")
              for (k, _, _, title, text), im in zip(T.SERVICES, ["wash", "wheel", "paint", "leather", "exhaust", "restore"])],
    "cta": (T.B_BOOK, "#contact"),
}

REVIEWS = {
    "label": T.RV_K, "headline": " ".join(T.RV_H), "body": T.RV_P, "rating": "5.0",
    "items": [(n, d, p, full) for n, p, d, _, _, full in T.REVIEWS], "cta": ("Read our Google reviews", T.MAPS),
}

AFTERCARE = {
    "label": "Aftercare", "headline": "Care between appointments",
    "body": "A care kit for the weeks after your visit, and a loyalty card for returning riders.",
    "cards": [
        {"title": "Refresh Care Kit", "lede": "Included with Gold Class Detail and above.",
         "body": "A compact kit that keeps your motorcycle clean and fresh between appointments.",
         "img": "assets/img/carekit.webp", "meta": [("Included with", "Gold Class Detail and above"), ("Purpose", "Care after detailing")],
         "points": ["Keeps the finish cleaner after regular rides", "Compact enough to store at home or on the bike"]},
        {"title": "Loyalty card", "lede": "For returning riders.",
         "body": "Collect a stamp at each visit and work towards a complimentary wash.",
         "img": "assets/img/loyalty-back.webp", "meta": [("Earn", "One stamp per visit"), ("Reward", "Premium and Signature wash")],
         "points": ["A stamp for every return visit", "Rewards unlock as the card fills"]},
    ],
    "cta": (T.B_BOOK, "#contact"),
}

CONTACT = {
    "label": T.CT_K, "headline": " ".join(T.CT_H), "body": T.CT_P, "kicker": T.FORM["package"],
    "offer_title": "Our services", "offers": [s[1] for s in T.SERVICES],
    "form_fields": [("name", "text", T.FORM["name"], True), ("bike", "text", T.FORM["bike"] + ", for example Yamaha Y16", True), ("when", "text", T.FORM["when"] + " (optional)", False)],
    "package_label": T.FORM["package"], "package_default": "Not sure yet, please advise", "submit": T.B_SEND, "legal": T.FORM_P,
    "socials": [("Instagram", T.IG), ("TikTok", T.TT), ("WhatsApp", _wa), ("Email", "mailto:" + T.MAIL)],
}

FOOTER = {
    "blurb": T.FOOT,
    "cols": [("On this page", [(t, h) for t, h in NAV]), ("Follow", [("Instagram", T.IG), ("TikTok", T.TT), ("WhatsApp", _wa)])],
    "copyright": T.COPY,
}
