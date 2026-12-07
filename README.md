# Review Funnel

Mobile-first restaurant review funnel built for Biriyani Zone at `/r/biriyani-zone`.

## Run locally

```powershell
npm install
npm start
```

Open `http://localhost:3000/r/biriyani-zone`.

## Configuration

Optional environment variables:

- `RESTAURANT_NAME`, `RESTAURANT_AREA`, `RESTAURANT_CITY`
- `GOOGLE_REVIEW_URL`
- `APP_BASE_URL`
- `XAI_API_KEY`, `XAI_MODEL`
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_OWNER_CHAT_ID`
- `RATE_LIMIT_PER_HOUR`

Submissions are stored in `data/submissions.json`. Telegram and xAI integrations remain disabled until their environment variables are configured.

QR code: `http://localhost:3000/api/qr`

NFC or QR URLs can include tracking parameters:

- `/r/biriyani-zone?src=nfc&table=12`
- `/r/biriyani-zone?src=qr&table=12`

For temporary external testing, start the app with an isolated submission file and run
`cloudflared tunnel --url http://127.0.0.1:3000`. The generated HTTPS link is temporary
and only remains available while the tunnel process is running. Do not use this test
tunnel for real customer data.
