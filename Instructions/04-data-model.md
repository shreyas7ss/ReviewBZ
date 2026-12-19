# Data Model

PostgreSQL sketch.

```sql
CREATE TABLE restaurants (
  id                 UUID PRIMARY KEY,
  slug               TEXT UNIQUE NOT NULL,
  name               TEXT NOT NULL,
  area               TEXT,
  city               TEXT,
  google_place_id    TEXT,
  google_review_url  TEXT,            -- official link from Business Profile if available
  owner_telegram_chat_id BIGINT,
  menu_items         JSONB,           -- list of dishes for the "which dish?" question
  created_at         TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE submissions (
  id              UUID PRIMARY KEY,
  restaurant_id   UUID REFERENCES restaurants(id),
  rating          SMALLINT CHECK (rating BETWEEN 1 AND 5),
  answers         JSONB,              -- questionnaire answers
  free_text       TEXT,               -- optional private feedback for ratings of 3 or below
  visit_type      TEXT,               -- dine_in | takeaway | delivery
  draft_text      TEXT,               -- LLM draft shown to the customer
  final_action    TEXT,               -- opened_google | sent_private | both | abandoned
  completed       BOOLEAN DEFAULT false,
  device_hash     TEXT,
  created_at      TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE alerts (
  id              UUID PRIMARY KEY,
  submission_id   UUID REFERENCES submissions(id),
  channel         TEXT DEFAULT 'telegram',
  sent_at         TIMESTAMPTZ,
  delivery_status TEXT,               -- pending | sent | failed
  owner_resolved  BOOLEAN DEFAULT false,
  resolved_note   TEXT,
  resolved_at     TIMESTAMPTZ
);

CREATE INDEX ON submissions (restaurant_id, created_at DESC);
CREATE INDEX ON submissions (restaurant_id, rating);
```

## Example `answers` JSON

```json
{
  "food": "great",
  "service": "okay",
  "ambience": "good",
  "value": "good",
  "dish": "Chicken Dum Biryani",
  "visit_type": "dine_in"
}
```

## Notes

- `draft_text` stores what the LLM produced. The customer's edited final text is not stored unless they opt in, since it is posted on Google by them.
- Keep owner-feedback submissions forever (they are the owner's improvement log). Review retention for the rest later.
- Add a `language` column when multilingual support starts.
