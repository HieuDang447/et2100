// Vẽ khung mô phỏng và các khối nội dung.
{
const V = {};
const esc = V.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = V.ic = s => s.replace(/\[\[([\s\S]*?)\]\](?!\])/g, (_, x) => `<code>${esc(x)}</code>`);
const KW = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\]|\\.)+')|\b(int|void|bool|char|double|float|long|unsigned|struct|typedef|return|if|else|for|while|do|break|continue|new|delete|const|using|namespace|auto|true|false|NULL|size_t)\b/g;
V.code = (c, copy = true) => { let o = '', p = 0; for (const m of c.matchAll(KW)) { o += esc(c.slice(p, m.index)); o += m[1] ? `<span class="cm">${esc(m[1])}</span>` : m[3] ? `<span class="kw">${m[3]}</span>` : esc(m[0]); p = m.index + m[0].length; } return `<div class="code">${copy ? '<button type="button" data-copy>Chép</button>' : ''}<pre tabindex="0"><code style="background:none;padding:0;overflow-wrap:normal">${o + esc(c.slice(p))}</code></pre></div>`; };
V.table = t => `<div class="tw"><table><thead><tr>${t[0].map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

V.matrix = m => `<div class="tw"><table class="gt mt"><thead><tr><th></th>${m.V.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${m.M.map((r, i) => `<tr><th scope="row">${m.V[i]}</th>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---- cây ---- */
V.tree = (t, o = {}) => {
  if (!t) return '<p class="mut">(cây rỗng)</p>';
  const N = [], E = []; let i = 0; const dx = o.dx || 40, dy = 62;
  const go = (n, d) => { if (!n) return; go(n.l, d + 1); n.x = i++ * dx + 30; n.y = d * dy + 26; go(n.r, d + 1); N.push(n); [n.l, n.r].forEach(c => c && E.push([n, c])); };
  go(t, 0); const w = i * dx + 24, h = Math.max(...N.map(n => n.y)) + 28;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Cây, duyệt trước: ${esc(A.pre(t).join(', '))}">${E.map(([a, b]) => `<line class="ed" style="stroke:var(--ink)" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`).join('')}${N.map(n => { const b = o.bf ? A.bf(n) : 0; return `<g class="nd ${(o.hot || []).includes(n.id ?? n.k) ? 'h' : ''} ${o.off && n.id >= o.off ? 'off' : ''}"><circle cx="${n.x}" cy="${n.y}" r="17"/><text x="${n.x}" y="${n.y + 5}">${esc(n.k)}</text>${o.bf ? `<text class="b" x="${n.x + 24}" y="${n.y - 11}">${b > 0 ? '+' + b : b < 0 ? '−' + -b : 0}</text>` : ''}</g>`; }).join('')}</svg>`;
};
const heapTree = (a, i = 0) => i < a.length ? { k: a[i], id: i, l: heapTree(a, 2 * i + 1), r: heapTree(a, 2 * i + 2) } : null;
V.parseTree = s => { let i = 0; const nd = () => { let k = ''; while (i < s.length && !'(,)'.includes(s[i])) k += s[i++]; if (!k) return null; const n = { k, l: null, r: null }; if (s[i] === '(') { i++; n.l = nd(); i++; n.r = nd(); i++; } return n; }; return nd(); };

/* ---- đồ thị ---- */
V.graph = (G, f = {}) => {
  const n = G.V.length, W = 440, H = 330, P = {}, st = {};
  G.V.forEach((v, i) => { const a = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; P[v] = [W / 2 + 178 * Math.cos(a), H / 2 + 132 * Math.sin(a)]; });
  const on = (l, e) => (l || []).some(([a, b]) => (a === e.u && b === e.v) || (a === e.v && b === e.u));
  const lb = [], ln = G.E.map((e, i) => { const [a, b] = [P[e.u], P[e.v]], t = [.5, .36, .62][i % 3], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let x2 = b[0], y2 = b[1], ar = ''; if (e.d) { x2 = b[0] - (b[0] - a[0]) / L * 19; y2 = b[1] - (b[1] - a[1]) / L * 19; ar = 'marker-end="url(#ar)"'; }
    if (e.w !== null) { let best = null; for (const s of [t, .5, .38, .62, .3, .7]) { const x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s, d = Math.min(99, ...lb.map(q => Math.hypot(q.x - x, q.y - y))); if (!best || d > best.d + 4) best = { x, y, d, w: e.w }; if (d > 26) break; } lb.push(best); }
    return `<line class="ed ${f.bad && on([f.bad], e) ? 'x' : on(f.used, e) ? 'u' : ''}" x1="${a[0]}" y1="${a[1]}" x2="${x2}" y2="${y2}" ${ar}/>`; }).join('');
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="max-width:100%;height:auto" role="img" aria-label="Đồ thị: ${esc(G.E.map(e => `${e.u}${e.d ? '→' : '–'}${e.v}${e.w === null ? '' : ' ' + e.w}`).join(', '))}"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>${ln}${lb.map(q => `<text class="gw" x="${q.x}" y="${q.y + 5}">${q.w}</text>`).join('')}${G.V.map(v => `<g class="nd ${f.hot === v ? 'h' : (f.vis || []).includes(v) ? 'v' : ''}"><circle cx="${P[v][0]}" cy="${P[v][1]}" r="18"/><text x="${P[v][0]}" y="${P[v][1] + 5}">${esc(v)}</text></g>`).join('')}</svg>`;
};

const cells = f => `<div class="cells">${f.arr.map((x, i) => { const p = Object.entries(f.ptr || {}).filter(([, v]) => v === i).map(([k]) => k).join(' '), c = (f.hot || []).includes(i) ? 'h' : f.done > i || (f.from !== undefined && i >= f.from) ? 's' : f.pivot === i ? 'p' : ''; return `<div class="cell ${c} ${f.range && (i < f.range[0] || i > f.range[1]) ? 'o' : ''}"><span>${esc(x === '' ? '·' : x)}</span><small>${i}${p ? `<br><b>${p}</b>` : ''}</small></div>`; }).join('')}</div>`;
const strip = (s, c, off = 0) => `<div class="cells" style="gap:2px;padding-left:${off * 32}px">${[...s].map((x, i) => `<div class="cell sm ${c(i)}"><span>${esc(x)}</span></div>`).join('')}</div>`;
V.frame = (f, G) => {
  let h = '';
  if (f.g) h += V.graph(G, f.g);
  if (f.heap) h += V.tree(heapTree(f.arr), { hot: f.hot, off: f.heap < f.arr.length ? f.heap : 0, dx: 44 });
  if ('tree' in f) h += V.tree(f.tree, f);
  if (f.arr) h += f.line ? (f.arr.length ? `<div class="cells">${f.arr.map((x, i) => `<div class="cell ${(f.hot || []).includes(i) ? 'h' : ''}"><span>${esc(x)}</span><small>${f.line === 'stack' ? (i === f.arr.length - 1 ? 'đỉnh' : '') : i === 0 ? 'đầu' : i === f.arr.length - 1 ? 'cuối' : ''}</small></div>`).join('')}</div>` : '<p class="mut">(rỗng)</p>') : cells(f);
  if (f.kmp) h += `<div>${strip(f.kmp.V, i => i === f.kmp.bad ? 'x' : i >= f.kmp.at && i < f.kmp.at + (f.kmp.ok || 0) ? 'k' : '')}<div style="height:4px"></div>${strip(f.kmp.P, i => i < (f.kmp.ok || 0) ? 'k' : f.kmp.bad !== undefined && i === f.kmp.ok ? 'x' : '', f.kmp.at)}</div>`;
  if (f.buckets) h += `<table class="gt" style="text-align:left"><tbody>${f.buckets.map((b, i) => `<tr class="${f.hot.includes(i) ? 'hr' : ''}"><th>${i}</th><td style="text-align:left">${b.length ? b.join(' → ') + ' → NULL' : 'NULL'}</td></tr>`).join('')}</tbody></table>`;
  if (f.table) h += `<table class="gt"><tbody>${f.table.map((r, i) => `<tr class="${i === f.hotRow ? 'hr' : ''}">${r.map((x, j) => i === 0 || j === 0 ? `<th>${esc(x)}</th>` : `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (f.pegs) h += `<div class="pegs">${'ABC'.split('').map(p => `<div class="peg"><div>${f.pegs[p].map(d => `<i style="width:${18 + d / f.n * 80}%"></i>`).join('')}</div><b>${p}</b></div>`).join('')}</div>`;
  if (f.calls) h += `<div class="calls">${f.calls.map(c => `<span>${esc(c)}</span>`).join('')}</div>`;
  if (f.out) h += `<p class="mono" style="font-size:15px">${esc(f.out)}</p>`;
  return h;
};

/* ---- danh mục mô phỏng ---- */
const fail = m => { throw new Error(m); };
const nums = (s, max, neg) => { const a = s.split(/[\s,;]+/).filter(Boolean).map(x => { if (!/^-?\d{1,3}$/.test(x)) fail(`"${x}" không hợp lệ. Nhập các số nguyên từ 0 đến 999, cách nhau bằng dấu phẩy.`); return +x; }); if (!a.length) fail('Hãy nhập ít nhất một số.'); if (a.length > max) fail(`Nhập tối đa ${max} số để hình còn dễ xem.`); if (!neg && a.some(x => x < 0)) fail('Mục này chỉ nhận số không âm.'); return a; };
const two = s => { const i = s.lastIndexOf('|'); if (i < 0) fail('Thiếu phần sau dấu |. Xem gợi ý bên trên.'); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
const gr = (s, w) => { const G = A.parseG(s); if (!G.E.length) fail('Nhập các cạnh dạng 1-2' + (w ? ':7' : '') + ', cách nhau bằng dấu phẩy. Cạnh có hướng viết 1>2.'); if (G.V.length > 12) fail('Nhập tối đa 12 đỉnh.'); if (w && G.E.some(e => e.w === null)) fail('Mỗi cạnh cần trọng số, ví dụ 1-2:7.'); return G; };
const src = (s, w) => { const [g, v] = two(s), G = gr(g, w); if (!G.V.includes(v)) fail(`Không có đỉnh ${v || '(trống)'} trong đồ thị.`); return [G, v]; };
const conn = G => { if (A.bfs(G, G.V[0]).order.length < G.V.length || G.E.some(e => e.d)) fail('Cây khung cần đồ thị vô hướng và liên thông.'); return G; };
const pos = a => { if (a.some(x => x === 0)) fail('Khóa phải khác 0.'); return a; };
const sort = k => s => A[k](nums(s, 12)), hash = m => s => { const [a, b] = two(s), n = +b; if (!(Number.isInteger(n) && n >= 2 && n <= 17)) fail('Kích thước bảng từ 2 đến 17.'); return A.hash([...new Set(nums(a, 17))], n, m); };
const S1 = '7, 2, 9, 4, 3, 8, 5', T1 = '15, 20, 24, 10, 13, 7, 30, 36, 25', G0 = '1-2, 1-3, 2-4, 2-5, 3-6, 5-6, 6-7 | 1', GW = '1-2:9, 1-6:14, 1-7:15, 2-3:24, 3-6:18, 5-6:30, 5-7:20, 7-8:44, 3-5:2, 3-8:19, 4-5:11, 5-8:16, 4-8:6';
const hS = 'Dãy số, cách nhau bằng dấu phẩy', hT = 'Dãy khóa để chèn; số âm là xóa (−20 nghĩa là xóa 20)', hH = 'Các khóa | kích thước bảng m', hG = 'Các cạnh | đỉnh bắt đầu', ops = k => s => { const o = s.split(/[\s,;]+/).filter(Boolean).map(x => x === '−' ? '-' : x); if (!o.length || o.length > 24) fail('Nhập từ 1 đến 24 thao tác.'); if (o.some(x => x.length > 4)) fail('Mỗi phần tử tối đa 4 ký tự.'); return A.lifo(o, k); };
V.LAB = {
  stack: ['Ngăn xếp', 2, '1, 2, 3, -, 4, -, -', 'Giá trị để thêm vào, dấu - để lấy ra', ops('stack')], queue: ['Hàng đợi', 2, '1, 2, 3, -, 4, -, -', 'Giá trị để thêm vào, dấu - để lấy ra', ops('queue')],
  fact: ['Ngăn xếp lời gọi của n!', 3, '5', 'n từ 2 đến 10', s => { const n = +s; if (!(Number.isInteger(n) && n >= 2 && n <= 10)) fail('n từ 2 đến 10.'); return A.fact(n); }], hanoi: ['Tháp Hà Nội', 3, '3', 'Số đĩa từ 1 đến 6', s => { const n = +s; if (!(Number.isInteger(n) && n >= 1 && n <= 6)) fail('Số đĩa từ 1 đến 6.'); return A.hanoi(n); }],
  bst: ['Cây tìm kiếm, xóa bằng Max trái', 4, '10, 4, 11, 2, 9, 8, 6, 5, 7, -9', hT, s => A.bst(pos(nums(s, 20, 1)), 'max')], bstmin: ['Cây tìm kiếm, xóa bằng Min phải', 4, '50, 30, 70, 20, 40, 60, 80, 35, -30', hT, s => A.bst(pos(nums(s, 20, 1)), 'min')],
  avl: ['Cây AVL', 4, T1, hT, s => A.avl(pos(nums(s, 20, 1)))], dsw: ['DSW, công thức slide', 4, '1, 2, 3, 4, 5, 6', hS, s => A.dsw(nums(s, 16), 1)], dswstd: ['DSW, công thức chuẩn', 4, '1, 2, 3, 4, 5, 6', hS, s => A.dsw(nums(s, 16), 0)],
  expr: ['Cây biểu thức', 4, '((a+b)-c*d)%(f^g/(h-i))', 'Biểu thức với toán hạng một ký tự', s => { s = s.replace(/\s/g, ''); if (s.length > 40) fail('Biểu thức tối đa 40 ký tự.'); let d = 0, want = true; for (const c of s) { if (/[a-z0-9]/i.test(c)) { if (!want) fail('Toán hạng chỉ gồm một ký tự, và giữa hai toán hạng phải có toán tử.'); want = false; } else if (c === '(') { if (!want) fail('Thiếu toán tử trước dấu (.'); d++; } else if (c === ')') { if (want || --d < 0) fail('Dấu ngoặc không khớp.'); } else if ('+-*/%^'.includes(c)) { if (want) fail(`Thiếu toán hạng trước dấu ${c}.`); want = true; } else fail(`Ký tự "${c}" không dùng được.`); } if (want || d) fail('Biểu thức chưa hoàn chỉnh.'); return A.expr(s); }],
  selection: ['Sắp xếp chọn', 5, '3, 2, 4, 5, 1, 7, 6', hS, sort('selection')], bubble: ['Sắp xếp nổi bọt', 5, '3, 2, 4, 5, 1, 7, 6', hS, sort('bubble')], insertion: ['Sắp xếp chèn', 5, '3, 2, 5, 4, 1, 7, 6', hS, sort('insertion')],
  quickHoare: ['Sắp xếp nhanh, Hoare (slide)', 5, S1, hS, sort('quickHoare')], quickLomuto: ['Sắp xếp nhanh, Lomuto', 5, S1, hS, sort('quickLomuto')], merge: ['Sắp xếp trộn', 5, '8, 3, 5, 1, 9, 2, 7', hS, sort('merge')], heap: ['Sắp xếp vun đống', 5, '4, 10, 3, 5, 1, 8, 7', hS, sort('heap')],
  binary: ['Tìm nhị phân', 6, '2, 5, 8, 12, 16, 23, 38, 56, 72, 91 | 23', 'Dãy số | khóa cần tìm', s => { const [a, k] = two(s); return A.binary(nums(a, 16).sort((x, y) => x - y), nums(k, 1)[0]); }], kmp: ['KMP và bảng next', 6, 'abdcababdcabdcb | bdcabdcb', 'Văn bản V | mẫu P', s => { const [v, p] = two(s); if (!v || !p) fail('Cần cả văn bản và mẫu.'); if (v.length > 40 || p.length > 14) fail('Văn bản tối đa 40 ký tự, mẫu tối đa 14.'); return A.kmp(v, p); }],
  linear: ['Băm, dò tuyến tính', 6, '72, 27, 36, 24, 63, 81, 92 | 10', hH, hash('linear')], quad: ['Băm, dò bậc hai (i²)', 6, '22, 1, 13, 11, 24, 33 | 11', hH, hash('quad')], quad2: ['Băm, dò bậc hai (i + i²)', 6, '22, 1, 13, 11, 24, 33 | 11', hH, hash('quad2')], double: ['Băm kép', 6, '22, 1, 13, 11, 24, 33 | 11', hH, hash('double')], chain: ['Băm, móc nối', 6, '50, 700, 76, 85, 92, 73, 101 | 7', hH, hash('chain')],
  dfs: ['Duyệt sâu DFS', 7, G0, hG, s => { const [G, v] = src(s); return { ...A.dfs(G, v), G }; }], bfs: ['Duyệt rộng BFS', 7, G0, hG, s => { const [G, v] = src(s); return { ...A.bfs(G, v), G }; }],
  dijkstra: ['Dijkstra', 7, GW + ' | 1', 'Cạnh kèm trọng số (1-2:9, có hướng 1>2:9) | đỉnh nguồn', s => { const [G, v] = src(s, 1); return { ...A.dijkstra(G, v), G }; }], bellman: ['Bellman–Ford', 7, 'A>B:4, A>C:2, C>B:1, B>D:5, C>D:8 | A', 'Cạnh kèm trọng số | đỉnh nguồn', s => { const [G, v] = src(s, 1); return { ...A.bellman(G, v), G }; }],
  kruskal: ['Kruskal', 7, '1-2:4, 1-3:8, 2-3:9, 2-4:8, 2-5:10, 3-4:2, 3-6:1, 4-5:7, 4-6:9, 5-6:5, 5-7:6, 6-7:2', 'Các cạnh kèm trọng số', s => { const G = conn(gr(s, 1)); return { ...A.kruskal(G), G }; }], prim: ['Prim', 7, '1-2:4, 1-3:8, 2-3:9, 2-4:8, 2-5:10, 3-4:2, 3-6:1, 4-5:7, 4-6:9, 5-6:5, 5-7:6, 6-7:2 | 1', 'Các cạnh kèm trọng số | đỉnh bắt đầu', s => { const [G, v] = src(s, 1); conn(G); return { ...A.prim(G, v), G }; }]
};
let uid = 0;
V.player = (el, id, input) => {
  const L = V.LAB[id], n = 'lab' + ++uid; let R, i = 0, tm = null;
  el.className = 'lab';
  el.innerHTML = `<form class="top"><b><label for="${n}">${L[0]}</label> <span class="mut" style="font-weight:400">· ${L[3]}</span></b><input id="${n}" autocomplete="off" spellcheck="false"><button class="pri">Chạy</button></form><p class="err" role="alert"></p><div class="stage" tabindex="0" role="group" aria-label="Hình mô phỏng"></div><p class="cap" aria-live="polite"></p><div class="ctl"><button type="button" data-a="0" aria-label="Về đầu">«</button><button type="button" data-a="-1">Lùi</button><button type="button" data-a="1" class="pri">Tiếp</button><button type="button" data-a="p">Tự chạy</button><input type="range" min="0" aria-label="Bước"><span></span></div>`;
  const $ = s => el.querySelector(s), inp = $('.top input'), rng = $('[type=range]');
  const stop = () => { clearInterval(tm); tm = null; $('[data-a=p]').textContent = 'Tự chạy'; };
  const draw = () => { const f = R.frames[i]; $('.stage').innerHTML = V.frame(f, R.G); $('.cap').textContent = f.m; rng.value = i; $('.ctl span').textContent = `${i + 1}/${R.frames.length}`; $('[data-a="-1"]').disabled = i === 0; $('[data-a="1"]').disabled = i === R.frames.length - 1; };
  const run = () => { stop(); try { R = L[4](inp.value.trim()); $('.err').textContent = ''; i = 0; rng.max = R.frames.length - 1; draw(); } catch (e) { $('.err').textContent = e.message; } };
  inp.value = input || L[2];
  $('form').addEventListener('submit', e => { e.preventDefault(); run(); });
  rng.addEventListener('input', () => { stop(); i = +rng.value; draw(); });
  $('.ctl').addEventListener('click', e => { const a = e.target.dataset.a; if (!a) return; if (a === 'p') { if (tm) return stop(); if (i === R.frames.length - 1) { i = 0; draw(); } e.target.textContent = 'Dừng'; tm = setInterval(() => { if (!el.isConnected || i >= R.frames.length - 1) return stop(); i++; draw(); }, 1300); return; } stop(); i = a === '0' ? 0 : Math.min(R.frames.length - 1, Math.max(0, i + +a)); draw(); });
  run(); if (!R) { inp.value = L[2]; run(); }
};
V.block = b => {
  if (typeof b === 'string') return `<p>${ic(b)}</p>`;
  if (b.ul || b.ol) { const t = b.ul ? 'ul' : 'ol'; return `<${t}>${b[t].map(x => `<li>${ic(x)}</li>`).join('')}</${t}>`; }
  if (b.c) return V.code(b.c);
  if (b.tb) return V.table(b.tb);
  if (b.trap) return `<div class="box trap"><p><b>Bẫy đề thi.</b> ${ic(b.trap)}</p></div>`;
  if (b.fix) return `<div class="box fix"><p><b>Slide cần lưu ý.</b> ${ic(b.fix)}</p></div>`;
  if (b.note) return `<div class="box note"><p>${ic(b.note)}</p></div>`;
  if (b.tree) return `<div class="tw">${V.tree(V.parseTree(b.tree))}</div><p class="mut">${b.cap}</p>`;
  if (b.mt) return V.matrix(b.mt);
  if (b.fr) return `<div class="hinh">${V.frame(b.fr)}</div>`;
  if (b.hoi) { const [q, o, e] = b.hoi, r = [...q].reduce((s, c) => s + c.charCodeAt(0), 0) % o.length; return `<div class="hoi"><p><b>Đoán thử.</b> ${ic(q)}</p><div class="row">${o.map((_, i) => (i + r) % o.length).map(k => `<button type="button" data-hoi="${k}">${ic(o[k])}</button>`).join('')}</div><p class="ra" role="status" data-e="${esc(ic(e))}"></p></div>`; }
  if (b.lab) return `<div data-lab="${b.lab[0]}" data-in="${esc(b.lab[1])}"></div>`;
  return '';
};
// Một mục lý thuyết: phần dễ đọc hiện trước, code và phần chi tiết của bản gốc thu gọn bên dưới
V.muc = s => {
  const d = s.dh; if (!d) return s.b.map(V.block).join('');
  const rest = s.b.filter((_, i) => !d.v.includes(i)), code = rest.filter(b => b.c), more = rest.filter(b => !b.c);
  const box = (t, h) => `<details class="them"><summary>${t}</summary><div>${h}</div></details>`;
  return d.v.map(x => V.block(typeof x === 'number' ? s.b[x] : x)).join('') + (code.length ? box('Xem code C++', (d.code ? `<p>${ic(d.code)}</p>` : '') + code.map(V.block).join('')) : '') + (more.length ? box(more.some(b => b.fix) ? 'Đọc kỹ hơn, có chỗ slide cần lưu ý' : 'Đọc kỹ hơn', more.map(V.block).join('')) : '');
};
globalThis.V = V;
}
