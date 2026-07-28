/* ============================================================================
   app.js — rendert die Seite aus window.SITE und verdrahtet die Interaktionen.
   ========================================================================== */
(function () {
  'use strict';

  var S = window.SITE;
  if (!S) { console.error('SITE-Daten fehlen.'); return; }

  /* ---------- Helfer -------------------------------------------------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function pad(n, len) { var s = String(n); while (s.length < len) s = '0' + s; return s; }
  function yearOf(str) { var m = String(str).match(/\d{4}/g); return m ? parseInt(m[m.length - 1], 10) : 0; }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sektions-Konfiguration (Titel/Leads je Blatt) */
  var SEC = {
    about:        { title: 'Über mich',                 lead: 'Vom Bauzeichner zum BIM-Gesamtkoordinator — 5 Jahre an der Schnittstelle von Modell, Methode und Baustelle.' },
    skills:       { title: 'Skills, Tools & Programme', lead: 'Standards & Methodik, Koordination, Autorensoftware und Management — nach Disziplin gegliedert.' },
    publications: { title: 'Publikationen & Vorträge',  lead: 'Fachbeiträge, Konferenzvorträge, Normungsmitarbeit und Podcasts rund um openBIM, ISO 19650 und Datenqualität.' },
    projects:     { title: 'Ausgewählte Projekte',      lead: 'Hochbau, Gesundheit, Bildung, Infrastruktur, Bestand und Industrie — koordiniert über alle Fachdisziplinen.' },
    contact:      { title: 'Kontakt',                   lead: 'Offen für Projekte und Zusammenarbeit im DACH-Raum. Schreiben wir die Bezugslinie für Ihr nächstes Vorhaben.' }
  };
  function secMeta(id) { for (var i = 0; i < S.sections.length; i++) if (S.sections[i].id === id) return S.sections[i]; return {}; }

  function sectionHead(id) {
    var c = SEC[id];
    return '' +
      '<div class="section__head reveal">' +
        '<h2 class="section__title">' + esc(c.title) + '</h2>' +
        '<p class="section__lead">' + esc(c.lead) + '</p>' +
      '</div>';
  }

  /* ---------- Isometrie-Grafik (BIM-Massenstudie) --------------------------- */
  function iso(x, y, z, u, ox, oy) {
    return [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
  }
  function poly(points) {
    return points.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
  }
  function isoBox(x, y, w, d, h, u, ox, oy) {
    var A = iso(x, y, 0, u, ox, oy), B = iso(x + w, y, 0, u, ox, oy),
        C = iso(x + w, y + d, 0, u, ox, oy), D = iso(x, y + d, 0, u, ox, oy);
    var At = iso(x, y, h, u, ox, oy), Bt = iso(x + w, y, h, u, ox, oy),
        Ct = iso(x + w, y + d, h, u, ox, oy), Dt = iso(x, y + d, h, u, ox, oy);
    return '' +
      '<polygon points="' + poly([At, Bt, Ct, Dt]) + '" fill="none"/>' +
      '<polygon points="' + poly([B, C, Ct, Bt]) + '" fill="none"/>' +
      '<polygon points="' + poly([D, C, Ct, Dt]) + '" fill="none"/>';
  }
  // Massing-Layouts (deterministisch, kein Zufall) — Liste von [x,y,w,d,h]
  var MASSINGS = [
    [[0,0,3,3,4],[3,0,2,3,2],[0,3,3,2,2],[3,3,2,2,5]],
    [[0,0,5,2,2],[0,2,5,2,3],[0,4,5,2,4],[5,0,1,6,1]],
    [[0,0,2,2,6],[2,0,2,2,4],[0,2,2,2,4],[2,2,2,2,2],[4,0,2,4,3]],
    [[0,0,4,4,2],[1,1,2,2,5],[4,0,2,2,3],[0,4,4,1,1]],
    [[0,0,6,1,1],[1,1,4,1,2],[2,2,2,4,5],[0,2,1,4,1]],
    [[0,0,3,2,5],[3,0,3,2,2],[0,2,6,2,2],[0,4,3,2,3],[3,4,3,2,4]],
    [[0,0,2,6,3],[2,0,2,6,2],[4,0,2,2,5],[4,2,2,2,3],[4,4,2,2,1]]
  ];
  function massingSVG(idx, opts) {
    opts = opts || {};
    var u = opts.u || 22, ox = opts.ox || 0, oy = opts.oy || 0;
    var blocks = MASSINGS[idx % MASSINGS.length];
    var s = '';
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      s += isoBox(b[0], b[1], b[2], b[3], b[4], u, ox, oy);
    }
    return s;
  }

  function projectPlateSVG(idx) {
    // feines Raster + Massenstudie, monochrom (currentColor)
    var grid = '';
    for (var gx = 0; gx <= 440; gx += 22) grid += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="247"/>';
    for (var gy = 0; gy <= 247; gy += 22) grid += '<line x1="0" y1="' + gy + '" x2="440" y2="' + gy + '"/>';
    var mass = massingSVG(idx, { u: 20, ox: 150, oy: 150 });
    return '' +
      '<svg viewBox="0 0 440 247" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<g stroke="currentColor" stroke-width="0.5" opacity="0.16">' + grid + '</g>' +
        '<g stroke="currentColor" stroke-width="1" opacity="0.65" stroke-linejoin="round">' + mass + '</g>' +
      '</svg>';
  }

  function heroAxoSVG() {
    var mass = '';
    // großzügige, gestaffelte Skyline aus mehreren Massings
    mass += '<g transform="translate(150,360)">' + massingSVG(5, { u: 40 }) + '</g>';
    mass += '<g transform="translate(620,300)">' + massingSVG(2, { u: 34 }) + '</g>';
    mass += '<g transform="translate(980,420)">' + massingSVG(0, { u: 30 }) + '</g>';
    var grid = '';
    for (var gx = 0; gx <= 1200; gx += 40) grid += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="640"/>';
    for (var gy = 0; gy <= 640; gy += 40) grid += '<line x1="0" y1="' + gy + '" x2="1200" y2="' + gy + '"/>';
    return '' +
      '<svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<g stroke="currentColor" stroke-width="0.5" opacity="0.5">' + grid + '</g>' +
        '<g stroke="currentColor" stroke-width="1.2" stroke-linejoin="round">' + mass + '</g>' +
      '</svg>';
  }

  /* ---------- Identität (Header-Name + Dokumenttitel) ----------------------- */
  function renderIdentity() {
    var p = S.persona;
    var nameEl = $('.header__name-main');
    if (nameEl) nameEl.textContent = p.name;
    document.title = p.name + ' — ' + p.title;
  }

  /* ---------- Header-Navigation + Rail-Achsen ------------------------------- */
  function renderNav() {
    var nav = $('#nav');
    nav.innerHTML = S.sections.map(function (s) {
      return '<a class="nav-link" href="#' + s.id + '" data-target="' + s.id + '">' + esc(s.nav) + '</a>';
    }).join('');
  }

  /* ---------- Hero ---------------------------------------------------------- */
  function renderHero() {
    var p = S.persona;
    var nameParts = p.name.split(' ');
    var first = nameParts.shift();
    var last = nameParts.join(' ');
    var stats = p.stats.map(function (st, i) {
      return '<div class="stat reveal" data-delay="' + (i % 3) + '">' +
        '<div class="stat__value tnum">' + esc(st.value) + '<span class="stat__unit">' + esc(st.unit) + '</span></div>' +
        '<div class="stat__label">' + esc(st.label) + '</div>' +
      '</div>';
    }).join('');

    $('#hero').innerHTML =
      '<div class="hero">' +
        '<div class="hero__axo">' + heroAxoSVG() + '</div>' +
        '<div class="container hero__inner">' +
          '<h1 class="hero__title">' + esc(first) + '<br><span class="is-accent">' + esc(last) + '</span></h1>' +
          '<p class="hero__role">' + esc(p.title) + '</p>' +
          '<p class="hero__tagline">' + esc(p.tagline) + '</p>' +
        '</div>' +
        '<div class="container"><div class="hero__stats">' + stats + '</div></div>' +
      '</div>';
  }

  /* ---------- About --------------------------------------------------------- */
  function renderAbout() {
    var p = S.persona;
    var bio = p.bioLong.map(function (para) { return '<p>' + esc(para) + '</p>'; }).join('');
    var highlights = p.highlights.map(function (h) { return '<li><span>' + esc(h) + '</span></li>'; }).join('');
    var langs = p.languages.map(function (l) {
      return '<div class="specrow"><dt>' + esc(l.name) + '</dt><dd>' + esc(l.level) + '</dd></div>';
    }).join('');
    var socials = p.socials.map(function (s) {
      return '<div class="specrow"><dt>' + esc(s.label) + '</dt><dd><a href="' + esc(s.href) + '" target="_blank" rel="noopener">' + esc(s.handle) + '</a></dd></div>';
    }).join('');

    $('#about').innerHTML =
      '<div class="container">' +
        sectionHead('about') +
        '<div class="about__grid">' +
          '<div class="about__bio reveal">' + bio +
            '<div class="about__highlights"><h3>Schwerpunkte</h3><ol>' + highlights + '</ol></div>' +
          '</div>' +
          '<aside class="reveal" data-delay="1">' +
            '<dl class="specsheet">' +
              '<div class="specsheet__head"><span>Stammdaten</span></div>' +
              '<div class="specrow"><dt>Standort</dt><dd>' + esc(p.location) + '</dd></div>' +
              '<div class="specrow"><dt>Status</dt><dd>' + esc(p.availability) + '</dd></div>' +
              '<div class="specrow"><dt>E-Mail</dt><dd><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></dd></div>' +
              '<div class="specrow"><dt>Telefon</dt><dd><a href="tel:' + esc(p.phone.replace(/\s/g, '')) + '">' + esc(p.phone) + '</a></dd></div>' +
              langs + socials +
            '</dl>' +
          '</aside>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Skills -------------------------------------------------------- */
  function levelBar(level) {
    var segs = '';
    for (var i = 1; i <= 5; i++) segs += '<span class="level__seg' + (i <= level ? ' is-on' : '') + '"></span>';
    return '<span class="level" role="img" aria-label="Niveau ' + level + ' von 5">' + segs + '<span class="level__num mono">' + level + '/5</span></span>';
  }
  function renderSkills() {
    var cats = S.skills.map(function (cat, i) {
      var rows = cat.items.map(function (it) {
        return '<div class="skillrow">' +
          '<span class="skillrow__name">' + esc(it.name) + '</span>' +
          levelBar(it.level) +
        '</div>';
      }).join('');
      return '<div class="skillcat reveal" data-delay="' + (i % 2) + '">' +
        '<div class="skillcat__head"><h3 class="skillcat__name">' + esc(cat.name) + '</h3>' +
          '<span class="tag tag--ifc mono">' + esc(cat.tag) + '</span></div>' +
        '<p class="skillcat__desc">' + esc(cat.description) + '</p>' +
        rows +
      '</div>';
    }).join('');

    $('#skills').innerHTML =
      '<div class="container">' + sectionHead('skills') +
        '<div class="skills__grid">' + cats + '</div>' +
      '</div>';
  }

  /* ---------- Publikationen ------------------------------------------------- */
  var pubSort = { key: 'no', dir: 'asc' };
  function renderPubRows() {
    var list = S.publications.map(function (p, i) { return { p: p, no: i + 1 }; });
    var dir = pubSort.dir === 'asc' ? 1 : -1;
    list.sort(function (a, b) {
      if (pubSort.key === 'year') return (yearOf(a.p.year) - yearOf(b.p.year)) * dir || (a.no - b.no);
      if (pubSort.key === 'type') return a.p.type.localeCompare(b.p.type, 'de') * dir || (a.no - b.no);
      return (a.no - b.no) * dir;
    });
    var reg = $('#pub-register');
    reg.innerHTML = list.map(function (row) {
      var p = row.p;
      var authors = p.coAuthors && p.coAuthors.length ? 'mit ' + p.coAuthors.map(esc).join(', ') : 'Alleinautor';
      var tags = p.tags.map(function (t) { return '<span class="tag mono">' + esc(t) + '</span>'; }).join('');
      return '<div class="pub" data-no="' + row.no + '">' +
        '<button class="pub__row" type="button" aria-expanded="false">' +
          '<span class="pub__no mono">' + pad(row.no, 3) + '</span>' +
          '<span class="pub__title">' + esc(p.title) + '</span>' +
          '<span class="pub__type">' + esc(p.type) + '</span>' +
          '<span class="pub__year mono tnum">' + esc(p.year) + '</span>' +
          '<span class="pub__chevron" aria-hidden="true">›</span>' +
        '</button>' +
        '<div class="pub__panel"><div class="pub__panel-inner">' +
          '<div class="pub__panel-body">' +
            '<p class="pub__venue"><strong>' + esc(p.venue) + '</strong> · ' + esc(p.type) + ' · ' + esc(p.year) + '</p>' +
            '<p class="pub__authors">' + authors + '</p>' +
            '<p class="pub__abstract">' + esc(p.abstract) + '</p>' +
            '<div class="pub__tags">' + tags + '</div>' +
            '<a class="pub__link mono" href="' + esc(p.href) + '">Zur Publikation →</a>' +
          '</div>' +
        '</div></div>' +
      '</div>';
    }).join('');
  }
  function renderPubs() {
    $('#publications').innerHTML =
      '<div class="container">' + sectionHead('publications') +
        '<div class="register reveal" id="pub-register"></div>' +
      '</div>';
    renderPubRows();
  }
  function syncSortButtons() {
    $$('.sortbtn').forEach(function (b) {
      var active = b.getAttribute('data-sort') === pubSort.key;
      b.classList.toggle('is-active', active);
      b.setAttribute('data-dir', active ? pubSort.dir : '');
    });
  }

  /* ---------- Projekte ------------------------------------------------------ */
  function renderProjects() {
    var cards = S.projects.map(function (pr, i) {
      var quick = [
        ['Bauherr', pr.client.replace(/\s*\(fiktiv\)/, '')],
        ['Rolle', pr.role],
        ['Standort', pr.location],
        ['Größe', pr.size]
      ].map(function (q) { return '<div class="qf"><dt>' + esc(q[0]) + '</dt><dd>' + esc(q[1]) + '</dd></div>'; }).join('');

      var contrib = pr.contributions.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
      var outcomes = pr.outcomes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
      var tools = pr.tools.map(function (t) { return '<span class="tag mono">' + esc(t) + '</span>'; }).join('');
      var dimVal = (pr.size.match(/[\d.]+\s*m²/) || ['BGF n/a'])[0];

      return '<article class="project reveal" data-delay="' + (i % 2) + '">' +
        '<div class="project__plate">' + projectPlateSVG(i) +
          '<span class="project__plate-tag mono">' + esc(pr.type.split('/')[0].trim()) + '</span>' +
          '<span class="project__plate-dim mono">↧ ' + esc(dimVal) + ' · ' + esc(pr.year) + '</span>' +
        '</div>' +
        '<div class="project__body">' +
          '<div class="project__meta">' +
            '<span><span class="dot"></span>' + esc(pr.year) + '</span>' +
            '<span>' + esc(pr.status) + '</span>' +
          '</div>' +
          '<h3 class="project__title">' + esc(pr.title) + '</h3>' +
          '<p class="project__summary">' + esc(pr.summary) + '</p>' +
          '<dl class="project__quickfacts">' + quick + '</dl>' +
          '<button class="project__toggle mono" type="button" aria-expanded="false">' +
            '<span class="pm">+</span><span class="project__toggle-label">Projektdetails &amp; BIM-Leistungen</span>' +
          '</button>' +
          '<div class="project__detail"><div class="project__detail-inner">' +
            '<div class="detail-block"><h4>Leistungen</h4><ul class="detail-list">' + contrib + '</ul></div>' +
            '<div class="detail-block"><h4>Ergebnisse</h4><ul class="detail-list detail-list--outcome">' + outcomes + '</ul></div>' +
            '<div class="detail-block"><h4>Eingesetzte Tools</h4><div class="project__tools">' + tools + '</div></div>' +
          '</div></div>' +
        '</div>' +
      '</article>';
    }).join('');

    $('#projects').innerHTML =
      '<div class="container">' + sectionHead('projects') +
        '<div class="projects__grid">' + cards + '</div>' +
      '</div>';
  }

  /* ---------- Kontakt / Clash-Netzwerk -------------------------------------- */
  function clashnetSVG(channels) {
    // Knoten gleichmäßig im Kreis; ein Knoten ist der „Clash"
    var cx = 200, cy = 200, R = 100;
    var nodes = channels.map(function (ch, i) {
      var a = -Math.PI / 2 + (i / channels.length) * Math.PI * 2;
      return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, label: ch.label };
    });
    var edges = '';
    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        edges += '<line x1="' + nodes[i].x.toFixed(1) + '" y1="' + nodes[i].y.toFixed(1) + '" x2="' + nodes[j].x.toFixed(1) + '" y2="' + nodes[j].y.toFixed(1) + '"/>';
      }
      edges += '<line x1="' + cx + '" y1="' + cy + '" x2="' + nodes[i].x.toFixed(1) + '" y2="' + nodes[i].y.toFixed(1) + '"/>';
    }
    var clashIdx = 1 % nodes.length; // ein „Clash"-Knoten im Akzent
    var dots = nodes.map(function (n, i) {
      if (i === clashIdx) {
        return '<circle class="clashnode" cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="5" fill="var(--accent)"/>';
      }
      return '<circle cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="4" fill="var(--bg)" stroke="var(--text-muted)" stroke-width="1.5"/>';
    }).join('');
    var labels = nodes.map(function (n) {
      var anchor = n.x < cx - 10 ? 'end' : (n.x > cx + 10 ? 'start' : 'middle');
      var dy = n.y < cy - 10 ? -12 : (n.y > cy + 10 ? 20 : 4);
      var dx = anchor === 'end' ? -8 : (anchor === 'start' ? 8 : 0);
      return '<text x="' + (n.x + dx).toFixed(1) + '" y="' + (n.y + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-family="IBM Plex Mono, monospace" font-size="8.5" letter-spacing="0.5" fill="var(--text-muted)">' + esc(n.label.toUpperCase()) + '</text>';
    }).join('');

    return '<svg viewBox="0 0 400 400" aria-hidden="true">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border)" stroke-dasharray="3 4"/>' +
      '<g stroke="var(--border)" stroke-width="1">' + edges + '</g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="var(--text-muted)"/>' +
      dots + labels +
    '</svg>';
  }
  function renderContact() {
    var p = S.persona;
    var channels = [
      { label: 'E-Mail', value: p.email, href: 'mailto:' + p.email },
      { label: 'Telefon', value: p.phone, href: 'tel:' + p.phone.replace(/\s/g, '') }
    ].concat(p.socials.map(function (s) { return { label: s.label, value: s.handle, href: s.href }; }));

    var rows = channels.map(function (ch) {
      return '<a class="channel" href="' + esc(ch.href) + '"' + (/^https?:/.test(ch.href) ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="channel__label">' + esc(ch.label) + '</span>' +
        '<span class="channel__value">' + esc(ch.value) + '</span>' +
        '<span class="channel__node" aria-hidden="true"></span>' +
      '</a>';
    }).join('');

    $('#contact').innerHTML =
      '<div class="container">' + sectionHead('contact') +
        '<div class="contact__inner reveal">' +
          '<p class="contact__lead">Lassen Sie uns die <span class="is-accent">Kollision</span> auflösen, bevor sie auf die Baustelle kommt.</p>' +
          '<p class="contact__intro">' + esc(p.availability) + '</p>' +
          '<a class="contact__cta mono" href="mailto:' + esc(p.email) + '?subject=Projektanfrage%20BIM-Management">Projekt anfragen <span class="arrow">→</span></a>' +
          '<div class="contact__channels">' + rows + '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Footer / Plankopf --------------------------------------------- */
  function renderPlankopf() {
    var m = S.meta, p = S.persona;
    var year = 2026;
    $('#plankopf').innerHTML =
      '<dl class="plankopf__grid">' +
        '<div class="pk-cell pk-cell--brand"><dt>Verfasser</dt><dd>' + esc(p.name) + '</dd></div>' +
        '<div class="pk-cell"><dt>Rolle</dt><dd>BIM-Manager</dd></div>' +
        '<div class="pk-cell"><dt>Maßstab</dt><dd>' + esc(m.scale) + '</dd></div>' +
        '<div class="pk-cell"><dt>Blatt</dt><dd>' + esc(m.sheet) + '</dd></div>' +
        '<div class="pk-cell"><dt>Revision</dt><dd class="pk-rev">REV ' + esc(m.rev) + ' · ' + esc(m.date) + '</dd></div>' +
      '</dl>' +
      '<div class="plankopf__base">' +
        '<span>© ' + year + ' ' + esc(p.name) + ' — ' + esc(m.project) + '</span>' +
        '<span>Fiktives Demo-Portfolio · Mock-Daten · gebaut als technische Reinzeichnung</span>' +
        '<span><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></span>' +
      '</div>';
  }

  /* ---------- Interaktionen ------------------------------------------------- */
  function initTheme() {
    var toggle = $('#theme-toggle');
    toggle.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('bim-theme', next); } catch (e) {}
    });
  }

  function initHeaderScroll() {
    var header = $('#header');
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileNav() {
    var burger = $('#nav-burger'), nav = $('#nav');
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('.nav-link')) {
        nav.classList.remove('is-open'); burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initScrollSpy() {
    var links = $$('.nav-link'), bubbles = $$('.axis-bubble');
    function setActive(id) {
      links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-target') === id); });
      bubbles.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-target') === id); });
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    $$('main .section').forEach(function (s) { obs.observe(s); });
  }

  function initReveal() {
    if (reduceMotion) { $$('.reveal').forEach(function (e) { e.classList.add('is-in'); }); $$('.section__head').forEach(function (e){ e.classList.add('is-in'); }); return; }
    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); o.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    $$('.reveal, .section__head').forEach(function (e) { obs.observe(e); });
  }

  function initRailLevel() {
    var fill = $('#rail-level-fill');
    if (!fill) return;
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      fill.style.height = Math.max(0, Math.min(100, pct)).toFixed(1) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initCrosshair() {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    var ch = $('#crosshair');
    if (!ch) return;
    var raf = null, lx = 0, ly = 0;
    window.addEventListener('mousemove', function (e) {
      lx = e.clientX; ly = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        ch.classList.add('is-active');
        ch.style.setProperty('--cx', lx + 'px');
        ch.style.setProperty('--cy', ly + 'px');
      });
    });
    window.addEventListener('mouseleave', function () { ch.classList.remove('is-active'); });
  }

  function initGridKey() {
    var grid = $('#cad-grid');
    window.addEventListener('keydown', function (e) {
      if (e.key === 'g' || e.key === 'G') {
        if (/^(input|textarea|select)$/i.test((e.target.tagName || ''))) return;
        grid.classList.toggle('is-visible');
      }
    });
  }

  function initInteractiveContent() {
    // Publikationen: Zeile auf-/zuklappen + Sortierung
    var pubsEl = $('#publications');
    pubsEl.addEventListener('click', function (e) {
      var sortBtn = e.target.closest('.sortbtn');
      if (sortBtn) {
        var key = sortBtn.getAttribute('data-sort');
        if (pubSort.key === key) pubSort.dir = pubSort.dir === 'asc' ? 'desc' : 'asc';
        else { pubSort.key = key; pubSort.dir = key === 'year' ? 'desc' : 'asc'; }
        renderPubRows(); syncSortButtons();
        return;
      }
      var row = e.target.closest('.pub__row');
      if (row) {
        var pub = row.closest('.pub');
        var open = pub.classList.toggle('is-open');
        row.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });

    // Projekte: Detail auf-/zuklappen
    var projEl = $('#projects');
    projEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.project__toggle');
      if (!btn) return;
      var card = btn.closest('.project');
      var open = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.project__toggle-label').textContent = open ? 'Details schließen' : 'Projektdetails & BIM-Leistungen';
    });
  }

  /* ---------- Boot ---------------------------------------------------------- */
  function init() {
    renderIdentity();
    renderNav();
    renderHero();
    renderAbout();
    renderSkills();
    renderPubs();
    renderProjects();
    renderContact();
    renderPlankopf();

    initTheme();
    initHeaderScroll();
    initMobileNav();
    initScrollSpy();
    initReveal();
    // initRailLevel();  // linke Leiste entfernt
    initCrosshair();  // Fadenkreuz (zwei Linien, ohne Koordinatenanzeige)
    initGridKey();
    initInteractiveContent();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
