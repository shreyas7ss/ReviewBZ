# Biriyani Zone: customer feedback flow (design handoff)

Mobile-first web page opened by a QR code at the restaurant. Frame size in the designs is 390 x 844 (phone).
Every screen must fit one phone screen with no scrolling (use 100dvh, and check at 360 x 640).
On desktop: centered column, max-width 420px.

## Folder contents

- `images/`   PNG of every screen (00-all-screens.png shows them side by side)
- `screens/`  Reference HTML for each screen. Open in a browser. Chips and links work. Use for exact sizes, spacing and colors. Rebuild properly in your own project.
- `assets/logo.png`  The logo (oval, transparent corners)
- `fonts/`    Poppins (400, 500, 600) and Cormorant Garamond (600, 600 italic). Both are open source (Google Fonts).

## The flow

1. Welcome (`01-welcome`): two identical cards.
   - "Leave a Google Review" goes to the Google path.
   - "Message Our Manager" goes to the Manager path.
2. Google path
   - 2A Pick (`02a-google-pick`): customer taps topics (chips).
   - 3A Draft (`03a-google-draft`): AI writes a review draft from the chosen topics. Customer can edit it. Button "Copy and open Google" copies the text and opens the Google write-review page.
3. Manager path
   - 2B Message (`02b-manager-message`): form.
   - 3B Sent (`03b-manager-sent`): confirmation.

## Rules that must not change (Google review policy)

- The two cards on the welcome screen must look identical in size, style and weight.
- Do NOT ask for a star rating or anything about the visit before the two options. No filtering of who gets sent to Google.
- The topic chips must include both groups: "What you liked" and "What could be better". Do not make it positive-only.
- The AI draft must only use what the customer picked. It must not invent praise or add details. The customer can edit freely and posts the review themselves. Nothing is posted automatically.
- No incentives (discounts, freebies) in exchange for a review.

## Screen details

### 01 Welcome
- Cream page, logo 132px (no ring, no glow), heading "Thanks for dining with us" 26px.
- Two cards: icon circle 44px, title 16px/600, one short description 13px, arrow.
- Card text: "Done in 10 seconds, with AI to help." and "Need something fixed right now? Tell us instantly."

### 02a Pick
- Back arrow top left. Progress dots (1 of 3). Heading "Tap what you want to mention". Line "AI writes your review in seconds."
- Chips (min height 44px). Selected = maroon with cream text. Unselected = outlined.
- Group "What you liked": Taste, Biriyani, Portion size, Service, Ambience, Value for money, Cleanliness, Quick service.
- Group "What could be better": Waiting time, Pricing, Spice level, Seating.
- Button "Write my review" is disabled (grey) until at least one chip is selected. Hint under it: "Pick at least one to continue."
- In the design, Taste, Biriyani and Service are pre-selected only to show the selected look. In the real page, nothing is pre-selected.

### 03a Draft
- Progress dots (2 of 3). Editable text box with the AI draft (the text shown is a sample).
- "Copy and open Google": copy the text to the clipboard, then open the Google review link for the restaurant (see Placeholders below).
- "Change my picks" goes back to Pick.
- Show a loading state while the AI writes (not designed yet: simple "Writing your review..." text is enough). Show an error and a retry button if the AI call fails.

### 02b Message
- Heading "Need something fixed?". Fields: message (required), name (optional), phone (optional).
- Button "Send to our team now". Disable it while the message is empty. Show an error if sending fails.
- Add a hidden honeypot field and basic rate limiting (spam protection).

### 03b Sent
- Confirmation and a "Back to start" button.

## Backend

- Manager messages are sent to a Telegram group (owner, manager and staff are members) through a Telegram bot (sendMessage). Include: the message, name, phone, time, and the restaurant branch if there is more than one. Keep the bot token on the server, never in the page.
- AI draft: the server calls the AI with the selected topics only and returns the draft text. Keep the API key on the server.

## Colors and type

| Use | Value |
|---|---|
| Maroon (page, buttons, selected chips) | #6E2E22 |
| Cream (welcome page, cards) | #F7EBD8 |
| Card white | #FFFBF3 |
| Card border | #E2D0B2 |
| Input background | #FFFAF0 |
| Input border | #CDB594 |
| Heading text | #3A1D14 |
| Body text | #5E4034 |
| Disabled button | #E4D3B8 (text #6B5445) |
| Gold (tick only) | #F2C14E |

Fonts: Cormorant Garamond 600 for headings, Poppins 400/500/600 for everything else.
Minimum tap size 44px. Button height 56px, radius 16px.

## Placeholders to fill in

- Google review link: `https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID` (replace with the restaurant's Place ID).
- Telegram bot token and chat id.
- One review page per branch, if there are several outlets.
