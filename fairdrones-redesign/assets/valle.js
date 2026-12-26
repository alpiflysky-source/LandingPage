/* FairDrones: la valle in 3D. Due usi, scelti dall'attributo data-valle:
   "missioni" (homepage): quattro esempi di volo, testi in MISSIONI;
   "strade" (pagina enti): si chiude una strada e si vede chi resta isolato.
   L'immagine è una ripresa della valle in 3D; strade, luoghi e voli sono disegnati sopra, in SVG.
   Persone, scorte e frana sono ESEMPI: si cambiano in LUOGHI. Se cambiate KG_PERSONA o KG_VOLO,
   aggiornate anche la riga "Ipotesi" sotto il pannello, nelle due pagine per enti. Nessun dato viene inviato.
   Regole: voli al giorno per luogo = persone x KG_PERSONA / KG_VOLO, arrotondato in su;
   prima chi ha meno giorni di scorte, a parità chi ha più persone. */
(() => {
  const sim = document.querySelector('[data-valle]');
  if (!sim) return;
  const GEO = /*GEO*/{"d":{"w":1600,"h":1000,"r":9,"base":[704.4,502.1],"luoghi":{"malga":[1105.1,307.8],"cresta":[1460.6,280.0],"prato":[1111.4,361.9],"lago":[171.2,282.2]},"vie":[{"id":"s1","a":[[742.1,498.4],[724.8,490.0],[723.0,488.0],[724.3,486.5],[733.0,483.0],[746.2,485.7],[753.1,479.5],[766.7,471.8],[768.5,473.0],[770.2,470.1],[781.4,464.2],[786.4,466.5],[784.2,469.4],[792.0,469.2],[800.0,462.7],[800.6,457.6],[804.3,454.5],[824.3,446.1],[840.2,446.6],[841.9,439.8],[846.6,435.9],[843.7,431.4],[851.4,431.7],[856.8,435.1],[866.7,433.3],[884.3,433.9],[889.0,431.1],[889.0,425.7],[879.2,419.4],[880.6,418.1],[907.2,419.0],[908.6,416.8],[901.8,413.5],[912.6,412.6],[939.2,421.7],[980.5,426.9],[981.1,425.6],[970.4,421.1],[966.7,413.4],[957.8,404.5],[955.2,395.3],[956.5,389.8],[946.4,382.7],[938.6,370.7],[939.5,368.2],[942.7,367.2],[941.6,368.2],[945.9,371.6],[953.9,373.0],[958.4,375.9],[997.6,380.9]],"b":[[1016.6,387.4],[1022.7,387.8],[1029.3,392.7],[1048.5,396.0],[1073.8,393.5],[1094.2,393.7],[1108.8,389.9],[1123.8,396.2],[1139.4,389.2],[1136.3,386.3],[1120.8,388.0],[1119.5,387.2],[1121.8,384.7],[1151.0,382.5],[1164.2,378.7],[1183.8,381.9],[1205.3,377.8],[1206.4,376.7],[1203.4,374.8],[1197.6,376.5],[1183.8,375.8],[1171.2,370.6],[1145.8,367.0],[1121.3,360.2],[1090.4,358.5],[1072.3,349.6],[1056.3,339.0],[1043.2,326.0],[1036.5,322.8],[1035.5,320.0],[1037.4,318.8],[1048.5,317.6],[1052.8,320.5],[1065.0,321.6],[1097.8,330.2],[1102.9,325.1],[1136.6,322.2],[1135.8,320.8],[1114.9,317.8],[1108.2,318.8],[1099.5,317.1],[1090.2,309.1]]},{"id":"s2","a":[[666.7,505.9],[657.8,501.9],[653.3,504.7],[641.8,499.9],[633.1,500.2],[634.6,499.2],[631.8,498.5],[628.0,492.7],[614.1,484.5],[611.8,484.2],[612.0,486.3],[610.2,486.6],[605.0,483.0],[589.0,477.6],[571.8,475.9],[569.6,474.0],[575.2,465.7],[551.7,459.5],[546.6,455.2],[540.2,453.0],[539.7,451.7],[548.6,448.4],[553.4,441.6],[572.3,433.1],[564.5,428.4],[557.3,425.7],[546.1,428.1],[486.4,424.4],[479.5,421.2],[490.6,412.1],[489.0,407.9],[494.1,401.9],[466.1,403.6],[452.8,399.8],[444.8,399.7],[450.6,394.4],[458.2,391.1],[459.8,380.8],[463.0,379.7],[459.2,377.5],[437.1,376.6],[440.2,371.7],[447.2,367.6],[446.2,365.7],[427.8,361.6],[400.6,361.5],[385.6,359.3],[376.2,360.3],[369.8,356.5]],"b":[[370.6,358.8],[336.8,357.1],[349.6,351.2],[334.6,346.8],[259.0,349.7],[256.5,348.2],[277.9,341.8],[281.1,337.4],[287.7,335.4],[291.2,331.0],[303.4,327.6],[313.0,321.0],[303.8,320.9],[298.2,323.1],[295.2,321.4],[297.4,321.4],[295.8,319.5],[267.4,314.1],[273.1,307.0],[267.0,304.9],[269.3,299.7],[265.4,291.4],[256.0,287.2],[254.2,285.9],[254.9,284.1],[250.2,281.5],[252.2,280.0],[249.3,272.9],[208.6,274.1],[185.1,278.0]]},{"id":"t3","a":[[1206.2,377.3],[1220.6,375.5],[1241.0,376.5],[1248.5,373.6],[1262.2,373.1],[1275.0,370.1],[1285.6,370.5]],"b":[[1289.8,371.6],[1300.5,381.3],[1321.3,390.3],[1341.4,396.8],[1349.0,396.8],[1357.9,399.5],[1425.6,312.0],[1452.2,283.3],[1460.6,280.0]]}]},"m":{"w":800,"h":654.5,"r":13,"base":[349.2,412.5],"luoghi":{"malga":[561.9,309.4],"cresta":[751.8,292.7],"prato":[566.1,337.4],"lago":[63.4,296.2]},"vie":[{"id":"s1","a":[[369.4,410.6],[360.0,406.2],[359.8,404.4],[364.3,402.6],[371.5,403.9],[390.2,392.6],[392.9,393.8],[391.8,395.3],[395.9,395.1],[400.2,391.8],[401.0,388.4],[413.0,383.1],[421.5,383.4],[424.8,377.8],[423.2,375.4],[430.3,377.3],[445.7,376.2],[447.4,372.2],[442.9,368.4],[457.1,368.7],[457.8,367.6],[454.1,365.9],[459.9,365.4],[474.4,369.8],[496.6,372.2],[491.1,369.3],[484.2,360.8],[483.6,354.2],[477.7,349.7],[473.7,342.4],[484.1,346.0],[505.2,348.2]],"b":[[533.0,355.4],[557.4,354.1],[565.1,352.0],[573.4,355.3],[581.4,351.6],[579.8,350.1],[571.5,351.0],[572.0,349.3],[596.6,345.9],[605.1,347.7],[616.5,345.4],[615.4,343.9],[603.9,344.2],[571.4,336.5],[554.9,335.7],[545.0,331.3],[525.0,316.1],[531.6,315.0],[558.4,321.0],[561.0,318.3],[578.9,316.7],[559.1,314.2],[554.0,310.2]]},{"id":"s2","a":[[329.0,414.5],[310.9,411.6],[308.1,407.7],[300.6,403.3],[298.6,404.3],[287.1,399.6],[277.9,398.6],[277.4,395.9],[279.8,394.0],[278.3,392.3],[267.1,390.0],[260.9,386.6],[268.0,380.6],[278.1,376.2],[272.6,373.1],[237.0,372.1],[229.0,370.2],[234.3,364.8],[233.4,362.6],[236.2,359.4],[221.1,360.2],[209.8,358.1],[217.0,353.6],[217.9,348.2],[219.6,347.7],[205.7,345.9],[210.6,340.3],[200.7,338.0],[173.0,337.1],[169.6,335.1]],"b":[[151.8,335.2],[158.6,332.1],[150.6,329.8],[109.8,330.8],[108.4,330.0],[120.1,326.8],[127.4,321.3],[139.2,316.2],[131.2,317.1],[130.0,315.3],[114.6,312.4],[117.8,308.8],[114.6,307.8],[115.8,305.2],[113.8,301.0],[105.9,296.1],[105.4,291.8],[71.0,294.3]]},{"id":"t3","a":[[617.0,345.2],[659.3,341.4]],"b":[[679.0,351.3],[699.0,355.8],[733.9,309.4],[747.5,294.3],[751.8,292.7]]}]}}/*GEO*/;
  const MODO_MISSIONI = sim.dataset.valle === 'missioni';
  const KG_PERSONA = 3, KG_VOLO = 37;
  const EN = document.documentElement.lang === 'en';
  const t = EN ? {
    luoghi: { malga: 'Alpine farm', cresta: 'East hut', prato: 'Hamlet', lago: 'West hut' },
    ok: 'Reachable', air: d => `${d} days of supplies`,
    persone: 'people cut off', giorni: { malga: 'days of supplies at the alpine farm', cresta: 'days of supplies at the east hut', prato: 'days of supplies in the hamlet', lago: 'days of supplies at the west hut' }, voli: n => n === 1 ? 'flight a day to resupply them' : 'flights a day to resupply them',
    prima: 'Resupply order, with people'
  } : {
    luoghi: { malga: 'Alpeggio', cresta: 'Rifugio est', prato: 'Frazione', lago: 'Rifugio ovest' },
    ok: 'Raggiungibile', air: d => `Scorte per ${d} giorni`,
    persone: 'persone isolate', giorni: { malga: 'giorni di scorte all\'alpeggio', cresta: 'giorni di scorte al rifugio est', prato: 'giorni di scorte nella frazione', lago: 'giorni di scorte al rifugio ovest' }, voli: n => n === 1 ? 'volo al giorno per rifornirle' : 'voli al giorno per rifornirle',
    prima: 'Chi si rifornisce prima, con le persone'
  };
  // luogo, cosa arriva, titolo e testo del pannello, pagina di approfondimento
  const MISSIONI = EN ? {
    cresta: ['Mountain hut', 'Food and spare parts', 'Small, regular supplies', 'What is needed, when it is needed, without large stocks. On the way back the drone can carry empties and waste down.', 'deliveries.html', 'See deliveries'],
    prato: ['Hamlet', 'Medicines', 'Medicines and small parcels', 'For people living far from services: a light parcel flies together with nearby requests.', 'deliveries.html', 'See deliveries'],
    lago: ['Building site', 'Materials', 'Materials for high-altitude work', 'Tools, spare parts and materials where vehicles cannot reach, on routes that are already planned.', 'for-companies.html', 'The service for companies'],
    malga: ['Power line', 'Inspection', 'Checks on lines and plants', 'Images and data on lines, pipelines and plants, without sending a crew up every time.', 'for-companies.html', 'The service for companies']
  } : {
    cresta: ['Rifugio', 'Cibo e ricambi', 'Rifornimenti piccoli e regolari', 'Quello che serve, quando serve, senza grandi scorte. Al ritorno il drone può portare a valle vuoti e rifiuti.', 'consegne.html', 'Scopri le consegne'],
    prato: ['Frazione', 'Farmaci', 'Farmaci e piccoli pacchi', 'Per chi vive lontano dai servizi: un pacco leggero viaggia insieme alle richieste vicine.', 'consegne.html', 'Scopri le consegne'],
    lago: ['Cantiere', 'Materiali', 'Materiali per i lavori in quota', 'Attrezzi, ricambi e materiali dove i mezzi non arrivano, su rotte già studiate.', 'per-aziende.html', 'Il servizio per aziende'],
    malga: ['Linea elettrica', 'Ispezione', 'Controlli su linee e impianti', 'Immagini e dati su linee, condotte e impianti, senza mandare ogni volta una squadra in quota.', 'per-aziende.html', 'Il servizio per aziende']
  };
  let missione = 'cresta';
  const LUOGHI = [
    { id: 'cresta', persone: 22, scorte: 2, vie: ['s1', 't3'] },
    { id: 'prato', persone: 18, scorte: 3, vie: ['s1'] },
    { id: 'malga', persone: 4, scorte: 3, vie: ['s1'] },
    { id: 'lago', persone: 14, scorte: 4, vie: ['s2'] }
  ];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia(MODO_MISSIONI ? '(max-width: 700px)' : 'all'); // nella pagina enti si usa sempre l'inquadratura stretta
  const stage = sim.querySelector('.valle-stage');
  const scelte = [...sim.querySelectorAll('[data-missione]')];
  const buttons = [...sim.querySelectorAll('[data-via]')];
  const out = sim.querySelector('.valle-esito');
  const idle = sim.querySelector('.valle-idle');
  const chiuse = new Set();
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
  const isolati = () => LUOGHI.filter(l => l.vie.some(v => chiuse.has(v))).sort((a, b) => a.scorte - b.scorte || b.persone - a.persone);
  const voli = l => Math.ceil(l.persone * KG_PERSONA / KG_VOLO);
  let pins = {}, roads = {}, flights;

  // Disegno: una geometria per lo schermo largo e una per il telefono
  const draw = () => {
    const g = GEO[small.matches ? 'm' : 'd'];
    stage.classList.toggle('valle-stretta', small.matches);
    stage.querySelectorAll('svg, .pin').forEach(e => e.remove());
    const svg = el('svg', { viewBox: `0 0 ${g.w} ${g.h}`, 'aria-hidden': 'true', focusable: 'false' });
    const d = p => 'M' + p.map(q => q.join(' ')).join('L');
    roads = {};
    for (const v of g.vie) {
      const box = el('g', { class: 'via' + (v.id === 't3' ? ' via-sentiero' : '') }, svg);
      el('path', { class: 'via-ombra', d: d([...v.a, ...v.b]) }, box);
      el('path', { class: 'via-ok', d: d(v.a) }, box);
      el('path', { class: 'via-oltre', d: d([v.a[v.a.length - 1], ...v.b]) }, box);
      const [x, y] = v.a[v.a.length - 1];
      const x0 = el('g', { class: 'frana', transform: `translate(${x} ${y})` }, box);
      el('circle', { r: g.r * 1.5 }, x0);
      const k = g.r * .55;
      el('path', { d: `M${-k} ${-k}L${k} ${k}M${k} ${-k}L${-k} ${k}` }, x0);
      const hit = el('path', { class: 'via-tocco', d: d([...v.a, ...v.b]) }, box);
      if (!MODO_MISSIONI) hit.addEventListener('click', () => toggle(v.id));
      else hit.remove();
      roads[v.id] = box;
    }
    flights = el('g', { class: 'voli' }, svg);
    stage.append(svg);
    pins = {};
    for (const l of LUOGHI) {
      const [x, y] = g.luoghi[l.id];
      const p = document.createElement('p');
      p.className = 'pin pin-' + l.id;
      p.style.left = (x / g.w * 100) + '%';
      p.style.top = (y / g.h * 100) + '%';
      p.innerHTML = `<b>${MODO_MISSIONI ? MISSIONI[l.id][0] : t.luoghi[l.id]}</b><span></span>`;
      stage.append(p);
      pins[l.id] = p;
    }
    paint();
  };

  const rotta = (g, id) => {
    const [bx, by] = g.base, [x, y] = g.luoghi[id];
    return `M${bx} ${by}Q${(bx + x) / 2} ${Math.min(by, y) - g.h * .1} ${x} ${y}`;
  };
  const vola = (g, id, i) => {
    const d = rotta(g, id);
    el('path', { class: 'rotta', d, pathLength: 1, style: `--n:${i}` }, flights);
    if (calm) return;
    const c = el('circle', { class: 'drone', r: g.r * .75, style: `--n:${i}` }, flights);
    el('animateMotion', { path: d, dur: `${5 + i}s`, repeatCount: 'indefinite', calcMode: 'spline', keyTimes: '0;1', keySplines: '.4 0 .6 1' }, c);
  };

  // Homepage: tutte le rotte sono pronte, quella scelta e' in volo
  const paintMissioni = () => {
    const g = GEO[small.matches ? 'm' : 'd'];
    flights.replaceChildren();
    for (const l of LUOGHI) {
      if (l.id !== missione) el('path', { class: 'rotta quieta', d: rotta(g, l.id) }, flights);
      pins[l.id].classList.toggle('solo-volo', l.id === missione);
      pins[l.id].lastChild.textContent = MISSIONI[l.id][1];
    }
    vola(g, missione, 0);
    el('circle', { class: 'base', cx: g.base[0], cy: g.base[1], r: g.r }, flights);
    scelte.forEach(b => b.setAttribute('aria-pressed', b.dataset.missione === missione));
    const m = MISSIONI[missione];
    sim.querySelector('.valle-missione').innerHTML = `<p><b>${m[2]}</b>${m[3]}</p><a class="textlink" href="${m[4]}">${m[5]}</a>`;
  };

  const paint = () => {
    if (MODO_MISSIONI) return paintMissioni();
    const g = GEO[small.matches ? 'm' : 'd'];
    const l = isolati();
    for (const id in roads) roads[id].setAttribute('class', roads[id].getAttribute('class').replace(/ (chiusa|persa)/g, '') + (chiuse.has(id) ? ' chiusa' : id === 't3' && chiuse.has('s1') ? ' persa' : ''));
    buttons.forEach(b => b.setAttribute('aria-pressed', chiuse.has(b.dataset.via)));
    LUOGHI.forEach(p => {
      const i = l.indexOf(p);
      pins[p.id].classList.toggle('solo-volo', i > -1);
      pins[p.id].style.setProperty('--n', Math.max(0, i));
      pins[p.id].lastChild.textContent = i > -1 ? t.air(p.scorte) : t.ok;
    });
    flights.replaceChildren();
    const [bx, by] = g.base;
    l.forEach((p, i) => vola(g, p.id, i));
    if (l.length) el('circle', { class: 'base', cx: bx, cy: by, r: g.r }, flights);
    sim.classList.toggle('attiva', l.length > 0);
    idle.hidden = l.length > 0;
    out.hidden = !l.length;
    if (!l.length) return;
    const n = l.reduce((s, p) => s + p.persone, 0), f = l.reduce((s, p) => s + voli(p), 0);
    out.querySelector('.valle-dati').innerHTML =
      `<p class="valle-grande"><b>${n}</b> ${t.persone}</p>` +
      `<ul><li><b>${l[0].scorte}</b> ${t.giorni[l[0].id]}</li><li><b>${f}</b> ${t.voli(f)}</li></ul>` +
      `<p class="valle-ordine"><span>${t.prima}</span> ${l.map(p => `${t.luoghi[p.id]} ${p.persone}`).join(', ')}</p>`;
  };
  const toggle = id => { chiuse.has(id) ? chiuse.delete(id) : chiuse.add(id); paint(); };
  buttons.forEach(b => b.addEventListener('click', () => toggle(b.dataset.via)));
  scelte.forEach(b => b.addEventListener('click', () => { missione = b.dataset.missione; paint(); }));
  small.addEventListener('change', draw);
  draw();
})();
