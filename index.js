const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { askGrok } = require('./grok');
const { getUserLang, setUserLang, getSession, updateSession } = require('./session');
const { LANG, getLangConfig, WELCOME_MSG, SWITCH_MSG, OWNER_CARD } = require('./lang');

console.log('\n🤖 Starting WhatsApp Bot (Grok AI — Balochi & Roman Urdu)\n');

const client = new Client({
  authStrategy: new LocalAuth({ clientId: 'grok-bot' }),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
});

// ─── QR Code ────────────────────────────────────────────────
client.on('qr', (qr) => {
  console.log('\n📱 Scan this QR code in WhatsApp > Linked Devices:\n');
  qrcode.generate(qr, { small: true });
});

// ─── Ready ───────────────────────────────────────────────────
client.on('ready', () => {
  console.log('\n✅ WhatsApp Bot is LIVE! Powered by Grok AI\n');
  console.log('   Commands users can send:');
  console.log('   !balochi  — Switch to Balochi replies');
  console.log('   !urdu     — Switch to Roman Urdu replies');
  console.log('   !lang     — Check current language');
  console.log('   !owner    — Show owner details');
  console.log('   !help     — Show help message\n');
});

// ─── Auth failure ────────────────────────────────────────────
client.on('auth_failure', () => {
  console.error('❌ Auth failed. Delete the .wwebjs_auth folder and restart.');
});

// ─── Message handler ─────────────────────────────────────────
client.on('message', async (msg) => {
  // Ignore group messages (optional — remove this line to support groups)
  if (msg.isGroupMsg) return;

  const userId = msg.from;
  const text   = msg.body.trim();
  const lower  = text.toLowerCase();

  // ── Language switch commands ─────────────────────────────
  if (lower === '!balochi' || lower === '/balochi') {
    setUserLang(userId, LANG.BALOCHI);
    await msg.reply(SWITCH_MSG.balochi);
    return;
  }

  if (lower === '!urdu' || lower === '/urdu') {
    setUserLang(userId, LANG.URDU);
    await msg.reply(SWITCH_MSG.urdu);
    return;
  }

  if (lower === '!lang' || lower === '/lang') {
    const lang = getUserLang(userId);
    const cfg  = getLangConfig(lang);
    await msg.reply(cfg.langCheck);
    return;
  }

  if (lower === '!help' || lower === '/help' || lower === 'help') {
    await msg.reply(WELCOME_MSG);
    return;
  }

  if (lower === '!owner' || lower === '/owner' || lower === 'owner') {
    await msg.reply(OWNER_CARD);
    return;
  }

  // ── First-time user: send welcome + ask language ─────────
  const session = getSession(userId);
  if (!session.greeted) {
    updateSession(userId, { greeted: true });
    await msg.reply(WELCOME_MSG);
    return;
  }

  // ── Skip non-text (stickers, images, etc.) ───────────────
  if (!text || msg.type !== 'chat') return;

  // ── Get current language ─────────────────────────────────
  const lang = getUserLang(userId);
  const cfg  = getLangConfig(lang);

  // ── Typing indicator ─────────────────────────────────────
  const chat = await msg.getChat();
  await chat.sendStateTyping();

  try {
    const reply = await askGrok(text, lang, getSession(userId).history || []);

    // Save last 10 turns in session memory
    const history = getSession(userId).history || [];
    history.push({ role: 'user', content: text });
    history.push({ role: 'assistant', content: reply });
    if (history.length > 20) history.splice(0, 2); // keep last 10 turns
    updateSession(userId, { history });

    await chat.clearState();
    await msg.reply(reply);

  } catch (err) {
    await chat.clearState();
    console.error('Grok API Error:', err.message);

    // Send specific error message to user based on error type
    let userMsg = cfg.errorMsg;
    const e = err.message || '';

    if (e.includes('INVALID_KEY') || e.includes('401') || e.includes('Invalid API key')) {
      userMsg = '❌ *API Key Error (401)*\n\nGROK_API_KEY galat hai ya expired.\n.env mein sahi key daalo aur npm start karo.';
    } else if (e.includes('ALL_MODELS_FAILED') || e.includes('403')) {
      userMsg =
        '❌ *API Access Error*\n\n' +
        'Fix karo:\n' +
        '1. console.x.ai → API Keys\n' +
        '2. Purani key DELETE karo\n' +
        '3. NEW key banao → ALL models + ALL endpoints\n' +
        '4. Account credits add karo (min $1)\n' +
        '5. .env update → npm start';
    } else if (e.includes('RATE_LIMIT') || e.includes('429')) {
      userMsg = '⏳ *Rate Limit* — Thora ruko, dobara try karo.';
    } else if (e.includes('not set') || e.includes('invalid characters')) {
      userMsg = '⚙️ *Setup Error* — GROK_API_KEY .env mein sahi set karo.';
    } else if (e.includes('403') || e.includes('All Grok models')) {
      userMsg =
        '❌ *403 Forbidden — Access Denied*\n\n' +
        'Fix karo:\n' +
        '1. console.x.ai pe jao\n' +
        '2. API Keys → apni key delete karo\n' +
        '3. New key banao → *ALL models* aur *ALL endpoints* select karo\n' +
        '4. .env mein update karo\n' +
        '5. Bot restart karo: npm start';
    } else if (e.includes('429') || e.includes('Rate limit')) {
      userMsg = '⏳ *Rate Limit* — Thora ruko aur dobara try karo.';
    } else if (e.includes('GROK_API_KEY is not set')) {
      userMsg = '⚙️ *Setup Error* — GROK_API_KEY .env mein set nahi hai. Bot ko sahi se configure karo.';
    }

    await msg.reply(userMsg);
  }
});

// ─── Start ───────────────────────────────────────────────────
client.initialize();
