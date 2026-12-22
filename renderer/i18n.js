/* i18n - English + Bahasa Malaysia (MS) */
const STRINGS = {
  en: {
    appTitle: 'Capri Desktop',
    menuTalk: 'Talk to Capri',
    menuSettings: 'Settings',
    menuClose: 'Close',
    chatPlaceholder: 'Type a message...',
    chatSend: 'Send',
    idleHangingOut: 'Hanging out',
    idleNapping: 'Napping',
    idleBlinking: 'Blinking',
    settingsLanguage: 'Language',
    langEnglish: 'English',
    langBahasaMalaysia: 'Bahasa Malaysia',
    btnOK: 'OK',
    btnClose: 'Close',
    listening: 'Listening...',
    thinking: 'Thinking...',
    welcome: 'Hi! I\'m Capri.',
    perchOnWindow: 'Perch on window',
    dismiss: 'Dismiss',
    errorOccurred: 'Something went wrong.',
  },
  ms: {
    appTitle: 'Capri',
    menuTalk: 'Bercakap',
    menuSettings: 'Tetapan',
    menuClose: 'Tutup',
    chatPlaceholder: 'Ketik sesuatu di sini...',
    chatSend: 'Hantar',
    idleHangingOut: 'Santai di sini',
    idleNapping: 'Tidur sekejap',
    idleBlinking: 'Kedip mata',
    settingsLanguage: 'Bahasa',
    langEnglish: 'Inggeris',
    langBahasaMalaysia: 'Bahasa Melayu',
    btnOK: 'OK',
    btnClose: 'Tutup',
    listening: 'Dengar...',
    thinking: 'Fikir...',
    welcome: 'Hai, saya Capri!',
    perchOnWindow: 'Duduk di tetingkap',
    dismiss: 'Luangkan',
    errorOccurred: 'Terjadi ralat.',
  },
};

let currentLang = 'en';

function t(key) {
  const dict = STRINGS[currentLang] || STRINGS.en;
  return dict[key] !== undefined ? dict[key] : STRINGS.en[key] || key;
}

function setLang(lang) {
  if (STRINGS[lang]) currentLang = lang;
  return currentLang;
}

function getLang() { return currentLang; }

window.i18n = { t, setLang, getLang };
