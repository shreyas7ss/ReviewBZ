# Review Funnel

Mobile-first restaurant feedback tool built for Biriyani Zone at `/r/biriyani-zone`. Ratings of 3 or below are sent privately to the owner through Telegram; every guest retains the same optional Google review link.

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
- `GEMINI_API_KEY`, `GEMINI_MODEL`
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (`TELEGRAM_OWNER_CHAT_ID` is also supported)
- `REVIEW_ALERT_THRESHOLD` (defaults to `3`, valid values are `1` through `5`)
- `RATE_LIMIT_PER_HOUR`

Edit the ignored `.env` file and add your Gemini API key, then restart with `npm start`. If `.env` is missing, copy `.env.example` first. The default model is `gemini-2.5-flash`; override it with `GEMINI_MODEL` if needed. Keep `.env` private and never put provider keys in frontend code.

To enable private Telegram alerts, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` to `.env`. By default, ratings of 3 or below trigger an alert; set `REVIEW_ALERT_THRESHOLD` to change the cutoff. The bot must be started by the owner first. See `Instructions/06-telegram-alerts.md` for setup details. If a bot token was shared in chat, revoke it with BotFather and use a newly generated token.

Submissions are stored in `data/submissions.json`. Gemini draft generation and Telegram alerts remain disabled until their environment variables are configured.

QR code: `http://localhost:3000/api/qr`

NFC or QR URLs can include tracking parameters:

- `/r/biriyani-zone?src=nfc&table=12`
- `/r/biriyani-zone?src=qr&table=12`

For temporary external testing, start the app with an isolated submission file and run
`cloudflared tunnel --url http://127.0.0.1:3000`. The generated HTTPS link is temporary
and only remains available while the tunnel process is running. Do not use this test
tunnel for real customer data.

## UI design skill

The `unslop` skill is included in `.agents/skills/unslop` for compatible coding agents.
It is licensed under CC BY 4.0; see its included `LICENSE` for attribution terms.

For Claude Code, the project declares the `heydamir/unslop` marketplace in
`.claude/settings.json`. With Claude Code installed, run these once from the project root:

```powershell
claude plugin marketplace add heydamir/unslop
claude plugin install unslop@heydamir --scope project
```

Claude Code CLI is not installed in this environment, so the Claude plugin installation
could not be run or validated here.
