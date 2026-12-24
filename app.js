// Điều hướng, tiến độ, bài kiểm tra.
{
const { esc, ic } = V, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], main = $('#noi-dung');
const DAY = 864e5, now = () => Date.now();
const day0 = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const fmt = t => { const d = new Date(t); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };
const vn = x => String(Math.round(x * 100) / 100).replace('.', ',');

/* ---------- Tiến độ ---------- */
// read, ex, wrong: { khóa: ±thời điểm } — dương là có, âm là đã bỏ; khi gộp hai máy lấy mốc mới hơn
const KEY = 'et2100-v1';
const fresh = () => ({ v: 1, start: now(), exam: { d: '2027-01-08', t: 0 }, read: {}, ex: {}, wrong: {}, best: {}, exams: [], stat: {} });
let S = fresh(), D = {}, remote = null;
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; D = JSON.parse(localStorage.getItem(KEY + '-nhap') || '{}'); } catch { /* không có bộ nhớ trình duyệt */ }
const on = (m, k) => (S[m][k] || 0) > 0, set = (m, k, v) => { S[m][k] = v ? now() : -now(); save(); };
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* bỏ qua */ } };
const draft = () => { try { localStorage.setItem(KEY + '-nhap', JSON.stringify(D)); } catch { /* bỏ qua */ } };
let timer = null, busy = false, again = false;
const push = async () => { if (!remote) return; if (busy) { again = true; return; } busy = true; try { await remote.set(JSON.parse(JSON.stringify(S))); say('Tiến độ đã lưu vào tài khoản, mở máy khác vẫn thấy.'); } catch { say('Chưa lưu được vào tài khoản. Tiến độ vẫn nằm trên trình duyệt này.'); } busy = false; if (again) { again = false; push(); } };
const save = () => { local(); clearTimeout(timer); timer = setTimeout(push, 700); };
const say = m => { $('#sync').textContent = m; };
const merge = (a, b) => {
  const o = { ...a, start: Math.min(a.start, b.start || a.start), exam: (b.exam?.t || 0) > a.exam.t ? b.exam : a.exam };
  for (const m of ['read', 'ex', 'wrong']) { o[m] = { ...a[m] }; for (const k in b[m] || {}) if (Math.abs(b[m][k]) > Math.abs(o[m][k] || 0)) o[m][k] = b[m][k]; }
  o.best = { ...a.best }; for (const k in b.best || {}) if (!o.best[k] || b.best[k].s > o.best[k].s) o.best[k] = b.best[k];
  o.stat = { ...a.stat }; for (const k in b.stat || {}) if (!o.stat[k] || b.stat[k][1] > o.stat[k][1]) o.stat[k] = b.stat[k];
  o.exams = [...new Map([...(b.exams || []), ...a.exams].map(e => [e.t, e])).values()].sort((x, y) => x.t - y.t).slice(-50); return o;
};
(async () => {
  try {
    if (!globalThis.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc(`data/users/${id}/progress`), s = await ref.get(); if (s.metadata?.fromCache) return;
    if (s.exists) S = merge(S, s.data()); remote = ref; local(); push();
    if (!$('[data-busy]', main)) route(false);
  } catch { say('Không kết nối được nơi lưu trên tài khoản. Tiến độ vẫn nằm trên trình duyệt này.'); }
})();

const chap = id => CH.find(c => c.id === +id);
const pct = c => { const r = c.s.filter((_, i) => on('read', `${c.id}.${i}`)).length / c.s.length, e = c.ex.filter((_, i) => on('ex', `${c.id}.${i}`)).length / c.ex.length, b = S.best[c.id] ? S.best[c.id].s / S.best[c.id].n : 0; return Math.round(r * 50 + e * 20 + b * 30); };
const daysLeft = () => { const [y, m, d] = S.exam.d.split('-').map(Number); return Math.round((new Date(y, m - 1, d) - day0(now())) / DAY); };

/* ---------- Câu hỏi ---------- */
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const get = id => { const p = id.split(':'); if (p[0] === 'g') return GEN[p[1]]?.f(+p[2]); if (p[0] === 't') return DE.TL[p[1]]?.f(+p[2]); const [c, i] = id.slice(1).split('.'), q = chap(c)?.q[i]; return q && { id, ch: +c, ...q }; };
const order = (id, salt) => { const r = A.rng(hash(id + salt)), a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seed = () => Math.floor(Math.random() * 1e9), sample = (a, n) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
// uu: ưu tiên dạng có trong đề cũ, vẫn chừa một câu cho dạng khác
const draw = (c, nFix, nGen, uu) => { const g = Object.values(GEN).filter(x => x.ch === c.id); let t = uu ? [...sample(g.filter(x => x.de), nGen - 1), ...sample(g.filter(x => !x.de), 1)] : []; while (t.length < nGen) t = t.concat(sample(g, nGen - t.length)); return [...sample(c.q.map((_, i) => `c${c.id}.${i}`), nFix), ...t.map(x => `g:${x.id}:${seed()}`)]; };
const labLink = l => `<button type="button" data-golab="${l[0]}" data-in="${esc(l[1])}">Xem chạy từng bước</button>`;
const body = q => (q.c ? V.code(q.c, false) : '') + (q.m ? V.matrix(q.m) : '') + (q.g ? `<div class="tw">${V.graph(A.parseG(q.g))}</div>` : '');
const explain = q => `<div class="exp"><p>${ic(q.e)}</p>${q.lab ? `<p>${labLink(q.lab)}</p>` : ''}</div>`;
// khối trắc nghiệm; done: đã chấm
const qHtml = (q, n, salt, val, done) => `<fieldset ${done ? 'disabled' : ''}><legend>${n ? `Câu ${n}. ` : ''}${ic(q.q)}</legend>${body(q)}${order(q.id, salt).map(k => { const c = done ? (k === 0 ? 'good' : k === val ? 'bad' : '') : ''; return `<label class="opt ${c}"><input type="radio" name="${esc(q.id)}" id="${esc(q.id)}-${k}" value="${k}" ${val === k ? 'checked' : ''}><span>${esc(q.o[k])}</span>${done && k === 0 ? '<em>Đúng</em>' : done && k === val ? '<em>Bạn chọn</em>' : ''}</label>`; }).join('')}</fieldset>${done ? (val === undefined ? '<p class="r-no"><b>Bạn bỏ trống câu này.</b></p>' : '') + explain(q) : ''}`;
const mark = (id, ok) => { if (ok) { if (on('wrong', id)) S.wrong[id] = -now(); } else S.wrong[id] = now(); const t = id.startsWith('g:') && id.split(':')[1]; if (t) { const s = S.stat[t] || [0, 0]; S.stat[t] = [s[0] + (ok ? 1 : 0), s[1] + 1]; } };

// tự luận đọc code: v là các ô đã điền, ô cuối là output; nửa điểm cho bảng, nửa điểm cho output
const norm = s => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/[^a-z0-9+*/%^-]+/g, ' ').trim();
const tlOk = (v, a) => { const n = norm((v || '').replace(/->/g, ' ')), m = norm(a); return m.includes(' ') ? n === m : n.replace(/ /g, '') === m; };
const tlCells = q => [...q.rows.flatMap(x => x[1]), q.out].map(String);
const tlScore = (q, v = []) => { const A = tlCells(q), k = A.length - 1; return A.slice(0, k).filter((a, j) => tlOk(v[j], a)).length / k / 2 + (tlOk(v[k], q.out) ? .5 : 0); };
const tlHtml = (q, n, v = [], done) => { let j = 0; const cell = (name, a) => { const i = j++, ok = tlOk(v[i], a); return `<label class="${/^[ikx]$/.test(name) ? 's' : ''} ${done ? (ok ? 'good' : 'bad') : ''}">${name}<input data-j="${i}" id="${q.id}-${i}" value="${esc(v[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">${done && !ok ? `<em>${esc(a)}</em>` : ''}</label>`; };
  return `<fieldset ${done ? 'disabled' : ''}><legend>${n}${q.q}</legend>${V.code(q.c, false)}<p class="mut">Các giá trị cách nhau bằng dấu phẩy hoặc dấu cách. Bảng tính nửa điểm, output nửa điểm.</p><div class="tl">${q.rows.map(([l, a]) => `<div class="tlr"><b>${l}</b>${a.map((x, c) => cell(q.cols[c], x)).join('')}</div>`).join('')}<div class="tlr ra"><b>Kết quả</b>${cell('output', q.out)}</div></div></fieldset>${done ? `<p><b>Được ${vn(tlScore(q, v))}/1 điểm.</b></p>${explain(q)}` : ''}`; };

// Bài kiểm tra dạng danh sách (kiểm tra chương, làm lại câu sai)
const quiz = (el, key, make, opt) => {
  const start = () => { D[key] = { ids: make(), salt: String(seed()), a: {}, done: false }; draft(); show(); };
  const show = () => {
    const s = D[key]; if (!s) { el.innerHTML = opt.intro + `<button class="pri" id="bat-dau">${opt.btn}</button>`; $('#bat-dau', el).onclick = start; return; }
    const qs = s.ids.map(get).filter(Boolean), ok = qs.filter(q => s.a[q.id] === 0).length;
    el.innerHTML = (s.done ? `<div class="kq"><div class="score">${ok}/${qs.length}</div><div><p>${opt.verdict(ok, qs.length)}</p><button class="pri" id="lam-lai">${opt.again}</button></div></div>` : '') + qs.map((q, i) => `<div class="q">${qHtml(q, i + 1, s.salt, s.a[q.id], s.done)}</div>`).join('') + (s.done ? '' : `<div class="row" data-busy><button class="pri" id="nop">Nộp bài</button><span id="dem" role="status"></span></div>`);
    if (s.done) { $('#lam-lai', el).onclick = () => { delete D[key]; draft(); if (opt.reset) opt.reset(); else { start(); } window.scrollTo(0, 0); }; return; }
    const cnt = () => { $('#dem', el).textContent = `Đã trả lời ${Object.keys(s.a).length}/${qs.length} câu`; }; cnt(); let ask = false;
    el.onchange = e => { if (e.target.type === 'radio' && !s.done) { s.a[e.target.name] = +e.target.value; draft(); cnt(); ask = false; } };
    $('#nop', el).onclick = () => { const miss = qs.length - Object.keys(s.a).length; if (miss && !ask) { ask = true; $('#dem', el).textContent = `Còn ${miss} câu trống. Bấm Nộp bài lần nữa để nộp luôn.`; return; } s.done = true; draft(); qs.forEach(q => mark(q.id, s.a[q.id] === 0)); opt.finish?.(qs.filter(q => s.a[q.id] === 0).length, qs.length); save(); show(); window.scrollTo(0, 0); };
  };
  show();
};

/* ---------- Trang chủ ---------- */
// số ngày cho từng chương, nghiêng theo tỉ trọng điểm trong hai đề cũ (8 là thi thử)
const W = { 1: 1, 2: 3, 3: 2, 4: 2, 5: 4, 6: 1, 7: 2, 8: 2 }, WT = Object.values(W).reduce((a, b) => a + b);
const diemCh = id => Math.round(TT.ch[id]), nhan = m => `<span class="uu uu${m.muc}">${TT.ten[m.muc]}</span>`;
const home = () => {
  const nx = CH.find(c => pct(c) < 70) || null, left = daysLeft(), P = { 4: [330, 52], 2: [170, 172], 6: [490, 172], 1: [90, 292], 3: [250, 292], 5: [410, 292], 7: [570, 292] }, sh = { 1: 'Độ phức tạp', 2: 'Mảng, danh sách', 3: 'Đệ quy', 4: 'Cây', 5: 'Sắp xếp', 6: 'Tìm kiếm, băm', 7: 'Đồ thị' };
  const nsec = nx && Math.max(0, nx.s.findIndex((_, i) => !on('read', `${nx.id}.${i}`)));
  const node = c => { const [x, y] = P[c.id], p = pct(c); return `<a href="#chuong-${c.id}" class="${nx && c.id === nx.id ? 'next' : ''}" aria-label="Chương ${c.id}: ${c.t}, hoàn thành ${p}%"><circle class="box" cx="${x}" cy="${y}" r="38"/>${p ? `<circle class="ring" cx="${x}" cy="${y}" r="44" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 ${x} ${y})"/>` : ''}<text class="n" text-anchor="middle" x="${x}" y="${y + 10}">${c.id}</text><text class="t" ${c.id === 4 ? `x="${x + 56}" y="${y - 14}"` : c.id === 2 ? `text-anchor="middle" x="${x - 22}" y="${y - 54}"` : c.id === 6 ? `text-anchor="middle" x="${x + 22}" y="${y - 54}"` : `text-anchor="middle" x="${x}" y="${y + 66}"`}>${sh[c.id]}</text></a>`; };
  const ed = [[4, 2], [4, 6], [2, 1], [2, 3], [6, 5], [6, 7]].map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('');
  // lịch: chia số ngày từ lúc bắt đầu tới ngày thi theo khối lượng từng chương
  const [y, m, d] = S.exam.d.split('-').map(Number), s0 = day0(S.start), T = Math.round((new Date(y, m - 1, d) - s0) / DAY), today = Math.round((day0(now()) - s0) / DAY), rows = []; let acc = 0;
  if (T >= 1) [...CH.map(c => ({ id: c.id, t: `Chương ${c.id}. ${c.t}`, h: `#chuong-${c.id}`, p: pct(c) })), { id: 8, t: 'Thi thử và sửa câu sai', h: '#thi-thu', p: Math.min(100, S.exams.length * 34) }].forEach(r => { const a = Math.floor(acc / WT * T); acc += W[r.id]; const b = Math.max(a, Math.ceil(acc / WT * T) - 1); rows.push({ ...r, a, b }); });
  const at = k => fmt(new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + k)), nw = wrongs().length;
  const list = rows.length ? rows : [...CH.map(c => ({ id: c.id, t: `Chương ${c.id}. ${c.t}`, h: `#chuong-${c.id}`, p: pct(c) }))];
  const row = r => { const c = chap(r.id), cur = rows.length && today >= r.a && today <= r.b; return `<a href="${r.h}" class="${cur ? 'now' : ''}"><span class="no" aria-hidden="true">${c ? r.id : '<svg viewBox="0 0 24 24"><path d="M5 21V4h13l-3 4.5 3 4.5H5"/></svg>'}</span><span><b>${c ? `<span class="skip">Chương ${r.id}. </span>${c.t}` : r.t}</b>${c ? `<span class="ty">Khoảng ${diemCh(c.id)}% điểm trong hai đề cũ</span>` : ''}<small>${c ? c.d : 'Làm vài đề theo mẫu cuối kỳ rồi chữa hết sổ câu sai.'}</small></span><span class="d">${rows.length ? (cur ? (today === r.b ? 'Hôm nay' : 'Hôm nay, tới ' + at(r.b)) : r.a === r.b ? at(r.a) : at(r.a) + ' – ' + at(r.b)) : ''}</span><span class="pc"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="a" cx="26" cy="26" r="22"/>${r.p ? `<circle class="b" cx="26" cy="26" r="22" pathLength="100" stroke-dasharray="${r.p} 100"/>` : ''}</svg>${r.p}%</span></a>`; };
  main.innerHTML = `<div class="band con hero-b"><div class="in hero"><div><h1>Cấu trúc dữ liệu và giải thuật, học từ đầu đến lúc thi</h1><p class="lead">Bảy chương xếp thành một cây tìm kiếm. Duyệt giữa cây này, từ 1 đến 7, chính là thứ tự học.</p><div class="row">${nx ? `<a class="btn pri" href="#chuong-${nx.id}-muc-${nsec + 1}">${pct(nx) || nx.id > 1 ? 'Học tiếp' : 'Bắt đầu'} chương ${nx.id}</a>` : '<a class="btn pri" href="#thi-thu">Làm đề thi thử</a>'}<a class="btn" href="#trong-tam">Xem trọng tâm ôn thi</a></div><p class="days">${left > 0 ? `Còn <b>${left} ngày</b> tới kỳ thi ${fmt(new Date(y, m - 1, d))}.` : left === 0 ? '<b>Hôm nay thi.</b> Chúc bạn làm bài tốt.' : 'Kỳ thi đã qua. Đổi ngày thi bên dưới để lập lịch mới.'}</p></div><svg id="map" viewBox="40 0 580 372" role="group" aria-label="Bản đồ bảy chương">${ed}${CH.map(node).join('')}</svg></div></div>
<div class="band"><div class="in"><div class="lt"><div><h2>Lộ trình</h2><p class="mut">Mỗi chương: đọc lý thuyết, làm bài tập ra giấy, rồi kiểm tra 10 câu. Đúng từ 7 câu thì sang chương sau. Chương ra thi nhiều được xếp nhiều ngày hơn.</p></div><label for="ngay-thi">Ngày thi<input type="date" id="ngay-thi" value="${S.exam.d}"></label></div>
<div class="plan">${list.map(row).join('')}</div>
<div class="duo"><div class="c1"><h2>Thi thử như thật</h2><p>Đề ra theo mẫu cuối kỳ 20251 và 20231, 75 phút, số liệu mỗi lần một khác, nộp xong có giải thích từng câu.</p><a class="btn" href="#thi-thu">Tới phòng thi thử</a></div><div class="c2"><h2>Sổ câu sai</h2><p>${nw ? `Đang có ${nw} câu cần làm lại.` : 'Chưa có câu nào. Câu làm sai sẽ tự vào đây.'}</p><a class="btn" href="#cau-sai">Mở sổ</a></div></div></div></div>`;
  $('#ngay-thi').onchange = e => { if (/^\d{4}-\d\d-\d\d$/.test(e.target.value)) { S.exam = { d: e.target.value, t: now() }; save(); home(); $('#ngay-thi').focus(); } };
};
const wrongs = () => Object.entries(S.wrong).filter(([k, v]) => v > 0 && get(k)).sort((a, b) => b[1] - a[1]).map(([k]) => k);

/* ---------- Trọng tâm ôn thi ---------- */
const trongTam = () => {
  const M = Object.entries(TT.muc).map(([k, x]) => ({ k, ...x })), mx = Math.max(...Object.values(TT.ch)), doc = m => on('read', `${m.ch}.${m.i}`);
  const dong = m => `<a href="#chuong-${m.ch}-muc-${m.i + 1}"><span class="tick ${doc(m) ? 'on' : ''}"></span><span>${m.t}${doc(m) ? '<span class="skip"> (đã hiểu)</span>' : ''}</span></a>`;
  const nhom = (l, h, p) => { const L = M.filter(m => m.muc === l).sort((a, b) => b.cau - a.cau || a.ch - b.ch || a.i - b.i); return `<h2>${h}</h2><p class="mut">${p} Đã hiểu ${L.filter(doc).length}/${L.length} mục.</p>` + (l === 1 ? `<div class="luot">${L.map(dong).join('')}</div>` : `<div class="tt">${L.map(m => `<div>${dong(m)}<b>${m.cau} câu</b><p>Chương ${m.ch}${m.dang.length ? '. Luyện: ' + m.dang.map(d => `<a href="#luyen-${d}">${(GEN[d] || DE.TL[d]).t}</a>`).join(', ') : ''}</p></div>`).join('')}</div>`); };
  main.innerHTML = `<div class="band con"><div class="in"><h1>Trọng tâm ôn thi</h1><p class="lead">Đếm từ 45 câu của đề cuối kỳ 20251 và 20231: phần nào ra nhiều thì ôn trước.</p></div></div><div class="band"><div class="in hep trong"><h2>Điểm nằm ở chương nào</h2><div class="bars" style="margin:18px 0">${[...CH].sort((a, b) => TT.ch[b.id] - TT.ch[a.id]).map(c => `<div><a href="#chuong-${c.id}">${c.id}. ${c.t}</a><span class="track"><i style="width:${TT.ch[c.id] / mx * 100}%"></i></span><b>${diemCh(c.id)}%</b></div>`).join('')}</div><p class="mut">Tính trung bình phần điểm của hai đề. Trong 45 câu có ${TT.code} câu phải đọc code, nên hiểu cách chạy tay rồi hãy mở phần code để tập đọc.</p>
${nhom(3, 'Ôn kỹ', 'Dùng tới trong từ hai câu trở lên. Làm được bằng tay, không nhìn tài liệu.')}${nhom(2, 'Nên nắm', 'Dùng tới trong một câu. Hiểu ý và làm trọn một ví dụ.')}${nhom(1, 'Đọc lướt', 'Chưa gặp trong hai đề. Đọc ý chính và câu bẫy, để dành thời gian cho hai nhóm trên.')}<p style="margin-top:28px">Mới có hai đề nên đây là ưu tiên, chưa phải giới hạn đề thi. Phần đọc lướt vẫn có thể ra. Một câu có thể dùng tới nhiều mục, vì vậy cộng số câu các mục lại sẽ lớn hơn 45.</p><div class="row"><a class="btn pri" href="#thi-thu">Thi thử theo mẫu đề</a><a class="btn" href="#de-cu">Xem lời giải đề cũ</a></div></div></div>`;
};

/* ---------- Chương ---------- */
const chapter = (id, tab, sec) => {
  const c = chap(id), T = [['', 'Lý thuyết'], ['-bai-tap', 'Bài tập'], ['-kiem-tra', 'Kiểm tra']], h = `#chuong-${id}`;
  main.innerHTML = `<div class="band con ch"><div class="in"><a class="back" href="#trang-chu">Về lộ trình</a><div class="ch-h"><span class="big" aria-hidden="true">${id}</span><div><h1><span class="skip">Chương ${id}. </span>${c.t}</h1><p class="lead">${c.d}</p><p class="ty">Khoảng ${diemCh(id)}% điểm trong hai đề cũ. <a href="#trong-tam">Xem trọng tâm</a></p></div></div><div class="tabs">${T.map(([k, n]) => `<a href="${h}${k}" ${k === tab ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div></div></div><div class="band"><div class="in" id="than"></div></div>`;
  const el = $('#than');
  if (tab === '') {
    const tk = i => `<span class="tick ${on('read', `${id}.${i}`) ? 'on' : ''}" data-t="${i}"></span>`;
    el.className = 'in chap';
    el.innerHTML = `<details class="toc" ${innerWidth > 900 ? 'open' : ''}><summary id="dh"></summary><nav aria-label="Mục lục chương"><ol>${c.s.map((s, i) => `<li><a href="${h}-muc-${i + 1}">${tk(i)}<span>${s.t}${TT.muc[`${id}.${i + 1}`].muc === 3 ? '<small>Ôn kỹ</small>' : ''}</span></a></li>`).join('')}</ol></nav></details><div><button type="button" id="mo-het" aria-pressed="false">Mở hết code và phần chi tiết</button>${c.s.map((s, i) => { const src = s.src || c.src, m = TT.muc[`${id}.${i + 1}`]; return `<section class="sec" id="s${i + 1}"><div class="nh">${nhan(m)}<span class="mut">${m.cau ? `Dùng tới trong ${m.cau} câu của hai đề cũ` : 'Chưa gặp trong hai đề cũ'}</span>${src === 'web' ? '<span class="tag">Nguồn ngoài slide</span>' : ''}</div><h2>${s.t}</h2>${V.muc(s)}<button type="button" data-read="${i}" aria-pressed="${on('read', `${id}.${i}`)}">${on('read', `${id}.${i}`) ? 'Đã hiểu mục này' : 'Đánh dấu đã hiểu'}</button></section>`; }).join('')}<div class="row"><a class="btn pri" href="${h}-bai-tap">Sang bài tập chương ${id}</a></div></div>`;
    $$('[data-read]', el).forEach(b => { const f = () => { const v = on('read', `${id}.${b.dataset.read}`); b.classList.toggle('pri', v); b.textContent = v ? 'Đã hiểu mục này' : 'Đánh dấu đã hiểu'; b.setAttribute('aria-pressed', v); $(`[data-t="${b.dataset.read}"]`, el).classList.toggle('on', v); $('#dh').textContent = `Đã hiểu ${c.s.filter((_, i) => on('read', `${id}.${i}`)).length}/${c.s.length} mục`; }; f(); b.onclick = () => { set('read', `${id}.${b.dataset.read}`, !on('read', `${id}.${b.dataset.read}`)); f(); }; });
    $$('[data-lab]', el).forEach(d => V.player(d, d.dataset.lab, d.dataset.in));
    $('#mo-het').onclick = e => { const v = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', v); e.target.textContent = v ? 'Thu gọn lại' : 'Mở hết code và phần chi tiết'; $$('.them', el).forEach(d => { d.open = v; }); };
    if (sec) { const go = () => $('#s' + sec)?.scrollIntoView(); go(); document.fonts?.ready.then(go); }
  } else if (tab === '-bai-tap') {
    el.className = 'in hep'; el.innerHTML = c.ex.map((e, i) => `<article class="ex"><h3>Bài ${id}.${i + 1}. ${e.t}</h3><span class="lv lv${e.lv}">${['', 'Dễ', 'Vừa', 'Khó'][e.lv]}</span><p>${ic(e.q)}</p>${e.code ? V.code(e.code) : ''}<details><summary>Lời giải từng bước</summary><div><ol>${e.s.map(x => `<li>${ic(x)}</li>`).join('')}</ol>${e.sol ? V.code(e.sol) + `<p class="mut" style="margin-bottom:4px">Kết quả khi chạy:</p><div class="code"><pre>${esc(e.out)}</pre></div>` : ''}${e.lab ? labLink(e.lab) : ''}</div></details><button type="button" data-ex="${i}"></button></article>`).join('') + `<div class="row"><a class="btn pri" href="${h}-kiem-tra">Làm bài kiểm tra chương ${id}</a><a class="btn" href="#luyen">Luyện thêm câu cùng dạng</a></div>`;
    $$('[data-ex]', el).forEach(b => { const k = `${id}.${b.dataset.ex}`, f = () => { const v = on('ex', k); b.classList.toggle('pri', v); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Đã làm được' : 'Đánh dấu đã làm được'; }; f(); b.onclick = () => { set('ex', k, !on('ex', k)); f(); }; });
  } else {
    const b = S.best[id]; el.className = 'in hep';
    quiz(el, 'k' + id, () => draw(c, 6, 4, true), { btn: 'Bắt đầu làm bài', again: 'Làm đề khác', intro: `<h2>Kiểm tra chương ${id}</h2><p style="margin-top:12px">10 câu: 6 câu lý thuyết lấy ngẫu nhiên và 4 câu chạy tay với số liệu mới. Không giới hạn thời gian, nộp xong có giải thích từng câu.</p>${b ? `<p>Kết quả tốt nhất: <b>${b.s}/${b.n}</b>.</p>` : ''}`, verdict: (ok, n) => ok / n >= .7 ? `Đạt. ${+id < 7 ? `<a href="#chuong-${+id + 1}">Sang chương ${+id + 1}</a>.` : '<a href="#thi-thu">Tới phòng thi thử</a>.'}` : 'Chưa đạt 7/10. Xem lại giải thích bên dưới rồi thử đề khác.', finish: (s, n) => { if (!S.best[id] || s > S.best[id].s) S.best[id] = { s, n, t: now() }; } });
  }
};

/* ---------- Chạy tay ---------- */
let pend = null;
const labs = id => {
  if (!V.LAB[id]) id = 'avl';
  const by = CH.map(c => [c, Object.entries(V.LAB).filter(([, x]) => x[1] === c.id)]).filter(x => x[1].length);
  main.innerHTML = `<div class="band con"><div class="in"><h1>Phòng chạy tay</h1><p class="lead">Nhập số liệu của bạn, xem thuật toán làm từng bước. Hợp để kiểm tra bài tự làm trên giấy.</p></div></div><div class="band"><div class="in phong"><nav class="labs" aria-label="Danh sách mô phỏng">${by.map(([c, l]) => `<h3>${c.id}. ${c.t}</h3>${l.map(([k, x]) => `<a href="#chay-tay-${k}" ${k === id ? 'aria-current="page"' : ''}>${x[0]}</a>`).join('')}`).join('')}</nav><div><label class="chon" for="mp">Chọn mô phỏng<select id="mp">${by.map(([c, l]) => `<optgroup label="Chương ${c.id}. ${c.t}">${l.map(([k, x]) => `<option value="${k}" ${k === id ? 'selected' : ''}>${x[0]}</option>`).join('')}</optgroup>`).join('')}</select></label><div id="pl"></div></div></div></div>`;
  $('#mp').onchange = e => { location.hash = 'chay-tay-' + e.target.value; };
  const cur = $('.labs [aria-current]'), box = $('.labs'); box.scrollTop = cur.offsetTop - box.offsetTop - 120;
  V.player($('#pl'), id, pend && pend[0] === id ? pend[1] : null); pend = null;
};

/* ---------- Luyện câu hỏi ---------- */
const drill = t => {
  const at = k => GEN[k] || DE.TL[k]; if (!at(t)) t = at(D.dang) ? D.dang : 'heap9'; D.dang = t; draft();
  const T = at(t), typedOk = T.f(1).typed; let q = T.f(seed()), salt = String(seed());
  main.innerHTML = `<div class="band con"><div class="in"><h1>Luyện câu hỏi</h1><p class="lead">Chọn một dạng. Mỗi câu có số liệu mới, đáp án do chương trình tính. Dạng ghi “Đề thi” là dạng có trong đề cuối kỳ 20251 hoặc 20231.</p></div></div><div class="band"><div class="in"><div class="hep"><div class="row bo"><label for="dang" style="flex:1 1 280px">Dạng câu hỏi<select id="dang">${CH.map(c => `<optgroup label="Chương ${c.id}">${Object.values(GEN).filter(g => g.ch === c.id).map(g => `<option value="${g.id}" ${g.id === t ? 'selected' : ''}>${g.de ? 'Đề thi: ' : ''}${g.t}</option>`).join('')}</optgroup>`).join('')}<optgroup label="Tự luận: đọc code, kẻ bảng">${Object.values(DE.TL).map(g => `<option value="${g.id}" ${g.id === t ? 'selected' : ''}>${g.t}</option>`).join('')}</optgroup></select></label><label for="kieu" style="flex:0 1 230px">Cách trả lời<select id="kieu"><option value="0">Chọn đáp án</option><option value="1" ${D.go && typedOk ? 'selected' : ''} ${typedOk ? '' : 'disabled'}>Tự gõ đáp án</option></select></label></div><p id="tk" class="mut"></p><div id="cau"></div></div></div></div>`;
  const stat = () => { const s = S.stat[t]; $('#tk').textContent = s ? `Dạng này bạn đã đúng ${s[0]}/${s[1]} câu.` : 'Bạn chưa làm câu nào ở dạng này.'; };
  const el = $('#cau'), show = (val, done, txt) => {
    if (q.tl) { el.innerHTML = `<form>${tlHtml(q, '', val, done)}<div class="row" style="margin-top:16px"><button class="pri">${done ? 'Bài tiếp' : 'Chấm bài'}</button><span id="nhac" role="status"></span></div></form>`; stat(); $('form', el).onsubmit = e => { e.preventDefault(); if (done) { q = T.f(seed()); show(); window.scrollTo(0, 0); return; } const v = $$('[data-j]', el).map(x => x.value.trim()); if (!v.some(Boolean)) { $('#nhac').textContent = 'Hãy điền bảng trước.'; return; } const s = S.stat[t] || [0, 0]; S.stat[t] = [s[0] + (tlScore(q, v) === 1 ? 1 : 0), s[1] + 1]; save(); show(v, true); }; return; }
    const typed = D.go && q.typed;
    el.innerHTML = typed ? `<form><label for="go" style="font-weight:600;font-size:17.5px;display:block;max-width:70ch;margin-bottom:12px">${ic(q.q)}</label>${body(q)}<input id="go" autocomplete="off" spellcheck="false" placeholder="Các giá trị cách nhau bằng dấu phẩy hoặc dấu cách" style="max-width:620px" ${done ? 'readonly' : ''}>${done ? `<p style="margin:12px 0" class="${val ? 'r-ok' : 'r-no'}"><b>${val ? 'Đúng.' : `Chưa đúng. Đáp án: ${esc(q.o[0])}`}</b></p>${explain(q)}` : ''}<div class="row" style="margin-top:16px"><button class="pri">${done ? 'Câu tiếp' : 'Kiểm tra'}</button></div></form>` : `<form>${qHtml(q, 0, salt, val, done)}<div class="row" style="margin-top:16px"><button class="pri">${done ? 'Câu tiếp' : 'Kiểm tra'}</button><span id="nhac" role="status"></span></div></form>`;
    if (txt) $('#go').value = txt; stat();
    $('form', el).onsubmit = e => { e.preventDefault(); if (done) { q = T.f(seed()); salt = String(seed()); show(); $('input', el)?.focus({ preventScroll: true }); return; }
      if (typed) { const v = $('#go').value; if (!v.trim()) return; const ok = norm(v) === norm(q.o[0]); mark(q.id, ok); save(); show(ok, true, v); $('button.pri', el).focus({ preventScroll: true }); }
      else { const v = $('input:checked', el); if (!v) { $('#nhac').textContent = 'Hãy chọn một đáp án.'; return; } mark(q.id, v.value === '0'); save(); show(+v.value, true); $('button.pri', el).focus({ preventScroll: true }); } };
  };
  $('#dang').onchange = e => { location.hash = 'luyen-' + e.target.value; }; $('#kieu').onchange = e => { D.go = e.target.value === '1'; draft(); show(); };
  show();
};

/* ---------- Thi thử ---------- */
const PLAN = { 1: [1, 1], 2: [2, 2], 3: [1, 2], 4: [3, 4], 5: [2, 4], 6: [2, 2], 7: [2, 2] }, MIN = 75; let tick = null;
const tron = { t: 'Đề trải đều 7 chương', d: '30 câu trắc nghiệm, có cả băm, KMP, DSW và các phần đề cũ chưa hỏi tới' };
const tenDe = k => (DE.DE[k] || tron).t;
const soan = k => { const d = DE.DE[k]; if (!d) return CH.flatMap(c => draw(c, ...PLAN[c.id])); const u = new Set(); return [...d.slot.map(x => { if (x[0] !== '#') return `g:${x}:${seed()}`; const L = DE.P[x.slice(1)].filter(y => !u.has(y)), y = L[Math.floor(Math.random() * L.length)]; u.add(y); return y; }), ...d.tl.map(x => `t:${x}:${seed()}`)]; };
const exam = () => {
  clearInterval(tick); const X = D.thi;
  if (!X) {
    const dem = b => c => DE.GOC.slice(...b).flatMap(g => g.L).filter(x => x[1] === c.id).length, d51 = dem([0, 1]), d31 = dem([1, 3]), mx = Math.max(...CH.map(c => d51(c) + d31(c)));
    main.innerHTML = `<div class="band con"><div class="in"><h1>Thi thử cuối kỳ</h1><p class="lead">75 phút, thang điểm 10. Mỗi lần thi là một đề mới, số liệu khác nhau.</p></div></div><div class="band"><div class="in"><h2>Chọn đề</h2><div class="cde">${[...Object.entries(DE.DE), ['all', tron]].map(([k, x], i) => `<div><div><h3>${x.t}</h3><p>${x.d}.</p></div><button class="${i ? '' : 'pri'}" ${i ? '' : 'id="vao"'} data-de="${k}">Bắt đầu thi</button></div>`).join('')}</div><p class="mut">Đồng hồ vẫn chạy khi bạn đóng trang; hết giờ bài tự nộp. Đề 20251 cho dùng tài liệu giấy, nên khi thi thử cứ mở sẵn tờ tóm tắt của bạn.</p>
<div class="two" style="margin-top:48px"><div><h2>Hai đề cũ hỏi gì</h2><div class="bars" style="margin:18px 0">${CH.map(c => `<div><a href="#chuong-${c.id}">${c.id}. ${c.t}</a><span class="track"><i style="width:${(d51(c) + d31(c)) / mx * 100}%"></i></span><b>${d51(c)} + ${d31(c)}</b></div>`).join('')}</div><p class="mut">Số câu trong đề 20251 cộng số câu trong đề 20231 (kể cả tự luận). Hai đề này không hỏi băm, KMP, DSW hay Bellman–Ford, nhưng mới có hai đề nên đừng bỏ hẳn.</p><a class="btn" href="#trong-tam">Xem trọng tâm từng mục</a></div><div><h2>Lời giải đề thật</h2><p style="margin-top:14px">Đáp án từng câu của hai đề cũ, kèm lý do ngắn và nút luyện thêm dạng đó.</p><a class="btn" href="#de-cu">Xem lời giải đề cũ</a>${S.exams.length ? `<h3 style="margin:34px 0 8px">Các lần thi trước</h3>${V.table([['Ngày', 'Đề', 'Điểm'], ...[...S.exams].reverse().slice(0, 10).map(e => [fmt(e.t), tenDe(e.k), `<b>${vn(e.s / e.n * 10)}</b>`])])}` : ''}</div></div></div></div>`;
    $$('[data-de]').forEach(b => { b.onclick = () => { D.thi = { k: b.dataset.de, ids: soan(b.dataset.de), salt: String(seed()), t0: now(), a: {}, t: {}, f: {}, i: 0 }; draft(); exam(); window.scrollTo(0, 0); }; }); return;
  }
  const qs = X.ids.map(get), n = qs.length, end = X.t0 + MIN * 6e4;
  X.t = X.t || {}; const tl = qs.filter(q => q.tl), nq = n - tl.length, frac = q => q.tl ? tlScore(q, X.t[q.id]) : X.a[q.id] === 0 ? 1 : 0, filled = q => q.tl ? (X.t[q.id] || []).some(Boolean) : X.a[q.id] !== undefined;
  const diem = () => { const a = qs.filter(q => !q.tl && frac(q)).length, b = tl.reduce((s, q) => s + frac(q), 0); return { a, b, s: tl.length ? a / nq * 5 + b / tl.length * 5 : a, n: tl.length ? 10 : n }; };
  const finish = () => { clearInterval(tick); if (X.done) return; X.done = now(); X.i = 0; const by = {}; qs.forEach(q => { const f = frac(q); if (q.tl) { const t = q.id.split(':')[1], s = S.stat[t] || [0, 0]; S.stat[t] = [s[0] + (f === 1 ? 1 : 0), s[1] + 1]; } else mark(q.id, f === 1); by[q.ch] = by[q.ch] || [0, 0]; by[q.ch][0] += f; by[q.ch][1]++; }); X.by = by; const { s, n: tong } = diem(); S.exams.push({ t: X.done, k: X.k || 'all', s, n: tong, by }); draft(); save(); exam(); window.scrollTo(0, 0); };
  if (!X.done && now() >= end) return finish();
  const K = diem(), ok = K.a;
  main.innerHTML = (X.done ? `<div class="band con"><div class="in two"><div><div class="score">${vn(K.s / K.n * 10)}</div><p style="margin:8px 0 18px">điểm, ${tl.length ? `trắc nghiệm đúng ${ok}/${nq} câu, tự luận ${vn(K.b)}/${tl.length} điểm` : `đúng ${ok}/${n} câu`}, làm trong ${Math.min(MIN, Math.max(1, Math.round((X.done - X.t0) / 6e4)))} phút.</p><button class="pri" id="moi">Thi đề khác</button></div><div><h2 style="margin-bottom:14px">Kết quả từng chương</h2><div class="bars">${CH.filter(c => X.by[c.id]).map(c => { const [s, m] = X.by[c.id]; return `<div><a href="#chuong-${c.id}">${c.id}. ${c.t}</a><span class="track"><i style="width:${s / m * 100}%"></i></span><b>${vn(s)}/${m}</b></div>`; }).join('')}</div></div></div></div>` : '<h1 class="skip">Đang thi thử</h1>') + `<div class="band" ${X.done ? '' : 'data-busy'}><div class="in exam"><div id="cau"></div><aside class="side">${X.done ? '<h3>Xem lại từng câu</h3>' : '<div class="clock" role="timer" id="gio"></div>'}<div class="pal" id="pal"></div>${X.done ? '' : '<div class="row"><button class="pri" id="nop">Nộp bài</button></div><p id="nhac" role="status" style="margin:10px 0 0;font-size:15px"></p>'}</aside></div></div>`;
  const pal = () => { $('#pal').innerHTML = qs.map((q, i) => `<button type="button" data-i="${i}" ${i === X.i ? 'aria-current="true"' : ''} aria-label="Câu ${i + 1}" class="${X.done ? (frac(q) === 1 ? 'good' : frac(q) ? 'part' : 'bad') : filled(q) ? 'a' : ''} ${X.f[q.id] && !X.done ? 'f' : ''}">${i + 1}</button>`).join(''); };
  const show = () => { const q = qs[X.i]; $('#cau').innerHTML = (q.tl ? tlHtml(q, `Câu ${X.i + 1} (tự luận). `, X.t[q.id], X.done) : qHtml(q, X.i + 1, X.salt, X.a[q.id], X.done)) + `<div class="row" style="margin-top:20px"><button type="button" data-go="-1" ${X.i ? '' : 'disabled'}>Câu trước</button><button type="button" data-go="1" class="pri" ${X.i < n - 1 ? '' : 'disabled'}>Câu sau</button>${X.done ? '' : `<button type="button" data-flag aria-pressed="${!!X.f[q.id]}">${X.f[q.id] ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại'}</button>`}</div>`; pal(); };
  const go = i => { X.i = i; draft(); show(); if ($('#cau').getBoundingClientRect().top < 0) $('#cau').scrollIntoView(); };
  $('#cau').onchange = e => { if (e.target.type === 'radio' && !X.done) { X.a[e.target.name] = +e.target.value; draft(); pal(); } };
  $('#cau').oninput = e => { const j = e.target.dataset.j, q = qs[X.i]; if (j === undefined || X.done) return; (X.t[q.id] = X.t[q.id] || [])[j] = e.target.value; draft(); pal(); };
  $('#cau').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) go(X.i + +b.dataset.go); if ('flag' in b.dataset) { X.f[qs[X.i].id] = !X.f[qs[X.i].id]; draft(); show(); $('[data-flag]').focus(); } };
  $('#pal').onclick = e => { const i = e.target.dataset.i; if (i !== undefined) go(+i); };
  if (X.done) $('#moi').onclick = () => { delete D.thi; draft(); exam(); window.scrollTo(0, 0); };
  else { let ask = false; $('#nop').onclick = () => { if (!ask) { ask = true; const m = qs.filter(q => !filled(q)).length; $('#nhac').textContent = (m ? `Còn ${m} câu trống. ` : '') + 'Bấm Nộp bài lần nữa để xác nhận.'; setTimeout(() => { ask = false; }, 8000); return; } finish(); };
    const clock = () => { const r = Math.max(0, end - now()), el = $('#gio'); if (!el) return clearInterval(tick); el.textContent = `${String(Math.floor(r / 6e4)).padStart(2, '0')}:${String(Math.floor(r / 1e3) % 60).padStart(2, '0')}`; if (!r) finish(); }; clock(); tick = setInterval(clock, 1000); }
  show();
};

/* ---------- Câu sai, nguồn ---------- */
const errors = () => {
  const w = wrongs();
  main.innerHTML = `<div class="band con"><div class="in"><h1>Sổ câu sai</h1><p class="lead">${w.length ? `Đang có ${w.length} câu. Làm đúng thì câu đó tự ra khỏi sổ.` : 'Chưa có câu sai nào. Câu bạn làm sai khi kiểm tra, luyện hoặc thi thử sẽ tự vào đây.'}</p></div></div><div class="band"><div class="in hep" id="than"></div></div>`;
  if (!w.length && !D.sai) { $('#than').innerHTML = '<a class="btn pri" href="#luyen">Luyện câu hỏi</a>'; return; }
  const by = CH.map(c => [c, w.filter(id => get(id).ch === c.id).length]).filter(x => x[1]), mx = Math.max(1, ...by.map(x => x[1]));
  quiz($('#than'), 'sai', () => w.slice(0, 10), { btn: `Làm lại ${Math.min(10, w.length)} câu gần nhất`, again: 'Về sổ câu sai', reset: errors, intro: `<div class="bars" style="margin-bottom:24px">${by.map(([c, k]) => `<div><a href="#chuong-${c.id}">${c.id}. ${c.t}</a><span class="track"><i style="width:${k / mx * 100}%"></i></span><b>${k} câu</b></div>`).join('')}</div>`, verdict: (ok, n) => ok === n ? 'Sửa hết các câu này rồi.' : `Còn ${n - ok} câu vẫn nằm trong sổ.` });
};
const deCu = () => {
  main.innerHTML = `<div class="band con"><div class="in"><h1>Lời giải đề cuối kỳ cũ</h1><p class="lead">Mở đề gốc của bạn ra, tự làm trước rồi mới so đáp án.</p></div></div><div class="band"><div class="in hep"><p>Đề gốc không kèm đáp án. Các đáp án dưới đây do người soạn web giải, những câu có số liệu và code đã được chạy lại bằng chương trình; đây không phải đáp án chính thức của trường.</p>${DE.GOC.map(g => `<h2 style="margin:44px 0 14px">${g.t}</h2><div class="gc">${g.L.map(x => `<div><b>${x[0]}</b><div><p><strong>${x[2]}${x[3] ? `: ${x[3]}` : ''}</strong></p><p>${x[4]}</p></div>${x[5] ? `<a href="#luyen-${x[5]}" aria-label="Luyện dạng ${x[2]}">Luyện dạng này</a>` : `<a href="#chuong-${x[1]}">Xem chương ${x[1]}</a>`}</div>`).join('')}</div>`).join('')}<h2 style="margin:44px 0 14px">Chỗ cần lưu ý trong đề</h2>${DE.NOTE.map(x => `<div class="box fix"><p>${x}</p></div>`).join('')}<div class="row" style="margin-top:28px"><a class="btn pri" href="#thi-thu">Thi thử theo mẫu này</a></div></div></div>`;
};
const L = (u, t) => `<a href="${u}">${t}</a>`;
const sources = () => {
  main.innerHTML = `<div class="band con"><div class="in"><h1>Nguồn tài liệu</h1><p class="lead">Phần nào từ slide, phần nào lấy ở ngoài, và những chỗ slide cần đọc cẩn thận.</p></div></div><div class="band"><div class="in"><h2>Theo slide của lớp</h2>${V.table([['Chương', 'File', 'Giảng viên'], ['2', 'W3, W5 – Array, List', 'PGS.TS. Vũ Hải; TS. Đỗ Thị Ngọc Diệp'], ['3', 'W7 – Giải thuật đệ quy', 'TS. Đỗ Thị Ngọc Diệp'], ['4', 'W8-9 – Cấu trúc cây', 'PGS.TS. Vũ Hải'], ['5', 'W12 – Sắp xếp', 'TS. Đỗ Thị Ngọc Diệp'], ['6', 'W13 – Tìm kiếm', 'TS. Đỗ Thị Ngọc Diệp'], ['7', 'W15 – Đồ thị', '(file không ghi tên)']])}
<h2 style="margin-top:34px">Lấy từ ngoài slide</h2><ul style="margin-top:14px"><li><b>Chương 1</b> (chưa có slide trong bộ tài liệu): khái niệm và đặc trưng giải thuật theo ${L('https://users.soict.hust.edu.vn/trungtt/uploads/slides/KTLT_Bai03.pdf', 'Bài 3: Giải thuật, ThS. Trịnh Thành Trung, Đại học Bách khoa Hà Nội')} và ${L('https://quantrimang.com/cong-nghe/giai-thuat-la-gi-156350', 'Giải thuật là gì, Quản Trị Mạng')}; quy tắc tính độ phức tạp theo ${L('https://www.cit.ctu.edu.vn/~dtnghi/ctdl/dophuctap.pdf', 'Kỹ thuật phân tích giải thuật, Đại học Cần Thơ')}; định nghĩa O, Ω, Θ theo ${L('https://www.cs.utexas.edu/~djimenez/utsa/cs3343/lecture3.html', 'bài giảng CS3343')}. Nội dung thầy cô dạy trên lớp có thể khác.</li><li><b>Bellman–Ford</b>: ${L('https://xlinux.nist.gov/dads/HTML/bellmanford.html', 'từ điển giải thuật NIST')}.</li><li><b>Prim</b>: kiến thức chuẩn, đọc thêm ở ${L('https://www.cs.princeton.edu/courses/archive/fall20/cos226/lectures/43MinimumSpanningTrees.pdf', 'bài giảng COS226, Princeton')}.</li><li><b>Thông tin học phần</b>: ${L('https://seee.hust.edu.vn/en/dao-tao/hoc-phan/et2100/', 'trang ET2100 của Trường Điện – Điện tử')} ghi giữa kỳ 30%, cuối kỳ 70%.</li><li><b>Dạng câu “Đề thi” và hai khung đề thi thử</b>: soạn theo dạng câu của đề cuối kỳ 20251 (mã 135) và 20231, số liệu và câu chữ viết mới. ${`<a href="#de-cu">Lời giải hai đề cũ</a>`} do người soạn web tự giải.</li><li><b>Cách trình bày lý thuyết</b> (ý chính và ví dụ trước, đoán thử, code sau): chia bước có tên theo ${L('https://stemeducationjournal.springeropen.com/articles/10.1186/s40594-020-00222-7', 'nghiên cứu ví dụ mẫu có nhãn mục tiêu ở lớp lập trình Java')}, đoán trước khi xem theo ${L('https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6302837/', 'nghiên cứu về mô phỏng chương trình')}, trình tự ý tưởng, bảng tay, code, lỗi hay gặp tham khảo ${L('https://viblo.asia/p/thuat-toan-ctdl-19-dijkstra-vi-sao-duong-it-canh-chua-chac-da-ngan-QyJKzB5W4Me', 'bài Dijkstra trên Viblo')}. Ví von và ví dụ do người soạn web viết.</li><li>Mảng vòng, cột "ổn định" của bảng sắp xếp và công thức DSW chuẩn là phần bổ sung, có ghi chú ngay tại chỗ.</li></ul>
<h2 style="margin-top:34px">Những chỗ slide cần lưu ý</h2><p style="margin-top:12px">Phần này do mình đối chiếu khi soạn, nên hỏi lại giảng viên trước khi áp dụng vào bài thi.</p>${CH.flatMap(c => c.s.flatMap((s, i) => s.b.filter(b => b.fix).map(b => `<div class="box fix"><p><b>Chương ${c.id}, <a href="#chuong-${c.id}-muc-${i + 1}">${s.t}</a>.</b> ${ic(b.fix)}</p></div>`))).join('')}</div></div>`;
};

/* ---------- Điều hướng ---------- */
const route = (top = true) => {
  clearInterval(tick); const h = decodeURIComponent(location.hash.slice(1)); let m, nav = 'trang-chu', sec = null;
  if (h === 'noi-dung') return;
  if ((m = h.match(/^chuong-([1-7])(?:-(bai-tap|kiem-tra)|-muc-(\d+))?$/))) { sec = m[3]; chapter(+m[1], m[2] ? '-' + m[2] : '', sec); }
  else if ((m = h.match(/^chay-tay(?:-(\w+))?$/))) { nav = 'chay-tay'; labs(m[1]); }
  else if ((m = h.match(/^luyen(?:-(\w+))?$/))) { nav = 'luyen'; drill(m[1]); }
  else if (h === 'thi-thu') { nav = h; exam(); } else if (h === 'trong-tam') trongTam(); else if (h === 'de-cu') { nav = 'thi-thu'; deCu(); } else if (h === 'cau-sai') { nav = h; errors(); } else if (h === 'nguon') { nav = h; sources(); } else home();
  $$('#nav a').forEach(a => { if (a.hash === '#' + nav) { a.setAttribute('aria-current', 'page'); const n = $('#nav'); n.scrollLeft = a.offsetLeft - n.offsetLeft - 20; } else a.removeAttribute('aria-current'); });
  if (top) { if (!sec) window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
};
main.addEventListener('click', e => {
  const g = e.target.closest('[data-hoi]');
  if (g) { const ok = g.dataset.hoi === '0', B = g.closest('.hoi'), ra = $('.ra', B); $$('button', B).forEach(b => { if (b.dataset.hoi === '0') b.classList.add('good'); else if (b === g) b.classList.add('bad'); b.setAttribute('aria-disabled', true); }); if (!ra.innerHTML) ra.innerHTML = `<b class="${ok ? 'r-ok' : 'r-no'}">${ok ? 'Đúng.' : `Chưa đúng, đáp án là ${$('.good', B).innerHTML}.`}</b> ${ra.dataset.e}`; return; }
  const c = e.target.closest('[data-copy]'), l = e.target.closest('[data-golab]');
  if (c) { const t = $('pre', c.parentNode).textContent; navigator.clipboard?.writeText(t).then(() => { c.textContent = 'Đã chép'; setTimeout(() => { c.textContent = 'Chép'; }, 1500); }, () => { getSelection().selectAllChildren($('pre', c.parentNode)); c.textContent = 'Nhấn Ctrl+C'; }); }
  if (l) { pend = [l.dataset.golab, l.dataset.in]; const h = 'chay-tay-' + l.dataset.golab; if (location.hash === '#' + h) route(); else location.hash = h; }
  const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) route();
});
window.addEventListener('hashchange', () => route());
route(false);
}
