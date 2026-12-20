# Data Model

The current MVP stores private manager messages as JSON records in `data/submissions.json`. For production, move these records to persistent storage before collecting real customer data.

## PostgreSQL sketch

```sql
CREATE TABLE restaurants (
  id                 UUID PRIMARY KEY,
  slug               TEXT UNIQUE NOT NULL,
  name               TEXT NOT NULL,
  area               TEXT,
  city               TEXT,
  google_place_id    TEXT,
  google_review_url  TEXT,
  manager_chat_id    BIGINT,
  created_at         TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE manager_messages (
  id               UUID PRIMARY KEY,
  restaurant_id    UUID REFERENCES restaurants(id),
  branch           TEXT,
  message          TEXT NOT NULL,
  guest_name       TEXT,
  guest_phone      TEXT,
  table_number     TEXT,
  device_hash      TEXT,
  delivery_status  TEXT,       -- sent | failed | not_configured
  created_at       TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX ON manager_messages (restaurant_id, created_at DESC);
```

## Notes

- Do not collect or store a rating in the review workflow.
- Topic selections used to request a draft are not persisted by the current MVP.
- Store contact details only when the guest chooses to provide them.
- Retain manager messages only as long as needed for follow-up and operational improvement.
- Avoid local ephemeral files for production data; use a database or persistent disk and define a retention policy.
