const $ = s => document.querySelector(s), made = {};
Chart.defaults.font.family = 'Atkinson,system-ui,sans-serif';
Chart.defaults.color = '#1f2937';
Chart.defaults.borderColor = '#e6efe9';
Chart.defaults.font.size = 12;
Chart.register({ id: 'eb', afterDatasetsDraw(c) { c.data.datasets.forEach((d, i) => { if (!d.err)
        return; const m = c.getDatasetMeta(i), h = c.options.indexAxis === 'y', x = c.ctx, sc = c.scales[h ? 'x' : 'y']; x.save(); x.strokeStyle = '#14231b'; x.lineWidth = 1.6; m.data.forEach((b, j) => { const v = d.data[j], e = d.err[j], p1 = sc.getPixelForValue(v - e), p2 = sc.getPixelForValue(v + e), q = h ? b.y : b.x; x.beginPath(); if (h) {
        x.moveTo(p1, q);
        x.lineTo(p2, q);
        x.moveTo(p1, q - 4);
        x.lineTo(p1, q + 4);
        x.moveTo(p2, q - 4);
        x.lineTo(p2, q + 4);
    }
    else {
        x.moveTo(q, p1);
        x.lineTo(q, p2);
        x.moveTo(q - 4, p1);
        x.lineTo(q + 4, p1);
        x.moveTo(q - 4, p2);
        x.lineTo(q + 4, p2);
    } x.stroke(); }); x.restore(); }); } });
const OPT = (x, y) => ({ responsive: true, maintainAspectRatio: false, scales: { x: { title: { display: !!x, text: x } }, y: { title: { display: !!y, text: y } } } });
function mk(id) { if (made[id] || !CH[id])
    return; made[id] = new Chart($('#' + id), CH[id]); }
const avg = a => a.reduce((s, e) => s + e, 0) / a.length, CL = [[220, 240, 226], [20, 83, 45]];
let anim = 0, first = 1;
function hero() {
    const cv = $('#hg'), W = Math.max(240, Math.min(cv.parentNode.clientWidth - 4, 420)), dpr = devicePixelRatio || 1, x = cv.getContext('2d'), c = W / 30, V = H[$('#hm').value], srt = $('#hs').checked;
    cv.width = cv.height = W * dpr;
    cv.style.width = cv.style.height = W + 'px';
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    let ord = [...Array(30).keys()];
    if (srt)
        ord.sort((a, b) => avg(V[a]) - avg(V[b]));
    const all = V.flat(), lo = Math.min(...all), hi = Math.max(...all);
    $('#lo').textContent = lo.toFixed(0);
    $('#hi').textContent = hi.toFixed(0);
    const Gd = ord.map(j => V[j].slice().sort((a, b) => b - a)), col = v => { const t = (v - lo) / (hi - lo || 1); return 'rgb(' + CL[0].map((a, i) => Math.round(a + (CL[1][i] - a) * t)).join(',') + ')'; };
    cv._g = Gd;
    cv._o = ord;
    cv._c = c;
    const draw = k => { x.clearRect(0, 0, W, W); for (let i = 0; i < Math.min(k, 30); i++)
        for (let r = 0; r < 30; r++) {
            x.fillStyle = col(Gd[i][r]);
            x.beginPath();
            x.arc(i * c + c / 2, r * c + c / 2, c * .38, 0, 7);
            x.fill();
        } };
    cancelAnimationFrame(anim);
    if (!first || matchMedia('(prefers-reduced-motion:reduce)').matches) {
        draw(30);
        first = 0;
        return;
    }
    first = 0;
    let k = 0;
    const st = () => { k += .7; draw(Math.ceil(k)); if (k < 30)
        anim = requestAnimationFrame(st); };
    st();
}
$('#hg').addEventListener('mousemove', e => { const cv = e.target, r = cv.getBoundingClientRect(), c = cv._c, i = Math.floor((e.clientX - r.left) / c), j = Math.floor((e.clientY - r.top) / c); if (cv._g && cv._g[i] && cv._g[i][j] != null)
    $('#tip').textContent = 'School ' + H.n[cv._o[i]] + ' · student #' + (j + 1) + ' of 30 (sorted by score) · ' + cv._g[i][j].toFixed(1); });
let cs, cm;
function sc() {
    const v = $('#sx').value, x = RAW[v], y = RAW.m, n = x.length, mx = avg(x), my = avg(y);
    let a1 = 0, a2 = 0, a3 = 0;
    for (let i = 0; i < n; i++) {
        a1 += (x[i] - mx) * (y[i] - my);
        a2 += (x[i] - mx) ** 2;
        a3 += (y[i] - my) ** 2;
    }
    const b = a1 / a2, a = my - b * mx, lo = Math.min(...x), hi = Math.max(...x), r = a1 / Math.sqrt(a2 * a3);
    const D = [{ label: 'Students', data: x.map((e, i) => ({ x: e, y: y[i] })), backgroundColor: 'rgba(22,163,74,.35)', pointRadius: 3 }, { type: 'line', label: 'Regression: b=' + b.toFixed(3) + ', r=' + r.toFixed(2), data: [{ x: lo, y: a + b * lo }, { x: hi, y: a + b * hi }], borderColor: '#e0a100', borderWidth: 3, pointRadius: 0 }];
    if (cs) {
        cs.data.datasets = D;
        cs.options.scales.x.title.text = v;
        cs.update();
    }
    else
        cs = new Chart($('#cs'), { type: 'scatter', data: { datasets: D }, options: OPT(v, 'math_score') });
}
function sim() {
    document.querySelectorAll('input[type=range]').forEach(e => { const s = $('#v_' + e.id); if (s)
        s.textContent = e.value; });
    const g = i => +$('#' + i).value, P = SIM.p, M = SIM.ms, z = (v, m) => (v - m[0]) / m[1];
    const T = [['ses', P.ses_z * z(g('r_ses'), M.ses)], ['prior_score', P.prior_score_z * z(g('r_pr'), M.prior)], ['study_hours', P.study_hours_z * z(g('r_st'), M.study)], ['facility', P.facility_z * z(g('r_fa'), M.fac)], ['teacher_exp', P.teacher_exp_z * z(g('r_te'), M.te)]];
    const gm = $('#r_g').value === '1';
    $('#yp').textContent = (P.Intercept + T.reduce((a, b) => a + b[1], 0) + P.gender_male * (gm ? 1 : 0)).toFixed(1);
    T.push(['gender (male)', P.gender_male * ((gm ? 1 : 0) - .5)]);
    const D = { labels: T.map(t => t[0]), datasets: [{ label: 'Contribution', data: T.map(t => +t[1].toFixed(2)), backgroundColor: T.map(t => t[1] >= 0 ? '#16a34a' : '#dc2626') }] };
    if (cm) {
        cm.data = D;
        cm.update();
    }
    else
        cm = new Chart($('#cm'), { type: 'bar', data: D, options: { ...OPT('Points vs average', ''), indexAxis: 'y', plugins: { legend: { display: false } } } });
}
function show(t) {
    document.querySelectorAll('.tab').forEach(e => e.classList.toggle('on', e.id === 't_' + t));
    document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    document.querySelectorAll('#t_' + t + ' canvas').forEach(c => mk(c.id));
    if (t === 'ber')
        hero();
    if (t === 'eda')
        sc();
    if (t === 'sim')
        sim();
    window.scrollTo(0, 0);
}
let resizeFrame = 0;
addEventListener('resize', () => {
    if (resizeFrame || !$('#t_ber').classList.contains('on'))
        return;
    resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (!$('#t_ber').classList.contains('on'))
            return;
        const canvas = $('#hg');
        const size = Math.max(240, Math.min(canvas.parentNode.clientWidth - 4, 420));
        if (canvas.width !== Math.floor(size * (devicePixelRatio || 1)) ||
            canvas.style.width !== size + 'px')
            hero();
    });
});
show('bg');
