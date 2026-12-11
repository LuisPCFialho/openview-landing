/*
 * Origem das visitas vindas de assistentes de IA (ChatGPT, Perplexity, Gemini,
 * Claude, Copilot...). Não envia nada nem grava cookies: só acrescenta ao link
 * da Google Play o parâmetro "referrer" com utm_source/utm_medium/utm_campaign,
 * que a Play Console mostra em Aquisição > Origens de tráfego (UTM). Assim vê-se
 * quantas instalações cada assistente trouxe. A origem fica em sessionStorage
 * durante a visita, porque ao mudar de página o document.referrer perde-se.
 */
(function () {
  'use strict';
  var AI_HOSTS = {
    'chatgpt.com': 'chatgpt', 'chat.openai.com': 'chatgpt', 'openai.com': 'chatgpt',
    'perplexity.ai': 'perplexity', 'gemini.google.com': 'gemini', 'bard.google.com': 'gemini',
    'claude.ai': 'claude', 'copilot.microsoft.com': 'copilot', 'bing.com/chat': 'copilot',
    'grok.com': 'grok', 'x.ai': 'grok', 'meta.ai': 'meta_ai', 'chat.mistral.ai': 'mistral',
    'chat.deepseek.com': 'deepseek', 'you.com': 'you', 'phind.com': 'phind', 'poe.com': 'poe',
    'kagi.com': 'kagi', 'duck.ai': 'duckai', 'chat.qwen.ai': 'qwen'
  };
  var KEY = 'ov_src';
  var PLAY = 'play.google.com/store/apps/details?id=com.openview.iptv';

  function clean(v) {
    return String(v || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 40);
  }

  function fromHost(host) {
    host = (host || '').toLowerCase().replace(/^www\./, '');
    for (var h in AI_HOSTS) {
      if (host === h || host.slice(-(h.length + 1)) === '.' + h) return AI_HOSTS[h];
    }
    return '';
  }

  function detect() {
    var found = '';
    try {
      var q = new URLSearchParams(location.search);
      // O ChatGPT acrescenta ?utm_source=chatgpt.com aos links que cita.
      var u = clean(q.get('utm_source'));
      if (u) found = fromHost(u) || (/^(chatgpt|perplexity|gemini|claude|copilot|grok)/.test(u) ? u.split('.')[0] : '');
    } catch (e) {}
    if (!found && document.referrer) {
      try { found = fromHost(new URL(document.referrer).hostname); } catch (e) {}
    }
    return found;
  }

  var src = '';
  try {
    src = sessionStorage.getItem(KEY) || '';
    var now = detect();
    if (now && now !== src) { src = now; sessionStorage.setItem(KEY, src); }
  } catch (e) { src = detect(); }

  var page = clean((location.pathname.replace(/^\/|\/$/g, '') || 'home').replace(/\//g, '_'));

  function tag(a) {
    try {
      var href = a.getAttribute('href') || '';
      if (href.indexOf(PLAY) === -1) return;
      var url = new URL(href, location.href);
      var ref = 'utm_source=' + (src || 'openviewiptv.com') +
        '&utm_medium=' + (src ? 'ai_assistant' : 'site') +
        '&utm_campaign=' + page;
      url.searchParams.set('referrer', ref);
      a.setAttribute('href', url.toString());
    } catch (e) {}
  }

  function run() {
    var links = document.querySelectorAll('a[href*="play.google.com/store/apps/details"]');
    for (var i = 0; i < links.length; i++) tag(links[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
