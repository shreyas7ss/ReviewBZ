# Restaurant Context: Biryani Zone (Bengaluru)

Compiled from public web sources. **Confirm the items marked "to confirm" with the owner.**

## Important: which outlet?

Biryani Zone (also spelled Biriyani Zone) is a multi-outlet brand. magicpin lists about 19 other outlets besides the Whitefield one. Outlets that appear in public listings include Marathahalli, Whitefield, Electronic City, Kudlu Gate (opposite the metro station), Varthur Main Rd and Yelahanka. The shared Google link couldn't be opened from here, so **the exact outlet is to confirm.**

Design implication: one Google Place ID per outlet, so the data model's `restaurants` table should be per outlet (add a `brand` field to group them).

## Basics
- Name: Biryani Zone (spelling varies: Biriyani Zone)
- City: Bengaluru
- Outlet / area: to confirm
- Google Place ID: to confirm (from the owner's Business Profile)
- Owner name and Telegram handle: to confirm
- Cuisines: Biryani, Andhra, North Indian, Chinese, Kebab, Seafood, Desserts
- Style: casual dining, AC seating, takeaway and home delivery
- Opening hours: to confirm (one listing shows 11:30 AM to 4:00 PM, likely incomplete)
- Typical spend: about ₹700 for two (Whitefield listing); a Google reviewer at Yelahanka noted ₹200-400 per person
- Public ratings: about 4.0-4.1 (magicpin Whitefield; Restaurant Guru shows 4.1 on Google for the Kudlu Gate outlet)

## Famous dishes (what customers mention most)
- Hyderabadi dum biryani, chicken or mutton (Tripadvisor lists it as the famous dish)
- Chicken biryani, both bone-in and boneless
- Mutton biryani (praised for value)
- Veg biryani and mushroom biryani (several reviewers rate the veg biryani highly)
- Guntur Chicken Biriyani [Boneless] (listed on the Whitefield menu)

## Menu items to seed the "which dish?" question

**Biryanis**
- Hyderabadi Chicken Dum Biryani
- Boneless Chicken Biryani
- Guntur Chicken Biryani (Boneless)
- Mutton Biryani
- Hyderabadi Veg Biryani
- Mushroom Biryani
- Paneer Biryani
- Chicken Tikka Biryani

**Starters and kebabs**
- Tandoori Chicken
- Lasuni Chicken
- Chilli Chicken
- Chicken Tikka
- Hara Bhara Kebab
- Phuket Fish
- Lemon Chicken

**Curries, breads, sides**
- Butter Chicken
- Mushroom Masala
- Egg Curry
- Stuffed Kulcha
- Aloo Paratha
- Egg Fried Rice
- Raita

**Desserts and drinks**
- Gajar Ka Halwa
- Fresh Lime Juice

The menu varies by outlet and I only saw partial lists, so **get the actual menu from the owner** and replace this list.

Sample prices seen on listings (may be outdated and outlet-specific): Guntur Chicken Biriyani ₹280, Hyderabadi Veg Biriyani ₹275, Egg Fried Rice ₹275, Stuffed Kulcha and Aloo Paratha ₹94, Hyderabadi Chicken Dum Biryani regular ₹369 (Kudlu Gate, per a customer message).

## What customers praise
- Biryani taste and aroma, including the veg and mushroom versions
- Value for money, especially mutton biryani
- Fast home delivery (one reviewer reported under 30 minutes)
- Friendly, efficient staff
- Clean, simple setup (Kudlu Gate)

## Recurring complaints (useful for the low-rating questionnaire)
- Inconsistent quality day to day (dry biryani, too oily or heavy masala)
- Wrong order delivered or substituted
- Chicken freshness doubts
- Slow service on North Indian dishes
- Some mentions of cleanliness
- A customer who said feedback sent to the restaurant got no reply

## Questionnaire suggestions for Biryani Zone

These are my suggestions based on the review themes above, not facts from the owner.

- Which dish did you have? (menu list above)
- Biryani quality: flavour / spice level / portion / dryness
- Freshness of meat or veg
- Order accuracy (right dish delivered?)
- Wait time or delivery time
- Service and staff behaviour
- Cleanliness
- Value for money
- Visit type: dine-in / takeaway / delivery
- Low rating only: free text plus tags (taste, freshness, wrong order, slow, hygiene, staff, price)

## Brand and theme (from the table stand design)

Source: the uploaded "Slanted table stand (portrait)" PDF, 600 x 900 pt (2:3). The PDF is a single flattened image, so there are no live fonts or text; colours below were sampled from the artwork and fonts are matched by eye. **Verify against the owner's brand files.**

**Logo**
- Dark brown oval badge with a white earthen pot (handi) on flames, ladle sticking out
- "Biriyani zone" in white script lettering
- Note: the logo spells it "Biriyani", while the stand copy says "biryani". Match whichever spelling the Google Business Profile uses for the name.

**Stand copy**
- Headline: "Good biryani deserves a good word."
- Tagline: "Review us on Google."
- Five gold stars
- Two entry tiles: "TAP YOUR PHONE" (NFC icon) and "SCAN TO REVIEW" (QR code, still a placeholder in the file)

**Palette (sampled)**

| Role | Hex |
|---|---|
| Page background (cream) | `#F4E8D2` |
| Bottom panel (maroon) | `#6D2D21` |
| Logo badge (dark brown) | `#44261E` |
| Headline text (deep brown) | `#3A1E13` |
| Tagline (terracotta) | `#B25228` |
| Stars (gold) | `#B78A2D` |
| NFC tile (light cream) | `#F1E2CE` |
| QR tile | `#FFFFFF` |
| Border / divider (tan) | `#DEC49A` |
| Label text on maroon | `#F5E6D1` |

**Typography (visual match, not confirmed)**
- Headline: high-contrast serif, close to Cormorant Garamond
- Tagline: the italic of the same serif, in terracotta
- Labels: uppercase, letter-spaced geometric sans, close to Poppins

**Style notes**
- Warm, short, understated copy with a play on "a good word"
- Rounded tiles, an arched top on the maroon panel, thin inset border
- Food-first, no stock photos

**What this means for the website**
- Reuse the same palette, serif and sans pairing, and the logo badge at the top of every screen
- Landing screen echoes the stand: logo, "Good biryani deserves a good word.", gold stars as the rating control
- Maroon for primary buttons, terracotta for secondary text and links, cream for backgrounds
- Make the first screen's copy consistent with the stand: it says "Review us on Google", so show a visible "Skip and go straight to Google" link on the first screen (see `01-compliance-and-policy.md`)

## Languages
- English, Kannada, Hindi (to confirm). Bengaluru customers commonly use all three.

## Entry points and placement
- Table stand (confirmed by the design): NFC tap and QR scan, both opening the same funnel URL for the outlet
- Track which one was used (`?src=nfc` or `?src=qr`) and, if each table gets its own stand, the table number
- Still to confirm: receipts and delivery packaging

## Sources
- Tripadvisor, Biryani Zone Bengaluru: https://www.tripadvisor.com/Restaurant_Review-g297628-d8648004-Reviews-Biryani_Zone-Bengaluru_Bangalore_District_Karnataka.html
- Tripadvisor, Biriyani Zone, Varthur Main Rd: https://www.tripadvisor.com/Restaurant_Review-g297628-d5068838-Reviews-Biriyani_Zone-Bengaluru_Bangalore_District_Karnataka.html
- magicpin, Whitefield menu, outlets and prices: https://magicpin.in/Bangalore/Whitefield/Restaurant/Biriyani-Zone/store/504393/menu
- Restaurant Guru, Yelahanka: https://restaurant-guru.in/Biriyani-Zone-Bengaluru-14
- Restaurant Guru, Kudlu Gate: https://restaurant-guru.in/Biriyani-Zone-Bengaluru-19
- Wanderlog, Kudlu Gate outlet: https://wanderlog.com/place/details/9592755/biriyani-zone