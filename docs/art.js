// Isometric artwork for the lesson scenes. Every object is drawn around its ground point (0,0) in scene units.
// P projects (x, y, z) to the screen; L, R and T place flat drawings on the left, right and top faces.
const Art = (() => {
  const n = v => +v.toFixed(1),
    P = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z],
    pts = a => a.map(p => p.map(n).join()).join(' ');
  const poly = (a, f, x = '') => `<polygon points="${pts(a)}" fill="${f}" ${x}/>`,
    at = (m, p, s) => `<g transform="matrix(${m} ${p.map(n).join(' ')})">${s}</g>`;
  const L = (x, y, z, s) => at('.866 .5 0 1', P(x, y, z), s),
    R = (x, y, z, s) => at('.866 -.5 0 1', P(x, y, z), s),
    T = (x, y, z, s) => at('.866 .5 -.866 .5', P(x, y, z), s);
  const K = {
    teal: ['#b6e8d6', '#6cc3ab', '#459683'],
    blue: ['#c4ddf6', '#7fade0', '#5180bb'],
    navy: ['#9aa7e2', '#5564b4', '#3b4788'],
    amber: ['#ffe6ab', '#f5c265', '#d2983a'],
    coral: ['#ffcfc2', '#f0967f', '#c96b55'],
    violet: ['#ded6fc', '#ad9fea', '#8171c9'],
    sand: ['#fdf7e8', '#ecdfc4', '#d2c09e'],
    grey: ['#f1f4f3', '#cdd6d6', '#a4b1b3'],
    green: ['#d6ebbf', '#98c57b', '#6f9d58'],
    dark: ['#6a7686', '#434e5c', '#2e3742'],
    gold: ['#ffe9a8', '#efc04d', '#c48f24'],
    rose: ['#fbd3de', '#e697af', '#bb6a86'],
  };
  const box = (x, y, z, w, d, h, c) =>
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], c[1]) +
    poly([P(x + w, y + d, z), P(x + w, y, z), P(x + w, y, z + h), P(x + w, y + d, z + h)], c[2]) +
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], c[0]);
  const mid = (w, d, h, c, z = 0) => box(-w / 2, -d / 2, z, w, d, h, c);
  const cyl = (x, y, z, r, h, c) => {
    const [a, b] = P(x, y, z),
      u = n(r * 1.2247),
      v = n(r * 0.7071),
      l = n(a - u),
      q = n(a + u),
      t = n(b - h);
    return `<path d="M${l} ${n(b)}A${u} ${v} 0 0 0 ${q} ${n(b)}V${t}H${l}Z" fill="${c[1]}"/><path d="M${n(a)} ${n(b + v)}A${u} ${v} 0 0 0 ${q} ${n(b)}V${t}H${n(a)}Z" fill="${c[2]}" stroke="none"/><path d="M${l} ${n(b)}A${u} ${v} 0 0 0 ${q} ${n(b)}V${t}M${l} ${n(b)}V${t}" fill="none"/><ellipse cx="${n(a)}" cy="${t}" rx="${u}" ry="${v}" fill="${c[0]}"/>`;
  };
  const r = (x, y, w, h, f, q = 0, s = '') =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${s}/>`,
    o = (x, y, q, f, s = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${q}" fill="${f}" ${s}/>`,
    l = (d, w = 2, c = '', f = 'none') =>
      `<path d="${d}" fill="${f}" stroke-width="${w}" ${c ? `stroke="${c}"` : ''}/>`;
  const no = 'stroke="none"',
    tx = (x, y, t, z = 16, f = '#1d2b33', s = '') =>
      `<text x="${x}" y="${y}" font-size="${z}" fill="${f}" stroke="none" text-anchor="middle" font-weight="700" ${s}>${t}</text>`;
  const shade = (w, d) =>
    poly(
      [P(-w / 2 + 8, -d / 2 - 2), P(w / 2 + 16, -d / 2 - 2), P(w / 2 + 16, d / 2 + 10), P(-w / 2 + 8, d / 2 + 10)],
      'var(--shade)',
      no,
    );
  const win = (x, y, c, q, w, h, gx, gy, f = '#dff1f6') => {
    let s = '';
    for (let i = 0; i < c; i++) for (let j = 0; j < q; j++) s += r(x + i * (w + gx), y + j * (h + gy), w, h, f, 1);
    return s;
  };
  // ---- people ----
  const HAIR = {
    bun: h =>
      o(9, -95, 6.5, h) + `<path d="M-15 -78Q-17 -97 0 -97Q17 -97 15 -78Q12 -87 3 -89Q-9 -88 -15 -78Z" fill="${h}"/>`,
    short: h =>
      `<path d="M-15 -80Q-18 -98 0 -98Q19 -97 15 -79Q13 -87 8 -90Q-3 -86 -11 -89Q-14 -86 -15 -80Z" fill="${h}"/>`,
    long: h =>
      `<path d="M-16 -62Q-21 -97 0 -98Q21 -97 16 -62L11 -64Q15 -84 6 -89Q-8 -87 -12 -80L-11 -64Z" fill="${h}"/>`,
    scarf: h =>
      `<path d="M-14 -60Q-22 -98 0 -98Q22 -98 14 -60Q0 -54 -14 -60ZM-10 -82Q-9 -67 0 -67Q9 -67 10 -82Q8 -90 0 -90Q-8 -90 -10 -82Z" fill="${h}" fill-rule="evenodd"/>`,
    bald: () => '',
  };
  const PROP = {
    phone: `<g transform="translate(19 -44) rotate(12)">${r(-5, -9, 11, 18, '#2e3742', 2.5)}${r(-3, -6, 7, 11, '#9be3cd', 1, no)}</g>`,
    laptop: `<path d="M-15 -47L15 -47L17 -33L-17 -33Z" fill="#cdd6d6"/>${r(-12, -45, 24, 9, '#6cc3ab', 1, no)}`,
    clip: `<g transform="translate(17 -45) rotate(8)">${r(-8, -11, 17, 22, '#fffdf6', 2)}${l('M-4 -5H5M-4 0H5M-4 5H2', 1.6)}</g>`,
    none: '',
  };
  const person = ({
    coat = '#6cc3ab',
    hair = '#3a2a28',
    skin = '#d9a074',
    legs = '#39434f',
    style = 'short',
    prop = 'none',
    glasses,
    shirt = '#fffdf6',
  } = {}) => `<ellipse cx="6" cy="1" rx="25" ry="10" fill="var(--shade)" ${no}/>${r(-11, -28, 9, 26, legs, 3)}${r(2, -28, 9, 26, legs, 3)}${r(-13, -6, 12, 7, '#2a323c', 3)}${r(1, -6, 12, 7, '#2a323c', 3)}
 <path d="M-13 -58Q-22 -52 -20 -38" fill="none" stroke-width="9.5"/><path d="M-13 -58Q-22 -52 -20 -38" fill="none" stroke="${coat}" stroke-width="6"/><path d="M-16 -25L-13 -56Q-12 -64 -5 -64H5Q12 -64 13 -56L16 -25Q0 -20 -16 -25Z" fill="${coat}"/><path d="M-5 -64L0 -54L5 -64Z" fill="${shirt}"/>${l('M0 -54V-24', 1.5)}
 ${o(-20, -36, 4.5, skin)}<path d="M13 -58Q21 -53 18 -41" fill="none" stroke-width="9.5"/><path d="M13 -58Q21 -53 18 -41" fill="none" stroke="${coat}" stroke-width="6"/>${o(17, -39, 4.5, skin)}${PROP[prop]}
 ${r(-4, -69, 8, 8, skin, 2)}${o(0, -80, 14, skin)}${HAIR[style](hair)}${o(-5, -79, 1.7, '#1d2b33', no)}${o(5, -79, 1.7, '#1d2b33', no)}${l('M-4 -73Q0 -70 4 -73', 1.6)}${glasses ? o(-5, -79, 4.4, 'none', 'stroke-width="1.5"') + o(5, -79, 4.4, 'none', 'stroke-width="1.5"') : ''}`;
  const hood = () =>
    `<ellipse cx="7" cy="1" rx="28" ry="11" fill="var(--shade)" ${no}/><path d="M-22 0Q-26 -44 -14 -62Q-20 -96 0 -98Q20 -96 14 -62Q26 -44 22 0Q0 8 -22 0Z" fill="#434e5c"/><path d="M-11 -70Q-13 -90 0 -91Q13 -90 11 -70Q0 -60 -11 -70Z" fill="#1c232b"/><path d="M-15 -62Q0 -50 15 -62L16 -54Q0 -42 -16 -54Z" fill="#ef8268"/>${o(-4.5, -77, 2.2, '#ffd98a', no)}${o(4.5, -77, 2.2, '#ffd98a', no)}${l('M-8 -44V-6M9 -44V-6', 1.6)}<g transform="translate(0 -26)">${r(-15, -10, 30, 18, '#2e3742', 2)}${r(-12, -7, 24, 12, '#f0967f', 1, no)}</g>`;
  const robot = (c = K.blue) =>
    `<ellipse cx="7" cy="1" rx="27" ry="11" fill="var(--shade)" ${no}/>${r(-13, -14, 10, 14, '#434e5c', 3)}${r(3, -14, 10, 14, '#434e5c', 3)}<path d="M-18 -40Q-27 -34 -23 -22M18 -40Q27 -34 23 -22" fill="none" stroke-width="8.5"/><path d="M-18 -40Q-27 -34 -23 -22M18 -40Q27 -34 23 -22" fill="none" stroke="${c[1]}" stroke-width="5"/>${r(-18, -47, 36, 35, c[0], 8)}${r(-9, -39, 18, 13, '#fffdf6', 3)}${o(-3, -32.5, 2.4, '#6cc3ab', no)}${o(4, -32.5, 2.4, '#f5c265', no)}${l('M0 -88V-98')}${o(0, -100, 4, '#f5c265')}${r(-23, -88, 46, 37, c[0], 11)}${r(-17, -81, 34, 22, '#27333f', 7)}${o(-7, -70, 3.4, '#9be3cd', no)}${o(7, -70, 3.4, '#9be3cd', no)}${l('M-4 -64Q0 -61 4 -64', 1.7, '#9be3cd')}`;
  // ---- machines ----
  const slots = (c, k) =>
    Array.from(
      { length: k },
      (_, i) =>
        r(6, 8 + i * 15, 42, 9, c, 2) +
        o(12, 12.5 + i * 15, 2, i % 2 ? '#9be3cd' : '#f5c265', no) +
        l(`M20 ${12.5 + i * 15}H42`, 1.6, '#8fa1c9'),
    ).join('');
  const server = (c = K.navy) =>
    shade(54, 54) +
    mid(54, 54, 88, c) +
    L(-27, 27, 88, slots('#28315f', 5)) +
    R(27, 27, 88, l('M10 16H44M10 26H44M10 36H44M10 46H44', 2, '#8f9bd8')) +
    T(-27, -27, 88, r(10, 10, 34, 34, c[1], 3));
  const router = () =>
    shade(66, 46) +
    mid(66, 46, 15, K.sand) +
    L(-33, 23, 15, o(12, 8, 2, '#6cc3ab', no) + o(21, 8, 2, '#6cc3ab', no) + o(30, 8, 2, '#f5c265', no)) +
    [
      [-24, -14],
      [0, -14],
      [24, -14],
    ]
      .map(([x, y]) => {
        const [a, b] = P(x, y, 15);
        return l(`M${n(a)} ${n(b)}V${n(b - 36)}`, 4.5);
      })
      .join('') +
    l('M-2 -68Q8 -79 20 -74M-6 -78Q9 -93 27 -85', 2.6, '#5fb59e');
  const cloud = (x = 0, y = -74, k = 1, f = '#fffefa') =>
    `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-38 16Q-54 14 -52 0Q-50 -12 -36 -12Q-34 -32 -13 -32Q2 -34 10 -20Q30 -28 38 -10Q54 -8 52 6Q50 17 36 16Z" fill="${f}"/>${l('M-22 -8Q-18 -18 -8 -18', 2, '#bcd3dd')}</g>`;
  const O = {
    person,
    hood,
    robot,
    server,
    router,
    asha: () => person({ coat: '#f0967f', hair: '#2c2230', style: 'long', prop: 'phone' }),
    analyst: () =>
      person({ coat: '#7fade0', hair: '#4a3527', skin: '#e8b894', style: 'bun', prop: 'laptop', glasses: 1 }),
    doctor: () =>
      person({ coat: '#fffdf6', hair: '#5b4636', skin: '#c98d62', style: 'short', prop: 'clip', shirt: '#7fade0' }),
    researcher: () =>
      person({
        coat: '#fffdf6',
        hair: '#d9d3c7',
        skin: '#f0c8a6',
        style: 'short',
        prop: 'clip',
        glasses: 1,
        shirt: '#ad9fea',
      }),
    engineer: () => person({ coat: '#f5c265', hair: '#3a4658', skin: '#a8704a', style: 'scarf', prop: 'laptop' }),
    vendor: () => person({ coat: '#ad9fea', hair: '#7a4a2c', skin: '#f0c8a6', style: 'short', prop: 'clip' }),
    passenger: () => person({ coat: '#98c57b', hair: '#2f3743', skin: '#d9a074', style: 'scarf', prop: 'phone' }),
    courier: () => person({ coat: '#5564b4', hair: '#232a36', skin: '#c98d62', style: 'short', prop: 'clip' }),
    gateway: () =>
      shade(84, 50) +
      mid(84, 50, 58, K.teal) +
      L(
        -42,
        25,
        58,
        `<path d="M22 58V30Q22 14 42 14Q62 14 62 30V58Z" fill="#23494a"/><path d="M29 58V32Q29 21 42 21Q55 21 55 32V58Z" fill="#fff3cf"/>`,
      ) +
      R(
        42,
        25,
        58,
        r(12, 14, 26, 30, '#e9f7f2', 4) +
          `<path d="M18 28H32V38H18ZM21 28V24Q21 20 25 20Q29 20 29 24V28" fill="#f5c265"/>`,
      ) +
      box(-46, -29, 58, 92, 58, 8, K.sand),
    bank: () =>
      shade(112, 78) +
      mid(118, 84, 8, K.grey) +
      mid(104, 70, 46, K.sand, 8) +
      L(
        -52,
        35,
        54,
        [6, 28, 50, 72].map(x => r(x, 4, 11, 42, '#fffdf6', 2)).join('') + r(90, 16, 10, 30, '#8a6a4c', 1),
      ) +
      R(52, 35, 54, win(9, 10, 3, 1, 14, 20, 6, 0)) +
      poly([P(-58, 41, 54), P(58, 41, 54), P(0, 41, 86)], K.amber[0]) +
      poly([P(58, 41, 54), P(58, -41, 54), P(0, -41, 86), P(0, 41, 86)], K.amber[2]) +
      L(-13, 41, 79, o(13, 9, 8, '#fffdf6') + tx(13, 14, '₹', 13)),
    db: () =>
      shade(66, 66) +
      [0, 24, 48].map((z, i) => cyl(0, 0, z, 34, 20, [K.blue, K.teal, K.blue][i])).join('') +
      [14, 38, 62].map(z => o(-22, -z + 22, 2.4, '#fffdf6', no) + o(-14, -z + 26, 2.4, '#fffdf6', no)).join(''),
    edge: () =>
      shade(80, 60) +
      mid(80, 60, 22, K.navy) +
      L(-40, 30, 22, [8, 24, 40, 56].map(x => r(x, 7, 11, 8, '#28315f', 1.5)).join('')) +
      cloud(0, -58, 1.12),
    isp: () =>
      shade(74, 52) +
      mid(74, 52, 32, K.grey) +
      L(
        -37,
        26,
        32,
        [8, 24, 40, 56].map(x => r(x, 8, 12, 10, '#434e5c', 1.5) + o(x + 6, 24, 2, '#6cc3ab', no)).join(''),
      ) +
      T(-37, -26, 32, l('M16 26H58M46 16L58 26L46 36M28 16L16 26L28 36', 4, '#5180bb')),
    tape: () =>
      shade(74, 48) +
      mid(74, 48, 64, K.dark) +
      L(
        -37,
        24,
        64,
        o(21, 24, 14, '#fffdf6') +
          o(53, 24, 14, '#fffdf6') +
          o(21, 24, 5, '#f0967f') +
          o(53, 24, 5, '#f0967f') +
          l('M21 38H53', 3, '#c96b55') +
          r(16, 46, 42, 10, '#1c232b', 2) +
          o(23, 51, 2.6, '#ef6a50', no) +
          l('M31 51H52', 2, '#ffb9a8'),
      ) +
      R(37, 24, 64, l('M9 14H38M9 24H38M9 34H38', 2, '#8593a5')),
    mail: () =>
      shade(66, 50) +
      mid(66, 50, 34, K.coral) +
      L(-33, 25, 34, r(8, 9, 50, 16, '#5d2f27', 2)) +
      `<g transform="translate(0 -56)">${r(-25, -17, 50, 33, '#fffdf6', 3)}${l('M-25 -15L0 5L25 -15')}</g>`,
    library: () =>
      shade(96, 34) +
      mid(96, 34, 82, K.sand) +
      L(
        -48,
        17,
        82,
        [5, 31, 57]
          .map(
            (y, j) =>
              r(5, y, 86, 21, '#8a7456', 1) +
              [0, 1, 2, 3, 4, 5, 6, 7, 8]
                .map(i =>
                  r(
                    7 + i * 9.2,
                    y + ((i * 7 + j * 5) % 5) + 2,
                    7.6,
                    19 - ((i * 7 + j * 5) % 5),
                    [K.teal[1], K.coral[1], K.violet[1], K.amber[1], K.blue[1]][(i + j * 2) % 5],
                    1,
                    'stroke-width="1.4"',
                  ),
                )
                .join(''),
          )
          .join(''),
      ),
    till: () =>
      shade(66, 56) +
      mid(66, 56, 24, K.violet) +
      box(-28, -24, 24, 56, 24, 24, K.violet) +
      L(-28, 0, 48, r(6, 4, 44, 15, '#27333f', 2) + tx(28, 16, '₹', 12, '#9be3cd')) +
      T(
        -33,
        2,
        24,
        [0, 1, 2, 3].map(i => [0, 1].map(j => r(8 + i * 13, 3 + j * 11, 9, 8, '#fffdf6', 1.5)).join('')).join(''),
      ),
    factory: () =>
      shade(112, 72) +
      box(20, -34, 0, 18, 18, 96, K.coral) +
      mid(112, 72, 42, K.grey) +
      [-56, -19, 18]
        .map(
          x =>
            poly([P(x, 36, 42), P(x + 37, 36, 42), P(x, 36, 66)], K.blue[1]) +
            poly([P(x + 37, 36, 42), P(x + 37, -36, 42), P(x, -36, 66), P(x, 36, 66)], K.blue[0]),
        )
        .join('') +
      L(-56, 36, 42, win(8, 10, 3, 1, 16, 14, 8, 0) + r(86, 12, 18, 30, '#8a6a4c', 1)) +
      R(56, 36, 42, win(10, 10, 2, 1, 18, 14, 10, 0)) +
      l('M10 -104Q2 -116 12 -122Q8 -132 22 -134', 3, '#a4b1b3'),
    house: () =>
      shade(80, 70) +
      mid(80, 70, 42, K.sand) +
      L(
        -40,
        35,
        42,
        r(9, 10, 17, 15, '#dff1f6', 1) +
          r(33, 12, 16, 30, '#8a6a4c', 1) +
          r(56, 9, 20, 24, '#e9f7f2', 3) +
          o(66, 18, 6, '#fffdf6') +
          l('M66 18L70 15', 1.8, '#c96b55') +
          l('M60 28H72', 2, '#459683'),
      ) +
      R(40, 35, 42, win(12, 11, 2, 1, 16, 14, 12, 0)) +
      poly([P(-46, 41, 42), P(46, 41, 42), P(46, 0, 76), P(-46, 0, 76)], K.coral[1]) +
      poly([P(46, 41, 42), P(46, -41, 42), P(46, 0, 76)], K.coral[2]),
    pylon: () =>
      shade(50, 50) +
      l(
        'M-22 4L-7 -118H7L22 4M-19 -20L16 -44M19 -20L-16 -44M-15 -50L12 -72M15 -50L-12 -72M-11 -78L8 -98M11 -78L-8 -98',
        3,
        '#6a7686',
      ) +
      l('M-38 -92H38M-30 -70H30', 4, '#434e5c') +
      [-38, 38].map(x => o(x, -86, 4, '#6cc3ab')).join('') +
      [-30, 30].map(x => o(x, -64, 4, '#6cc3ab')).join('') +
      `<path d="M4 -140L-8 -122H2L-3 -108L11 -128H1Z" fill="#f5c265"/>`,
    quantum: () =>
      shade(84, 84) +
      mid(88, 88, 8, K.dark) +
      l('M-52 -6V-128M52 -6V-128M0 -36V-150', 4, '#6a7686') +
      cyl(0, 0, 122, 40, 6, K.grey) +
      [
        [32, 102],
        [26, 82],
        [20, 62],
        [13, 44],
      ]
        .map(
          ([q, z]) =>
            l(`M${-q} ${-z - 20}V${-z}M${q} ${-z - 20}V${-z}M0 ${-z - 20}V${-z}`, 2, '#c48f24') +
            cyl(0, 0, z, q, 5, K.gold),
        )
        .join('') +
      cyl(0, 0, 24, 7, 18, K.violet) +
      l('M0 24V34', 2),
    safe: () =>
      shade(68, 62) +
      mid(68, 62, 72, K.dark) +
      L(
        -34,
        31,
        72,
        r(7, 7, 54, 58, '#8593a5', 4) +
          o(34, 36, 17, '#cdd6d6') +
          o(34, 36, 6, '#f5c265') +
          l('M34 19V26M34 46V53M17 36H24M44 36H51', 3) +
          r(9, 14, 4, 10, '#2e3742', 1) +
          r(9, 46, 4, 10, '#2e3742', 1),
      ) +
      R(
        34,
        31,
        72,
        `<g transform="translate(31 34)">${o(-6, 0, 8, '#f5c265')}${o(-6, 0, 3, '#434e5c')}<path d="M2 -2.5H20V7H15V3H11V6H7V3H2Z" fill="#f5c265"/></g>`,
      ),
    archive: () =>
      shade(100, 60) +
      box(-50, -30, 0, 48, 60, 36, K.amber) +
      box(2, -30, 0, 48, 60, 36, K.amber) +
      box(-26, -30, 36, 50, 60, 34, K.amber) +
      L(-50, 30, 36, r(13, 11, 22, 12, '#fffdf6', 1)) +
      L(2, 30, 36, r(13, 11, 22, 12, '#fffdf6', 1)) +
      L(-26, 30, 70, r(14, 10, 22, 12, '#fffdf6', 1)) +
      cloud(4, -100, 0.72),
    lab: () =>
      shade(104, 72) +
      mid(104, 72, 54, K.grey) +
      L(-52, 36, 54, win(9, 11, 3, 2, 13, 12, 6, 7) + r(70, 24, 24, 30, '#7fade0', 1)) +
      R(
        52,
        36,
        54,
        Array.from({ length: 6 }, (_, i) => {
          const a = i * 1.05,
            x = 36,
            y = 8 + i * 7.6,
            q = 11 * Math.cos(a);
          return (
            l(`M${n(x - q)} ${n(y)}H${n(x + q)}`, 2, '#8171c9') +
            o(x - q, y, 3, '#ad9fea', 'stroke-width="1.2"') +
            o(x + q, y, 3, '#f0967f', 'stroke-width="1.2"')
          );
        }).join(''),
      ) +
      box(-36, -24, 54, 44, 34, 14, K.blue),
    hospital: () =>
      shade(100, 72) +
      mid(100, 72, 62, K.sand) +
      L(-50, 36, 62, win(8, 12, 2, 3, 13, 10, 6, 6) + r(56, 34, 30, 28, '#7fade0', 1) + l('M71 34V62', 2)) +
      R(50, 36, 62, win(10, 12, 3, 2, 12, 12, 8, 10)) +
      box(-24, -20, 62, 44, 40, 22, K.teal) +
      L(-24, 20, 84, `<path d="M18 4H26V8H31V15H26V19H18V15H13V8H18Z" fill="#fffdf6"/>`),
    board: () =>
      shade(96, 20) +
      l('M-40 6V-24M40 -34V-8', 5, '#6a7686') +
      R(
        -6,
        50,
        104,
        r(0, 0, 100, 70, '#27333f', 5) +
          r(6, 6, 88, 58, '#eaf6f2', 3) +
          l('M14 52L32 36L48 43L66 22L84 28', 3.5, '#c96b55') +
          r(14, 13, 26, 6, '#6cc3ab', 2, no) +
          r(14, 23, 16, 5, '#a4b1b3', 2, no),
      ),
    dish: () =>
      shade(64, 64) +
      mid(64, 64, 14, K.grey) +
      l('M0 -14L-8 -46', 7, '#6a7686') +
      `<g transform="translate(-4 -62) rotate(-32)"><ellipse cx="0" cy="0" rx="38" ry="17" fill="#fffdf6"/><path d="M-38 0Q-30 32 0 32Q30 32 38 0Q30 17 0 17Q-30 17 -38 0Z" fill="#a4b1b3"/>${l('M0 0V-24M-18 -3L0 -24L18 -3', 2.4)}${o(0, -25, 4.5, '#f0967f')}</g>`,
    sat: () =>
      `<ellipse cx="0" cy="6" rx="40" ry="14" fill="var(--shade)" ${no}/><g transform="translate(0 -92)">${l('M-20 8L-34 16M20 -10L34 -18', 4)}${poly(
        [
          [-34, 4],
          [-88, 34],
          [-78, 52],
          [-24, 22],
        ],
        K.navy[1],
      )}${l('M-52 14L-42 32M-70 24L-60 42M-29 13L-83 43', 1.6, '#c4ddf6')}${poly(
        [
          [34, -30],
          [88, -60],
          [98, -42],
          [44, -12],
        ],
        K.navy[1],
      )}${l('M52 -40L62 -22M70 -50L80 -32M39 -21L93 -51', 1.6, '#c4ddf6')}${box(-20, -18, -14, 40, 36, 36, K.gold)}${l('M0 14V28', 3)}<path d="M-12 26Q0 40 12 26Z" fill="#fffdf6"/></g>`,
    ministry: () =>
      shade(100, 72) +
      mid(106, 78, 8, K.grey) +
      mid(94, 66, 52, K.rose, 8) +
      L(-47, 33, 60, win(7, 9, 4, 2, 11, 13, 10, 9) + r(40, 34, 16, 26, '#7a4a3c', 7)) +
      R(47, 33, 60, win(8, 9, 3, 2, 11, 13, 9, 9)) +
      mid(100, 72, 7, K.sand, 60) +
      l('M0 -66V-122', 3.4) +
      `<path d="M1 -121Q14 -128 26 -119Q36 -113 46 -119V-97Q36 -91 26 -97Q14 -106 1 -99Z" fill="#6cc3ab"/>`,
    kiosk: () =>
      shade(56, 48) +
      mid(56, 48, 92, K.teal) +
      L(
        -28,
        24,
        92,
        r(7, 9, 42, 26, '#27333f', 3) +
          tx(28, 27, 'TICKETS', 8.5, '#ffe6ab') +
          r(9, 42, 20, 17, '#fffdf6', 2) +
          r(34, 42, 13, 17, '#459683', 2) +
          r(10, 68, 36, 9, '#1c3b38', 2) +
          r(16, 71, 24, 13, '#fffdf6', 1),
      ),
    gate: () =>
      shade(92, 44) +
      box(-46, -22, 0, 18, 44, 48, K.blue) +
      box(28, -22, 0, 18, 44, 48, K.blue) +
      L(-28, 14, 40, r(0, 0, 56, 7, '#f0967f', 3) + l('M10 0L4 7M24 0L18 7M38 0L32 7M52 0L46 7', 3, '#fffdf6')) +
      T(28, -22, 48, r(3, 6, 12, 18, '#27333f', 2) + r(5, 9, 8, 8, '#9be3cd', 1, no)) +
      L(-46, 22, 48, `<path d="M4 16H13M9 11L14 16L9 21" fill="none" stroke="#fffdf6" stroke-width="3"/>`),
    laptop: () =>
      shade(80, 56) +
      mid(80, 56, 6, K.grey) +
      T(
        -40,
        -28,
        6,
        [0, 1, 2].map(j => r(10, 8 + j * 9, 60, 6, '#a4b1b3', 1.5, no)).join('') + r(28, 38, 24, 11, '#a4b1b3', 2, no),
      ) +
      L(
        -40,
        -28,
        62,
        r(0, 0, 80, 56, '#434e5c', 4) +
          r(5, 5, 70, 46, '#1f2a33', 2) +
          l('M12 15H40M12 23H56M12 31H34M12 39H48', 2.6, '#9be3cd'),
      ),
    paper: () =>
      `<ellipse cx="8" cy="2" rx="38" ry="14" fill="var(--shade)" ${no}/>${L(-30, 22, 96, r(0, 0, 62, 80, '#fffdf6', 3) + l('M10 14H52', 4, '#5564b4') + l('M10 26H50M10 34H46M10 42H52M10 50H38', 2.2, '#a4b1b3') + o(46, 66, 9, '#f5c265') + l('M42 66L45 69L51 62', 2.2))}`,
    hsm: () =>
      shade(76, 50) +
      mid(76, 50, 44, K.violet) +
      L(
        -38,
        25,
        44,
        r(7, 9, 36, 12, '#27333f', 2) +
          l('M12 15H30', 2.4, '#9be3cd') +
          o(58, 15, 6, '#f5c265') +
          l('M58 15V21', 2) +
          [0, 1, 2, 3, 4].map(i => r(8 + i * 12, 29, 8, 7, '#fffdf6', 1.5)).join(''),
      ) +
      T(-38, -25, 44, r(12, 10, 52, 30, K.violet[1], 3)),
    disc: () =>
      shade(60, 60) +
      [0, 16, 32].map((z, i) => cyl(0, 0, z, 30, 11, [K.grey, K.violet, K.grey][i])).join('') +
      `<g transform="translate(0 -62)">${l('M-15 0A15 15 0 1 1 -8 12', 4, '#8171c9')}<path d="M-22 -3L-14 10L-6 -2Z" fill="#8171c9" stroke="none"/></g>`,
    van: () =>
      shade(104, 50) +
      [
        [-30, 25],
        [26, 25],
      ]
        .map(([x, y]) => {
          const [a, b] = P(x, y, 8);
          return `<ellipse cx="${n(a)}" cy="${n(b + 4)}" rx="10" ry="12" fill="#2a323c"/>`;
        })
        .join('') +
      box(-52, -25, 8, 70, 50, 48, K.dark) +
      box(18, -25, 8, 30, 50, 32, K.dark) +
      L(-52, 25, 56, r(9, 10, 34, 15, '#8593a5', 2) + l('M14 17Q20 11 26 17T38 17', 2.2, '#ffd98a')) +
      R(48, 25, 40, r(7, 6, 36, 14, '#c4ddf6', 2)) +
      l('M-20 -62V-84', 3) +
      `<path d="M-34 -92Q-20 -76 -6 -92Z" fill="#fffdf6"/>`,
  };
  // ---- mathematics: tiles that carry a flat drawing, and standing figures ----
  const tile = (s, c = K.violet, w = 136) => shade(w, w) + mid(w, w, 12, c) + T(0, 0, 12, s);
  const dots = (a, b, f, q = 3.4, m = 60) => {
    let s = '';
    for (let i = -9; i < 10; i++)
      for (let j = -9; j < 10; j++) {
        const x = i * a[0] + j * b[0],
          y = i * a[1] + j * b[1];
        if (Math.abs(x) < m && Math.abs(y) < m) s += o(x, y, q, f, no);
      }
    return s;
  };
  const arrow = (x, y, c) => {
    const q = Math.hypot(x, y),
      u = x / q,
      v = y / q;
    return (
      l(`M0 0L${n(x - u * 7)} ${n(y - v * 7)}`, 4, c) +
      `<path d="M${n(x)} ${n(y)}L${n(x - u * 12 - v * 6)} ${n(y - v * 12 + u * 6)}L${n(x - u * 12 + v * 6)} ${n(y - v * 12 - u * 6)}Z" fill="${c}" stroke="none"/>`
    );
  };
  Object.assign(O, {
    lattice: () =>
      tile(
        dots([26, 7], [-8, 25], '#5b4db0') +
          arrow(26, 7, '#1d2b33') +
          arrow(-8, 25, '#1d2b33') +
          o(44, -11, 15, 'none', 'stroke="#c96b55" stroke-width="2.4" stroke-dasharray="5 4"') +
          o(44, -11, 4.6, '#fffdf6') +
          o(53, -19, 5, '#ef6a50'),
      ),
    matrix: () =>
      tile(
        [0, 1, 2, 3, 4]
          .map(i =>
            [0, 1, 2, 3, 4]
              .map(j =>
                r(
                  -55 + i * 22.4,
                  -55 + j * 22.4,
                  20,
                  20,
                  ['#ded6fc', '#ad9fea', '#8171c9', '#c9bff6', '#9486dc'][(i * 3 + j * j + i * j) % 5],
                  2,
                  'stroke-width="1.2"',
                ),
              )
              .join(''),
          )
          .join(''),
        K.sand,
      ),
    graph: () => {
      const V = [
          [-46, -34],
          [0, -50],
          [46, -30],
          [52, 18],
          [18, 46],
          [-28, 44],
          [-54, 8],
          [0, 0],
        ],
        E = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 0],
          [7, 0],
          [7, 2],
          [7, 4],
          [1, 6],
          [3, 5],
        ];
      return tile(
        E.map(([a, b]) => l(`M${V[a]}L${V[b]}`, 2.6, '#459683')).join('') +
          V.map((v, i) =>
            o(...v, i === 0 || i === 3 ? 8 : 6, i === 0 ? '#f5c265' : i === 3 ? '#f0967f' : '#fffdf6'),
          ).join(''),
        K.teal,
      );
    },
    code: () =>
      tile(
        [0, 1, 2]
          .map(i =>
            [0, 1, 2, 3, 4, 5, 6]
              .map(j => {
                const b = ((j + 1) >> (2 - i)) & 1;
                return r(-56 + j * 16.2, -30 + i * 20, 14.5, 18, b ? '#434e5c' : '#fffdf6', 2, 'stroke-width="1.2"');
              })
              .join(''),
          )
          .join(''),
        K.amber,
      ),
    curves: () =>
      tile(
        l('M-56 30Q-20 -60 10 -8T56 -34', 4, '#c96b55') +
          l('M-52 -40Q-18 40 14 14T54 44', 4, '#5180bb') +
          [
            [-30, -13],
            [11, 3],
            [34, -7],
          ]
            .map(p => o(...p, 5.5, '#ffe6ab'))
            .join(''),
        K.rose,
      ),
    tree: () => {
      const V = [
        [0, -112],
        [-32, -78],
        [32, -78],
        [-50, -42],
        [-16, -42],
        [16, -42],
        [50, -42],
      ];
      return (
        shade(104, 50) +
        mid(110, 54, 10, K.teal) +
        [
          [0, 1],
          [0, 2],
          [1, 3],
          [1, 4],
          [2, 5],
          [2, 6],
        ]
          .map(([a, b]) => l(`M${V[a]}L${V[b]}`, 3))
          .join('') +
        [3, 4, 5, 6].map(i => l(`M${V[i]}V${-14 + (i < 5 ? -6 + (i - 3) * 8 : 4 - (i - 5) * 8)}`, 3)).join('') +
        V.map((v, i) =>
          r(
            v[0] - (i ? 9 : 12),
            v[1] - (i ? 9 : 12),
            i ? 18 : 24,
            i ? 18 : 24,
            i ? (i < 3 ? '#6cc3ab' : '#fffdf6') : '#f5c265',
            4,
          ),
        ).join('')
      );
    },
    bell: () =>
      shade(96, 24) +
      l('M-46 8V-20M46 -4V-30', 5, '#6a7686') +
      `<g transform="translate(-58 -104)">${r(0, 0, 116, 84, '#fffdf6', 5)}<path d="M10 70Q38 70 46 40T58 14T70 40T106 70Z" fill="#ded6fc"/>${l('M8 70H108', 2.4)}${l('M58 14V70', 2, '#8171c9')}${l('M76 14V70', 2.4, '#ef6a50')}</g>`,
    dice: () =>
      shade(52, 52) +
      mid(52, 52, 52, K.sand) +
      T(
        -26,
        -26,
        52,
        [
          [13, 13],
          [39, 39],
          [26, 26],
        ]
          .map(p => o(...p, 4.6, '#c96b55', no))
          .join(''),
      ) +
      L(
        -26,
        26,
        52,
        [
          [14, 14],
          [38, 14],
          [14, 38],
          [38, 38],
        ]
          .map(p => o(...p, 4.6, '#5180bb', no))
          .join(''),
      ) +
      R(
        26,
        26,
        52,
        [
          [14, 38],
          [38, 14],
        ]
          .map(p => o(...p, 4.6, '#459683', no))
          .join(''),
      ),
    nest: () =>
      shade(96, 80) +
      mid(96, 80, 70, K.blue) +
      L(
        -48,
        40,
        70,
        r(12, 12, 72, 46, '#2b3b57', 4) +
          r(24, 22, 48, 28, '#f0967f', 3) +
          tx(48, 41, 'A', 18, '#fffdf6') +
          l('M2 35H22M74 35H94', 3, '#ffe6ab'),
      ) +
      R(48, 40, 70, l('M12 20H66M12 32H66M12 44H46', 2.4, '#c4ddf6')),
    scale: () =>
      shade(60, 50) +
      mid(60, 50, 10, K.grey) +
      l('M0 -10V-98', 5, '#6a7686') +
      l('M-46 -84L46 -100', 5, '#434e5c') +
      o(0, -94, 6, '#f5c265') +
      l('M-46 -84L-60 -50M-46 -84L-32 -50M46 -100L32 -66M46 -100L60 -66', 2) +
      '<path d="M-64 -50Q-46 -32 -28 -50Z" fill="#6cc3ab"/><path d="M28 -66Q46 -48 64 -66Z" fill="#f0967f"/>',
  });
  // ---- things that travel along the arrows ----
  const env = (c, f) => r(-17, -12, 34, 24, c, 3) + l('M-17 -10L0 3L17 -10') + (f || ''),
    lock = (c, x = 0, y = 5) =>
      `<g transform="translate(${x} ${y})"><path d="M-4.5 -3V-7Q-4.5 -11 0 -11Q4.5 -11 4.5 -7V-3" fill="none"/>${r(-7, -3, 14, 11, c, 2.5)}${o(0, 2, 1.6, '#1d2b33', no)}</g>`,
    chip = (t, c, z = 14) => r(-19, -13, 38, 26, c, 6) + tx(0, 5, t, z);
  const TOK = {
    msg: [
      'readable message',
      `<path d="M-17 -3L0 -17L17 -3V14H-17Z" fill="#fff"/>${r(-11, -13, 22, 18, '#fff', 1.5)}${l('M-7 -8H7M-7 -3H7', 1.8)}<path d="M-17 -3L0 9L17 -3V14H-17Z" fill="#ffe6ab"/>`,
    ],
    enc: ['encrypted message', env('#b6e8d6', lock('#6cc3ab'))],
    pq: ['post-quantum protected', env('#ded6fc', lock('#ad9fea'))],
    bad: [
      'altered message',
      env(
        '#ffcfc2',
        `<g transform="translate(0 5)">${o(0, 0, 8, '#ef6a50')}${l('M-3.4 -3.4L3.4 3.4M3.4 -3.4L-3.4 3.4', 2.6, '#fff')}</g>`,
      ),
    ],
    key: [
      'key',
      `${o(-9, 0, 8.5, '#f5c265')}${o(-9, 0, 3, '#fffdf6')}<path d="M-1 -3H18V8H13V3H9V7H5V3H-1Z" fill="#f5c265"/>`,
    ],
    sig: [
      'signature',
      `<path d="M-6 4L-10 17L-3 13L0 18L3 13L10 17L6 4Z" fill="#8171c9"/>${o(0, -3, 12, '#ded6fc')}${l('M-5 -3L-1 1L6 -7', 2.8)}`,
    ],
    tag: [
      'authentication tag',
      `<path d="M-17 -10H8L19 0L8 10H-17Z" fill="#d6ebbf"/>${o(9, 0, 2.4, '#1d2b33', no)}${l('M-11 -4H1M-11 3H-2', 2)}`,
    ],
    hash: ['hash value', chip('#', '#fffdf6', 17)],
    noise: ['small error', chip('± e', '#ffcfc2')],
    eq: ['noisy equation', chip('As+e', '#ded6fc', 12.5)],
    vec: [
      'vector',
      r(-21, -7, 42, 14, '#fffdf6', 2) + l('M-10.5 -7V7M0 -7V7M10.5 -7V7', 1.6) + r(-10.5, -7, 10.5, 14, '#ad9fea', 0),
    ],
    coin: ['money', o(0, 0, 12, '#f5c265') + tx(0, 5, '₹', 14)],
    wave: [
      'quantum computation',
      r(-20, -13, 40, 26, '#27333f', 6) + l('M-14 0Q-10 -11 -6 0T2 0T10 0T14 0', 2.6, '#c9bff6'),
    ],
    bits: ['codeword', r(-22, -9, 44, 18, '#fffdf6', 3) + tx(0, 5, '10110', 12.5)],
    err: ['codeword with errors', r(-22, -9, 44, 18, '#ffcfc2', 3) + tx(0, 5, '10?10', 12.5)],
    qr: [
      'ticket',
      r(-13, -13, 26, 26, '#fffdf6', 3) +
        [
          [-9, -9],
          [2, -9],
          [-9, 2],
        ]
          .map(([x, y]) => r(x, y, 7, 7, '#1d2b33', 1, no))
          .join('') +
        r(3, 3, 3, 3, '#1d2b33', 0, no) +
        r(7, 6, 3, 3, '#1d2b33', 0, no),
    ],
    sum: ['encrypted total', env('#b6e8d6', r(-8, -4, 16, 13, '#6cc3ab', 3) + tx(0, 6.5, 'Σ', 12))],
    res: ['released result', chip('m+e', '#ffe6ab', 13)],
    curve: ['curve and points', o(0, 0, 13, '#d6ebbf') + l('M-8 6Q-2 -14 3 0T9 -5', 2.4)],
    doc: ['document', `<path d="M-11 -15H6L12 -9V15H-11Z" fill="#fffdf6"/>${l('M-6 -5H7M-6 1H7M-6 7H3', 1.8)}`],
    sec: ['one-time secret', chip('x₁x₂', '#ffe6ab', 12)],
  };
  const ICON = {
    lock: 'M5 11V8a5 5 0 0 1 10 0v3M3 11h14v8H3Z',
    eye: 'M1 10S5 4 10 4s9 6 9 6-4 6-9 6-9-6-9-6ZM10 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
    stack: 'M10 2 19 6.5 10 11 1 6.5ZM1 10.5 10 15l9-4.5M1 14.5 10 19l9-4.5',
    key: 'M7 6a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM11.5 10.500H19v4M16 10.500v3',
    clock: 'M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM10 6v4.500l3 2',
    coin: 'M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM7 6.500h6M7 9h6M8 6.500c4 0 4 5 0 5l4 3.500',
    dice: 'M3 3h14v14H3ZM7 7h.01M13 13h.01M10 10h.01M13 7h.01M7 13h.01',
    alert: 'M10 2 19 18H1ZM10 8v4M10 15h.01',
    pen: 'M3 17l1-4L14 3l3 3L7 16Z',
    sum: 'M15 5V3H5l5 7-5 7h10v-2',
  };
  const draw = (t, k = 1) => {
    const f = O[t] || O.server;
    return `<g class="obj" stroke="var(--art)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" transform="scale(${k})">${f()}</g>`;
  };
  const token = t =>
    `<g stroke="var(--art)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${TOK[t][1]}</g>`;
  return {
    O,
    TOK,
    ICON,
    draw,
    token,
    P,
    K,
    prim: { box, mid, L, R, T, r, o, l, tx, poly, no, cyl, shade, arrow, dots },
  };
})();
