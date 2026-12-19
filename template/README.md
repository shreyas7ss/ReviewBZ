# Stitch UI template

This folder contains the review experience's frontend only:

- `index.html` — page shell and brand header
- `styles.css` — responsive visual styling
- `app.js` — rating, questionnaire, AI-draft, and final-review screens
- `STITCH_PROMPT.md` — copy-ready design brief for Stitch

For a redesign, give Stitch all three frontend files as context and paste the brief from `STITCH_PROMPT.md`. Keep the API calls in `app.js` as integration placeholders; credentials and LLM requests belong on the server, not in browser code.

The app's AI draft endpoint requires `GEMINI_API_KEY` on the server. Without it, the UI shows an unavailable state and allows guests to write their own review or continue without a draft.
