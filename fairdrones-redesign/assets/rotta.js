/* FairDrones: la rotta che unisce la pagina.
   Parte dal bordo dell'apertura, passa nei margini accanto a ogni sezione e atterra sui contatti.
   Tratteggiata = pianificata, gialla = già volata (segue lo scorrimento).
   Non contiene informazioni: senza JavaScript la pagina funziona lo stesso.
   Per far passare la rotta a destra di una sezione: data-lato="dx" sulla <section>. */
(() => {
  const main = document.querySelector('main.sheet-stack');
  const apertura = main?.querySelector('.hero, .page-hero');
  if (!apertura) return;
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const crea = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
  const svg = crea('svg', { class: 'rotta-pagina', 'aria-hidden': 'true', focusable: 'false' });
  main.append(svg);
  let punti = [], lungo = 0, misura = 1, volata = [], tappe = [], drone, ultimo = -1;

  const disegna = () => {
    const box = main.getBoundingClientRect(), W = box.width, H = box.height;
    const y = e => e.getBoundingClientRect().top - box.top;
    const m = parseFloat(getComputedStyle(main.querySelector('.grid')).paddingLeft);
    // sugli schermi molto larghi la rotta resta vicina al testo
    misura = m < 40 ? 0.62 : 1;
    const stacco = Math.min(m / 2, 44), sx = m - stacco, dx = W - sx;
    const sezioni = [...main.children].filter(e => e.tagName === 'SECTION' && e !== apertura);
    const y0 = y(sezioni[0]);
    let x = W * .44, d = `M${x} ${y0}`, qui = y0;
    const segni = [];
    sezioni.forEach((s, i) => {
      const titolo = s.querySelector('h2');
      if (!titolo) return;
      const riga = parseFloat(getComputedStyle(titolo).lineHeight) || 40;
      const yt = y(titolo) + riga / 2, nx = s.dataset.lato === 'dx' ? dx : sx;
      const entra = Math.max(qui + 1, y(s) + parseFloat(getComputedStyle(s).paddingTop) - 8);
      if (nx !== x) {
        // la traversata sta tutta nello spazio vuoto tra due sezioni
        const da = i ? Math.max(qui, y(s) - parseFloat(getComputedStyle(sezioni[i - 1]).paddingBottom) + 12) : qui;
        const meta = (da + entra) / 2;
        d += `L${x} ${da}C${x} ${meta} ${nx} ${meta} ${nx} ${entra}`;
      }
      d += `L${nx} ${yt}`;
      x = nx; qui = yt;
      segni.push([x, yt]);
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = H + 'px';
    svg.replaceChildren();
    const piano = crea('path', { class: 'rp-piano', d }, svg);
    volata = [crea('path', { class: 'rp-bordo', d }, svg), crea('path', { class: 'rp-volo', d }, svg)];
    lungo = piano.getTotalLength();
    punti = Array.from({ length: 401 }, (_, i) => { const p = piano.getPointAtLength(lungo * i / 400); return [p.x, p.y]; });
    crea('circle', { class: 'rp-base', cx: W * .44, cy: y0, r: 9 }, svg);
    tappe = segni.map(([cx, cy], i) => {
      const fine = i === segni.length - 1;
      const g = crea('g', { class: 'rp-tappa' + (fine ? ' rp-arrivo' : ''), transform: `translate(${cx} ${cy})` }, svg);
      if (fine) crea('circle', { class: 'rp-pista', r: 15 }, g);
      crea('circle', { r: 6 }, g);
      return { g, y: cy };
    });
    drone = crea('g', { class: 'rp-drone' }, svg);
    for (let i = 0; i < 2; i++) crea('path', { d: 'M-8 -8L8 8M8 -8L-8 8' }, drone);
    for (const [a, b] of [[-8, -8], [8, -8], [8, 8], [-8, 8]]) crea('circle', { cx: a, cy: b, r: 5 }, drone);
    crea('rect', { x: -4, y: -5, width: 8, height: 10, rx: 2 }, drone);
    ultimo = -1;
    vola();
  };

  const vola = () => {
    const fondo = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const vista = calma || fondo ? Infinity : innerHeight * .62 - main.getBoundingClientRect().top;
    // la y cresce sempre lungo la rotta: basta il primo punto sotto la linea di vista
    let i = punti.findIndex(p => p[1] > vista);
    if (i < 0) i = 400;
    const a = punti[Math.max(0, i - 1)], b = punti[i];
    const k = i && b[1] > a[1] ? Math.min(1, Math.max(0, (vista - a[1]) / (b[1] - a[1]))) : 0;
    const t = i ? (i - 1 + k) / 400 : 0;
    if (t === ultimo) return;
    ultimo = t;
    for (const p of volata) p.style.strokeDasharray = `${lungo * t} ${lungo + 10}`;
    const px = a[0] + (b[0] - a[0]) * k, py = a[1] + (b[1] - a[1]) * k;
    const giro = i ? Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI - 90 : 0;
    drone.setAttribute('transform', `translate(${px} ${py}) rotate(${giro}) scale(${misura})`);
    drone.style.opacity = calma || t <= 0 || t >= 1 ? 0 : 1;
    for (const s of tappe) s.g.classList.toggle('fatta', s.y <= py + 1);
  };

  let attesa = 0;
  addEventListener('scroll', () => { attesa ||= requestAnimationFrame(() => { attesa = 0; vola(); }); }, { passive: true });
  new ResizeObserver(disegna).observe(main);
  document.fonts?.ready.then(disegna);
})();
