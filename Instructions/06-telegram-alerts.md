# Telegram Alerts

Owner gets notified when a rating is below 3, or when any customer chooses "send privately."

## Setup

1. Create a bot with BotFather and keep the token server-side (see the [Telegram Bot API docs](https://core.telegram.org/bots/api)).
2. Link the owner: the owner opens the bot and sends `/start <restaurant-link-code>`. The backend stores their chat ID in `restaurants.owner_telegram_chat_id`.
3. Send alerts with the Bot API `sendMessage` method.

## Alert message format

```
New feedback: {restaurant name}
Rating: {rating}/5   |   {visit_type}   |   {time}

Food: {food}
Service: {service}
Ambience: {ambience}
Value: {value}
Dish: {dish}

What they didn't like:
"{free_text}"

Tags: {tags}
Reply /resolve {short_id} once handled.
```

Keep the message under Telegram's length limit and escape user text so it can't break formatting.

## Behaviour

- Send immediately on submission completion, or after a short delay if the customer is still editing.
- Retry failed sends (log `delivery_status` in `alerts`).
- `/resolve <id>` marks `owner_resolved = true`; optionally ask for a short note.
- Weekly digest (phase 3): count of low ratings, top complaint tags, unresolved items.

## Privacy

- Don't send customer contact details unless the customer opted in to be contacted.
- Alerts go only to the linked owner chat; verify the chat ID matches the restaurant before sending.
