# Architecture

## Components

| Component | Responsibility |
|---|---|
| Frontend | Mobile-first web app (most traffic arrives via QR scan) |
| Backend API | Restaurant lookup, topic-based draft generation, private manager messages |
| Storage | Restaurant manager messages and rate-limit records |
| LLM service | Draft generation behind a provider interface |
| Telegram bot | Manager-group notifications for private messages |
| Restaurant page | Public SEO page with schema.org markup |

## Stack suggestion (not final)

- Frontend: Next.js (React) with Tailwind
- Backend: FastAPI (Python) or Next.js API routes
- Database: PostgreSQL
- Hosting: AWS (as noted on the whiteboard), e.g. a container service or Lambda behind an API gateway
- Queue (optional, phase 4): SQS for alert retries

## Request flow

```
Browser -> Backend /api/restaurants/{slug}
        -> /api/drafts (selected topics -> Gemini)
        -> /api/manager-messages (save -> Telegram group)
```

## LLM provider interface

```python
class DraftProvider(Protocol):
    def generate_draft(self, context: DraftContext) -> DraftResult: ...

class GeminiProvider:
    ...  # Gemini generateContent API, key from env

class OtherProvider:
    ...  # drop-in replacement later
```

Keep all prompt text and the provider choice in config so the swap is a one-line change.

## Environment variables

```
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
DATABASE_URL=
APP_BASE_URL=
RATE_LIMIT_PER_HOUR=
```

## Security and abuse

- API keys live server-side only. Never call Gemini or Telegram from the browser.
- Rate limit private manager messages by IP/device identifier.
- Validate the restaurant slug server-side.
- Allowlist topic keys before including them in the LLM prompt; treat all input as untrusted.
- Sanitize and escape private message text before it appears in Telegram.
- Collect names and phone numbers only when the customer opts in to share them.
- Save a manager message before attempting Telegram delivery and report delivery status.

## Multi-restaurant support

Use `restaurant_id` on every table from day one, even if there is only one restaurant at launch. Each restaurant has its own slug, Place ID, menu list, and owner Telegram chat ID.
