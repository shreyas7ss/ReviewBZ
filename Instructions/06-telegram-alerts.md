# Telegram Manager Messages

The manager Telegram group receives customer messages submitted through the private support path. This notification is independent from the Google review path; no rating is collected or used to route guests.

## Setup

1. Create a bot with BotFather. Keep its token private and store it only in the server-side `.env` as `TELEGRAM_BOT_TOKEN`.
2. Add the bot to the manager group and grant it permission to send messages.
3. Set `TELEGRAM_CHAT_ID` to the manager group's chat ID. The older `TELEGRAM_OWNER_CHAT_ID` key is also supported. To find the group ID, add the bot, send a message in the group, then run this from the project directory; it prints chat IDs only, not message content or the token:

   ```powershell
   node -e "require('dotenv').config({quiet:true}); fetch('https://api.telegram.org/bot'+process.env.TELEGRAM_BOT_TOKEN+'/getUpdates').then(r=>r.json()).then(data=>console.log([...new Set((data.result||[]).map(update=>update.message?.chat?.id).filter(Boolean))])).catch(error=>{console.error(error.message);process.exit(1)})"
   ```

4. Restart the server after changing `.env`. The backend sends messages with Telegram Bot API `sendMessage`.

If a bot token was pasted into a chat or otherwise exposed, revoke it with BotFather and generate a replacement. Never paste the replacement into chat, commit it, or put it in frontend code.

## Message format

Each notification includes the restaurant and branch, timestamp, optional table number, guest message, and any name or phone number the guest chose to provide.

## Delivery behavior and privacy

- Save the manager message before attempting Telegram delivery.
- The confirmation screen distinguishes successful Telegram delivery from saved messages that could not be notified automatically.
- Rate-limit manager submissions. Use a hidden honeypot field as an additional spam check.
- Escape guest-provided values before sending HTML-formatted Telegram messages.
- Name and phone are optional; only guests who provide them are choosing to share that information with the manager team.
- Send notifications only to the configured manager group. Verify the chat ID before public launch.
- Use persistent server storage before relying on local JSON files for real customer messages.
