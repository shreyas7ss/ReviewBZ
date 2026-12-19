# Telegram Alerts

Owner gets notified when a rating is 3 or below, or when any customer chooses "send privately."

## Setup

1. Create a bot with BotFather. Keep its token private and store it only in the server-side `.env` as `TELEGRAM_BOT_TOKEN`.
2. The owner opens the bot and sends `/start` so the bot is allowed to message them.
3. Set `TELEGRAM_CHAT_ID` in `.env` (the older `TELEGRAM_OWNER_CHAT_ID` key is also supported). To find the chat ID, send `/start` to the bot, then run this from the project directory; it prints chat IDs only, not message content or the token:

   ```powershell
   node -e "require('dotenv').config({quiet:true}); fetch('https://api.telegram.org/bot'+process.env.TELEGRAM_BOT_TOKEN+'/getUpdates').then(r=>r.json()).then(data=>console.log([...new Set((data.result||[]).map(update=>update.message?.chat?.id).filter(Boolean))])).catch(error=>{console.error(error.message);process.exit(1)})"
   ```

4. Restart the server after changing `.env`. The backend sends alerts with the Telegram Bot API `sendMessage` method. See the [Telegram Bot API docs](https://core.telegram.org/bots/api).

If a bot token was pasted into a chat or otherwise exposed, revoke it with BotFather and generate a replacement. Never paste the replacement into chat, commit it, or put it in frontend code.

## Alert message format

```
New feedback: {restaurant name}
Rating: {rating}/5   |   {visit_type}   |   {time}

Food: {food}
Service: {service}
Ambience: {ambience}
Value: {value}
Dish: {dish}

Optional private feedback from guest:
"{free_text}"

Tags: {tags}
Reply /resolve {short_id} once handled.
```

Keep the message under Telegram's length limit and escape user text so it can't break formatting.

## Behaviour

- Send a private owner alert immediately when a submitted rating is at or below `REVIEW_ALERT_THRESHOLD` (defaults to 3), or when a customer chooses "send privately." This owner-feedback channel is separate from the public Google review link, which remains available to every rating.
- Retry failed sends (log `delivery_status` in `alerts`).
- `/resolve <id>` marks `owner_resolved = true`; optionally ask for a short note.
- Weekly digest (phase 3): count of ratings at 3 or below, top feedback tags, unresolved items.

## Privacy

- Don't send customer contact details unless the customer opted in to be contacted.
- Alerts go only to the linked owner chat; verify the chat ID matches the restaurant before sending.
