const { LANG, DEFAULT_LANG } = require('./lang');

// In-memory store: userId → { lang, greeted, history }
// For production, replace with Redis or a database
const store = new Map();

function getSession(userId) {
  if (!store.has(userId)) {
    store.set(userId, {
      lang: DEFAULT_LANG,
      greeted: false,
      history: [],
    });
  }
  return store.get(userId);
}

function updateSession(userId, updates) {
  const current = getSession(userId);
  store.set(userId, { ...current, ...updates });
}

function getUserLang(userId) {
  return getSession(userId).lang;
}

function setUserLang(userId, lang) {
  updateSession(userId, { lang });
}

module.exports = { getSession, updateSession, getUserLang, setUserLang };
