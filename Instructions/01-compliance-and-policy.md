# Compliance and Policy

The original sketch had two features that conflict with platform and consumer-protection rules. This file records what changed and why. I'm not a lawyer, so have someone check this before launch.

## 1. Review gating

**Original idea:** use customer sentiment to decide whether to send them to Google or to the owner.

**Problem:** Google's policy prohibits discouraging negative reviews or selectively soliciting positive ones. Reports indicate Google can remove reviews, block new reviews, or show warnings on the profile for this.

**Design rule:** the first screen offers two equal, voluntary options: Google review help or a private manager message. Do not request a star rating before the choice, and do not use selected topics to hide, delay, or change access to Google.

## 2. AI-generated reviews

**Original idea:** the LLM generates a unique review that we post.

**Problem:** the FTC's 2024 rule on fake reviews covers reviews that misrepresent who wrote them, including AI-generated ones, and carries per-violation civil penalties. Google also says it prohibits content that isn't a genuine experience. The FTC rule is US law; India-specific rules have not been checked.

**Design rules:**
- The LLM only suggests editable text from topics the customer selected.
- The customer can edit, rewrite fully, or skip the draft.
- The customer posts from their own Google account. We never post on their behalf.
- Never invent dishes, staff names, or details the customer didn't give.

## 3. Steering content

Google's policy says merchants shouldn't request that specific content be included in reviews. Stuffing SEO keywords into drafts would push toward this.

**Design rule:** don't require specific wording or SEO keywords. The current topic chips and AI-generated suggestion may still be considered a request for specific review content; verify this design against Google's current policy before public launch. The customer must remain free to ignore, edit, or skip the draft. SEO work happens on the restaurant's own page and Business Profile (see `05-llm-draft-generation.md`).

## 4. Other Google rules to respect

- No incentives (discounts, freebies) in exchange for reviews.
- No pressure to review while the customer is still on the premises.
- No staff quotas for reviews.
- The QR code on the receipt is fine; Google suggests receipts itself.

## Compliance checklist (use in QA)

- [ ] Two equal options shown before asking about the experience
- [ ] No star rating collected before or during path selection
- [ ] Google action is never hidden, delayed, or changed based on answers
- [ ] Draft is editable and skippable
- [ ] No auto-posting
- [ ] No incentive language anywhere in the UI or messages
- [ ] Draft prompt forbids invented details
- [ ] Private manager messages are voluntary and are not tied to Google review selection
- [ ] No scripted or required wording in any review request

Sources are in `08-sources.md`.
