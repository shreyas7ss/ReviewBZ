# Build Phases

## Phase 1: MVP (no LLM)
- [ ] Restaurant record + slug route `/r/{slug}`
- [ ] Rating screen and questionnaire (all ratings see the same questions)
- [ ] Low-rating free-text step
- [ ] Final screen with Google review link (same for everyone)
- [ ] Save submissions to DB
- [ ] Telegram bot + owner linking + alert for ratings <= 3
- [ ] QR code generator per restaurant
- [ ] Basic rate limiting

## Phase 2: Draft assistant
- [ ] `DraftProvider` interface + Gemini implementation
- [ ] Draft prompt and JSON output validation
- [ ] Editable draft UI with "rewrite myself" and "skip"
- [ ] Copy-to-clipboard + open Google link
- [ ] Fallback when the LLM fails
- [ ] Prompt test set (see `05-llm-draft-generation.md`)

## Phase 3: Owner insights
- [ ] Owner dashboard: private-feedback inbox, resolved/unresolved
- [ ] `/resolve` command in Telegram
- [ ] Trends by category (food, service, etc.) over time
- [ ] Weekly digest message
- [ ] Public restaurant page with schema.org markup

## Phase 4: Hardening and scale
- [ ] Swap or add LLM providers
- [ ] Multi-restaurant onboarding flow
- [ ] Alert retry queue
- [ ] Multilingual questionnaire
- [ ] Abuse monitoring and anomaly checks
- [ ] Legal review of the AI-assisted draft flow

## Definition of done for launch
- [ ] Everything in the compliance checklist (`01-compliance-and-policy.md`) passes
- [ ] Owner has tested the Telegram alerts end to end
- [ ] QR code tested on real phones, at the restaurant, on slow mobile data
