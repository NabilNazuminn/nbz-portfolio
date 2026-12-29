(() => {
  const $ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const C = window.SITE, ICONS = window.ICONS || {}, D = window.I18N || {};
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const seen = (() => { try { return sessionStorage.getItem('nabzLoaded'); } catch (e) { return null; } })();

  // ---------- Language (EN / ID) ----------
  const LANG = store.get('nabzLang') || ((navigator.language || 'en').toLowerCase().startsWith('id') ? 'id' : 'en');
  document.documentElement.lang = LANG;
  const T = k => (D[LANG] && D[LANG][k]) || (D.en && D.en[k]) || k;
  const L = v => Array.isArray(v) ? v : (v && typeof v === 'object') ? (v[LANG] != null ? v[LANG] : v.en) : v;   // text can be "string" or {en, id}
  if (LANG === 'id') {
    $('[data-i18n]').forEach(el => { const v = D.id[el.dataset.i18n]; if (v) el.textContent = v; });
    $('[data-i18n-ph]').forEach(el => { const v = D.id[el.dataset.i18nPh]; if (v) el.placeholder = v; });
  }
  const langBtn = $('#lang')[0];
  $('.o', langBtn).forEach(o => o.classList.toggle('on', o.dataset.l === LANG));
  langBtn.addEventListener('click', () => { store.set('nabzLang', LANG === 'id' ? 'en' : 'id'); location.reload(); });

  // ---------- Smooth scroll (Lenis). Falls back to native scrolling if the CDN is blocked. ----------
  let lenis;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.085 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    $('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { duration: 1.4 }); }
    }));
  } else document.documentElement.style.scrollBehavior = 'smooth';

  // ---------- Loading screen: counts 0–100%, plays once per visit ----------
  const ld = $('#loader')[0];
  if (seen) {
    ld.remove(); document.body.classList.remove('loading'); document.body.classList.add('loaded');
  } else {
    const pctEl = $('#lpct')[0], fill = $('.lbar i')[0];
    lenis && lenis.stop();
    let ready = document.readyState === 'complete', shown = 0;
    const t0 = performance.now(), min = reduce ? 300 : C.loader.minMs;
    addEventListener('load', () => ready = true);
    setTimeout(() => ready = true, 6000);   // never get stuck if something is slow
    (function step() {
      const tp = clamp((performance.now() - t0) / min);
      const target = ready ? tp * 100 : Math.min(tp * 100, 90);
      shown += (target - shown) * .1;
      pctEl.textContent = Math.min(100, Math.round(shown));
      fill.style.transform = `scaleX(${shown / 100})`;
      ld.style.setProperty('--r', (100 - shown) + '%');   // the logo fills in as it loads
      if (shown > 99.5) return done();
      requestAnimationFrame(step);
    })();
    function done() {
      pctEl.textContent = 100; fill.style.transform = 'scaleX(1)'; ld.style.setProperty('--r', '0%');
      try { sessionStorage.setItem('nabzLoaded', '1'); } catch (e) {}
      setTimeout(() => {
        ld.classList.add('out');
        document.body.classList.remove('loading');
        setTimeout(() => document.body.classList.add('loaded'), 350);
        lenis && lenis.start();
        setTimeout(() => ld.remove(), 1300);
      }, 250);
    }
  }

  // ---------- Build sections from content.js ----------
  const badge = t => `<circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16.2" text-anchor="middle" font-family="Plus Jakarta Sans,Inter,sans-serif" font-weight="800" font-size="11" fill="currentColor">${t}</text>`;
  const icon = s => s.icon ? ICONS[s.icon] || '' : badge(s.badge || s.name.slice(0, 2));
  const logoBox = (name, logo) => {
    const ini = name.split(/[\s\/&]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `<div class="lg"><span>${ini}</span>${logo ? `<img src="${logo}" alt="" onerror="this.remove()">` : ''}</div>`;
  };
  const timeline = items => items.map(i => `<li>${logoBox(i.org, i.logo)}<div><small>${i.period}</small><h3>${L(i.title)}</h3><p class="org">${i.org}</p>${i.text ? `<p class="d">${L(i.text)}</p>` : ''}</div></li>`).join('');
  const thumb = (p, i) => p.image ? `<img src="${p.image}" alt="${p.title}">` : `<i style="--h:${[0, 12, -10, 22][i % 4]}"></i>`;
  const num = v => { const m = String(v).match(/^([\d.]+)(.*)$/); return m ? `data-to="${m[1]}" data-suffix="${m[2]}"` : ''; };

  $('#list')[0].innerHTML = C.projects.map((p, i) => `<a class="card" href="#" data-i="${i}">${thumb(p, i)}<h3>${p.title}</h3><p>${L(p.type)}</p></a>`).join('');
  $('#wtot')[0].textContent = String(C.projects.length).padStart(2, '0');
  $('#stats')[0].innerHTML = C.stats.map(s => `<div class="stat"><b data-to="${s.value === 'stack' ? C.skills.length : s.value}" data-suffix="${s.suffix || ''}">0</b><span>${L(s.label)}</span></div>`).join('');
  const cr = C.creator;
  $('#crintro')[0].textContent = L(cr.intro);
  $('#crtotal')[0].innerHTML = `<b ${num(cr.total.value)}>${cr.total.value}</b><span>${L(cr.total.label)}</span>`;
  $('#crgrid')[0].innerHTML = cr.pages.map(p => `<a class="crd" href="${p.url}" target="_blank" rel="noopener"><div class="crh"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icon({ icon: p.icon, name: p.platform })}</svg><span>${p.platform}</span></div><b class="crv" ${num(p.views)}>${p.views}</b><span class="crl">${L(p.label)}</span><p>${L(p.note)}</p><span class="crg">${p.handle} · ${T('cr_visit')}</span></a>`).join('');
  $('#tiles')[0].innerHTML = C.skills.map(s => `<li>${s.img ? (s.hoverImg ? `<span class="ic2"><img src="${s.img}" alt=""><img class="h" src="${s.hoverImg}" alt=""></span>` : `<img src="${s.img}" alt="">`) : `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icon(s)}</svg>`}<span>${s.name}</span></li>`).join('');
  $('#edu')[0].innerHTML = timeline(C.education);
  $('#exp')[0].innerHTML = timeline(C.experience);
  $('#services-list')[0].innerHTML = C.services.map((s, i) => `<li class="panel" style="--i:${i}"><div class="pl"><span class="pn">${String(i + 1).padStart(2, '0')}</span><h3 class="pname">${L(s.name)}</h3></div><div class="pr"><p class="pdesc">${L(s.text)}</p>${s.points ? `<span class="pget">${T('get')}</span><ul class="pts">${L(s.points).map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<a class="rq" href="#contact" data-i="${i}">${T('request')} <span aria-hidden="true">→</span></a></div></li>`).join('');
  const fmtDate = d => new Date(d).toLocaleDateString(LANG === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  $('#posts')[0].innerHTML = C.posts.map(p => `<li class="post"><button class="ph" type="button" aria-expanded="false"><small>${fmtDate(p.date)}${p.tag ? ' · ' + L(p.tag) : ''}</small><h3>${L(p.title)}</h3><span class="pl" aria-hidden="true">+</span></button><div class="pb"><div><p>${L(p.text)}</p></div></div></li>`).join('');
  $('#posts')[0].addEventListener('click', e => {
    const b = e.target.closest('.ph'); if (!b) return;
    b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'));
  });
  $('#links')[0].innerHTML = C.contact.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('');
  const wa = C.contact.find(l => /whatsapp|wa\.me/i.test(l.label + l.url));
  if (wa) $('#hwa')[0].href = wa.url; else $('#hwa')[0].remove();

  // ---------- Project popup ----------
  const modal = $('#modal')[0]; let lastFocus = null;
  function openProject(i) {
    const p = C.projects[i]; lastFocus = document.activeElement;
    $('#mimg')[0].innerHTML = thumb(p, i);
    $('#mtype')[0].textContent = L(p.type); $('#mtitle')[0].textContent = p.title; $('#mdesc')[0].textContent = L(p.desc) || '';
    $('#mrole')[0].textContent = L(p.role) || '—'; $('#myear')[0].textContent = p.year || '—';
    $('#mtools')[0].innerHTML = (p.tools || []).map(t => `<li>${t}</li>`).join('');
    const ln = $('#mlink')[0]; ln.hidden = !p.link; if (p.link) ln.href = p.link;
    modal.hidden = false; requestAnimationFrame(() => modal.classList.add('open'));
    document.body.classList.add('noscroll'); lenis && lenis.stop(); $('.mclose', modal)[0].focus();
  }
  function closeModal() {
    modal.classList.remove('open'); document.body.classList.remove('noscroll'); lenis && lenis.start();
    setTimeout(() => { if (!modal.classList.contains('open')) modal.hidden = true; }, 350);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $('#list')[0].addEventListener('click', e => { const a = e.target.closest('.card'); if (a) { e.preventDefault(); openProject(+a.dataset.i); } });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.mclose')) closeModal(); });
  addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {   // keep keyboard focus inside the popup
      const f = $('button, a[href]', modal).filter(x => !x.hidden && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Text effects ----------
  const blocks = $('.words').map(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
    return { p, words: $('span', p) };
  });
  $('.split').forEach(h => { h.innerHTML = h.innerHTML.split(' ').map(w => `<span class="rv" style="display:inline-block">${w}</span>`).join(' '); });
  $('.split .rv').forEach((el, i) => el.style.transitionDelay = (i % 5) * 70 + 'ms');
  $('.tiles li, .links a, .card, .stat, .tl li, .crd, .post, .crtotal').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; });

  function count(el) {
    const to = parseFloat(el.dataset.to), suf = el.dataset.suffix || '', dec = (el.dataset.to.split('.')[1] || '').length, t0 = performance.now();
    (function tick(t) {
      const p = clamp((t - t0) / 1400);
      el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    const n = e.target.querySelector('b[data-to]'); if (n) count(n);
  }), { threshold: .15 });
  $('.rv').forEach(el => io.observe(el));

  // Floating nav: adapt colours to the section under it and mark the active link.
  const hdr = $('.nav')[0], links = $('.bubble a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    hdr.dataset.theme = e.target.dataset.theme || 'light';
    links.forEach(a => a.classList.toggle('on', a.dataset.sec.split(' ').includes(e.target.id)));
  }), { rootMargin: '-40px 0px -90% 0px' });
  hdr.addEventListener('focusin', () => hdr.classList.remove('hide'));   // keyboard users always see it
  $('main section').forEach(s => spy.observe(s));
  spy.observe($('footer')[0]);

  // ---------- Scroll-driven bits ----------
  const bar = $('#bar')[0], hero = $('.hero')[0], head = $('.headline')[0], port = $('.portrait')[0];
  const works = $('.works')[0], list = $('#list')[0], cards = $('.card'), wnum = $('#wnum')[0];
  const panels = $('.panel'); let stickyTops = [];
  const measure = () => { stickyTops = panels.map(el => parseFloat(getComputedStyle(el).top) || 0); };
  measure(); addEventListener('resize', measure);
  let mx = 0, my = 0, lastY = 0;

  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${y / max})`;
    const dy = y - lastY;   // top bar: hide while scrolling down, show while scrolling up
    if (Math.abs(dy) > 6) { hdr.classList.toggle('hide', dy > 0 && y > 160); lastY = y; }
    const hp = clamp(y / hero.offsetHeight);
    hero.style.setProperty('--sy', hp);
    head.style.opacity = 1 - hp * .7;

    blocks.forEach(({ p, words }) => {
      const r = p.getBoundingClientRect();
      const mp = clamp((innerHeight * .85 - r.top) / (innerHeight * .55 + r.height * .4));
      words.forEach((w, i) => w.classList.toggle('on', i / words.length < mp));
    });

    // Works: the progress rail fills while you scroll the list; the nearest card is highlighted.
    const lr = list.getBoundingClientRect();
    works.style.setProperty('--p', clamp((innerHeight * .5 - lr.top) / lr.height));
    let best = 0, dist = 1e9;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
      if (d < dist) { dist = d; best = i; }
    });
    cards.forEach((c, i) => c.classList.toggle('act', i === best));
    wnum.textContent = String(best + 1).padStart(2, '0');
    if (!reduce) panels.forEach((el, i) => {
      if (i === panels.length - 1) return;
      const nx = panels[i + 1].getBoundingClientRect().top;
      const p = clamp((innerHeight - nx) / (innerHeight - stickyTops[i + 1]));
      el.style.transform = `scale(${1 - p * .05})`; el.style.filter = `brightness(${1 - p * .4})`;
    });
    layers();
  }

  // Mouse parallax: glow, headline and portrait move at different depths.
  const layerEls = $('[data-depth]');
  function layers() {
    const sy = +hero.style.getPropertyValue('--sy') || 0;
    layerEls.forEach(el => {
      const d = +el.dataset.depth, tx = mx * d * 100, ty = my * d * 100 + sy * d * -900;
      el.style.transform = el === port ? `translate(${tx}px,${ty}px) scale(${1 + sy * .08})` : `translate(${tx}px,${ty}px)`;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  lenis && lenis.on('scroll', onScroll);
  if (!reduce) addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; layers(); });
  onScroll();

  // ---------- Hero background: giant outlined logo (or text) that scrolls ----------
  const rows = $('.mqrow');
  const mqc = C.marquee || {}, textMode = mqc.mode === 'text';
  const unit = textMode ? `<span class="mqu">${mqc.text || 'NABIL AL FATA'}</span>`
    : '<span class="mqu"><svg class="mql" viewBox="0 0 965 290" aria-hidden="true"><use href="#nabz"/></svg></span>';
  rows.forEach(r => { r.innerHTML = unit.repeat(textMode ? 4 : 6); });
  (function mq(t) {
    rows.forEach(r => {
      const w = r.firstElementChild.offsetWidth, dir = +r.dataset.dir;
      const off = reduce ? 0 : ((t / 1000 * +r.dataset.speed + scrollY * .6) % w);
      r.style.transform = `translate3d(${dir < 0 ? -off : off - w}px,0,0)`;
    });
    requestAnimationFrame(mq);
  })(0);

  // ---------- About page: cursor flashlight that lights up the dot texture ----------
  const about = $('.about')[0], fl = $('.flash')[0];
  let fx = 0, fy = 0, ftx = 0, fty = 0;
  about.addEventListener('mousemove', e => { const r = about.getBoundingClientRect(); ftx = e.clientX - r.left; fty = e.clientY - r.top; fl.classList.add('on'); });
  about.addEventListener('mouseleave', () => fl.classList.remove('on'));
  const copy = $('.about .copy')[0];   // the light fades out over the text so reading is never disturbed
  copy.addEventListener('mouseenter', () => fl.classList.add('off'));
  copy.addEventListener('mouseleave', () => fl.classList.remove('off'));
  (function fLoop() { fx += (ftx - fx) * .15; fy += (fty - fy) * .15; fl.style.setProperty('--mx', fx + 'px'); fl.style.setProperty('--my', fy + 'px'); requestAnimationFrame(fLoop); })();

  // ---------- Contact form: EmailJS (straight to your inbox), or the visitor's email app if no keys are set ----------
  const form = $('#cform')[0], status = $('#fstatus')[0], sendBtn = $('button[type=submit]', form)[0];
  $('#ctopic')[0].innerHTML = C.services.map(s => `<option>${L(s.name)}</option>`).join('') + `<option>${T('other')}</option>`;
  const mail = C.contact.find(l => /^mailto:/i.test(l.url));
  const to = mail ? mail.url.replace(/^mailto:/i, '') : '';
  let ejReady = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = new FormData(form);
    if (d.get('website')) return;   // hidden trap field: only bots fill it in
    const ej = (C.form && C.form.emailjs) || {};
    const live = !!(window.emailjs && ej.publicKey && ej.serviceId && ej.templateId);
    const subject = `${(C.form && C.form.subject) || 'Portfolio inquiry'}: ${d.get('topic')} (${d.get('name')})`;
    if (!live) {   // fallback: open the visitor's email app
      const body = `Hi Nabil,\n\n${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.innerHTML = `${T('opening')} <a href="mailto:${to}">${to}</a>.`;
      return;
    }
    if (!ejReady) { emailjs.init({ publicKey: ej.publicKey }); ejReady = true; }
    const params = { from_name: d.get('name'), from_email: d.get('email'), reply_to: d.get('email'), topic: d.get('topic'), message: d.get('message'), subject };
    sendBtn.disabled = true; sendBtn.textContent = T('sending'); status.textContent = '';
    try {
      await emailjs.send(ej.serviceId, ej.templateId, params);
      if (ej.autoReplyTemplateId) {   // optional thank-you email to the visitor
        emailjs.send(ej.serviceId, ej.autoReplyTemplateId, { to_name: params.from_name, to_email: params.from_email, topic: params.topic, message: params.message }).catch(() => {});
      }
      form.reset(); status.textContent = T('sent');
    } catch (err) {
      status.innerHTML = `${T('fail')} <a href="mailto:${to}">${to}</a>.`;
    } finally { sendBtn.disabled = false; sendBtn.textContent = T('send'); }
  });

  // "Request this": jump to the form with that service already selected
  $('#services-list')[0].addEventListener('click', e => {
    const b = e.target.closest('.rq'); if (!b) return;
    e.preventDefault();
    $('#ctopic')[0].selectedIndex = +b.dataset.i;
    lenis ? lenis.scrollTo('#contact', { duration: 1.4 }) : $('#contact')[0].scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => form.elements.message.focus({ preventScroll: true }), 1600);
  });

  // ---------- Footer, filled from content.js ----------
  const F = C.footer || {};
  $('#fdesc')[0].textContent = L(F.blurb) || '';
  $('#fstat')[0].textContent = L(F.status) || '';
  $('#fsocial')[0].innerHTML = C.contact.filter(l => !/^mailto:/i.test(l.url)).map(l => `<li><a href="${l.url}" target="_blank" rel="noopener">${l.label}</a></li>`).join('');
  const fm = $('#fmail')[0]; fm.textContent = to; fm.href = 'mailto:' + to;
  $('#floc')[0].textContent = F.location || '';
  $('#fcopy')[0].textContent = `© ${new Date().getFullYear()} Nabil Al Fata. ${T('copy')}`;
  $('.fbig')[0].classList.add('rv'); io.observe($('.fbig')[0]);   // giant logo rises into view

  // ---------- Cursor: outlined ring + small dot (the normal arrow is hidden) ----------
  const ring = $('#cursor')[0], dot = $('#cdot')[0];
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.classList.add('hasc');
    let rx = 0, ry = 0, tx = 0, ty = 0, on = false;
    addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px,${ty}px)`;
      if (!on) { on = true; rx = tx; ry = ty; ring.classList.add('on'); dot.classList.add('on'); }
      const tg = e.target.closest ? e.target : document.body;
      const th = tg.closest('[data-theme]'), theme = tg.closest('.services li, .crd') ? 'dark' : (th ? th.dataset.theme : 'light');
      ring.dataset.theme = dot.dataset.theme = theme;
      const field = !!tg.closest('input,textarea,select');
      ring.classList.toggle('off', field); dot.classList.toggle('off', field);
      ring.classList.toggle('big', !!tg.closest('a,button,.card,.crd,.post'));
    });
    document.addEventListener('mouseleave', () => { on = false; ring.classList.remove('on'); dot.classList.remove('on'); });
    (function loop() { rx += (tx - rx) * .18; ry += (ty - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  }
})();
