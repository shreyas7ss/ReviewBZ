# Compliance and Policy

The original sketch had two features that conflict with platform and consumer-protection rules. This file records what changed and why. I'm not a lawyer, so have someone check this before launch.

## 1. Review gating

**Original idea:** rating >= 3 goes to Google, rating < 3 goes only to the owner.

**Problem:** Google's policy prohibits discouraging negative reviews or selectively soliciting positive ones. Reports indicate Google can remove reviews, block new reviews, or show warnings on the profile for this.

**Design rule:** this tool collects customer feedback for the restaurant. Every customer sees the same Google review link on the final screen; ratings of 3 or below are also sent privately to the owner through Telegram. The private owner-feedback channel is additional and does not remove or delay the public link.

## 2. AI-generated reviews

**Original idea:** the LLM generates a unique review that we post.

**Problem:** the FTC's 2024 rule on fake reviews covers reviews that misrepresent who wrote them, including AI-generated ones, and carries per-violation civil penalties. Google also says it prohibits content that isn't a genuine experience. The FTC rule is US law; India-specific rules have not been checked.

**Design rules:**
- The LLM only drafts, using the customer's own answers.
- The customer can edit, rewrite fully, or skip the draft.
- The customer posts from their own Google account. We never post on their behalf.
- Never invent dishes, staff names, or details the customer didn't give.

## 3. Steering content

Google's policy says merchants shouldn't request that specific content be included in reviews. Stuffing SEO keywords into drafts would push toward this.

**Design rule:** get specificity from real questions ("which biryani did you have?") instead of injecting keywords. SEO work happens on our own restaurant page and the Business Profile (see `05-llm-draft-generation.md`).

## 4. Other Google rules to respect

- No incentives (discounts, freebies) in exchange for reviews.
- No pressure to review while the customer is still on the premises.
- No staff quotas for reviews.
- The QR code on the receipt is fine; Google suggests receipts itself.

## Compliance checklist (use in QA)

- [ ] Same Google link shown for all ratings
- [ ] Draft is editable and skippable
- [ ] No auto-posting
- [ ] No incentive language anywhere in the UI or messages
- [ ] Draft prompt forbids invented details
- [ ] Ratings of 3 or below are sent privately to the owner without hiding or delaying the Google link
- [ ] No scripted or required wording in any review request

Sources are in `08-sources.md`.
