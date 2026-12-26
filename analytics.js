// Basic consent mode. No connection to Google until the visitor opts in.
(() => {
  'use strict';
  const id = 'G-EGP9Q706NR';
  const path = '/skydive-alternatives/';
  const site = 'skyindex';
  if (location.origin !== 'https://0xtigerclaw.github.io' || !location.pathname.startsWith(path)) return;

  const key = site + ':analytics:v1';
  const panel = document.getElementById('analytics-choice');
  const settings = document.getElementById('analytics-settings');
  const allow = panel.querySelector('[data-allow]');
  const decline = panel.querySelector('[data-decline]');
  const days = 180;
  let started = false;

  // Capture campaign attribution before the directory rewrites its filter URL.
  // Never forward arbitrary search strings, fragments, or referring page paths.
  const params = new URLSearchParams(location.search);
  const page = new URL(location.pathname, location.origin);
  for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = params.get(name);
    if (value && /^[a-z0-9_-]{1,64}$/i.test(value)) page.searchParams.set(name, value);
  }
  const referrer = /^https?:\/\//.test(document.referrer) ? new URL(document.referrer).origin : '';

  function tag() { window.dataLayer.push(arguments); }
  function start() {
    if (started) {
      if (window['ga-disable-' + id]) {
        window['ga-disable-' + id] = false;
        tag('consent', 'update', {analytics_storage: 'granted'});
      }
      return;
    }
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    tag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    tag('js', new Date());
    tag('config', id, {
      page_location: page.href, page_referrer: referrer,
      cookie_domain: 'none', cookie_path: path, cookie_prefix: site,
      cookie_expires: days * 86400, cookie_update: false,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function stop() {
    if (started) {
      window['ga-disable-' + id] = true;
      tag('consent', 'update', {analytics_storage: 'denied'});
    }
    for (const pair of document.cookie.split(';')) {
      const name = pair.trim().split('=')[0];
      if (name.startsWith(site + '_ga')) document.cookie = name + '=; Max-Age=0; Path=' + path + '; Secure';
    }
  }

  function remember(choice) {
    try {
      localStorage.setItem(key, JSON.stringify({choice, expires: Date.now() + days * 86400000}));
    } catch { /* Storage may be disabled. Respect the selection on this page. */ }
    panel.hidden = true;
    if (choice === 'allow') start();
    else stop();
  }

  settings.hidden = false;
  settings.onclick = () => { panel.hidden = false; decline.focus({preventScroll:true}); };
  allow.onclick = () => remember('allow');
  decline.onclick = () => remember('decline');
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* Ask again. */ }
  if (saved?.expires > Date.now() && saved.choice === 'allow') start();
  else if (!(saved?.expires > Date.now() && saved.choice === 'decline')) panel.hidden = false;

  // Honor revocation across open tabs of this site.
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    let choice;
    try { choice = JSON.parse(event.newValue)?.choice; } catch { /* Invalid choice. */ }
    if (choice === 'allow') start();
    else stop();
    panel.hidden = choice === 'allow' || choice === 'decline';
  });

  document.addEventListener('click', event => {
    if (!started || window['ga-disable-' + id]) return;
    const target = event.target.closest('a, button');
    const name = target?.dataset.analytics;
    if (name) tag('event', name, {send_to: id});
  }, true);
})();
