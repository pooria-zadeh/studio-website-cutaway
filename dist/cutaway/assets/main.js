// Comparison: move the cut between simulation and finished building
document.querySelectorAll('.cutbox').forEach(box => {
  const range = box.querySelector('input');
  const set = () => box.style.setProperty('--x', range.value + '%');
  range.addEventListener('input', set);
  set();
});

// Projects page: regroup by type, material or technology. #material in the address opens that view.
const tabs = document.querySelectorAll('[data-tab]');
if (tabs.length) {
  const show = key => {
    tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.tab === key));
    document.querySelectorAll('[data-group]').forEach(g => { g.hidden = g.dataset.group !== key; });
  };
  const fromHash = () => { const k = location.hash.slice(1); if ([...tabs].some(t => t.dataset.tab === k)) show(k); };
  tabs.forEach(t => t.addEventListener('click', () => { show(t.dataset.tab); try { history.replaceState(null, '', '#' + t.dataset.tab); } catch (err) {} }));
  addEventListener('hashchange', fromHash);
  fromHash();
}

// Home: walk into the room that was chosen, then open its page
const hero = document.querySelector('.hero .section');
if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const start = hero.getAttribute('viewBox').split(' ').map(Number);
  hero.querySelectorAll('a.room').forEach(a => a.addEventListener('click', ev => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    const end = a.dataset.view.split(' ').map(Number), t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / 520), k = t * t * (3 - 2 * t);
      hero.setAttribute('viewBox', start.map((s, i) => s + (end[i] - s) * k).join(' '));
      if (t < 1) requestAnimationFrame(step); else location.href = a.getAttribute('href');
    };
    requestAnimationFrame(step);
  }));
  addEventListener('pageshow', () => hero.setAttribute('viewBox', start.join(' ')));
}

// Contact form: sends to "formEndpoint" in content/site.json once you set it
const form = document.querySelector('[data-form]');
if (form) form.addEventListener('submit', async ev => {
  ev.preventDefault();
  const status = form.querySelector('.status'), url = form.getAttribute('action');
  if (!url) { status.textContent = 'این فرم هنوز وصل نشده است. برای دریافت درخواست‌ها، formEndpoint را در فایل content/site.json تنظیم کنید.'; return; }
  status.textContent = 'در حال ارسال درخواست';
  try {
    const res = await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(res.status);
    form.reset(); status.textContent = 'درخواست ارسال شد. با ایمیل پاسخ می‌دهیم.';
  } catch (err) { status.textContent = 'درخواست ارسال نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید، یا به ما ایمیل بزنید.'; }
});
