require('dotenv').config();
const { getLangConfig } = require('./lang');

const GROK_API_URL = 'https://api.x.ai/v1/chat/completions';

// ── Current active xAI models (as of May 2026) ──────────────
// grok-3 / grok-2 / grok-beta were RETIRED on May 15, 2026
// grok-4 family uses max_completion_tokens NOT max_tokens
const MODELS = [
  { id: 'grok-4',        useCompletionTokens: true  },
  { id: 'grok-4.3',      useCompletionTokens: true  },
  { id: 'grok-4-fast',   useCompletionTokens: true  },
  { id: 'grok-3-latest', useCompletionTokens: false },
];

/**
 * Call Grok API with automatic model fallback.
 * @param {string} userMessage
 * @param {string} lang     — 'balochi' | 'urdu'
 * @param {Array}  history  — [{role, content}]
 * @returns {Promise<string>}
 */
async function askGrok(userMessage, lang, history = []) {
  const apiKey = process.env.GROK_API_KEY;
  if (!apiKey) throw new Error('GROK_API_KEY is not set in .env');

  // Strip accidental non-ASCII chars (pasted Urdu/Arabic characters etc.)
  const cleanKey = apiKey.replace(/[^\x20-\x7E]/g, '').trim();
  if (!cleanKey) throw new Error('GROK_API_KEY contains invalid characters — use English letters only');

  const cfg = getLangConfig(lang);
  const messages = [
    { role: 'system', content: cfg.systemPrompt },
    ...history,
    { role: 'user', content: userMessage },
  ];

  let lastError = null;

  for (const model of MODELS) {
    try {
      // grok-4 family uses max_completion_tokens; older models use max_tokens
      const tokenParam = model.useCompletionTokens
        ? { max_completion_tokens: 1024 }
        : { max_tokens: 1024 };

      console.log(`[Grok] Trying model: ${model.id} ...`);

      const response = await fetch(GROK_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + cleanKey,
        },
        body: JSON.stringify({
          model: model.id,
          messages,
          temperature: 0.75,
          ...tokenParam,
        }),
      });

      if (!response.ok) {
        let errMsg = `HTTP ${response.status}`;
        try {
          const errBody = await response.json();
          errMsg = errBody?.error?.message || errMsg;
        } catch (_) {}

        // 401 = wrong key — no point trying other models
        if (response.status === 401) {
          throw new Error(`INVALID_KEY: ${errMsg}`);
        }

        // 429 = rate limit
        if (response.status === 429) {
          throw new Error(`RATE_LIMIT: ${errMsg}`);
        }

        // 403 / 404 / 400 with model name = try next model
        console.warn(`[Grok] "${model.id}" → ${response.status} — trying next...`);
        lastError = new Error(errMsg);
        continue;
      }

      const data = await response.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (!text) throw new Error('Empty response from Grok');

      console.log(`[Grok] ✅ Success with model: ${model.id}`);
      return text;

    } catch (err) {
      const msg = err.message || '';
      // Hard errors — stop immediately
      if (msg.startsWith('INVALID_KEY') || msg.startsWith('RATE_LIMIT') || msg === 'Empty response from Grok') {
        throw err;
      }
      lastError = err;
      continue;
    }
  }

  // All models failed — give a helpful diagnosis
  const lastMsg = lastError?.message || 'Unknown error';
  throw new Error(
    `ALL_MODELS_FAILED: ${lastMsg}\n\n` +
    `--- FIX STEPS ---\n` +
    `1. Go to console.x.ai → API Keys\n` +
    `2. Delete old key, create NEW key\n` +
    `3. Select: ALL models + ALL endpoints\n` +
    `4. Add credits (need at least $1 balance)\n` +
    `5. Update .env: GROK_API_KEY=xai-...\n` +
    `6. Restart: npm start`
  );
}

module.exports = { askGrok };
