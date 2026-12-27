(() => {
  'use strict';
  const strip = document.querySelector('[data-sponsorship]');
  if (!strip) return;

  // Add only approved, paid placements here on both sites. Keep offers private.
  // Public fields: {name, description, url (HTTPS), logo (local path), start (YYYY-MM-DD UTC)}.
  const placements = [];
  const now = Date.now();
  const active = placements.filter(p => {
    const start = Date.parse(p.start + 'T00:00:00Z');
    return now >= start && now < start + 30 * 86400000;
  });
  if (active.length > 2) throw new Error('Two sponsor slots are available.');

  function card(project) {
    const link = document.createElement('a');
    const url = new URL(project.url);
    if (url.protocol !== 'https:') throw new Error('Use an HTTPS sponsor URL.');
    link.href = url.href;
    link.className = 'sp-card';
    link.rel = 'sponsored noopener noreferrer';
    link.target = '_blank';
    link.dataset.analytics = 'sponsor_click';
    link.innerHTML = '<img alt="" width="40" height="40"><span><strong></strong><span></span></span><small>Sponsored ↗</small>';
    link.querySelector('img').src = project.logo;
    link.querySelector('strong').textContent = project.name;
    link.querySelector('span span').textContent = project.description;
    return link;
  }

  const open = strip.querySelector('button');
  if (active.length === 2) open.remove();
  if (active.length === 1) strip.querySelector('[data-spots]').textContent = '1 spot available';
  strip.prepend(...active.map(card));
  strip.hidden = false;
  if (!open.isConnected) return;

  const preview = ['127.0.0.1', 'localhost'].includes(location.hostname);
  const endpoint = preview ? '/api/sponsor' : 'https://arthalabs.org/api/sponsor';
  const dialog = document.createElement('dialog');
  dialog.className = 'sp-dialog';
  dialog.setAttribute('aria-labelledby', 'sp-title');
  dialog.innerHTML = `
    <button class="sp-close" type="button" aria-label="Close sponsorship form">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
    </button>
    <div class="sp-head">
      <div class="sp-kicker"><img alt="" src="mark.svg" width="21" height="21"><span></span></div>
      <h2 id="sp-title" tabindex="-1" autofocus>Sponsor SkyBench &amp; SkyIndex<span>.</span></h2>
      <p>Feature your project above the leaderboard and directory for 30 days. Sponsorship never affects rankings.</p>
    </div>
    <form method="dialog">
      <div class="sp-grid">
        <label class="sp-wide">Project URL<input name="website" required maxlength="500" inputmode="url" placeholder="example.com" autocapitalize="none" spellcheck="false" autocomplete="url"></label>
        <label>Your email<input name="email" required type="email" maxlength="254" placeholder="you@example.com" autocomplete="email"></label>
        <label>Your offer (USD)<input name="amount" required maxlength="16" inputmode="decimal" placeholder="$" autocomplete="off"></label>
      </div>
      <p class="sp-note">No minimum bid. Pay only after approval.</p>
      <p class="sp-error" role="alert"></p>
      <button class="sp-action" type="submit">Submit private offer <span aria-hidden="true">→</span></button>
    </form>
    <div class="sp-success" hidden>
      <p>I’ll review your project and get back to you by email.</p>
      <button type="button" class="sp-action">Done</button>
    </div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const form = find('form');
  const title = find('h2');
  const success = find('.sp-success');
  const error = find('.sp-error');
  const submit = find('[type="submit"]');
  const kicker = find('.sp-kicker span');
  const heading = title.firstChild.nodeValue;
  const submitText = submit.firstChild.nodeValue;
  const available = strip.querySelector('[data-spots]').textContent;
  kicker.textContent = preview ? 'Local preview · No email sent' : available;

  function showResult(sent) {
    form.hidden = find('.sp-head p').hidden = sent;
    success.hidden = !sent;
    title.firstChild.nodeValue = sent ? 'Offer received' : heading;
    dialog.scrollTop = 0;
    if (dialog.open) title.focus({preventScroll:true});
  }
  open.onclick = () => { dialog.showModal(); };
  dialog.onclose = () => {
    if (!success.hidden) showResult(false);
  };
  find('.sp-close').onclick = find('.sp-success button').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  form.oninput = e => {
    e.target.setCustomValidity('');
    error.textContent = '';
  };
  form.onsubmit = async e => {
    e.preventDefault();
    if (submit.disabled) return;
    const {website, email, amount} = form.elements;
    const invalid = (field, message) => {
      field.setCustomValidity(message);
      field.reportValidity();
    };
    const address = website.value.trim();
    let url;
    try {
      url = new URL(address.includes('://') ? address : 'https://' + address);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
          !url.hostname.includes('.') || /\s/.test(address) || url.href.length > 500) throw new Error();
    } catch {
      return invalid(website,'Enter a public project URL, such as https://example.com.');
    }
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email.value))
      return invalid(email,'Enter an email address such as you@example.com.');
    const value = amount.value.trim().replace(/^\$\s*/, '');
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d{1,2})?$/.test(value) || !value)
      return invalid(amount,'Enter a dollar amount with up to two decimal places.');
    const dollars = value.replaceAll(',','').replace(/^\./,'0.');
    if (dollars.split('.')[0].length > 12) return invalid(amount,'Check the dollar amount.');
    const body = new URLSearchParams({website:url.href,email:email.value,amount:dollars});
    error.textContent = '';
    submit.disabled = true;
    for (const input of form.querySelectorAll('input')) input.readOnly = true;
    submit.firstChild.nodeValue = 'Submitting…';
    submit.lastElementChild.hidden = true;
    try {
      const response = await fetch(endpoint, {
        method:'POST', body, credentials:'omit', redirect:'error', referrerPolicy:'origin',
        signal:AbortSignal.timeout(15000)
      });
      if (response.status === 429) error.textContent = 'Too many offers. Please try again in a minute.';
      else if (response.status === 400) error.textContent = 'Check your project URL, email and offer, then try again.';
      else if (response.status === 204) {
        form.reset();
        showResult(true);
      } else throw new Error();
    } catch {
      error.textContent = 'We couldn’t confirm your offer. Please try again later.';
    } finally {
      submit.disabled = false;
      for (const input of form.querySelectorAll('input')) input.readOnly = false;
      submit.firstChild.nodeValue = submitText;
      submit.lastElementChild.hidden = false;
    }
  };
})();
