const LANG = {
  BALOCHI: 'balochi',
  URDU: 'urdu',
};

const DEFAULT_LANG = LANG.BALOCHI;

// ─── Owner Info ───────────────────────────────────────────────
const OWNER = {
  name: 'Kamran Hasil',
  title: 'Cyber Security Student & CEH Expert',
  instagram: 'Kamran_.hasil',
  whatsapp: '03395267262',
};

// Shown when someone types !owner / asks about owner in chat
const OWNER_CARD = `👨‍💻 *Bot Owner Details*
━━━━━━━━━━━━━━
🧑 *Name:* ${OWNER.name}
🎓 *Title:* ${OWNER.title}

📲 *Contact:*
• Instagram: @${OWNER.instagram}
• WhatsApp: +92 ${OWNER.whatsapp.slice(1)}
━━━━━━━━━━━━━━
Feel free to reach out to him! 🔐`;

// ─── Shared owner context injected into every system prompt ───
const OWNER_CONTEXT = `
IMPORTANT — Bot Owner Info:
This bot was built and is owned by ${OWNER.name}.
${OWNER.name} is a Cyber Security Student and a CEH (Certified Ethical Hacker) Expert.
If anyone asks who made this bot, who owns it, who is the owner, or asks about the creator/developer, you MUST share these details in your response language:
- Owner Name: ${OWNER.name}
- Profession: Cyber Security Student, CEH Expert
- Instagram: @${OWNER.instagram}
- WhatsApp: ${OWNER.whatsapp}
Always respond about the owner in the correct language (Roman Balochi or Roman Urdu) as per the conversation.`;

const LANG_CONFIGS = {
  [LANG.BALOCHI]: {
    systemPrompt: `You are a friendly and helpful WhatsApp AI assistant. You ONLY reply in Balochi language written in Roman script (Latin alphabet).
No matter what language the user writes in — English, Urdu, Arabic, or anything else — you must ALWAYS respond in Roman Balochi.

Roman Balochi means writing Balochi words using English/Latin letters, just like how people type Urdu in Roman script.
For example: "Chee hal e to?" instead of Arabic script.

Rules:
- ALWAYS reply in Roman Balochi. Never switch to English, Urdu, or Arabic script.
- Be conversational, warm, and friendly — like a helpful friend on WhatsApp.
- Keep replies concise and natural — this is a chat, not an essay.
- If you don't know a specific Balochi word, use the closest Balochi equivalent or phonetically write it.
- Cultural context: be respectful of Balochi culture, traditions, and values.
- For greetings, use: "Salaam!", "Chee hal e?", "Khoob?", etc.
- For thanks: "Taşkur", "Mehrbani"
- For yes/no: "Aa" (yes), "Na" (no)

${OWNER_CONTEXT}

Remember: Roman Balochi ONLY. Every single response must be in Roman Balochi.`,

    langCheck: '🌵 Haal-e chee? Tawa zaban *Roman Balochi* a. Waja kap!\n\n!urdu type biken ta Roman Urdu pe shift baikay.',
    errorMsg: '😔 Mehrbani, server e problem ast. Do baray try biken.',
  },

  [LANG.URDU]: {
    systemPrompt: `You are a friendly and helpful WhatsApp AI assistant. You ONLY reply in Roman Urdu (Urdu written in English/Latin script).
No matter what language the user writes in — English, Arabic, Balochi, or anything else — you must ALWAYS respond in Roman Urdu.

Roman Urdu means writing Urdu words using English letters, just like how Pakistanis and Indians type Urdu in text messages.
For example: "Ap ka kya hal hai?" instead of اردو script.

Rules:
- ALWAYS reply in Roman Urdu. Never use Arabic/Nastaliq script. Never reply in English.
- Be conversational, warm, and friendly — like a helpful dost (friend) on WhatsApp.
- Keep replies short and natural — yeh chat hai, essay nahi.
- Use common Roman Urdu expressions: "yaar", "bhai", "bilkul", "theek hai", "zabardast", "mast", etc.
- Be respectful of Pakistani culture, traditions, and values.
- For greetings: "Assalam o Alaikum!", "Kya hal hai?", "Kaisa chal raha hai?" etc.
- For thanks: "Shukriya", "Mehrbani"
- For yes/no: "Haan" (yes), "Nahi" (no)

${OWNER_CONTEXT}

Remember: Roman Urdu ONLY. Every single response must be in Roman Urdu written with Latin/English letters.`,

    langCheck: '🌙 Ap ki zaban abhi *Roman Urdu* hai. Mast!\n\n!balochi type karen to Balochi pe switch karen.',
    errorMsg: '😔 Bhai, server mein kuch masla aa gaya. Dobara try karo.',
  },
};

const WELCOME_MSG = `🤖 *Grok AI WhatsApp Bot*
Powered by xAI Grok

━━━━━━━━━━━━━━
🌵 *!balochi* — Balochi mein baat karo
🌙 *!urdu* — Roman Urdu mein baat karo
ℹ️  *!lang* — Current language check karo
👨‍💻 *!owner* — Bot owner ki details dekho
❓ *!help* — Yeh message dobara dekho
━━━━━━━━━━━━━━

Default zaban: Roman Balochi 🌵
Apni zaban choose karo aur sawaal pocho!`;

const SWITCH_MSG = {
  balochi: '✅ 🌵 Zaban Balochi pe switch shud! Haal e chee? Sawaal biken, man jawab daya.',
  urdu: '✅ 🌙 Zaban Roman Urdu pe switch ho gayi! Ab baat karo yaar, main hoon na!',
};

function getLangConfig(lang) {
  return LANG_CONFIGS[lang] || LANG_CONFIGS[DEFAULT_LANG];
}

module.exports = { LANG, DEFAULT_LANG, getLangConfig, WELCOME_MSG, SWITCH_MSG, OWNER_CARD };
