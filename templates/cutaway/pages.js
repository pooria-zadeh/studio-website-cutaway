const section = require('./section.js');

module.exports = ({ site, projects, groups, escape: e, fa }) => {
  const nav = [['projects.html', 'پروژه‌ها'], ['services.html', 'خدمات'], ['about.html', 'درباره'], ['contact.html', 'تماس']];
  const cat = p => site.categories[p.category];
  const logo = `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 29V13L16 3l13 10v16"/><path d="M3 21h16v8M19 13v8"/></svg>`;

  const layout = ({ title, description, current, body, cls = '' }) => `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description || site.tagline)}">
<link rel="stylesheet" href="assets/style.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">رفتن به محتوا</a>
<header class="top">
<a class="logo" href="index.html">${logo}<span>${e(site.name)}</span></a>
<nav aria-label="منوی اصلی">${nav.map(([u, t]) => `<a href="${u}"${current === u ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
<div class="wrap">
<p class="ask">زمین، ساختمان یا پرسشی دارید؟<br><a href="contact.html">درخواست مشاوره</a></p>
<address>${site.address.map(e).join('<br>')}<br>${e(site.hours)}</address>
<p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br><bdi dir="ltr">${e(site.phone)}</bdi></p>
${site.sampleNotice ? `<p class="note">${e(site.sampleNotice)}</p>` : ''}
</div>
</footer>
<script src="assets/main.js"></script>
</body>
</html>`;

  const crumbs = items => `<nav class="crumbs" aria-label="مسیر صفحه"><ol>${items.map(([t, u]) => `<li>${u ? `<a href="${u}">${e(t)}</a>` : `<span aria-current="page">${e(t)}</span>`}</li>`).join('')}</ol></nav>`;

  const bay = p => `<li class="bay"><a href="${p.url}">
<img src="${p.img.built}" alt="${e(p.title)}: ${e(p.summary)}" width="1200" height="800" loading="lazy">
<span class="cap"><b>${e(p.title)}</b><span>${e(cat(p).one)}، ${e(p.place)}، ${p.year}</span></span></a></li>`;

  const storey = (title, url, list, swatch) => `<section class="storey">
<h2>${swatch ? `<i class="swatch ${swatch}"></i>` : ''}${url ? `<a href="${url}">${e(title)}</a>` : e(title)}</h2>
<ul class="bays">${list.map(bay).join('')}</ul></section>`;

  const cutview = (p, eager) => `<figure class="cut">
<div class="cutbox">
<img src="${p.img.built}" alt="نتیجه‌ی نهایی: ${e(p.title)}" width="1200" height="800"${eager ? '' : ' loading="lazy"'}>
<img class="over" src="${p.img.simulation}" alt="شبیه‌سازی ${e(p.title)}" width="1200" height="800"${eager ? '' : ' loading="lazy"'}>
<div class="cutline" aria-hidden="true"></div>
<input type="range" min="0" max="100" value="50" aria-label="جابه‌جایی خط برش میان شبیه‌سازی و نتیجه">
</div>
<figcaption><span>شبیه‌سازی</span><span class="scale" aria-hidden="true"><small>نور کمتر</small><i></i><small>نور بیشتر</small></span><span>نتیجه</span></figcaption>
</figure>`;

  const pages = {};
  const feature = projects.find(p => p.slug === 'cantilever-house') || projects[0];

  pages['index.html'] = layout({
    title: `${site.name}، ${site.tagline}`, cls: 'home', description: 'خانه، آپارتمان، ساختمان تجاری و فضای داخلی؛ از مشاوره تا اجرا.',
    body: `<section class="hero"><div class="wrap">
<div class="say"><h1>معماری و&nbsp;مهندسی، از&nbsp;درون</h1>
<p>یک اتاق را انتخاب کنید و ببینید چه ساخته‌ایم. در هر پروژه، شبیه‌سازی کنار نتیجه‌ی نهایی آمده است.</p>
<p><a class="btn" href="contact.html">درخواست مشاوره</a></p></div>
${section({ title: 'برش یک ساختمان. هر اتاق یک دسته از پروژه‌ها را باز می‌کند.' })}
</div></section>

<section class="wrap proof"><div class="words"><h2>همان را ساختیم که آزمودیم</h2>
<p>خط برش را روی «${e(feature.title)}» بکشید. یک سو شبیه‌سازی ماست و سوی دیگر، ساختمان نهایی.</p>
<p><a href="${feature.url}">دیدن کامل پروژه</a></p></div>
${cutview(feature)}</section>

<div class="wrap storeys">${Object.entries(site.categories).map(([k, c]) => storey(c.many, `projects-${k}.html`, projects.filter(p => p.category === k))).join('')}</div>

<section class="wrap path"><h2>یک گروه، از اولین بازدید تا آخرین کنترل</h2>
<ol>${site.services.map(s => `<li><a href="services.html">${e(s.title)}</a></li>`).join('')}</ol></section>`,
  });

  // Project index: the same projects, grouped three ways
  const tabs = (active) => `<div class="tabs" role="group" aria-label="گروه‌بندی پروژه‌ها"><span>گروه‌بندی بر اساس</span>${Object.entries(groups).map(([k, g]) => `<button type="button" data-tab="${k}" aria-pressed="${k === active}">${e(g.label)}</button>`).join('')}</div>`;
  pages['projects.html'] = layout({
    title: `پروژه‌ها، ${site.name}`, current: 'projects.html',
    body: `<div class="wrap head">${crumbs([['خانه', 'index.html'], ['پروژه‌ها']])}<h1>پروژه‌ها</h1>${tabs('type')}</div>
<div class="wrap storeys">${Object.entries(groups).map(([k, g]) => `<div data-group="${k}"${k === 'type' ? '' : ' hidden'}>${Object.entries(g.terms).map(([t, label]) => storey(label, g.url(t), g.projects(t), k === 'material' ? t : '')).join('')}</div>`).join('')}</div>`,
  });

  for (const [k, g] of Object.entries(groups)) for (const [t, label] of Object.entries(g.terms)) {
    const list = g.projects(t), isType = k === 'type';
    const others = Object.entries(g.terms).filter(([x]) => x !== t);
    pages[g.url(t)] = layout({
      title: `${label}، ${site.name}`, current: 'projects.html',
      body: `<div class="wrap head ${isType ? 'withroom' : ''}"><div>${crumbs([['خانه', 'index.html'], ['پروژه‌ها', 'projects.html'], ...(isType ? [] : [[g.label]]), [label]].map((c, i, a) => i === a.length - 1 ? c : c[1] ? c : [c[0], `projects.html#${k}`]))}
<h1>${k === 'material' ? `<i class="swatch ${t}"></i>` : ''}${e(label)}</h1>
<p>${isType ? e(site.categories[t].intro) : `${fa(list.length)} پروژه‌ی ساخته‌شده با ${e(label)}`}</p>
<p class="others">همچنین ببینید: ${others.map(([x, l]) => `<a href="${g.url(x)}">${e(l)}</a>`).join(' ')}</p></div>
${isType ? section({ view: section.rooms[t].view, links: false, labels: false }) : ''}</div>
<div class="wrap storeys solo"><section class="storey"><ul class="bays">${list.map(bay).join('')}</ul></section></div>`,
    });
  }

  projects.forEach((p, i) => {
    const next = projects[(i + 1) % projects.length];
    const same = projects.filter(q => q !== p && q.category === p.category);
    const tags = (g, keys) => keys.map(t => `<li><a href="${groups[g].url(t)}">${g === 'material' ? `<i class="swatch ${t}"></i>` : ''}${e(groups[g].terms[t])}</a></li>`).join('');
    pages[p.url] = layout({
      title: `${p.title}، ${site.name}`, current: 'projects.html', description: p.summary,
      body: `<article><div class="wrap head">${crumbs([['خانه', 'index.html'], ['پروژه‌ها', 'projects.html'], [cat(p).many, `projects-${p.category}.html`], [p.title]])}
<h1>${e(p.title)}</h1><p>${e(p.summary)}</p></div>
<div class="wrap">${cutview(p, true)}</div>
<div class="wrap detail">
<dl class="facts"><div><dt>مکان</dt><dd>${e(p.place)}</dd></div><div><dt>سال</dt><dd>${p.year}</dd></div><div><dt>مساحت</dt><dd>${e(p.area)}</dd></div><div><dt>وضعیت</dt><dd>${e(p.status)}</dd></div>
<div><dt>کار ما</dt><dd>${p.services.map(e).join('<br>')}</dd></div>
<div><dt>متریال</dt><dd><ul>${tags('material', p.materials)}</ul></dd></div>
<div><dt>فناوری</dt><dd><ul>${tags('technology', p.technologies)}</ul></dd></div></dl>
<div class="story"><h2>خواسته</h2><p>${e(p.brief)}</p><h2>دشواری</h2><p>${e(p.constraint)}</p><h2>کاری که کردیم</h2><p>${e(p.response)}</p><h2>نتیجه</h2><p>${e(p.outcome)}</p></div>
</div>
<div class="wrap plates"><figure><img src="${p.img.model}" alt="ماکت سفید ${e(p.title)}" width="1200" height="800" loading="lazy"><figcaption>ماکت مطالعاتی، برای توافق بر سر فرم پیش از آزمون</figcaption></figure>
<figure><img src="${p.img.view}" alt="${e(p.title)}، نمای نزدیک" width="1200" height="800" loading="lazy"><figcaption>نتیجه‌ی نهایی از نزدیک</figcaption></figure></div>
<div class="wrap storeys"><section class="storey"><h2>پروژه‌های دیگر</h2><ul class="bays">${same.slice(0, 2).concat(next.category === p.category ? [] : [next]).slice(0, 3).map(bay).join('')}</ul></section></div></article>`,
    });
  });

  pages['services.html'] = layout({
    title: `خدمات، ${site.name}`, current: 'services.html',
    body: `<div class="wrap head">${crumbs([['خانه', 'index.html'], ['خدمات']])}<h1>از اولین پرسش تا ساختمان کامل</h1><p>همه‌ی راه را با ما بیایید یا فقط بخشی را که نیاز دارید.</p></div>
<ol class="wrap floors">${site.services.map((s, i) => `<li><h2>${e(s.title)}</h2><p>${e(s.text)}</p><ul>${s.get.map(g => `<li>${e(g)}</li>`).join('')}</ul></li>`).join('')}</ol>`,
  });

  pages['about.html'] = layout({
    title: `درباره، ${site.name}`, current: 'about.html',
    body: `<div class="wrap head">${crumbs([['خانه', 'index.html'], ['درباره']])}<h1>${e(site.about.lead)}</h1></div>
<div class="strip">${section({ view: [120, 240, 800, 390], links: false, labels: false })}</div>
<div class="wrap aboutgrid"><div class="story">${site.about.paragraphs.map(t => `<p>${e(t)}</p>`).join('')}</div>
<dl>${site.about.principles.map(x => `<div><dt>${e(x.title)}</dt><dd>${e(x.text)}</dd></div>`).join('')}</dl></div>
<section class="wrap team"><h2>گروه ما</h2><ul>${site.about.team.map((t, i) => `<li><svg viewBox="0 0 120 120" class="${['brick', 'timber', 'steel', 'concrete'][i % 4]}" role="img" aria-label="جای عکس"><path d="M0 0h120v120H0z"/><path class="fig" d="M60 26a17 17 0 1 1 0 34 17 17 0 0 1 0-34zM24 120q0-50 36-50t36 50z"/></svg><b>${e(t.name)}</b><span>${e(t.role)}</span></li>`).join('')}</ul></section>`,
  });

  const field = (id, label, type, extra = '') => `<label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra}>`;
  pages['contact.html'] = layout({
    title: `تماس، ${site.name}`, current: 'contact.html',
    body: `<div class="wrap head">${crumbs([['خانه', 'index.html'], ['تماس']])}<h1>از پروژه‌تان بگویید</h1><p>چند خط کافی است. پاسخ را یک معمار یا مهندس می‌دهد، نه بخش فروش.</p></div>
<div class="wrap contact"><form method="post" action="${e(site.formEndpoint)}" data-form>
${field('name', 'نام شما', 'text', 'required autocomplete="name"')}
${field('email', 'ایمیل', 'email', 'required autocomplete="email"')}
${field('phone', 'تلفن (اختیاری)', 'tel', 'autocomplete="tel"')}
<fieldset><legend>به چه چیزی نیاز دارید؟</legend>${site.services.map((s, i) => `<label class="tick"><input type="checkbox" id="need-${i}" name="need" value="${e(s.title)}"><span>${e(s.title)}</span></label>`).join('')}</fieldset>
<fieldset><legend>چه نوع پروژه‌ای؟</legend>${Object.entries(site.categories).map(([k, c]) => `<label class="tick"><input type="radio" id="kind-${k}" name="kind" value="${e(c.one)}"><span>${e(c.one)}</span></label>`).join('')}</fieldset>
<label for="message">درباره‌ی پروژه</label><textarea id="message" name="message" rows="6" required></textarea>
<button class="btn">ارسال درخواست</button><p class="status" role="status"></p></form>
<div class="where"><h2>دیدار یا تماس</h2><p>${site.address.map(e).join('<br>')}</p><p>${e(site.hours)}</p><p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br><bdi dir="ltr">${e(site.phone)}</bdi></p></div></div>`,
  });
  return pages;
};
