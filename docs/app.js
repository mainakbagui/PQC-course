// Content lives beside this page: course.json (syllabus, stages, books) and lessons/*.md.
// To add a lesson, write lessons/mNN-lNN.md in the same format as the others and set its "file" in course.json.
// scene.js explains the scene block that opens each lesson. labs.js holds the hands-on labs, keyed by lesson.
{
  const $ = (q, e = document) => e.querySelector(q),
    $$ = (q, e = document) => [...e.querySelectorAll(q)],
    main = $('#main'),
    side = $('#side'),
    find = $('#find');
  const KINDS = [
    'Real-World Hook / Scenario',
    'Initial System State',
    'Data Flow &amp; Cryptographic Operations',
    'Trust Boundaries &amp; Security Properties',
    'Threat Model Introduction',
    'Attack Mechanism &amp; Exploitation',
    'Failure Mode Analysis',
    'Mathematical Defense Foundation',
    'Engineering Implementation &amp; Standards',
    'Interactive Case Study &amp; Knowledge Check',
  ];
  const CHIP = [
    ['Scenario', 'amber'],
    ['Setup', 'sky'],
    ['Data flow', 'sky'],
    ['Trust', 'go'],
    ['Threat', 'coral'],
    ['Attack', 'coral'],
    ['Failure', 'coral'],
    ['Mathematics', 'violet'],
    ['Standards', 'go'],
    ['Check', 'amber'],
  ];
  const FOLDER = [
      '#d9b27c',
      '#8171c9',
      '#6fae5a',
      '#4f8fd0',
      '#3f9e8a',
      '#9aa744',
      '#e08b52',
      '#d5637f',
      '#7a6bd0',
      '#5a78d6',
      '#ad6fc4',
      '#3fa3b8',
      '#c98a2b',
    ],
    PIC = [
      'asha',
      'safe',
      'curves',
      'gateway',
      'gate',
      'factory',
      'bank',
      'pylon',
      'robot',
      'quantum',
      'lattice',
      'hsm',
      'archive',
    ];
  const svg = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`,
    pic = (a, x = -105, y = -150, w = 210) =>
      `<svg class="pic" viewBox="${x} ${y} ${w} ${w}" aria-hidden="true">${Art.draw(a)}</svg>`;
  let C,
    all = [],
    cur = null,
    play = null,
    sheetWatch = null;
  const id = l => `m${l.m}-l${l.n}`,
    num = l => `${l.m}.${l.n}`,
    store = {
      get: k => {
        try {
          return localStorage.getItem(k);
        } catch {
          return null;
        }
      },
      set: (k, v) => {
        try {
          localStorage.setItem(k, v);
        } catch {}
      },
    };

  // ---- progress: one record per lesson, {t: four self-check ticks, s: last step, at: time of change} ----
  const KEY = 'pq-course-v1';
  let S = {},
    mine = null,
    dirty = new Set(),
    busy = false,
    timer;
  try {
    S = JSON.parse(store.get(KEY)) || {};
  } catch {}
  const get = l => S[id(l)] || { t: [0, 0, 0, 0], s: 0, at: 0 },
    done = l => get(l).t.every(Boolean),
    local = () => store.set(KEY, JSON.stringify(S));
  function put(l, change) {
    S[id(l)] = { ...get(l), ...change, at: Date.now() };
    local();
    dirty.add(id(l));
    clearTimeout(timer);
    timer = setTimeout(flush, 900);
  }
  async function flush() {
    if (!mine || busy || !dirty.size) return;
    const k = [...dirty][0];
    dirty.delete(k);
    busy = true;
    try {
      await mine.doc(k).set(S[k]);
    } catch {}
    busy = false;
    flush();
  }
  async function sync() {
    // follows a signed-in reader to other devices; without it, progress stays in this browser
    const c = window.claude;
    if (!c?.use) return;
    const [d, u] = await Promise.all([c.use('db'), c.use('user')]),
      me = d && u ? await u.id() : null;
    if (!me) return;
    const col = d.collection('data/users/' + me);
    let first = true;
    col.onSnapshot(
      q => {
        const seen = {};
        let fresh = false;
        for (const x of q.docs) {
          const v = x.data();
          if (!/^m\d+-l\d+$/.test(x.id) || !v) continue;
          const at = +v.at || 0;
          seen[x.id] = at;
          if (at > (S[x.id]?.at || 0)) {
            S[x.id] = { t: [0, 1, 2, 3].map(i => (v.t?.[i] ? 1 : 0)), s: Math.max(0, Math.min(9, v.s | 0)), at };
            fresh = true;
          }
        }
        if (fresh) {
          local();
          paint();
        }
        if (first && !q.metadata.fromCache) {
          first = false;
          mine = col;
          for (const k in S) if (S[k].at > (seen[k] || 0)) dirty.add(k);
          setTimeout(flush);
        }
      },
      () => {
        mine = null;
      },
    );
  }
  function paint() {
    // redraw what depends on progress, in place
    drawSide();
    $$('[data-tag]').forEach(t => {
      const l = all[t.dataset.tag];
      t.textContent = done(l) ? 'Completed' : 'Full lesson';
    });
    if (cur) get(cur).t.forEach((v, i) => $$(`[data-tick="${i}"]`).forEach(b => (b.checked = !!v)));
    const n = $('#learned');
    if (n && cur) n.textContent = get(cur).t.filter(Boolean).length + ' / 4';
  }

  // ---- course tree ----
  const DOC = 'M5 2H12L16 6V18H5ZM12 2V6H16',
    OK = 'M3 11 8 16 17 5',
    DOT = 'M10 6A4 4 0 1 0 10 14 4 4 0 1 0 10 6Z';
  const link = (l, x = '') =>
    `<li><a href="#${id(l)}" class="${l.file ? 'ready' : ''}" ${cur === l ? 'aria-current="page"' : ''}>${svg(done(l) ? OK : l.file ? DOC : DOT)}<span>${x}${l.title}</span></a></li>`;
  function drawSide() {
    const n = all.filter(done).length,
      q = find.value.trim().toLowerCase(),
      wide = $('#prog').open;
    $('#prog').innerHTML =
      `<summary>Progress <b>${n} / 80</b></summary><div class="bar"><i style="width:${n / 0.8}%"></i></div><ul>${C.modules
        .map((m, i) => {
          const L = all.filter(l => l.m === i + 1),
            d = L.filter(done).length;
          return `<li class="${d === L.length ? 'full' : ''}"><span>${i + 1}. ${m.title}</span><span>${d}/${L.length}</span></li>`;
        })
        .join('')}</ul>`;
    $('#prog').open = wide;
    if (q) {
      const hit = all.filter(l =>
        q
          .split(/\s+/)
          .every(w => `${num(l)} ${l.title} ${l.objective} ${C.modules[l.m - 1].title}`.toLowerCase().includes(w)),
      );
      $('#tree').innerHTML = hit.length
        ? `<ul class="hits">${hit.map(l => link(l, num(l) + ' ')).join('')}</ul>`
        : '<p>No lesson matches. Try one word, such as lattice.</p>';
      return;
    }
    const open = new Set($$('#tree details[open]').map(d => +d.dataset.m)),
      top = $('#tree').scrollTop;
    if (cur) open.add(cur.m);
    if (!$('#tree details')) open.add(cur ? cur.m : 1);
    $('#tree').innerHTML = C.modules
      .map((m, i) => {
        const L = all.filter(l => l.m === i + 1);
        return `<details data-m="${i + 1}" ${open.has(i + 1) ? 'open' : ''}><summary><svg viewBox="0 0 24 20" style="--f:${FOLDER[i]}" aria-hidden="true"><path d="M1 3Q1 1 3 1H9L12 4H21Q23 4 23 6V17Q23 19 21 19H3Q1 19 1 17Z"/><path d="M1 8H23" fill="none"/></svg><span>${String(i + 1).padStart(2, '0')}. ${m.title}</span><span>${L.filter(done).length}/${L.length}</span></summary><ul>${L.map(l => link(l)).join('')}</ul></details>`;
      })
      .join('');
    $('#tree').scrollTop = top;
  }
  find.oninput = drawSide;

  // ---- outline: Part 1 of the course, the full syllabus ----
  const seat = () => all.find(l => id(l) === store.get('pq-last')) || all[0];
  function home() {
    const at = seat(),
      written = all.filter(l => l.file).length;
    let k = 0;
    main.innerHTML = `<div class="page"><div class="hero"><div><h1>Post-Quantum Cryptography &amp; AI-Era Cybersecurity</h1><p>From fundamentals to research depth. Each lesson follows one system through ten steps: how it works, how it breaks and what repairs it.</p><div class="acts"><a class="btn go" href="#${id(at)}">${store.get('pq-last') ? 'Continue' : 'Start'} lesson ${num(at)}</a><a class="btn" href="#reading-room">See the books</a></div></div><svg viewBox="0 0 560 330" aria-hidden="true"><g transform="translate(150 218)">${Art.draw('lattice', 1.15)}</g><g transform="translate(420 150)">${Art.draw('quantum', 0.86)}</g><g transform="translate(395 300)">${Art.draw('analyst', 1.05)}</g><g transform="translate(150 118)">${Art.draw('robot', 0.92)}</g><g transform="translate(290 120)">${Art.token('pq')}</g><g transform="translate(300 250)">${Art.token('eq')}</g></svg></div>
  ${C.stages
    .map(t => {
      const L = all.filter(l => t.modules.includes(l.m));
      return `<section class="sec"><h2>${t.title}</h2><p>${L.length} lessons. ${t.gain}</p><div class="mods">${t.modules
        .map(m => {
          const M = C.modules[m - 1];
          return `<article class="mod" id="s-${m}"><div><div><h3>${m}. ${M.title}</h3><p>${M.lessons.length} lessons. ${M.goal}</p></div>${pic(PIC[m - 1])}</div><ol>${L.filter(
            l => l.m === m,
          )
            .map(
              l =>
                `<li><a href="#${id(l)}"><span>${num(l)}</span><span><strong>${l.title}</strong><small>${l.objective}</small></span>${l.file ? `<span class="chip" style="--c:var(--go)" data-tag="${all.indexOf(l)}">${done(l) ? 'Completed' : 'Full lesson'}</span>` : ''}</a></li>`,
            )
            .join('')}</ol></article>`;
        })
        .join('')}</div></section>`;
    })
    .join('')}
  <p class="sec">${written} of 80 lessons are written in full. The others have a title and an objective, ready to expand.</p></div>`;
  }

  // ---- books: Part 2 of the course, the Reading Room ----
  const COVER = [
    ['#f5c265', '#1d2b33'],
    ['#6cc3ab', '#12332b'],
    ['#fdf7e8', '#3b4788'],
    ['#8171c9', '#ffffff'],
    ['#f0967f', '#2e1611'],
  ];
  const MOTIF = [
    `<circle cx="46" cy="92" r="24"/><circle cx="46" cy="92" r="15"/><path d="M46 68V77M46 107V116M22 92H31M61 92H70M29 75L35 81M57 103L63 109M63 75L57 81M35 103L29 109"/>`,
    `<path d="M31 90V80Q31 66 46 66Q61 66 61 80V90M25 90H67V116H25ZM46 98V107"/>`,
    `<path d="M14 108Q34 40 48 92T80 74M14 116H80M20 122V62"/>`,
    [0, 1, 2, 3]
      .map(i =>
        [0, 1, 2].map(j => `<circle cx="${20 + i * 17 + j * 3}" cy="${72 + j * 17 + i * 3}" r="2.200"/>`).join(''),
      )
      .join('') + '<path d="M20 72 37 75M20 72 23 89"/>',
    `<path d="M22 74 46 68M22 74 46 92M22 104 46 92M22 104 46 116M46 68 70 86M46 92 70 86M46 116 70 100M46 92 70 100"/><circle cx="22" cy="74" r="4"/><circle cx="22" cy="104" r="4"/><circle cx="46" cy="68" r="4"/><circle cx="46" cy="92" r="4"/><circle cx="46" cy="116" r="4"/><circle cx="70" cy="86" r="4"/><circle cx="70" cy="100" r="4"/>`,
  ];
  function cover(b, t) {
    const lines = [''];
    for (const w of b.short.split(' ')) {
      if ((lines.at(-1) + ' ' + w).length > 12 && lines.at(-1)) lines.push(w);
      else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim();
    }
    return `<svg class="cover" viewBox="0 0 92 130" aria-hidden="true"><rect width="92" height="130" fill="${COVER[t][0]}"/><path d="M7 0V130" stroke="#1d2b33" stroke-opacity=".35"/><g fill="none" stroke="${COVER[t][1]}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${MOTIF[t]}</g>${lines
      .slice(0, 4)
      .map(
        (w, i) =>
          `<text x="14" y="${20 + i * 13}" font-size="12" font-weight="700" font-family="Source Serif 4,Georgia,serif" fill="${COVER[t][1]}">${w}</text>`,
      )
      .join('')}</svg>`;
  }
  function room() {
    const B = C.reading.flatMap((t, i) => t.books.map(b => ({ ...b, t: i, track: t.track }))),
      les = p => {
        const l = all.find(l => num(l) === p);
        return `<a href="#${id(l)}" title="${l.title}">${p}</a>`;
      };
    const card = (b, x = '') =>
      `<article class="card" data-t="${b.t}"><div>${cover(b, b.t)}<div><span class="chip" style="--c:var(--${['amber', 'go', 'sky', 'violet', 'coral'][b.t]})">${x || b.track}</span><h3>${b.title}</h3><p class="by">${b.by}. ${b.edition}</p></div></div><p>${b.why}</p><div class="pair"><p>Pairs with ${b.pair.map(les).join('')}</p><a class="btn go" href="${b.url}" target="_blank" rel="noopener">${b.act || 'Publisher page'} ↗</a></div></article>`;
    const pick = C.first.map(([s, x]) =>
      card(
        B.find(b => b.short === s),
        x,
      ),
    );
    main.innerHTML = `<div class="page"><div class="hero"><div><p class="tagline">Reading Room</p><h1>Cryptography &amp; PQC books worth reading</h1><p>Twenty-six books, standards and papers in five tracks. Each one is paired with the lessons it supports.</p><div class="acts"><button class="btn go" data-go="first">Pick your first book ↓</button><button class="btn" data-go="tracks">Explore by track ↓</button></div></div>${openBook()}</div>
  <section class="sec" id="first"><h2>Which book should you open first?</h2><p>Three starting points for three different goals.</p><div class="cards">${pick.join('')}</div></section>
  <section class="sec" id="tracks"><h2>All books by track</h2><p id="sub"></p><div class="filter"><button class="btn" data-f="" aria-pressed="true">All 26</button>${C.reading.map((t, i) => `<button class="btn" data-f="${i}" aria-pressed="false">${t.track}</button>`).join('')}</div><div class="cards" id="shelf">${B.map(b => card(b)).join('')}</div></section>
  <section class="sec"><h2>How to choose an order</h2><p>Three routes through the shelf. Each runs beside the lessons and does not have to be finished first.</p><div class="paths">${C.paths.map(p => `<div><h3>${p.goal}</h3><p>${p.why}</p><ol>${p.order.map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div></section>
  <p class="sec">A note on titles: “Lattice-Based Cryptography” is the chapter by Daniele Micciancio and Oded Regev in <em>Post-Quantum Cryptography</em> (2009), listed above. Read it beside Peikert's survey.</p></div>`;
    const pickTrack = f => {
      $$('.filter button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
      $$('#shelf .card').forEach(c => (c.hidden = f !== '' && c.dataset.t !== f));
      $('#sub').textContent = f === '' ? 'Choose a track to narrow the shelf.' : C.reading[f].sub + '.';
    };
    main.onclick = e => {
      const g = e.target.closest('[data-go]'),
        f = e.target.closest('[data-f]');
      if (g) $('#' + g.dataset.go).scrollIntoView({ behavior: 'smooth' });
      if (f) pickTrack(f.dataset.f);
    };
    pickTrack('');
  }
  function openBook() {
    // a lattice standing on an open book
    const {
        P,
        prim: { poly, l, o, r },
      } = Art,
      f = v => v.toFixed(1),
      pg = (x, w) => poly([P(x, -90, 14), P(x + w, -90, 14), P(x + w, 90, 14), P(x, 90, 14)], '#fffdf6'),
      ln = (x, y, w) => {
        const [a, b] = P(x, y, 14),
          [c, d] = P(x + w, y, 14);
        return l(`M${f(a)} ${f(b)}L${f(c)} ${f(d)}`, 2.4, '#a4b1b3');
      };
    let s = '',
      G = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) G.push([i, j, k]);
    const at = (i, j, k) => P(-66 + i * 44 + j * 8, -62 + j * 41 - i * 5, 58 + k * 50 + i * 4);
    for (const [i, j, k] of G)
      for (const [a, b, c] of [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ])
        if (i + a < 4 && j + b < 4 && k + c < 2)
          s += l(`M${at(i, j, k).map(f)}L${at(i + a, j + b, k + c).map(f)}`, 1.5, '#ad9fea');
    s += G.map(([i, j, k]) => o(...at(i, j, k), k ? 5.5 : 4.5, k ? '#8171c9' : '#ded6fc')).join('');
    const T = (x, y, t, c) =>
      `<g transform="translate(${x} ${y})">${r(-46, -16, 92, 32, c, 8)}<text y="5" text-anchor="middle" font-size="14" font-weight="600" font-family="Source Code Pro,monospace" fill="#1d2b33" stroke="none">${t}</text></g>`;
    return `<svg viewBox="-235 -235 470 375" aria-hidden="true"><g stroke="var(--art)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><g stroke="none">${poly([P(-120, -90, -6), P(140, -90, -6), P(140, 112, -6), P(-120, 112, -6)], 'var(--shade)')}</g>${Art.prim.box(-124, -96, 0, 248, 192, 8, Art.K.teal)}${Art.prim.box(-118, -90, 8, 116, 180, 6, Art.K.sand)}${Art.prim.box(2, -90, 8, 116, 180, 6, Art.K.sand)}${pg(-118, 116)}${pg(2, 116)}${[-70, -48, -26, -4, 18, 40, 62].map((y, i) => ln(-106, y, i % 3 === 2 ? 60 : 92) + ln(14, y, i % 3 === 1 ? 66 : 92)).join('')}${s}</g>${T(-168, -120, 'problem', '#ffe6ab')}${T(150, -176, 'proof', '#ded6fc')}${T(176, -40, 'standard', '#b8e5d3')}</svg>`;
  }

  // ---- lessons: Part 3 ----
  const md = window.markdownit({ html: true });
  function render(src) {
    // maths is set first and held aside, so Markdown never touches it
    const keep = [],
      hold = h => `@@${keep.push(h) - 1}@@`,
      tex = (t, d) => hold(katex.renderToString(t, { displayMode: d, throwOnError: false }));
    src = src
      .split(/(```[\s\S]*?```)/)
      .map((p, i) =>
        i % 2
          ? p
          : p.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => tex(t, true)).replace(/\$([^$]+?)\$/g, (_, t) => tex(t, false)),
      )
      .join('');
    return md.render(src).replace(/@@(\d+)@@/g, (_, i) => keep[i]);
  }
  const reading = l => {
    const b = C.reading.flatMap(t => t.books).filter(b => b.pair.includes(num(l)));
    return b.length
      ? `<h3>Paired reading</h3><ul>${b.map(b => `<li>${b.url ? `<a href="${b.url}" target="_blank" rel="noopener">${b.title}</a>` : b.title}. ${b.by}.</li>`).join('')}</ul>`
      : '';
  };
  async function lesson(l) {
    const k = all.indexOf(l),
      m = C.modules[l.m - 1],
      after = all[k + 1];
    store.set('pq-last', id(l));
    const intro = (x = '', y = '') =>
      `<div class="intro"><div><p class="crumb"><a href="#module-${l.m}">${String(l.m).padStart(2, '0')}. ${m.title}</a> / Lesson ${l.n} of ${m.lessons.length}</p>${x}</div><h1>${l.title}</h1><p>${l.objective} ${y}</p></div>`;
    if (!l.file) {
      main.innerHTML = `<div class="page">${intro()}<div class="hero" style="margin-top:22px"><div><h2>This lesson is an outline for now</h2><p>The ten-step walkthrough, scene and lab will appear here when Module ${l.m} is expanded.</p><div class="acts"><a class="btn go" href="#module-${l.m}">See the module</a>${after ? `<a class="btn" href="#${id(after)}">Next lesson</a>` : ''}</div></div>${pic(PIC[l.m - 1], -125, -170, 250)}</div><div class="prose">${reading(l)}</div></div>`;
      return;
    }
    main.innerHTML = `<div class="page">${intro()}<p>Loading the lesson…</p></div>`;
    let text;
    try {
      const r = await fetch(l.file);
      if (!r.ok) throw 0;
      text = await r.text();
    } catch {
      if (cur === l)
        main.innerHTML = `<div class="page">${intro()}<p>The lesson text did not load. Reload the page to try again.</p></div>`;
      return;
    }
    if (cur !== l) return;
    const sc = JSON.parse(text.match(/```scene\n([\s\S]*?)\n```/)[1]),
      parts = text
        .replace(/```scene[\s\S]*?```/, '')
        .split(/^## Step \d+: /m)
        .slice(1)
        .map(p => {
          const i = p.indexOf('\n');
          return [p.slice(0, i), p.slice(i)];
        });
    const lab = Labs[id(l)],
      go = after?.file ? after : null;
    let step = get(l).s,
      whole = false,
      inLab = false;
    main.innerHTML = `<div class="study" style="--w:${store.get('pq-wide') == 1 ? '50%' : '36%'}"><section class="mid">${intro(`<div class="chips"><span class="chip" style="--c:var(--amber)">${svg(Art.ICON.clock)}${sc.min} min</span><span class="chip" style="--c:var(--go)">${svg('M3 17V13M8 17V9M13 17V5M18 17V2')}${sc.level}</span><span class="chip" style="--c:var(--violet)">${svg('M7 4H18M7 10H18M7 16H18M2 4H3M2 10H3M2 16H3')}10 steps</span></div>`, `<span class="links"><a href="#module-${l.m}">Course outline</a> <button id="whole">Read as one page</button></span>`)}
  <div class="stage"><div class="dash"><div class="hud"></div><div class="ctl">${lab ? `<button class="tolab" id="lab" aria-pressed="false" aria-label="Open the lab">${svg('M7 2H13M8 2V8L3 17H17L12 8V2M6 13H14')}<span>Lab</span></button>` : ''}<button id="zoom">${svg('M9 3A6 6 0 1 0 9 15 6 6 0 1 0 9 3ZM13.500 13.500 18 18M9 6.500V11.500M6.500 9H11.500')}<span>Zoom in</span></button><button id="again" aria-label="Replay" title="Replay">${svg('M4 4V9H9M4.500 9A6.500 6.500 0 1 1 4 13')}<span>Replay</span></button><button id="pause">${svg('M6 3V17M14 3V17')}<span>Pause</span></button></div></div><div class="plate"></div><div class="foot"><p class="cap" aria-live="polite"></p><div class="legend"></div></div></div>
  <div class="steps"><p>In this lesson <span></span></p><ol>${sc.steps.map((s, i) => `<li><button data-i="${i}" aria-label="Step ${i + 1}, ${s.t}. ${KINDS[i]}"><i>${i + 1}</i><span>${s.t}</span></button></li>`).join('')}</ol></div></section>
  <div class="panel"><section class="sheet"><div><span id="at"></span><span class="chip" id="kind"></span><button id="wide" aria-label="Change the width of the text">${svg('M7 5 2 10 7 15M13 5 18 10 13 15M2 10H18')}</button></div><div class="prose" tabindex="0" aria-label="Lesson text">${parts.map(([t, b], i) => `<section><p class="kind">${KINDS[i]}</p><h2>${t}</h2>${render(b)}${i === 9 ? reading(l) : ''}</section>`).join('')}</div><div class="turn"><button class="btn" id="back">← Back</button><button class="btn go" id="next"><span></span><span>→</span></button></div><p class="keys"><kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause</p></section>
  <details class="learn"><summary>You'll learn <span id="learned"></span></summary><ul class="ticks"></ul></details></div></div>`;
    const plate = $('.plate'),
      study = $('.study'),
      body = $('.prose');
    $$('table', body).forEach(t => {
      const w = document.createElement('div');
      w.className = 'scroll' + (t.rows[0].cells.length > 3 ? ' many' : '');
      t.replaceWith(w);
      w.append(t);
    });
    $$('pre', body).forEach(p => {
      const c = $('code[class*=python]', p);
      if (!c) return;
      const b = document.createElement('button');
      b.className = 'copy';
      b.textContent = 'Copy code';
      b.onclick = () =>
        navigator.clipboard.writeText(c.textContent).then(
          () => (b.textContent = 'Copied'),
          () => {
            getSelection().selectAllChildren(c);
            b.textContent = 'Code selected';
          },
        );
      p.before(b);
    });
    // self-check: the four items close step 10 and also sit under the panel; four ticks complete the lesson
    const lis = $$('li', body).filter(x => x.textContent.startsWith('[ ] ')),
      items = lis.map(x => x.innerHTML.replace('[ ] ', '')),
      tick = (h, i, p) =>
        `<label for="${p}-${i}"><input type="checkbox" id="${p}-${i}" data-tick="${i}" ${get(l).t[i] ? 'checked' : ''}><span>${h}</span></label>`;
    lis.forEach((x, i) => (x.innerHTML = tick(items[i], i, 'tick')));
    lis[0]?.parentNode.classList.add('ticks');
    lis[0]?.parentNode.insertAdjacentHTML('afterend', '<p>Tick all four to mark the lesson complete.</p>');
    $('.learn ul').innerHTML = items.map((h, i) => `<li>${tick(h, i, 'learn')}</li>`).join('');
    study.onchange = e => {
      const i = e.target.dataset?.tick;
      if (i === undefined) return;
      const t = [...get(l).t];
      t[i] = e.target.checked ? 1 : 0;
      put(l, { t });
      paint();
    };
    const word = w => {
      $('#zoom span').textContent = w;
      $('#zoom').title = w;
      $('#zoom').setAttribute('aria-label', w);
    };
    const calm = () => play?.paused,
      face = () => {
        $('#pause').innerHTML = calm()
          ? svg('M6 3 16 10 6 17Z') + '<span>Play</span>'
          : svg('M6 3V17M14 3V17') + '<span>Pause</span>';
        $('#pause').title = calm() ? 'Play' : 'Pause';
        $('#pause').setAttribute('aria-label', calm() ? 'Play' : 'Pause');
      };
    function stage() {
      play?.close();
      plate.classList.toggle('tall', inLab);
      study.classList.toggle('inlab', inLab);
      if (inLab) {
        plate.innerHTML = '<div class="lab"></div>';
        lab(plate.firstChild);
        play = null;
      } else {
        play = Scene(plate, sc, {
          top: () => (getComputedStyle($('.dash')).position === 'absolute' ? $('.dash').offsetHeight : 0),
        });
        play.step(step);
        face();
      }
      ['zoom', 'again', 'pause'].forEach(b => ($('#' + b).hidden = inLab));
      $('.foot').hidden = inLab;
      $('.hud').hidden = inLab;
      word('Zoom in');
      if (lab) {
        $('#lab').setAttribute('aria-pressed', inLab);
        $('#lab span').textContent = inLab ? 'Back to the scene' : 'Lab';
      }
    }
    function show(i, move) {
      i = Math.max(0, Math.min(9, i));
      if (i !== get(l).s) put(l, { s: i });
      step = i;
      const st = sc.steps[i];
      $('.hud').innerHTML = sc.hud
        .map(([ic, t], j) => {
          const v = st.h?.[j] ?? '–',
            c = v[0] === '!' ? 'bad' : v[0] === '+' ? 'good' : '';
          return `<div class="${c}"><span>${svg(Art.ICON[ic])}${t}</span><b>${c ? v.slice(1) : v}</b></div>`;
        })
        .join('');
      $('.cap').textContent = st.cap;
      $('.legend').innerHTML = [...new Set((st.go || []).map(g => g[1]))]
        .map(t => `<span><svg viewBox="-24 -19 48 38" aria-hidden="true">${Art.token(t)}</svg>${Art.TOK[t][0]}</span>`)
        .join('');
      $('.steps p span').textContent = `Step ${i + 1} of 10`;
      $('#at').textContent = `Step ${i + 1} / 10`;
      $('#kind').textContent = CHIP[i][0];
      $('#kind').style.setProperty('--c', `var(--${CHIP[i][1]})`);
      $$('.steps button').forEach((b, j) => {
        j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
        b.classList.toggle('seen', j < i);
      });
      $$('.prose>section').forEach((s, j) => (s.hidden = !whole && j !== i));
      body.scrollTop = 0;
      $('.learn').hidden = i === 9;
      $('#back').disabled = !i;
      $('#next span').textContent =
        i < 9 ? 'Next: ' + sc.steps[i + 1].t : go ? `Next lesson: ${go.title}` : 'Back to the outline';
      if (inLab) {
        inLab = false;
        stage();
      } else play ? play.step(i) : stage();
      if (move && innerWidth < 900) scrollTo({ top: $('.stage').getBoundingClientRect().top + scrollY - 66 });
    }
    $('.steps').onclick = e => {
      const b = e.target.closest('button');
      if (b) show(+b.dataset.i, true);
    };
    $('#back').onclick = () => show(step - 1, true);
    $('#next').onclick = () => (step < 9 ? show(step + 1, true) : (location.hash = go ? id(go) : 'module-' + l.m));
    $('#again').onclick = () => {
      play.replay();
      face();
    };
    $('#pause').onclick = () => {
      play.pause();
      face();
    };
    $('#zoom').onclick = () => word(play.zoom() ? 'Zoom out' : 'Zoom in');
    if (lab) {
      $('#lab').onclick = () => {
        inLab = !inLab;
        stage();
      };
      body.addEventListener('click', e => {
        if (e.target.closest('[data-lab]')) {
          if (whole) $('#whole').click();
          if (!inLab) {
            inLab = true;
            stage();
          }
          if (innerWidth < 900) $('.stage').scrollIntoView();
        }
      });
    }
    $('#wide').onclick = () => {
      const w = study.style.getPropertyValue('--w') === '50%' ? 0 : 1;
      store.set('pq-wide', w);
      study.style.setProperty('--w', w ? '50%' : '36%');
    };
    $('#whole').onclick = () => {
      whole = !whole;
      study.classList.toggle('whole', whole);
      $('#whole').textContent = whole ? 'Return to the scene' : 'Read as one page';
      show(step);
      main.scrollTop = 0;
    };
    onkeydown = e => {
      if (cur !== l || whole || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,select')) return;
      const b = e.target.closest?.('button,summary,a');
      if (e.key === 'ArrowRight' && step < 9) show(step + 1, true);
      else if (e.key === 'ArrowLeft' && step) show(step - 1, true);
      else if (!play) return;
      else if (e.key === 'r' || e.key === 'R') {
        play.replay();
        face();
      } else if (e.key === ' ' && !b) {
        e.preventDefault();
        play.pause();
        face();
      }
    };
    // the list stays open when the panel has room for it
    $('.learn').open = $('.panel').clientHeight > 860;
    stage();
    show(step);
    paint();
  }

  // ---- routing: #learn, #course, #reading-room, #module-4, #m11-l1 ----
  function route() {
    const h = location.hash.slice(1),
      x = h.match(/^m(\d+)-l(\d+)$/),
      s = h.match(/^module-(\d+)$/),
      books = h === 'reading-room';
    if (!h || h === 'learn') {
      history.replaceState(null, '', '#' + id(seat()));
      return route();
    }
    cur = x ? all.find(l => l.m === +x[1] && l.n === +x[2]) || null : null;
    play?.close();
    play = null;
    main.onclick = null;
    $$('header nav a').forEach(a =>
      (a.hash === '#reading-room') === books
        ? a.setAttribute('aria-current', 'page')
        : a.removeAttribute('aria-current'),
    );
    side.classList.remove('open');
    $('#menu').setAttribute('aria-expanded', 'false');
    drawSide();
    $('#tree [aria-current]')?.scrollIntoView({ block: 'nearest' });
    if (!s || !$('.mods')) {
      cur ? lesson(cur) : books ? room() : home();
      main.scrollTop = 0;
      scrollTo(0, 0);
    }
    if (s) $('#s-' + s[1])?.scrollIntoView();
  }
  $('#menu').onclick = e => {
    e.stopPropagation();
    const o = side.classList.toggle('open');
    $('#menu').setAttribute('aria-expanded', o);
  };
  document.addEventListener('click', e => {
    if (side.classList.contains('open') && !side.contains(e.target)) {
      side.classList.remove('open');
      $('#menu').setAttribute('aria-expanded', 'false');
    }
  });
  const root = document.documentElement,
    shade = store.get('pq-theme');
  if (shade) root.dataset.theme = shade;
  $('#theme').onclick = () => {
    const d =
        getComputedStyle(root).colorScheme === 'dark' ||
        (getComputedStyle(root).colorScheme !== 'light' && matchMedia('(prefers-color-scheme:dark)').matches),
      t = d ? 'light' : 'dark';
    root.dataset.theme = t;
    store.set('pq-theme', t);
  };
  (async () => {
    try {
      const r = await fetch('course.json');
      if (!r.ok) throw Error('course.json ' + r.status);
      C = await r.json();
      all = C.modules.flatMap((m, i) => m.lessons.map((l, j) => ({ ...l, m: i + 1, n: j + 1 })));
      addEventListener('hashchange', route);
      route();
      const hot = window.claude?.hot;
      hot?.snapshot?.(() => ({ q: find.value }));
      hot?.ready?.(d => {
        if (d?.q) {
          find.value = d.q;
          drawSide();
        }
      });
      sync().catch(() => {});
    } catch (e) {
      main.innerHTML =
        '<div class="page"><h1>Post-Quantum Cryptography &amp; AI-Era Cybersecurity</h1><p>The course did not load. Reload the page to try again.</p></div>';
      console.error(e);
    }
  })();
}
