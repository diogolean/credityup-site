/*! CY LP-01 post-Offerwall chat (page 89 only). Loaded ONLY after the first Offerwall completes. No keys in this file. */
(function (w, d) {
  'use strict';
  if (w.__cyChatWidget) return;
  var b = d.body;
  if (!b || !b.classList.contains('page-id-89')) return;
  w.__cyChatWidget = 1;

  var CFG = w.cyLp01Chat || {};
  var API = CFG.api || '/wp-json/cy-chat/v1/reply';
  var TIMEOUT_MS = 12000;
  var MAX_SENDS = 12;          // AI replies per page view (cost guard)
  var NAME = 'Maya';

  var LABELS = {
    quick_casual: 'something casual',
    serious_relationship: 'a serious relationship',
    age_18_30: '18 to 30',
    age_31_50: '31 to 50',
    age_50_plus: '50+',
    verified_secure: 'verified, secure profiles',
    people_nearby: 'people nearby'
  };
  var answers = Array.isArray(w.__cyChatAns) ? w.__cyChatAns : [];
  function profile() {
    return answers.map(function (v) { return LABELS[v] || ''; }).filter(Boolean).join(', ').slice(0, 120);
  }
  function greeting() {
    var goal = answers.indexOf('serious_relationship') !== -1 ? 'a serious relationship'
      : answers.indexOf('quick_casual') !== -1 ? 'something more casual' : '';
    var base = goal
      ? 'Hi, I\u2019m ' + NAME + ' \uD83D\uDC95 I saw you\u2019re looking for ' + goal + '. Want a few tips to find the right match faster?'
      : 'Hi, I\u2019m ' + NAME + ' \uD83D\uDC95 I saw you just finished the quiz. Want a few tips to find the right match faster?';
    return base;
  }
  var CHIPS = ['Tips to find a good match', 'How do I spot fake profiles?', 'What should I write in my bio?'];

  var FALLBACKS = [
    [/fake|scam|verif|safe|safety/i, 'Check for verified badges, be wary of anyone who moves the chat off the app quickly or asks for money, and video chat before meeting. Have you noticed anything that felt off?'],
    [/bio|profile|photo/i, 'Use a clear photo of your face, add one or two specific details you enjoy, and end with an easy question someone can answer. What would you like your profile to say about you?'],
    [/text|reply|message|ghost/i, 'A good texting pace is one both people can keep without anxiety; if it swings a lot, it is okay to ask kindly what rhythm works for them. What does their current pace feel like to you?'],
    [/first date|meet|date idea/i, 'Keep a first date short and easy to extend, like a walk or coffee, in a public place. What kind of setting would feel most like you?'],
    [/match|find|tip|app/i, 'Matches come faster when your profile shows what you are looking for and you send a first message about something specific you noticed. What kind of person are you hoping to meet?']
  ];
  function fallback(text) {
    for (var i = 0; i < FALLBACKS.length; i++) if (FALLBACKS[i][0].test(text)) return FALLBACKS[i][1];
    return 'Thanks for sharing that. Small, consistent steps usually tell you more than big gestures. What would you like help with next?';
  }

  function teaser() {
    if (answers.indexOf('serious_relationship') !== -1) return 'Looking for something serious? I have a tip for you \uD83D\uDC8C';
    if (answers.indexOf('quick_casual') !== -1) return 'Want better matches for casual dates? Ask me \uD83D\uDC8C';
    if (answers.indexOf('verified_secure') !== -1) return 'Want to spot real, verified profiles? Ask me \uD83D\uDC8C';
    if (answers.indexOf('people_nearby') !== -1) return 'Want to meet people near you? I can help \uD83D\uDC8C';
    return 'Your match tips are ready \uD83D\uDC8C Tap to chat with ' + NAME;
  }

  // ---------- styles (injected only now) ----------
  var css = ''
    + '#cy-chat,#cy-chat *{box-sizing:border-box;text-transform:none!important;letter-spacing:normal!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'
    + '#cy-chat{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147482000;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none}'
    + '#cy-chat button{text-transform:none!important;letter-spacing:normal!important;box-shadow:none!important;min-height:0!important;line-height:1.3!important}'
    + '#cy-chat .cy-dock{display:flex;flex-direction:column;align-items:flex-end;gap:8px}'
    + '#cy-chat .cy-teaser{pointer-events:auto;position:relative;display:flex;align-items:center;gap:6px;max-width:min(280px,calc(100vw - 40px));background:#fff;color:#2b1a2f;border:1px solid #f0d9f3;border-radius:14px;padding:9px 8px 9px 12px;box-shadow:0 8px 26px rgba(176,124,255,.35);font-size:13.5px;line-height:1.35;cursor:pointer;animation:cypop .35s ease both}'
    + '#cy-chat .cy-teaser:after{content:"";position:absolute;right:22px;bottom:-6px;width:11px;height:11px;background:#fff;border-right:1px solid #f0d9f3;border-bottom:1px solid #f0d9f3;transform:rotate(45deg)}'
    + '#cy-chat .cy-teaser-x{border:0;background:transparent;color:#9a86a0;font-size:17px;line-height:1;cursor:pointer;padding:2px 4px;flex:none}'
    + '#cy-chat .cy-launch{pointer-events:auto;position:relative;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;padding:0;width:58px;height:58px;background:linear-gradient(135deg,#ff4fd8,#b07cff);cursor:pointer;box-shadow:0 8px 24px rgba(176,124,255,.5)!important;animation:cypulse 2.2s ease-out infinite}'
    + '#cy-chat .cy-launch .cy-av{width:58px;height:58px;font-size:24px;background:transparent}'
    + '#cy-chat .cy-dot{position:absolute;right:2px;bottom:3px;width:13px;height:13px;border-radius:50%;background:#2ecc71;border:2px solid #fff}'
    + '#cy-chat .cy-badge{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#ff2d6f;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #fff}'
    + '@keyframes cypulse{0%{box-shadow:0 0 0 0 rgba(255,79,216,.55),0 8px 24px rgba(176,124,255,.5)}70%{box-shadow:0 0 0 14px rgba(255,79,216,0),0 8px 24px rgba(176,124,255,.5)}100%{box-shadow:0 0 0 0 rgba(255,79,216,0),0 8px 24px rgba(176,124,255,.5)}}'
    + '@keyframes cypop{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}'
    + '#cy-chat .cy-av{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#ff4fd8,#b07cff);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;flex:none}'
    + '#cy-chat .cy-panel{pointer-events:auto;width:min(360px,calc(100vw - 24px));max-height:min(62vh,520px);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.22);display:none;flex-direction:column;overflow:hidden;opacity:0;transform:translateY(12px);transition:opacity .22s ease,transform .22s ease}'
    + '#cy-chat.is-open .cy-panel{display:flex}'
    + '#cy-chat.is-open.is-shown .cy-panel{opacity:1;transform:none}'
    + '#cy-chat.is-open .cy-dock{display:none}'
    + '#cy-chat .cy-head{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid #f0e8f2}'
    + '#cy-chat .cy-title{font-weight:700;font-size:15px;color:#2b1a2f;margin:0}'
    + '#cy-chat .cy-sub{font-size:12px;color:#8a7a8e;margin:0}'
    + '#cy-chat .cy-x{margin-left:auto;border:0;background:transparent;font-size:22px;line-height:1;color:#8a7a8e;cursor:pointer;padding:4px 6px}'
    + '#cy-chat .cy-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#fdfafd}'
    + '#cy-chat .cy-msg{max-width:84%;padding:8px 11px;border-radius:14px;font-size:14px;line-height:1.4;white-space:pre-wrap;word-wrap:break-word}'
    + '#cy-chat .cy-bot{align-self:flex-start;background:#f4ecf6;color:#2b1a2f;border-bottom-left-radius:4px}'
    + '#cy-chat .cy-user{align-self:flex-end;background:#b07cff;color:#fff;border-bottom-right-radius:4px}'
    + '#cy-chat .cy-typing span{display:inline-block;width:6px;height:6px;margin:0 1px;border-radius:50%;background:#b07cff;animation:cyb 1s infinite}'
    + '#cy-chat .cy-typing span:nth-child(2){animation-delay:.15s}#cy-chat .cy-typing span:nth-child(3){animation-delay:.3s}'
    + '@keyframes cyb{0%,80%,100%{opacity:.3}40%{opacity:1}}'
    + '#cy-chat .cy-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px;background:#fdfafd}'
    + '#cy-chat .cy-chip{border:1px solid #e3d3e8;background:#fff;color:#5a3a63;border-radius:999px;padding:6px 10px;font-size:13px;cursor:pointer}'
    + '#cy-chat .cy-form{display:flex;gap:6px;padding:8px;border-top:1px solid #f0e8f2;background:#fff}'
    + '#cy-chat .cy-in{flex:1;border:1px solid #e3d3e8;border-radius:999px;padding:9px 12px;font-size:16px;outline:none;min-width:0}'
    + '#cy-chat .cy-send{border:0;border-radius:999px;background:#b07cff;color:#fff;padding:0 14px;font-weight:600;cursor:pointer}'
    + '#cy-chat .cy-send:disabled{opacity:.5}'
    + '@media (prefers-reduced-motion:reduce){#cy-chat .cy-panel,#cy-chat .cy-teaser,#cy-chat .cy-launch{transition:none;animation:none}}';
  var st = d.createElement('style');
  st.id = 'cy-chat-css';
  st.appendChild(d.createTextNode(css));
  d.head.appendChild(st);

  // Keep the bubble clear of the anchor ad and of the quiz result CTA.
  function anchorOffset() {
    var off = 12;
    try {
      var nodes = d.querySelectorAll('ins.adsbygoogle, div[id^="google_ads_iframe"]');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i], cs = w.getComputedStyle(el);
        var host = el;
        while (host && host !== b && w.getComputedStyle(host).position !== 'fixed') host = host.parentElement;
        if (!host || host === b) continue;
        var rc = host.getBoundingClientRect();
        if (rc.height > 0 && rc.height < 160 && rc.bottom >= w.innerHeight - 4 && rc.top > w.innerHeight - 170) {
          off = Math.max(off, Math.round(w.innerHeight - rc.top) + 10);
        }
      }
    } catch (e) {}
    return off;
  }
  function ctaRect() {
    try {
      var q = d.getElementById('qwu-quiz-en');
      if (!q || q.getAttribute('data-qwu-phase') !== 'result') return null;
      var btn = q.querySelector('button.quiz-option-btn[data-qwu-active="1"], .btn-winupads-trigger');
      if (!btn) return null;
      var rc = btn.getBoundingClientRect();
      return rc.height > 0 ? rc : null;
    } catch (e) { return null; }
  }
  function place() {
    var off = anchorOffset();
    var cta = ctaRect();
    if (cta) {
      var bubbleTopFromBottom = off + 58 + 8 + 64; // bubble + gap + teaser approx
      var ctaTopFromBottom = w.innerHeight - cta.top;
      var ctaBottomFromBottom = w.innerHeight - cta.bottom;
      if (ctaTopFromBottom + 10 > off && ctaBottomFromBottom < bubbleTopFromBottom + 10) {
        off = Math.round(ctaTopFromBottom) + 10; // sit just above the CTA
      }
    }
    root.style.bottom = 'calc(' + off + 'px + env(safe-area-inset-bottom,0px))';
  }

  // ---------- DOM ----------
  var root = d.createElement('div');
  root.id = 'cy-chat';
  root.innerHTML = ''
    + '<section class="cy-panel" role="dialog" aria-label="Chat with ' + NAME + '" aria-modal="false">'
    + '<header class="cy-head"><span class="cy-av" aria-hidden="true">M</span><div><p class="cy-title">' + NAME + '</p><p class="cy-sub">Dating tips \u00B7 online</p></div>'
    + '<button type="button" class="cy-x" aria-label="Close chat">\u00D7</button></header>'
    + '<div class="cy-log" aria-live="polite"></div><div class="cy-chips"></div>'
    + '<form class="cy-form"><input class="cy-in" type="text" maxlength="240" autocomplete="off" placeholder="Ask ' + NAME + '\u2026" aria-label="Your message">'
    + '<button class="cy-send" type="submit">Send</button></form></section>'
    + '<div class="cy-dock">'
    + '<div class="cy-teaser" role="button" tabindex="0"><span class="cy-teaser-text"></span>'
    + '<button type="button" class="cy-teaser-x" aria-label="Dismiss message">\u00D7</button></div>'
    + '<button type="button" class="cy-launch" aria-label="Open chat with ' + NAME + ', 1 new message"><span class="cy-av" aria-hidden="true">M</span>'
    + '<span class="cy-dot" aria-hidden="true"></span><span class="cy-badge" aria-hidden="true">1</span></button>'
    + '</div>';
  b.appendChild(root);
  place();
  w.addEventListener('scroll', place, { passive: true });
  w.addEventListener('resize', place);
  var placeTimer = w.setInterval(place, 1000);

  var log = root.querySelector('.cy-log');
  var chips = root.querySelector('.cy-chips');
  var form = root.querySelector('.cy-form');
  var input = root.querySelector('.cy-in');
  var sendBtn = root.querySelector('.cy-send');
  var teaserEl = root.querySelector('.cy-teaser');
  var badge = root.querySelector('.cy-badge');
  var launch = root.querySelector('.cy-launch');
  root.querySelector('.cy-teaser-text').textContent = teaser();
  var history = [];
  var busy = false;
  var sends = 0;

  function scroll() { log.scrollTop = log.scrollHeight; }
  function bubble(text, who) {
    var m = d.createElement('div');
    m.className = 'cy-msg ' + (who === 'user' ? 'cy-user' : 'cy-bot');
    m.textContent = text;
    log.appendChild(m);
    scroll();
    return m;
  }
  function setChips(list) {
    chips.innerHTML = '';
    (list || []).forEach(function (label) {
      var c = d.createElement('button');
      c.type = 'button';
      c.className = 'cy-chip';
      c.textContent = label;
      c.addEventListener('click', function () { ask(label); });
      chips.appendChild(c);
    });
  }
  function hideTeaser() {
    if (teaserEl) teaserEl.style.display = 'none';
  }
  function open() {
    hideTeaser();
    if (badge) badge.style.display = 'none';
    launch.setAttribute('aria-label', 'Open chat with ' + NAME);
    root.classList.add('is-open');
    w.requestAnimationFrame(function () { root.classList.add('is-shown'); });
  }
  function close() {
    root.classList.remove('is-shown');
    w.setTimeout(function () { root.classList.remove('is-open'); }, 220);
  }
  function dismiss() {
    // Clean dismiss: remove the widget and its CSS entirely.
    if (root.parentNode) root.parentNode.removeChild(root);
    if (st.parentNode) st.parentNode.removeChild(st);
    w.clearInterval(placeTimer);
    w.removeEventListener('scroll', place);
    w.removeEventListener('resize', place);
  }
  root.querySelector('.cy-x').addEventListener('click', close);
  launch.addEventListener('click', open);
  teaserEl.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.cy-teaser-x')) return;
    open();
  });
  teaserEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
  root.querySelector('.cy-teaser-x').addEventListener('click', function (e) {
    e.stopPropagation();
    dismiss();
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('is-open')) close(); });

  function ask(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 240);
    if (!text || busy) return;
    bubble(text, 'user');
    setChips([]);
    input.value = '';
    if (sends >= MAX_SENDS) {
      bubble('I loved chatting with you! Take a look at the recommended apps below to keep going \uD83D\uDC95', 'bot');
      return;
    }
    sends++;
    busy = true;
    sendBtn.disabled = true;
    var typing = d.createElement('div');
    typing.className = 'cy-msg cy-bot cy-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(typing);
    scroll();

    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = w.setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);
    var opts = {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: history.slice(-4), profile: profile() })
    };
    if (ctrl) opts.signal = ctrl.signal;

    fetch(API, opts)
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (data) {
        w.clearTimeout(timer);
        var reply = data && typeof data.reply === 'string' ? data.reply.trim() : '';
        if (!reply) reply = fallback(text);
        typing.remove();
        bubble(reply, 'bot');
        history.push({ role: 'user', content: text }, { role: 'assistant', content: reply.slice(0, 400) });
        history = history.slice(-4);
        busy = false;
        sendBtn.disabled = false;
      });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
  });

  // Start as a floating bubble + teaser. The drawer opens only when the reader taps.
  bubble(greeting(), 'bot');
  setChips(CHIPS);
})(window, document);
