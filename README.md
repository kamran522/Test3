# 🤖 WhatsApp Grok AI Bot
### Roman Balochi & Roman Urdu — Powered by xAI Grok

---

## 📦 Features

- **WhatsApp integration** via `whatsapp-web.js` (no WhatsApp Business API needed)
- **Grok AI** (xAI) as the brain — fast, smart responses
- **Roman Balochi** 🌵 — Balochi language in Latin/English script
- **Roman Urdu** 🌙 — Urdu language in Latin/English script
- Per-user language preference (each user has their own setting)
- Conversation memory (last 10 turns remembered)
- Typing indicator while Grok is thinking
- Simple commands: `!balochi`, `!urdu`, `!lang`, `!help`

---

## 🚀 Quick Setup

### 1. Prerequisites

- **Node.js v18+** — [nodejs.org](https://nodejs.org)
- **Grok API Key** — [console.x.ai](https://console.x.ai)
- A **WhatsApp account** to link

### 2. Install

```bash
# Clone or download this folder, then:
cd whatsapp-grok-bot
npm install
```

> ⚠️ `whatsapp-web.js` installs Chromium automatically. First install takes 2–3 minutes.

### 3. Configure API Key

```bash
# Copy the example env file
cp .env.example .env

# Open .env and paste your Grok API key
nano .env
# Set: GROK_API_KEY=xai-your-actual-key-here
```

### 4. Run the Bot

```bash
npm start
```

A **QR code** will appear in your terminal.

### 5. Link WhatsApp

1. Open **WhatsApp** on your phone
2. Go to **Settings → Linked Devices → Link a Device**
3. Scan the QR code in your terminal
4. ✅ Bot is now live!

---

## 💬 User Commands

| Command | Action |
|---------|--------|
| `!balochi` | Switch to Roman Balochi replies |
| `!urdu` | Switch to Roman Urdu replies |
| `!lang` | Check current language |
| `!help` | Show help & command list |

Any other message → Grok AI replies in the selected language.

---

## 📁 File Structure

```
whatsapp-grok-bot/
├── index.js       ← Main bot (WhatsApp events & message handler)
├── grok.js        ← Grok API caller
├── lang.js        ← System prompts & language config
├── session.js     ← Per-user state (language, history)
├── package.json
├── .env.example
└── .gitignore
```

---

## ⚙️ Customization

### Add more languages
In `lang.js`, add a new entry to `LANG_CONFIGS` and update `LANG`, `SWITCH_MSG`, and `WELCOME_MSG`.

### Group chat support
In `index.js`, remove or comment out this line:
```js
if (msg.isGroupMsg) return;
```

### Persistent sessions (production)
Replace the `Map` in `session.js` with a Redis or SQLite store so sessions survive restarts.

### Change Grok model
In `grok.js`, change `MODEL` to any xAI model (e.g. `grok-2-latest`, `grok-3-mini-latest`).

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| QR code not showing | Make sure Node 18+ is installed |
| Auth fails on restart | Delete `.wwebjs_auth/` folder and re-scan QR |
| "GROK_API_KEY not set" | Check your `.env` file exists and has the key |
| Puppeteer error on Linux | Run: `sudo apt install -y libnss3 libatk1.0-0 libgbm1 libasound2` |
| Bot stops responding | Restart with `npm start`, WhatsApp may have disconnected |

---

## 📌 Notes

- This uses **whatsapp-web.js** which automates the WhatsApp Web interface. It is unofficial and not affiliated with WhatsApp/Meta.
- Sessions are stored **in memory** — restart clears language preferences.
- For production use, add Redis/SQLite for persistent sessions.

---

## 🔑 Get Your Grok API Key

1. Go to [console.x.ai](https://console.x.ai)
2. Sign in / create account
3. Create an API key
4. Paste it in your `.env` file

---

*Built with ❤️ using whatsapp-web.js + xAI Grok*
