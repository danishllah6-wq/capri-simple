/* Capri Simple - app logic */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const companion = $('#companion');
  const chatPanel = $('#chatPanel');
  const settingsPanel = $('#settingsPanel');
  const chatLog = $('#chatLog');
  const chatInput = $('#chatInput');
  const idleLabel = $('#idleLabel');
  const status = $('#status');

  // Buttons
  const btnTalk = companion;
  const btnCloseChat = $('#btnCloseChat');
  const btnCloseSettings = $('#btnCloseSettings');
  const btnSettings = $('#btnSettings');
  const btnMinimize = $('#btnMinimize');
  const btnClose = $('#btnClose');
  const btnSend = $('#btnSend');
  const langBtns = $$('.lang-btn');
  const toggleAot = $('#toggleAot');

  let state = 'idle'; // idle | talking | thinking
  let blinkTimer = null;
  let idleState = 'hangingOut'; // hangingOut | napping | blinking

  // ---- i18n rendering ----
  function renderLang() {
    $('#appTitle').textContent = i18n.t('appTitle');
    chatInput.placeholder = i18n.t('chatPlaceholder');
    $('#lblLanguage').textContent = i18n.t('settingsLanguage');
    $('#lblAlwaysOnTop').textContent = i18n.t('menuSettings'); // placeholder label
    $('#hSettings').textContent = i18n.t('menuSettings');
    $('#hTalk').textContent = i18n.t('menuTalk');

    langBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === i18n.getLang());
    });
    toggleAot.textContent = i18n.t('btnOK');
  }

  // ---- idle animation ----
  function setIdleState(s) {
    idleState = s;
    companion.classList.remove('idle-blink');
    status.classList.remove('show');
    clearTimeout(blinkTimer);
    if (s === 'blinking') {
      companion.classList.add('idle-blink');
      idleLabel.textContent = i18n.t('idleBlinking');
      status.textContent = i18n.t('idleBlinking');
      status.classList.add('show');
    } else if (s === 'napping') {
      idleLabel.textContent = i18n.t('idleNapping');
      status.textContent = i18n.t('idleNapping');
      status.classList.add('show');
    } else {
      idleLabel.textContent = i18n.t('idleHangingOut');
    }
  }

  // Randomly cycle idle states
  function idleLoop() {
    const states = ['hangingOut', 'hangingOut', 'hangingOut', 'blinking', 'napping'];
    const next = states[Math.floor(Math.random() * states.length)];
    setIdleState(next);
    const delay = next === 'napping' ? 5000 : next === 'blinking' ? 3000 : 6000;
    setTimeout(idleLoop, delay);
  }

  // ---- chat ----
  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'msg ' + who;
    div.textContent = text;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
    return div;
  }

  function setTyping(show) {
    let t = chatLog.querySelector('.msg.typing');
    if (show && !t) {
      t = addMsg(i18n.t('thinking'), 'typing');
    } else if (!show && t) {
      t.remove();
    }
  }

  function capriReply(userMsg) {
    const m = userMsg.toLowerCase();
    let reply = i18n.t('errorOccurred');
    if (/hi|hello|hai|hey/.test(m)) reply = i18n.t('welcome');
    else if (/siapa nama|what.?s? your name|nama/.test(m)) reply = 'Saya Capri, rakan desktop anda.';
    else if (/apa khabar|how are you/.test(m)) reply = 'Saya baik-baik, terima kasih!';
    else if (/bye|selamat tinggal/.test(m)) reply = 'Selamat tinggal!';
    else if (/bagus|good/.test(m)) reply = 'Terima kasih!';
    else reply = 'Menarik. Ceritakan lebih lanjut.';
    setTyping(false);
    setTimeout(() => addMsg(reply, 'capri'), 700);
  }

  function sendUserMsg() {
    const text = chatInput.value.trim();
    if (!text) return;
    addMsg(text, 'me');
    chatInput.value = '';
    state = 'thinking';
    setTyping(true);
    setTimeout(() => capriReply(text), 900);
    state = 'idle';
  }

  btnSend.addEventListener('click', sendUserMsg);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendUserMsg();
  });

  btnCloseChat.addEventListener('click', () => { chatPanel.classList.add('hidden'); $('#scrim').classList.remove('show'); });
  btnCloseSettings.addEventListener('click', () => { settingsPanel.classList.add('hidden'); $('#scrim').classList.remove('show'); });

  companion.addEventListener('click', () => {
    state = 'talking';
    setIdleState('hangingOut');
    chatPanel.classList.remove('hidden');
    $('#scrim').classList.add('show');
    chatInput.focus();
    addMsg(i18n.t('welcome'), 'capri');
  });

  btnSettings.addEventListener('click', () => {
    settingsPanel.classList.remove('hidden');
    $('#scrim').classList.add('show');
    renderLang();
  });

  // language switching
  langBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const lang = b.dataset.lang;
      i18n.setLang(lang);
      renderLang();
      if (window.capri && window.capri.onLanguageChange) {
        // notify main (no-op here; persisted in memory)
      }
    });
  });

  toggleAot.addEventListener('click', () => {
    const pressed = toggleAot.getAttribute('aria-pressed') === 'true';
    toggleAot.setAttribute('aria-pressed', String(!pressed));
    toggleAot.textContent = !pressed ? i18n.t('btnOK') : i18n.t('btnClose');
    if (window.capri) window.capri.setAlwaysOnTop(!pressed);
  });

  btnMinimize.addEventListener('click', () => { if (window.capri) window.capri.minimize(); });
  btnClose.addEventListener('click', () => { if (window.capri) window.capri.quit(); });

  // ---- init ----
  renderLang();
  setIdleState('hangingOut');
  idleLoop();

  // welcome on first load
  setTimeout(() => addMsg(i18n.t('welcome'), 'capri'), 800);
})();
