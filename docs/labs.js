// Hands-on labs, keyed by lesson. Each one fills the element it is given and needs nothing else from the page.
const Labs = (() => {
  const $ = (q, e) => e.querySelector(q),
    $$ = (q, e) => [...e.querySelectorAll(q)],
    esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const mod = (a, n) => ((a % n) + n) % n,
    gcd = (a, b) => (b ? gcd(b, a % b) : a),
    pw = (a, e, n) => {
      let r = 1n,
        b = BigInt(a) % BigInt(n);
      const m = BigInt(n);
      for (let k = BigInt(e); k; k >>= 1n) {
        if (k & 1n) r = (r * b) % m;
        b = (b * b) % m;
      }
      return Number(r);
    };
  const cells = (a, f) =>
    `<div class="cellrow">${a
      .map((x, i) => {
        const [t, c = ''] = f(x, i);
        return `<span class="cell ${c}">${esc(t)}</span>`;
      })
      .join('')}</div>`;
  const range = (id, label, min, max, v, step = 1) =>
    `<label for="${id}">${label} <b id="${id}-v"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}">`;
  // SHA-256, checked against a second implementation in the tests
  const K = [],
    H0 = [];
  {
    let n = 2;
    const frac = x => ((x - Math.floor(x)) * 2 ** 32) | 0;
    while (K.length < 64) {
      let ok = true;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) ok = false;
      if (ok) {
        if (H0.length < 8) H0.push(frac(Math.sqrt(n)));
        K.push(frac(Math.cbrt(n)));
      }
      n++;
    }
  }
  function sha(b) {
    const m = typeof b === 'string' ? new TextEncoder().encode(b) : b,
      l = m.length,
      p = new Uint8Array(((l + 72) >> 6) << 6);
    p.set(m);
    p[l] = 128;
    new DataView(p.buffer).setUint32(p.length - 4, l * 8);
    const h = [...H0],
      w = new Int32Array(64),
      r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < p.length; o += 64) {
      for (let i = 0; i < 64; i++)
        w[i] =
          i < 16
            ? (p[o + 4 * i] << 24) | (p[o + 4 * i + 1] << 16) | (p[o + 4 * i + 2] << 8) | p[o + 4 * i + 3]
            : ((r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10)) +
                w[i - 7] +
                (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3)) +
                w[i - 16]) |
              0;
      let [a, b2, c, d, e, f, g, k] = h;
      for (let i = 0; i < 64; i++) {
        const t = (k + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0,
          u = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b2) ^ (a & c) ^ (b2 & c))) | 0;
        k = g;
        g = f;
        f = e;
        e = (d + t) | 0;
        d = c;
        c = b2;
        b2 = a;
        a = (t + u) | 0;
      }
      [a, b2, c, d, e, f, g, k].forEach((x, i) => (h[i] = (h[i] + x) | 0));
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const labs = { sha };

  labs['m1-l1'] = el => {
    // XOR malleability, and a polynomial tag that stops it
    const text = 'PAY 0500 TO 7731',
      p = 2147483647n,
      rnd = n => crypto.getRandomValues(new Uint8Array(n));
    let S,
      C,
      r,
      s,
      pos = 4,
      want = '9';
    const fresh = () => {
        S = rnd(16);
        C = S.map((k, i) => k ^ text.charCodeAt(i));
        [r, s] = [0, 1].map(() => rnd(4).reduce((a, b) => a * 256n + BigInt(b), 0n) % p);
      },
      tag = c => c.reduce((t, x) => ((t + BigInt(x) + 1n) * r) % p, 0n) + s;
    fresh();
    el.innerHTML = `<h2>Lab: change an order you cannot read</h2><p>The phone encrypts with a fresh random keystream. You control the router and know the format of an order. Pick a byte of the ciphertext, then choose the character that the gateway should read there.</p><label>Order on the phone, hidden from you</label><div id="a"></div><label>Ciphertext on the router</label><div class="cellrow" id="b"></div><label for="w">Character you want at the chosen position</label><input type="text" id="w" maxlength="1" value="9" style="width:64px"><p id="d" style="margin-top:8px"></p><label>What the gateway decrypts</label><div id="g"></div><label for="t" style="display:flex;gap:9px"><input type="checkbox" id="t"> Attach the tag from Step 8</label><output id="o"></output><p id="n"></p><button class="btn" id="f">New keystream</button>`;
    function run() {
      const guess = text.charCodeAt(pos),
        D = guess ^ want.charCodeAt(0),
        E = C.map((c, i) => (i === pos ? c ^ D : c)),
        out = [...E].map((c, i) => String.fromCharCode(c ^ S[i])),
        on = $('#t', el).checked,
        ok = !on || tag(E) === tag(C),
        hex = x => x.toString(16).padStart(2, '0');
      $('#a', el).innerHTML = cells([...text], c => [c === ' ' ? '␣' : c, 'dim']);
      $('#b', el).innerHTML = [...E]
        .map(
          (c, i) =>
            `<button class="cell ${i === pos && D ? 'bad' : ''}" data-i="${i}" aria-pressed="${i === pos}" aria-label="Byte ${i}, value ${hex(c)}">${hex(c)}</button>`,
        )
        .join('');
      $('#g', el).innerHTML = cells(out, (c, i) => [c === ' ' ? '␣' : c, i === pos && D ? 'bad' : '']);
      $('#d', el).textContent =
        `Byte ${pos}: the format says “${text[pos]}”, so Δ = 0x${hex(guess)} ⊕ 0x${hex(want.charCodeAt(0))} = 0x${hex(D)}.`;
      const o = $('#o', el);
      o.className = ok && D ? 'bad' : '';
      o.textContent = !D ? 'Order unchanged' : ok ? 'Accepted: ' + out.join('') : 'Rejected: the tag does not match';
      $('#n', el).textContent = !D
        ? 'Choose a different character to alter the order.'
        : ok
          ? 'The gateway has no way to notice. You used no key.'
          : 'You can still flip bits, but you cannot compute the new tag without r and s.';
    }
    el.oninput = e => {
      if (e.target.id === 'w') {
        if (!e.target.value || e.target.value.charCodeAt(0) > 126) return;
        want = e.target.value;
      }
      run();
    };
    el.onclick = e => {
      const b = e.target.closest('[data-i]');
      if (b) {
        pos = +b.dataset.i;
        run();
        $(`[data-i="${pos}"]`, el).focus();
      }
      if (e.target.id === 'f') {
        fresh();
        run();
      }
    };
    run();
  };

  labs['m1-l2'] = el => {
    // Mosca's inequality on a time line
    el.innerHTML = `<h2>Lab: does the recording outlive its cipher?</h2><p>Set how long the data must stay secret, how long the migration takes and when a capable quantum computer arrives. The last value is unknown, so try several.</p><div class="cols"><div>${range('x', 'Secrecy needed, x (years):', 0, 50, 12)}${range('y', 'Migration time, y (years):', 0, 20, 3)}${range('z', 'Quantum computer arrives, z (years from 2027):', 1, 40, 14)}</div><div><output id="o"></output><p id="n"></p></div></div><svg class="plot" id="p" viewBox="0 0 640 170" role="img" aria-label="Time line of migration, secrecy and quantum computer"></svg>`;
    function run() {
      const [x, y, z] = ['x', 'y', 'z'].map(i => +$('#' + i, el).value);
      ['x', 'y', 'z'].forEach(i => ($(`#${i}-v`, el).textContent = $('#' + i, el).value));
      const end = Math.max(x + y, z) + 3,
        X = t => 20 + (t * 600) / end,
        gap = x + y - z,
        o = $('#o', el);
      o.className = gap > 0 ? 'bad' : '';
      o.textContent = gap > 0 ? `Exposed: x + y = ${x + y} > ${z}` : `Covered: x + y = ${x + y} ≤ ${z}`;
      $('#n', el).textContent =
        x > z
          ? 'Even traffic recorded today must stay secret for longer than the cipher will last.'
          : gap > 0
            ? `Sessions sent with the old key exchange after ${2027 + z - x} will be readable while they still matter.`
            : 'Under these inputs, every old recording expires before it can be read. A smaller z changes the answer.';
      const bar = (a, b, yy, c, t) =>
          b > a
            ? `<rect x="${X(a)}" y="${yy}" width="${X(b) - X(a)}" height="32" rx="5" fill="var(--${c})" stroke="var(--edge)" stroke-width="1.500"/><text x="${X(a) + 8}" y="${yy + 21}" font-size="14" font-weight="600">${X(b) - X(a) > t.length * 7.2 ? t : ''}</text>`
            : '',
        st = Math.max(1, Math.ceil(end / 10));
      let a = '';
      for (let t = 0; t <= end; t += st)
        a += `<path d="M${X(t)} 138V146" stroke="var(--soft)"/><text x="${X(t)}" y="162" font-size="13" text-anchor="middle">${2027 + t}</text>`;
      $('#p', el).innerHTML =
        `<path d="M20 138H620" stroke="var(--soft)" stroke-width="2"/>${a}${bar(0, y, 24, 'amber', 'migration')}${bar(y, y + x, 24, 'sky', 'last old session must stay secret')}${bar(z, Math.max(z, x + y), 68, 'coral', 'exposed')}<path d="M${X(z)} 12V138" stroke="var(--red)" stroke-width="3" stroke-dasharray="6 5"/><text x="${Math.min(X(z) + 8, 520)}" y="124" font-size="14" font-weight="700">quantum, ${2027 + z}</text>`;
    }
    el.oninput = run;
    run();
  };

  labs['m1-l3'] = el => {
    // a four-leaf Merkle tree under a signed root
    const T = [
        'Baggage claims are capped at 6200.',
        'Refunds go to the original card.',
        'Claims close after 60 days.',
        'A person reviews changed accounts.',
      ],
      bytes = h => h.match(/../g).map(x => parseInt(x, 16)),
      enc = t => [...new TextEncoder().encode(t)],
      leaf = t => sha(new Uint8Array([0, ...enc(t)])),
      node = (a, b) => sha(new Uint8Array([1, ...bytes(a), ...bytes(b)]));
    const tree = t => {
      const l = t.map(leaf),
        n = [node(l[0], l[1]), node(l[2], l[3])];
      return [[node(...n)], n, l];
    };
    let old;
    el.innerHTML = `<h2>Lab: edit a policy after it was approved</h2><p>The insurer signed the root of this four-passage library. Change any passage and follow the hashes upward. Each node shows the first four hexadecimal digits of a SHA-256 value.</p><div class="cols"><div>${T.map((t, i) => `<label for="p${i}">Passage ${i + 1}</label><input type="text" id="p${i}" value="${t}">`).join('')}</div><div><label>Root</label><div id="l0"></div><label>Inner nodes</label><div id="l1"></div><label>Leaves</label><div id="l2"></div><output id="o"></output><p id="n"></p><button class="btn" id="s">Sign this library</button><button class="btn" id="u">Undo edits</button></div></div>`;
    const now = () => T.map((_, i) => $('#p' + i, el).value);
    old = tree(T);
    function run() {
      const t = tree(now());
      t.forEach(
        (r, j) => ($('#l' + j, el).innerHTML = cells(r, (x, i) => [x.slice(0, 4), x === old[j][i] ? 'ok' : 'bad'])),
      );
      const ok = t[0][0] === old[0][0],
        o = $('#o', el);
      o.className = ok ? '' : 'bad';
      o.textContent = ok ? 'Root matches the signature' : 'Root differs: rejected';
      $('#n', el).textContent = ok
        ? 'Every passage is the approved one.'
        : 'Only the path from the edited leaf to the root changed. The other hashes are the ones a proof would supply.';
    }
    el.oninput = run;
    el.onclick = e => {
      if (e.target.id === 's') {
        old = tree(now());
        run();
      }
      if (e.target.id === 'u') {
        T.forEach((t, i) => ($('#p' + i, el).value = t));
        old = tree(T);
        run();
      }
    };
    run();
  };

  labs['m1-l4'] = el => {
    // order finding by hand, the step that a quantum computer speeds up
    el.innerHTML = `<h2>Lab: factor N from a period</h2><p>Choose a modulus and a base a. The lab finds the order r by brute force, which is the only step that needs a quantum computer when N is large.</p><div class="cols"><div><label for="N">Modulus N</label><select id="N">${[15, 21, 35, 77, 221, 899, 3233].map(n => `<option ${n === 3233 ? 'selected' : ''}>${n}</option>`).join('')}</select>${range('a', 'Base a:', 2, 3232, 3)}<button class="btn" id="r">Random base</button><output id="o"></output><p id="n"></p></div><div><label>Values of a^x mod N</label><svg class="plot" id="p" viewBox="0 0 420 210" role="img" aria-label="The values a to the x modulo N repeat with period r"></svg><p id="s"></p></div></div>`;
    const order = (a, N) => {
        let x = a % N,
          r = 1;
        while (x !== 1) {
          x = (x * a) % N;
          r++;
        }
        return r;
      },
      works = (a, N) => {
        if (gcd(a, N) > 1) return null;
        const r = order(a, N);
        return r % 2 === 0 && pw(a, r / 2, N) !== N - 1;
      };
    let share = {};
    function run() {
      const N = +$('#N', el).value,
        A = $('#a', el);
      A.max = N - 2;
      const a = +A.value,
        g = gcd(a, N),
        o = $('#o', el);
      $('#a-v', el).textContent = a;
      if (!(N in share)) {
        let y = 0,
          t = 0;
        for (let b = 2; b < N - 1; b++) {
          const w = works(b, N);
          if (w !== null) {
            t++;
            y += w;
          }
        }
        share[N] = y / t;
      }
      $('#s', el).textContent =
        `For N = ${N}, ${(share[N] * 100).toFixed(1)}% of the bases coprime to N lead to a factor.`;
      if (g > 1) {
        o.className = '';
        o.textContent = `gcd(a, N) = ${g}`;
        $('#n', el).textContent = 'This base shares a factor with N already. For a large N that almost never happens.';
        $('#p', el).innerHTML = '';
        return;
      }
      const r = order(a, N),
        h = r % 2 ? 0 : pw(a, r / 2, N),
        ok = h && h !== N - 1;
      o.className = ok ? '' : 'bad';
      o.textContent = ok ? `N = ${gcd(h - 1, N)} × ${gcd(h + 1, N)}` : 'This base fails';
      $('#n', el).textContent =
        r % 2
          ? `The order r = ${r} is odd, so r/2 is not an integer. Try another base.`
          : ok
            ? `The order is r = ${r}, and a^(r/2) ≡ ${h}. The factors are gcd(${h} − 1, N) and gcd(${h} + 1, N).`
            : `The order is r = ${r}, but a^(r/2) ≡ −1, so one factor of the product is divisible by N. Try another base.`;
      const n = Math.min(420, Math.max(24, r * 3)),
        st = 400 / n;
      let x = 1,
        d = '';
      for (let i = 0; i < n; i++) {
        d += `<circle cx="${(10 + i * st).toFixed(1)}" cy="${(195 - (x / N) * 180).toFixed(1)}" r="${n > 150 ? 1.6 : 3}" fill="var(--deep)"/>`;
        x = (x * a) % N;
      }
      for (let i = r; i < n; i += r)
        d += `<path d="M${(10 + i * st).toFixed(1)} 8V200" stroke="var(--red)" stroke-width="1.600" stroke-dasharray="5 4"/>`;
      $('#p', el).innerHTML = d + `<path d="M10 200H412" stroke="var(--soft)"/>`;
    }
    el.oninput = e => {
      if (e.target.id === 'N') $('#a', el).value = 2;
      run();
    };
    el.onclick = e => {
      if (e.target.id === 'r') {
        const N = +$('#N', el).value;
        $('#a', el).value = 2 + Math.floor(Math.random() * (N - 3));
        run();
      }
    };
    run();
  };

  labs['m11-l1'] = el => {
    // which secrets in Z_97^2 fit noisy samples; the first five rows are the table in 8.3
    el.innerHTML = `<h2>Lab: how many secrets fit?</h2><p>Each pixel is one candidate secret in ℤ₉₇². Dark pixels fit every sample within the error bound B. The frame marks the true secret (23, 58).</p><div class="cols"><canvas id="c" width="97" height="97" role="img" aria-label="Map of the 9,409 candidate secrets"></canvas><div>${range('lb', 'Error bound B:', 0, 20, 2)}${range('lm', 'Samples used:', 1, 8, 2)}<output id="lo"></output><p id="lt"></p></div></div>`;
    const A = [
        [14, 71],
        [33, 5],
        [62, 48],
        [8, 90],
        [51, 27],
        [77, 12],
        [45, 83],
        [20, 36],
      ],
      f = [0.5, -1, 0, 1, -0.5, 1, -1, 0.5],
      q = 97,
      s = [23, 58],
      g = $('#c', el).getContext('2d');
    function run() {
      const B = +$('#lb', el).value,
        m = +$('#lm', el).value,
        b = A.map((a, i) => mod(a[0] * s[0] + a[1] * s[1] + Math.trunc(f[i] * B), q));
      g.fillStyle = '#ded6fc';
      g.fillRect(0, 0, q, q);
      let n = 0;
      g.fillStyle = '#3b2f86';
      for (let x = 0; x < q; x++)
        for (let y = 0; y < q; y++) {
          let ok = true;
          for (let i = 0; i < m && ok; i++) {
            const r = mod(b[i] - A[i][0] * x - A[i][1] * y, q);
            ok = Math.min(r, q - r) <= B;
          }
          if (ok) {
            n++;
            g.fillRect(x, q - 1 - y, 1, 1);
          }
        }
      g.strokeStyle = '#c2452c';
      g.lineWidth = 1;
      g.strokeRect(s[0] - 2.5, q - 1 - s[1] - 2.5, 6, 6);
      $('#lb-v', el).textContent = B;
      $('#lm-v', el).textContent = m;
      $('#lo', el).textContent = n.toLocaleString('en') + (n === 1 ? ' candidate' : ' candidates');
      $('#lt', el).textContent =
        n === 1
          ? 'Only the true secret remains. In dimension 2 we find it by trying every candidate.'
          : B === 0
            ? 'With one equation and no error, a whole line of candidates fits.'
            : 'Add samples to remove candidates, or raise B to bring them back.';
    }
    el.oninput = run;
    run();
  };
  labs['m11-l2'] = el => {
    // smudging: a secret error under fresh noise, seen through many releases
    const B = 50,
      M = [1, 4, 16, 64, 256, 1024, 4096],
      KS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
    let e;
    const fresh = () => {
        e = Math.round((Math.random() * 2 - 1) * B);
      },
      gauss = () => {
        let u = 0;
        while (!u) u = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
      },
      fmt = x => (x === 0 ? '0' : x >= 0.001 ? x.toFixed(3) : x.toExponential(1));
    fresh();
    el.innerHTML = `<h2>Lab: hide an error in noise</h2><p>Each release is a secret error e, with |e| ≤ ${B}, plus fresh noise. The attacker sees every release and tries to pin down e.</p><svg id="p" class="plot" viewBox="0 0 640 230" role="img" aria-label="Histogram of the released values"></svg><div class="cols"><div>${range('r', 'Noise half-width R = B ×', 0, 6, 1)}<label for="ty">Noise</label><select id="ty"><option value="u">Uniform on [−R, R]</option><option value="g">Gaussian with the same variance</option></select>${range('k', 'Releases', 0, 13, 5)}<p><button class="btn" id="f">New secret error</button></p><p id="s"></p></div><div><output id="o"></output><p id="n"></p></div></div>`;
    function run() {
      const ri = +$('#r', el).value,
        R = B * M[ri],
        k = KS[+$('#k', el).value],
        g = $('#ty', el).value === 'g',
        sd = R / Math.sqrt(3);
      $('#r-v', el).textContent = `${M[ri].toLocaleString('en')}, so R = ${R.toLocaleString('en')}`;
      $('#k-v', el).textContent = k.toLocaleString('en');
      let mx = -Infinity,
        mn = Infinity,
        sum = 0;
      const ys = [];
      for (let j = 0; j < k; j++) {
        const y = e + (g ? gauss() * sd : Math.floor(Math.random() * (2 * R + 1)) - R);
        ys.push(y);
        mx = Math.max(mx, y);
        mn = Math.min(mn, y);
        sum += y;
      }
      const d1 = g ? Math.abs(e) / (sd * Math.sqrt(2 * Math.PI)) : Math.abs(e) / (2 * R + 1),
        dk = Math.min(1, g ? (Math.abs(e) * Math.sqrt(k)) / (2 * sd) : k * d1);
      $('#s', el).innerHTML =
        `Distance per release: <b>${fmt(d1)}</b><br>Bound after ${k.toLocaleString('en')} releases: <b>${fmt(dk)}</b>`;
      const lo = -(g ? 4 * sd : R) - B,
        hi = -lo,
        W = 600,
        X = v => 20 + ((v - lo) / (hi - lo)) * W,
        nb = 64,
        cnt = new Array(nb).fill(0);
      ys.forEach(y => cnt[Math.min(nb - 1, Math.max(0, Math.floor(((y - lo) / (hi - lo)) * nb)))]++);
      const top = Math.max(...cnt);
      let s = '';
      cnt.forEach((c, i) => {
        if (c) {
          const h = (170 * c) / top;
          s += `<rect x="${(20 + (i * W) / nb).toFixed(1)}" y="${(200 - h).toFixed(1)}" width="${(W / nb - 1).toFixed(1)}" height="${h.toFixed(1)}" fill="var(--sky)" stroke="var(--edge)" stroke-width="1"/>`;
        }
      });
      s +=
        `<path d="M20 200H620" stroke="var(--soft)" stroke-width="2"/><path d="M${X(0).toFixed(1)} 24V200" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M${X(e).toFixed(1)} 24V200" stroke="var(--red)" stroke-width="2.500"/><text x="${(X(e) + 6).toFixed(1)}" y="36" font-size="13" font-weight="600">secret e</text>` +
        [lo, 0, hi]
          .map(
            v =>
              `<text x="${X(v).toFixed(1)}" y="222" font-size="12" text-anchor="middle">${Math.round(v).toLocaleString('en')}</text>`,
          )
          .join('');
      $('#p', el).innerHTML = s;
      const est = g ? sum / k : (mx + mn) / 2,
        unc = g ? (2 * sd) / Math.sqrt(k) : (2 * R - (mx - mn)) / 2,
        exact = g ? unc < 0.5 : unc === 0,
        o = $('#o', el);
      o.className = exact ? 'bad' : '';
      o.textContent = exact ? `Recovered e = ${Math.round(est)}` : `e ≈ ${est.toFixed(1)} ± ${unc.toFixed(1)}`;
      $('#n', el).textContent = g
        ? `Gaussian noise has no edges. The mean of k releases narrows only as σ/√k, so pinning e down to ±0.5 takes about 16σ² ≈ ${Math.round(16 * sd * sd).toLocaleString('en')} releases.`
        : exact
          ? 'Both edges of the noise have appeared, so the midpoint of the smallest and largest release is exactly e. Step 6 then recovers the key.'
          : `The largest release equals e + R once some noise value hits R. That takes about 2R + 1 = ${(2 * R + 1).toLocaleString('en')} releases on average.`;
    }
    el.oninput = run;
    el.onclick = ev => {
      if (ev.target.id === 'f') {
        fresh();
        run();
      }
    };
    run();
  };

  labs['m11-l3'] = el => {
    // Winternitz with 12-bit toy digests: what two signatures under one key reveal
    const dig = t => {
        const h = sha(t),
          m = [0, 1, 2].map(i => parseInt(h[i], 16)),
          c = m.reduce((a, x) => a + 15 - x, 0);
        return [...m, c >> 4, c & 15];
      },
      names = ['Message digit 1', 'Message digit 2', 'Message digit 3', 'Checksum digit 1', 'Checksum digit 2'];
    el.innerHTML = `<h2>Lab: sign twice with one key</h2><p>A toy Winternitz key has five hash chains of 16 positions: three for a 12-bit digest and two for its checksum. A signature reveals one position in each chain, and anyone can hash forward from it.</p><div class="cols"><div><label for="m1">First command</label><input id="m1" type="text" value="Raise orbit by 2 km"><label for="m2">Second command</label><input id="m2" type="text" value="Rotate panel 3 degrees"><label><input id="re" type="checkbox" checked> The second command reuses the same one-time key</label><p><button class="btn" id="go">Search for a forgery</button></p></div><div><div id="ch"></div><output id="o"></output><p id="n"></p></div></div>`;
    const known = () => {
        const a = dig($('#m1', el).value),
          b = dig($('#m2', el).value),
          re = $('#re', el).checked;
        return { a, b, re, lo: re ? a.map((x, i) => Math.min(x, b[i])) : a };
      },
      fresh = (v, a, b, re) => v.join() !== a.join() && !(re && v.join() === b.join());
    function run() {
      const { a, b, re, lo } = known();
      $('#ch', el).innerHTML = lo
        .map(
          (l, i) =>
            `<p>${names[i]}: signed at ${re ? `${a[i]} and ${b[i]}` : a[i]}</p>` +
            cells([...Array(16).keys()], j => [j, j === a[i] || (re && j === b[i]) ? 'hit' : j >= l ? 'ok' : 'dim']),
        )
        .join('');
      let n = 0;
      for (let d = 0; d < 4096; d++) {
        const m = [(d >> 8) & 15, (d >> 4) & 15, d & 15],
          c = m.reduce((s, x) => s + 15 - x, 0),
          v = [...m, c >> 4, c & 15];
        if (v.every((x, i) => x >= lo[i]) && fresh(v, a, b, re)) n++;
      }
      const o = $('#o', el);
      o.className = n ? 'bad' : '';
      o.textContent = `${n.toLocaleString('en')} other digests can be signed`;
      $('#n', el).textContent = re
        ? 'Amber cells were revealed and green cells can be computed from them. Any digest whose five digits all fall on amber or green cells can be signed without the key.'
        : 'With one signature, the checksum leaves no other digest whose digits all lie on or above the revealed positions (Lemma 2).';
    }
    function search() {
      const { a, b, re, lo } = known(),
        o = $('#o', el);
      for (let i = 1; i <= 20000; i++) {
        const t = 'Fire thrusters for 600 s #' + i,
          v = dig(t);
        if (v.every((x, j) => x >= lo[j]) && fresh(v, a, b, re)) {
          o.className = 'bad';
          o.textContent = `Forged “${t}” after ${i.toLocaleString('en')} tries`;
          $('#n', el).textContent =
            `Its digits ${v.join(', ')} all lie on or above the revealed positions, so hashing forward from the revealed values gives a valid signature.`;
          return;
        }
      }
      o.className = '';
      o.textContent = 'No forgery after 20,000 tries';
      $('#n', el).textContent =
        'The checksum blocks every other digest, as Lemma 2 promises. Digest collisions, which a 12-bit toy makes easy, are left out.';
    }
    el.oninput = run;
    el.onclick = e => {
      if (e.target.id === 'go') search();
    };
    run();
  };

  labs['m11-l4'] = el => {
    // the Hamming [7,4] code: syndromes, decoding, and what a resend reveals
    let msg = [1, 0, 1, 0],
      flip = new Set([7]),
      pair = null;
    const enc = m => {
        const x = Array(8).fill(0);
        [3, 5, 6, 7].forEach((p, i) => (x[p] = m[i]));
        x[1] = x[3] ^ x[5] ^ x[7];
        x[2] = x[3] ^ x[6] ^ x[7];
        x[4] = x[5] ^ x[6] ^ x[7];
        return x.slice(1);
      },
      syn = y => y.reduce((s, b, i) => (b ? s ^ (i + 1) : s), 0);
    el.innerHTML = `<h2>Lab: decode, then resend</h2><p>The Hamming code puts four message bits in positions 3, 5, 6 and 7 and three parity bits in positions 1, 2 and 4. Click bits of the received word to add or remove errors.</p><div class="cols"><div><p>Message</p><div id="m"></div><p>Received word, positions 1 to 7</p><div id="y"></div><p><button class="btn" id="rs">Send twice with fresh errors</button></p></div><div><output id="o"></output><p id="n"></p><div id="r"></div></div></div>`;
    function run() {
      const x = enc(msg),
        y = x.map((b, i) => (flip.has(i + 1) ? b ^ 1 : b)),
        s = syn(y),
        z = y.slice();
      if (s) z[s - 1] ^= 1;
      const dec = [3, 5, 6, 7].map(p => z[p - 1]),
        ok = dec.join() === msg.join();
      $('#m', el).innerHTML =
        `<div class="cellrow">${msg.map((b, i) => `<button class="cell" data-m="${i}" aria-pressed="${!!b}" aria-label="Message bit ${i + 1}, value ${b}">${b}</button>`).join('')}</div>`;
      $('#y', el).innerHTML =
        `<div class="cellrow">${y.map((b, i) => `<button class="cell ${flip.has(i + 1) ? 'bad' : ''}" data-y="${i + 1}" aria-pressed="false" aria-label="Position ${i + 1}, value ${b}${flip.has(i + 1) ? ', flipped' : ''}">${b}</button>`).join('')}</div>`;
      const o = $('#o', el);
      o.className = ok ? '' : 'bad';
      o.textContent = `Syndrome ${s.toString(2).padStart(3, '0')}: ${s ? 'flip position ' + s : 'no error'}`;
      $('#n', el).textContent =
        flip.size === 0
          ? 'A codeword has syndrome 000.'
          : flip.size === 1
            ? `The syndrome is the binary form of the error position, so the decoder restores the message ${dec.join('')}.`
            : `With ${flip.size} errors the syndrome points to the wrong position, and the decoder outputs ${dec.join('')} instead of ${msg.join('')}. This code corrects only one error.`;
      if (!pair) {
        $('#r', el).innerHTML = '';
        return;
      }
      const [p1, p2] = pair,
        c1 = x.map((b, i) => (i + 1 === p1 ? b ^ 1 : b)),
        c2 = x.map((b, i) => (i + 1 === p2 ? b ^ 1 : b)),
        d = c1.map((b, i) => b ^ c2[i]);
      $('#r', el).innerHTML =
        `<p>The message sent twice, with errors at positions ${p1} and ${p2}</p>${cells(c1, (b, i) => [b, i + 1 === p1 ? 'bad' : ''])}${cells(c2, (b, i) => [b, i + 1 === p2 ? 'bad' : ''])}<p>The sum of the two received words</p>${cells(d, b => [b, b ? 'hit' : 'dim'])}<p>${p1 === p2 ? 'Both errors fell on the same position, so the sum is zero and reveals nothing. In McEliece this is the rare shared error.' : `The sum marks positions ${Math.min(p1, p2)} and ${Math.max(p1, p2)}. Flipping one of them in the first word gives a codeword, position ${p1}, so the attacker learns the codeword without any decoder. In McEliece the decoder is secret, yet the sum still hands over the error positions.`}</p>`;
    }
    el.onclick = e => {
      const m = e.target.closest('[data-m]'),
        y = e.target.closest('[data-y]');
      if (m) {
        msg[+m.dataset.m] ^= 1;
        run();
        $(`[data-m="${m.dataset.m}"]`, el).focus();
      }
      if (y) {
        const p = +y.dataset.y;
        flip.has(p) ? flip.delete(p) : flip.add(p);
        run();
        $(`[data-y="${p}"]`, el).focus();
      }
      if (e.target.id === 'rs') {
        pair = [1 + Math.floor(Math.random() * 7), 1 + Math.floor(Math.random() * 7)];
        run();
      }
    };
    run();
  };

  labs['m11-l5'] = el => {
    // toy UOV over F_7 with four vinegar and two oil variables; the key is the one in Section 8.3
    const p = 7,
      F = [
        [
          [3, 6, 4, 6, 6, 3],
          [0, 3, 4, 6, 4, 1],
          [0, 0, 1, 6, 4, 3],
          [0, 0, 0, 5, 4, 6],
          [0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0],
        ],
        [
          [1, 0, 3, 2, 1, 0],
          [0, 4, 6, 5, 5, 0],
          [0, 0, 4, 3, 3, 5],
          [0, 0, 0, 5, 4, 5],
          [0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0],
        ],
      ],
      T = [
        [1, 4, 0, 6, 4, 0],
        [0, 0, 1, 1, 4, 0],
        [6, 3, 2, 3, 4, 6],
        [1, 4, 1, 5, 2, 3],
        [0, 5, 0, 3, 5, 2],
        [3, 4, 6, 0, 5, 2],
      ],
      Ti = [
        [0, 5, 4, 2, 5, 1],
        [0, 4, 3, 2, 4, 5],
        [4, 2, 2, 1, 4, 6],
        [1, 3, 0, 1, 5, 4],
        [4, 6, 3, 3, 3, 1],
        [6, 2, 6, 0, 0, 0],
      ],
      mm = (A, B) =>
        A.map(r =>
          B[0].map((_, j) =>
            mod(
              r.reduce((s, a, t) => s + a * B[t][j], 0),
              p,
            ),
          ),
        ),
      Tt = T[0].map((_, j) => T.map(r => r[j])),
      P = F.map(Fk => mm(mm(Tt, Fk), T)),
      V = [0, 1, 2, 3],
      ev = (Q, x) =>
        mod(
          Q.reduce((s, r, i) => s + r.reduce((u, q, j) => u + q * x[i] * x[j], 0), 0),
          p,
        ),
      inv = a => [1, 2, 3, 4, 5, 6].find(b => (a * b) % p === 1),
      sys = v => ({
        c: F.map(Fk =>
          mod(
            V.reduce((s, i) => s + V.reduce((u, j) => u + (j >= i ? Fk[i][j] * v[i] * v[j] : 0), 0), 0),
            p,
          ),
        ),
        L: F.map(Fk =>
          [4, 5].map(j =>
            mod(
              V.reduce((s, i) => s + Fk[i][j] * v[i], 0),
              p,
            ),
          ),
        ),
      }),
      det = L => mod(L[0][0] * L[1][1] - L[0][1] * L[1][0], p),
      sel = (id, label, v) =>
        `<label for="${id}">${label}</label><select id="${id}">${[...Array(p).keys()].map(i => `<option${i === v ? ' selected' : ''}>${i}</option>`).join('')}</select>`;
    let good = 0;
    for (let a = 0; a < 2401; a++)
      if (det(sys([a % 7, ((a / 7) | 0) % 7, ((a / 49) | 0) % 7, ((a / 343) | 0) % 7]).L)) good++;
    el.innerHTML = `<h2>Lab: sign with oil and vinegar</h2><p>A toy UOV key over 𝔽₇ with four vinegar and two oil variables. Choose the vinegar values, and the two central equations become linear in the oil variables.</p><div class="cols"><div>${[1, 2, 3, 4].map(i => sel('v' + i, 'Vinegar v' + i, i)).join('')}${sel('t1', 'Target t₁', 3)}${sel('t2', 'Target t₂', 5)}<p><button class="btn" id="rv">Random vinegar</button></p><p>For this key, ${((100 * good) / 2401).toFixed(1)}% of the 2,401 vinegar choices give a solvable system.</p></div><div><div id="eq"></div><output id="o"></output><p id="n"></p></div></div>`;
    function run() {
      const v = [1, 2, 3, 4].map(i => +$('#v' + i, el).value),
        t = [+$('#t1', el).value, +$('#t2', el).value],
        { c, L } = sys(v),
        D = det(L),
        o = $('#o', el);
      $('#eq', el).innerHTML = [0, 1]
        .map(k => `<p>f${k ? '₂' : '₁'} = ${c[k]} + ${L[k][0]}·o₁ + ${L[k][1]}·o₂ ≡ ${t[k]} (mod 7)</p>`)
        .join('');
      if (!D) {
        o.className = 'bad';
        o.textContent = 'No unique solution';
        $('#n', el).textContent =
          'The oil system is singular for these vinegar values. A signer simply picks new ones.';
        return;
      }
      const di = inv(D),
        r = [mod(t[0] - c[0], p), mod(t[1] - c[1], p)],
        oo = [mod(di * (L[1][1] * r[0] - L[0][1] * r[1]), p), mod(di * (L[0][0] * r[1] - L[1][0] * r[0]), p)],
        y = [...v, ...oo],
        x = Ti.map(row =>
          mod(
            row.reduce((s, a, j) => s + a * y[j], 0),
            p,
          ),
        ),
        px = P.map(Q => ev(Q, x));
      o.className = '';
      o.textContent = `Signature x = (${x.join(', ')})`;
      $('#n', el).textContent =
        `The oil values are o = (${oo.join(', ')}). The signer applies T⁻¹ to (${y.join(', ')}). A verifier evaluates the public quadratic map and gets P(x) = (${px.join(', ')}), which ${px[0] === t[0] && px[1] === t[1] ? 'equals' : 'does not equal'} the target.`;
    }
    el.oninput = run;
    el.onclick = e => {
      if (e.target.id === 'rv') {
        [1, 2, 3, 4].forEach(i => ($('#v' + i, el).value = Math.floor(Math.random() * 7)));
        run();
      }
    };
    run();
  };

  labs['m11-l6'] = el => {
    // the supersingular 2-isogeny graph for p = 179, computed from the modular polynomial
    const J = [
        '0',
        '5+64i',
        '5+115i',
        '22',
        '35',
        '61',
        '107+80i',
        '107+99i',
        '109+5i',
        '109+174i',
        '112',
        '117',
        '120',
        '121',
        '140',
        '171',
      ],
      A = [
        [13, 13, 13],
        [5, 7, 14],
        [5, 6, 14],
        [6, 7, 11],
        [10, 10, 12],
        [1, 2, 13],
        [2, 3, 9],
        [1, 3, 8],
        [7, 9, 15],
        [6, 8, 15],
        [4, 4, 13],
        [3, 3, 11],
        [4, 14, 15],
        [0, 5, 10],
        [1, 2, 12],
        [8, 9, 12],
      ],
      n = 16,
      S0 = 11,
      M = A.map(r => {
        const m = Array(n).fill(0);
        r.forEach(j => (m[j] += 1 / 3));
        return m;
      }),
      step = x => M[0].map((_, j) => x.reduce((s, xi, i) => s + xi * M[i][j], 0)),
      pos = J.map((_, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
        return [320 + 185 * Math.cos(a), 215 + 170 * Math.sin(a)];
      }),
      E = new Set();
    A.forEach((r, i) => r.forEach(j => E.add(Math.min(i, j) + '-' + Math.max(i, j))));
    let st = Array(n).fill(1 / n);
    for (let i = 0; i < 500; i++) st = step(st);
    let path = [S0];
    el.innerHTML = `<h2>Lab: walk the isogeny graph</h2><p>The sixteen supersingular j-invariants for p = 179, joined by 2-isogenies. Each vertex has three outgoing isogenies. Blue vertices lie in 𝔽₁₇₉, violet ones in 𝔽₁₇₉². A walk starts at j = 1728, which is 117 modulo 179.</p><svg id="g" class="plot" style="max-height:380px" viewBox="0 0 640 430" role="img" aria-label="The 2-isogeny graph for p = 179"></svg><div class="cols"><div><p><button class="btn" id="s1">Take a step</button><button class="btn" id="s12">Walk 12 steps</button><button class="btn" id="s0">Start again</button></p><p id="n"></p></div><div>${range('k', 'Distribution after this many steps:', 0, 12, 3)}<svg id="h" class="plot" viewBox="0 0 640 160" role="img" aria-label="Where walks end, against the stationary distribution"></svg><output id="o"></output></div></div>`;
    function draw() {
      const cur = path[path.length - 1],
        on = new Set();
      for (let i = 1; i < path.length; i++)
        on.add(Math.min(path[i - 1], path[i]) + '-' + Math.max(path[i - 1], path[i]));
      let s = '';
      E.forEach(key => {
        const [a, b] = key.split('-').map(Number),
          hot = on.has(key),
          st2 = `stroke="${hot ? 'var(--red)' : 'var(--soft)'}" stroke-width="${hot ? 3 : 1.5}" fill="none"`;
        if (a === b) {
          const [x, y] = pos[a];
          s += `<circle cx="${(x + ((x - 320) / 185) * 20).toFixed(1)}" cy="${(y + ((y - 215) / 170) * 20).toFixed(1)}" r="13" ${st2}/>`;
        } else
          s += `<path d="M${pos[a][0].toFixed(1)} ${pos[a][1].toFixed(1)}L${pos[b][0].toFixed(1)} ${pos[b][1].toFixed(1)}" ${st2}/>`;
      });
      J.forEach((j, i) => {
        const [x, y] = pos[i],
          c = i === cur;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${c ? 15 : 12}" fill="${c ? 'var(--coral)' : j.includes('i') ? 'var(--violet)' : 'var(--sky)'}" stroke="var(--edge)" stroke-width="1.500"/><text x="${(x + ((x - 320) / 185) * (E.has(i + '-' + i) ? 66 : 44)).toFixed(1)}" y="${(y + ((y - 215) / 170) * (E.has(i + '-' + i) ? 46 : 30) + 6).toFixed(1)}" font-size="18" text-anchor="middle">${j}</text>`;
      });
      $('#g', el).innerHTML = s;
      const k = +$('#k', el).value;
      $('#k-v', el).textContent = k;
      let x = Array(n).fill(0);
      x[S0] = 1;
      for (let i = 0; i < k; i++) x = step(x);
      const tv = x.reduce((t, v, i) => t + Math.abs(v - st[i]), 0) / 2,
        mx = Math.max(...x, ...st);
      let h = '';
      for (let i = 0; i < n; i++) {
        const X0 = 22 + i * 38,
          bh = (125 * x[i]) / mx,
          sh = (125 * st[i]) / mx;
        h += `<rect x="${X0}" y="${(140 - bh).toFixed(1)}" width="16" height="${bh.toFixed(1)}" fill="var(--coral)"/><rect x="${X0 + 17}" y="${(140 - sh).toFixed(1)}" width="16" height="${sh.toFixed(1)}" fill="var(--sky)"/>`;
      }
      $('#h', el).innerHTML = h + '<path d="M18 140H630" stroke="var(--soft)" stroke-width="1.500"/>';
      $('#o', el).textContent = `Distance from stationary: ${tv.toFixed(3)}`;
      $('#n', el).textContent =
        `Coral bars show where a walk of ${k} steps from 1728 ends, vertex by vertex in the order of the picture. Blue bars show the stationary distribution, which gives j = 0 and j = 1728 less weight because their curves have extra automorphisms. Your walk is at j = ${J[cur]} after ${path.length - 1} steps.`;
    }
    el.oninput = draw;
    el.onclick = e => {
      const t = e.target.id;
      if (t === 's1' || t === 's12') {
        for (let i = 0; i < (t === 's1' ? 1 : 12); i++) {
          const c = path[path.length - 1];
          path.push(A[c][Math.floor(Math.random() * 3)]);
        }
        draw();
      }
      if (t === 's0') {
        path = [S0];
        draw();
      }
    };
    draw();
  };

  labs['m11-l7'] = el => {
    // the Fujisaki–Okamoto bounds for ML-KEM in the ROM and in the QROM
    const D = { 512: -138.8, 768: -164.8, 1024: -174.8 },
      sum2 = a => {
        const m = Math.max(...a);
        return m + Math.log2(a.reduce((s, x) => s + 2 ** (x - m), 0));
      };
    el.innerHTML = `<h2>Lab: how tight is the bound?</h2><p>Evaluate both security theorems for ML-KEM at your own query budget. All quantities are powers of two, and the pseudorandom-function term is set to 2⁻¹²⁸.</p><svg id="p" class="plot" viewBox="0 0 640 256" role="img" aria-label="Terms of the two bounds on a logarithmic scale"></svg><div class="cols"><div><label for="ps">Parameter set</label><select id="ps"><option value="512">ML-KEM-512</option><option value="768">ML-KEM-768</option><option value="1024">ML-KEM-1024</option></select>${range('q', 'log₂ of the hash queries:', 0, 100, 64)}${range('a', 'log₂ of the MLWE advantage:', -256, 0, -54)}</div><div><output id="o"></output><p id="n"></p></div></div>`;
    function run() {
      const d = D[$('#ps', el).value],
        q = +$('#q', el).value,
        a = +$('#a', el).value;
      $('#q-v', el).textContent = q;
      $('#a-v', el).textContent = a;
      const rom = [
          ['2 Adv(MLWE)', 1 + a],
          ['Adv(PRF)', -128],
          ['4qδ', 2 + q + d],
        ],
        qrom = [
          ['4q √Adv(MLWE)', 2 + q + a / 2],
          ['Adv(PRF)', -128],
          ['8q²δ', 3 + 2 * q + d],
        ],
        R = sum2(rom.map(t => t[1])),
        Q = sum2(qrom.map(t => t[1]));
      const X = v => 20 + ((Math.max(-260, Math.min(60, v)) + 260) / 320) * 600;
      let s = '<path d="M20 228H620" stroke="var(--soft)" stroke-width="1.500"/>';
      [-256, -192, -128, -64, 0].forEach(
        v =>
          (s += `<path d="M${X(v)} 223V233" stroke="var(--soft)"/><text x="${X(v)}" y="248" font-size="12" text-anchor="middle">2<tspan dy="-5" font-size="9">${String(v).replace('-', '−')}</tspan></text>`),
      );
      s += `<path d="M${X(0)} 12V228" stroke="var(--red)" stroke-width="1.500" stroke-dasharray="4 4"/><text x="${X(0) + 5}" y="22" font-size="12">bound ≥ 1</text>`;
      [
        ['ROM', rom, R, 40],
        ['QROM', qrom, Q, 132],
      ].forEach(([nm, ts, tot, y0]) => {
        s += `<text x="20" y="${y0 - 8}" font-size="13" font-weight="600">${nm}: total 2<tspan dy="-5" font-size="10">${tot.toFixed(1).replace('-', '−')}</tspan></text>`;
        ts.forEach(([l, v], i) => {
          const y = y0 + i * 25;
          s += `<rect x="20" y="${y}" width="${Math.max(3, X(v) - 20).toFixed(1)}" height="18" rx="4" fill="${v >= -32 ? 'var(--coral)' : 'var(--sky)'}" stroke="var(--edge)"/><text x="${Math.min(X(v) + 6, 470).toFixed(1)}" y="${y + 14}" font-size="12">${l} = 2<tspan dy="-5" font-size="9">${v.toFixed(1).replace('-', '−')}</tspan></text>`;
        });
      });
      $('#p', el).innerHTML = s;
      const w = t => (t >= 0 ? 'vacuous' : t > -32 ? 'weak' : 'meaningful'),
        o = $('#o', el);
      o.className = Q > -32 ? 'bad' : '';
      o.textContent = `ROM bound ${w(R)}, QROM bound ${w(Q)}`;
      $('#n', el).textContent =
        Q >= 0
          ? 'The quantum bound exceeds 1, so it guarantees nothing at this budget. That is a statement about the proof, not an attack on the scheme.'
          : Q > -32
            ? 'The quantum bound is below 1 but far from negligible. Coral bars mark the terms above 2⁻³².'
            : 'Both bounds are small at this budget.';
    }
    el.oninput = run;
    run();
  };

  return labs;
})();
