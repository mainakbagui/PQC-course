// Plays one lesson's scene. The scene block at the top of a lesson file holds:
//  hud   [[icon, label] x3], shown with each step's "h" values ("!x" marks a bad value, "+x" a good one)
//  nodes {id: [label, artwork, x, y, {k: size, in: [steps where it appears]}]} on a 1000 x 470 floor
//  edges [[from, to]]
//  steps ten of {t: short name, cap: caption, h: [..], e: state per edge (off, plain, enc, pq, bad),
//        n: {id: on | bad | safe}, say: {id: text}, go: [[edge, token, backwards?]]}
function Scene(plate, sc, { paused, zoom, top = () => 0 } = {}) {
  const W = 1000,
    H = 470,
    NS = 'http://www.w3.org/2000/svg',
    calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  plate.innerHTML = `<svg aria-hidden="true"><defs><pattern id="iso" width="69.28" height="40" patternUnits="userSpaceOnUse"><path class="gridline" d="M0 20 34.64 0 69.28 20 34.64 40Z"/><circle class="griddot" cx="34.64" cy="0" r="1.800"/><circle class="griddot" cx="34.64" cy="40" r="1.800"/><circle class="griddot" cx="0" cy="20" r="1.800"/><circle class="griddot" cx="69.28" cy="20" r="1.800"/></pattern></defs><rect x="-1500" y="-1500" width="4000" height="4000" fill="url(#iso)"/><g id="under"></g><g id="objs"></g><g id="toks"></g></svg><div class="tags"></div>`;
  const svg = plate.firstChild,
    [under, objs, toks] = ['under', 'objs', 'toks'].map(i => svg.querySelector('#' + i)),
    tags = plate.lastChild;
  let step = 0,
    k = 1,
    view = [0, 0, W, H],
    from = null,
    moving = 0,
    clock = 0,
    last = 0,
    frame = 0,
    flows = [],
    box = {},
    zoomed = !!zoom,
    stop = !!paused || calm,
    tall = 1,
    spread = '';
  const nodes = Object.entries(sc.nodes).map(([id, [label, art, x, y, o = {}]]) => ({
    id,
    label,
    art,
    x,
    y,
    x0: x,
    y0: y,
    ...o,
  }));
  nodes.sort((a, b) => a.y - b.y);
  const by = Object.fromEntries(nodes.map(n => [n.id, n])),
    seen = n => !n.in || n.in.includes(step + 1);
  function paintObjects() {
    objs.innerHTML = nodes
      .map(n => `<g id="o-${n.id}" transform="translate(${n.x} ${n.y})">${Art.draw(n.art, (n.k || 1) * tall)}</g>`)
      .join('');
    for (const n of nodes) {
      const b = objs.querySelector('#o-' + n.id).getBBox();
      box[n.id] = {
        l: b.x,
        t: b.y,
        r: b.x + b.width,
        b: b.y + b.height,
        a: Math.max(26, Math.min(-b.x, b.x + b.width)),
      };
    }
  }
  const rim = (n, dx, dy) => {
    const a = box[n.id].a + 10,
      b = a * 0.6;
    return 1 / Math.hypot(dx / a, dy / b);
  };
  function line(i) {
    // a segment on the floor that stops short of both objects
    const [p, q] = sc.edges[i].map(x => by[x]),
      dx = q.x - p.x,
      dy = q.y - p.y,
      s = rim(p, dx, dy),
      e = 1 - rim(q, dx, dy);
    return { p, q, x1: p.x + dx * s, y1: p.y + dy * s, x2: p.x + dx * e, y2: p.y + dy * e };
  }
  const TINT = { enc: '#6cc3ab', pq: '#ad9fea', bad: '#ef6a50' };
  function floor() {
    const st = sc.steps[step];
    let s = '';
    for (const n of nodes) {
      const c = st.n?.[n.id];
      if (c && seen(n)) {
        const a = box[n.id].a + 7;
        s += `<ellipse class="ring ${c}" cx="${n.x}" cy="${n.y}" rx="${a.toFixed(1)}" ry="${(a * 0.59).toFixed(1)}"/>`;
      }
    }
    sc.edges.forEach((_, i) => {
      const l = line(i),
        c = st.e?.[i] || 'off';
      if (!seen(l.p) || !seen(l.q) || c === 'none') return;
      const u = Math.atan2(l.y2 - l.y1, l.x2 - l.x1),
        A = (d, w) => [l.x2 - d * Math.cos(u) - w * Math.sin(u), l.y2 - d * Math.sin(u) + w * Math.cos(u)],
        tip = (d, w) => `M${l.x2} ${l.y2}L${A(d, w)}L${A(d, -w)}Z`,
        [ex, ey] = A(12, 0),
        d = `M${l.x1} ${l.y1}L${ex} ${ey}`;
      s +=
        c === 'off'
          ? `<path d="${d}" stroke="var(--soft)" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round" fill="none"/>`
          : `<g stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="var(--ink)" stroke-width="${c === 'plain' ? 3 : 7.5}"/>${TINT[c] ? `<path d="${d}" stroke="${TINT[c]}" stroke-width="3.800"/>` : ''}<path d="${tip(17, 8.5)}" fill="${TINT[c] || 'var(--ink)'}" stroke="var(--ink)" stroke-width="2.200"/></g>`;
    });
    under.innerHTML = s;
  }
  function place() {
    // labels are page text, so they keep their size at any zoom
    const st = sc.steps[step],
      X = x => (x - view[0]) * k,
      Y = y => (y - view[1]) * k;
    tags.textContent = '';
    for (const n of nodes) {
      if (!seen(n)) continue;
      const b = box[n.id];
      const t = document.createElement('div');
      t.className = 'label';
      t.textContent = n.label;
      t.style.left = X(n.x) + 'px';
      t.style.top = Y(n.y + b.b) + 3 + 'px';
      tags.append(t);
    }
    for (const n of nodes) {
      if (!seen(n)) continue;
      const b = box[n.id],
        w = st.say?.[n.id];
      if (w) {
        const s = document.createElement('div');
        s.className = 'say ' + (st.n?.[n.id] === 'bad' ? 'bad' : '');
        s.textContent = w;
        s.style.left = X(n.x) + 'px';
        s.style.top = Y(n.y + b.t) - 9 + 'px';
        tags.append(s);
      }
    }
    // keep labels inside the plate and apart from one another
    const w = plate.clientWidth,
      h = plate.clientHeight,
      put = [];
    for (const t of tags.children) {
      let r = [
          t.offsetLeft - t.offsetWidth / 2,
          t.offsetTop - (t.classList.contains('say') ? t.offsetHeight : 0),
          t.offsetWidth,
          t.offsetHeight,
        ],
        x = 0,
        y = 0;
      x = Math.max(4 - r[0], 0) + Math.min(w - 4 - r[0] - r[2], 0);
      y = Math.max(5 + top() - r[1], 0) + Math.min(h - 4 - r[1] - r[3], 0);
      r[0] += x;
      r[1] += y;
      for (const p of put)
        if (r[0] < p[0] + p[2] + 3 && p[0] < r[0] + r[2] + 3 && r[1] < p[1] + p[3] + 3 && p[1] < r[1] + r[3] + 3) {
          const down = p[1] + p[3] + 5 - r[1],
            up = (t.classList.contains('say') || r[1] + down + r[3] > h - 3) && p[1] - 4 - r[3] > top() + 2,
            d = up ? p[1] - 4 - r[3] - r[1] : down;
          if (up || r[1] + d + r[3] < h - 3) {
            y += d;
            r[1] += d;
          }
        }
      put.push(r);
      t.style.left = t.offsetLeft + x + 'px';
      t.style.top = t.offsetTop + y + 'px';
    }
  }
  function goal() {
    const w = plate.clientWidth || W,
      h = plate.clientHeight || H,
      pad = top(),
      fit = Math.min(w / W, (h - pad) / H);
    if (!zoomed) return [W / 2 - w / fit / 2, H / 2 - (h + pad) / 2 / fit, w / fit, h / fit];
    const st = sc.steps[step],
      ids = Object.keys(st.n || {}).filter(i => seen(by[i])),
      pick = ids.length ? ids : (st.go || []).slice(0, 1).flatMap(g => sc.edges[g[0]]),
      P = (pick.length ? pick : nodes.filter(seen).map(n => n.id)).map(i => by[i]);
    const x0 = Math.min(...P.map(p => p.x + box[p.id].l)),
      x1 = Math.max(...P.map(p => p.x + box[p.id].r)),
      y0 = Math.min(...P.map(p => p.y + box[p.id].t)),
      y1 = Math.max(...P.map(p => p.y + box[p.id].b)),
      z = Math.min(fit * 2.3, Math.max(fit * 1.25, Math.min(w / (x1 - x0 + 130), h / (y1 - y0 + 120))));
    return [(x0 + x1) / 2 - w / z / 2, (y0 + y1) / 2 - (h + pad) / 2 / z, w / z, h / z];
  }
  function look(v) {
    view = v;
    k = (plate.clientWidth || W) / v[2];
    svg.setAttribute('viewBox', v.map(x => x.toFixed(1)).join(' '));
  }
  function aim(jump) {
    const g = goal();
    if (jump || calm) {
      look(g);
      place();
    } else {
      from = view;
      moving = performance.now();
      const t0 = moving,
        go = t => {
          if (moving !== t0) return;
          const u = Math.min(1, (t - t0) / 380),
            e = 1 - (1 - u) ** 3;
          look(from.map((a, i) => a + (g[i] - a) * e));
          place();
          if (u < 1) requestAnimationFrame(go);
        };
      requestAnimationFrame(go);
    }
  }
  // tokens travel one after another, then the sequence repeats
  const HOP = 1.5,
    REST = 0.9;
  function cast() {
    const st = sc.steps[step];
    flows = (st.go || [])
      .filter(g => sc.edges[g[0]].every(i => seen(by[i])))
      .map(([i, t, back]) => {
        const l = line(i);
        return { t, a: back ? [l.x2, l.y2] : [l.x1, l.y1], b: back ? [l.x1, l.y1] : [l.x2, l.y2] };
      });
    toks.innerHTML = flows.map(f => `<g opacity="0">${Art.token(f.t)}</g>`).join('');
  }
  function show() {
    flows.forEach((f, i) => {
      const g = toks.children[i],
        T = flows.length * HOP + REST,
        t = clock % T,
        u = calm ? 0.5 : (t - i * HOP) / HOP,
        e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2,
        on = u >= 0 && u <= 1,
        s = 1.15 * Math.min(1.7, Math.max(1, 0.62 / k));
      g.setAttribute('opacity', on ? Math.min(1, u * 8 + 0.2, (1 - u) * 8 + 0.2).toFixed(2) : 0);
      if (on)
        g.setAttribute(
          'transform',
          `translate(${(f.a[0] + (f.b[0] - f.a[0]) * e).toFixed(1)} ${(f.a[1] + (f.b[1] - f.a[1]) * e - 13 - 7 * Math.sin(Math.PI * u)).toFixed(1)}) scale(${s.toFixed(2)})`,
        );
    });
  }
  function tick(t) {
    frame = 0;
    if (!plate.isConnected) return;
    const d = Math.min(0.1, (t - last) / 1000 || 0);
    last = t;
    if (!stop) {
      clock += d;
      show();
      frame = requestAnimationFrame(tick);
    }
  }
  const run = () => {
    plate.classList.toggle('paused', stop);
    if (!frame && !stop) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  function size() {
    const w = plate.clientWidth,
      h = plate.clientHeight;
    if (!w || !h) return;
    const f = Math.min(w / W, (h - top()) / H),
      n = Math.min(1.55, Math.max(1, 0.58 / f)),
      sx = Math.min(1.45, Math.max(1, (w / f / W) * 0.97)),
      sy = Math.min(1.5, Math.max(1, ((h - top()) / f / H) * 0.97));
    // a wide stage spreads the objects sideways and a tall one spreads them downward
    for (const m of nodes) {
      m.x = W / 2 + (m.x0 - W / 2) * sx;
      m.y = H / 2 + (m.y0 - H / 2) * sy;
    }
    if (n !== tall || spread !== sx + ',' + sy || !objs.firstChild) {
      tall = n;
      spread = sx + ',' + sy;
      paintObjects();
    }
    objs.querySelectorAll(':scope>g').forEach(g => (g.style.display = seen(by[g.id.slice(2)]) ? '' : 'none'));
    look(goal());
    floor();
    cast();
    place();
    show();
  }
  const ro = new ResizeObserver(size);
  ro.observe(plate);
  document.fonts?.ready.then(() => plate.isConnected && place());
  return {
    step(i) {
      step = i;
      clock = 0;
      if (!objs.firstChild) size();
      objs.querySelectorAll(':scope>g').forEach(g => (g.style.display = seen(by[g.id.slice(2)]) ? '' : 'none'));
      floor();
      cast();
      aim();
      show();
      run();
    },
    replay() {
      clock = 0;
      stop = calm;
      show();
      run();
    },
    pause() {
      stop = !stop;
      run();
      return stop;
    },
    zoom() {
      zoomed = !zoomed;
      aim();
      return zoomed;
    },
    at(t) {
      stop = true;
      clock = t;
      show();
    },
    close() {
      ro.disconnect();
      cancelAnimationFrame(frame);
    },
    get paused() {
      return stop;
    },
  };
}
