// Thuật toán thuần: mỗi hàm trả về { frames, ... }. Dùng chung cho phòng chạy tay, bộ sinh câu hỏi và kiểm thử.
{
const A = {};
const copy = t => t && { k: t.k, l: copy(t.l), r: copy(t.r) };
const swap = (a, i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t; };
const J = a => a.join(', ');
A.copy = copy; A.J = J;

/* ---------- Sắp xếp ---------- */
A.selection = input => {
  const a = [...input], n = a.length, F = [{ arr: [...a], m: 'Dãy ban đầu.' }], passes = []; let sw = 0, cmp = 0;
  for (let i = 0; i < n - 1; i++) {
    let m = i;
    for (let j = i + 1; j < n; j++) { cmp++; if (a[j] < a[m]) m = j; }
    const v = a[m];
    F.push({ arr: [...a], done: i, hot: [m], ptr: { i, m }, m: `Bước i = ${i + 1}: nhỏ nhất trong phần chưa sắp là ${v}.` });
    if (m !== i) { swap(a, i, m); sw++; }
    passes.push([...a]);
    F.push({ arr: [...a], done: i + 1, hot: [i], m: m !== i ? `Đổi chỗ, ${v} về vị trí ${i + 1}. Tổng số lần đổi: ${sw}.` : `${v} đã đúng chỗ, không đổi. Tổng số lần đổi: ${sw}.` });
  }
  F.push({ arr: [...a], done: n, m: `Xong: ${cmp} phép so sánh, ${sw} lần đổi chỗ.` });
  return { frames: F, passes, out: a, sw, cmp };
};
A.bubble = input => {
  const a = [...input], n = a.length, F = [{ arr: [...a], m: 'Dãy ban đầu. Mỗi lượt đi từ cuối về đầu, đẩy số nhỏ lên trước (theo slide).' }], passes = [];
  let sw = 0, cmp = 0, i = 0, sorted = false;
  while (!sorted && i < n - 1) {
    sorted = true; let s0 = sw;
    for (let k = n - 2; k >= i; k--) {
      cmp++;
      if (a[k] > a[k + 1]) { swap(a, k, k + 1); sw++; sorted = false; F.push({ arr: [...a], done: i, hot: [k, k + 1], m: `Lượt ${i + 1}: ${a[k + 1]} > ${a[k]} nên đổi chỗ (lần đổi thứ ${sw}).` }); }
    }
    i++; passes.push([...a]);
    F.push({ arr: [...a], done: i, m: `Hết lượt ${i}: ${sw - s0} lần đổi.` + (sorted ? ' Không đổi lần nào nên dừng.' : '') });
  }
  F.push({ arr: [...a], done: n, m: `Xong sau ${i} lượt: ${cmp} phép so sánh, ${sw} lần đổi chỗ.` });
  return { frames: F, passes, out: a, sw, cmp };
};
A.insertion = input => {
  const a = [...input], n = a.length, F = [{ arr: [...a], done: 1, m: 'Phần tử đầu tiên tự nó là một dãy đã sắp.' }], passes = []; let sh = 0;
  for (let i = 0; i < n - 1; i++) {
    let k = i, b = a[i + 1], s = 0;
    while (k >= 0 && b < a[k]) { a[k + 1] = a[k]; k--; s++; }
    a[k + 1] = b; sh += s; passes.push([...a]);
    F.push({ arr: [...a], done: i + 2, hot: [k + 1], m: `Bước i = ${i + 1}: lấy ${b}, dịch ${s} phần tử sang phải, chèn vào vị trí ${k + 2}.` });
  }
  F.push({ arr: [...a], done: n, m: `Xong: tổng cộng ${sh} phép dịch.` });
  return { frames: F, passes, out: a, sw: sh };
};
A.hoareOnce = (a, l, r, F, base = {}) => {
  const p = a[r]; let i = l, j = r - 1, sw = 0;
  const f = (m, hot) => F && F.push({ arr: [...a], range: [l, r], pivot: r, ptr: { i, j }, hot, m, ...base });
  f(`Chốt là phần tử cuối: ${p}. i chạy từ trái, j chạy từ phải.`);
  while (i < j) {
    while (a[i] < p && i < j) i++;
    while (a[j] >= p && i < j) j--;
    if (i < j) { swap(a, i, j); sw++; f(`a[i] ≥ ${p} và a[j] < ${p}: đổi a[${i}] với a[${j}].`, [i, j]); }
    else f('i gặp j, dừng quét.');
  }
  if (a[r] > a[i]) { F && F.push({ arr: [...a], range: [l, r], hot: [r], ...base, m: `Chốt ${p} lớn hơn mọi phần tử, giữ nguyên ở vị trí ${r}.` }); return { pos: r, sw }; }
  swap(a, i, r); sw++;
  F && F.push({ arr: [...a], range: [l, r], hot: [i], ...base, m: `Đổi chốt với a[${i}]: chốt ${p} về đúng vị trí ${i}.` });
  return { pos: i, sw };
};
A.lomutoOnce = (a, l, r, F) => {
  const p = a[r]; let i = l, sw = 0;
  F && F.push({ arr: [...a], range: [l, r], pivot: r, ptr: { i }, m: `Chốt là phần tử cuối: ${p}. i là ranh giới của phần nhỏ hơn chốt.` });
  for (let j = l; j < r; j++) if (a[j] < p) {
    swap(a, i, j); sw++;
    F && F.push({ arr: [...a], range: [l, r], pivot: r, ptr: { i: i + 1, j }, hot: [i], m: `a[${j}] nhỏ hơn ${p}: đổi với a[${i}]` + (i === j ? ' (chính nó)' : '') + ', i tăng 1.' }); i++;
  }
  swap(a, i, r); sw++;
  F && F.push({ arr: [...a], range: [l, r], hot: [i], m: `Đổi chốt với a[${i}]: chốt ${p} về đúng vị trí ${i}.` });
  return { pos: i, sw };
};
const quick = part => input => {
  const a = [...input], F = [{ arr: [...a], m: 'Dãy ban đầu (chỉ số từ 0).' }];
  const go = (l, r) => { if (l < r) { const { pos } = part(a, l, r, F); go(l, pos - 1); go(pos + 1, r); } };
  go(0, a.length - 1); F.push({ arr: [...a], done: a.length, m: 'Mọi đoạn đều chỉ còn 1 phần tử: xong.' });
  return { frames: F, out: a };
};
A.quickHoare = quick(A.hoareOnce); A.quickLomuto = quick(A.lomutoOnce);
A.merge = input => {
  const a = [...input], F = [{ arr: [...a], m: 'Dãy ban đầu.' }];
  const go = (L, R) => {
    const m = (L + R) >> 1; if (L < m) go(L, m); if (m + 1 < R) go(m + 1, R); if (L === R) return;
    const p = a.slice(L, m + 1), q = a.slice(m + 1, R + 1); let i = 0, j = 0;
    while (i < p.length || j < q.length) a[L + i + j] = (i === p.length || (j < q.length && p[i] > q[j])) ? q[j++] : p[i++];
    F.push({ arr: [...a], range: [L, R], hot: Array.from({ length: R - L + 1 }, (_, x) => L + x), m: `Trộn (${J(p)}) với (${J(q)}) thành (${J(a.slice(L, R + 1))}).` });
  };
  if (a.length > 1) go(0, a.length - 1);
  F.push({ arr: [...a], done: a.length, m: 'Xong.' }); return { frames: F, out: a };
};
const sift = (a, i, n, F, cnt, done) => {
  for (;;) {
    const l = 2 * i + 1, r = l + 1; let c = l; if (l >= n) return;
    if (r < n && a[r] > a[l]) c = r;
    if (a[i] >= a[c]) { F && F.push({ arr: [...a], heap: n, hot: [i], from: done, m: `${a[i]} đã lớn hơn hoặc bằng các con: dừng vun.` }); return; }
    swap(a, i, c); cnt.sw++;
    F && F.push({ arr: [...a], heap: n, hot: [i, c], from: done, m: `${a[c]} nhỏ hơn con lớn nhất ${a[i]}: đổi chỗ (lần đổi thứ ${cnt.sw}).` }); i = c;
  }
};
A.makeHeap = (input, F) => {
  const a = [...input], n = a.length, cnt = { sw: 0 };
  F && F.push({ arr: [...a], heap: n, m: `Coi mảng là cây: con của a[i] là a[2i+1], a[2i+2]. Vun từ i = ${(n >> 1) - 1} về 0.` });
  for (let i = (n >> 1) - 1; i >= 0; i--) { F && F.push({ arr: [...a], heap: n, hot: [i], m: `Xét nút i = ${i}, giá trị ${a[i]}.` }); sift(a, i, n, F, cnt, n); }
  return { out: a, sw: cnt.sw };
};
A.heap = input => {
  const F = [], h = A.makeHeap(input, F), a = h.out, n = a.length, cnt = { sw: h.sw }, after = [[...a]];
  F.push({ arr: [...a], heap: n, m: `Đã thành đống max: (${J(a)}), sau ${h.sw} lần đổi. Mảng lúc này chưa được sắp xếp.` });
  for (let i = 1; i < n; i++) {
    swap(a, 0, n - i); cnt.sw++;
    F.push({ arr: [...a], heap: n - i, from: n - i, hot: [0], m: `Đổi gốc với phần tử cuối: ${a[n - i]} về đúng chỗ. Kích thước đống còn ${n - i}.` });
    sift(a, 0, n - i, F, cnt, n - i); after.push([...a]);
  }
  F.push({ arr: [...a], done: n, m: 'Xong.' }); return { frames: F, out: a, after, heapArr: h.out, sw: h.sw };
};

/* ---------- Cây ---------- */
const H = t => t ? 1 + Math.max(H(t.l), H(t.r)) : -1; A.height = H;
const bf = t => H(t.r) - H(t.l); A.bf = bf;
A.pre = (t, o = []) => { if (t) { o.push(t.k); A.pre(t.l, o); A.pre(t.r, o); } return o; };
A.ino = (t, o = []) => { if (t) { A.ino(t.l, o); o.push(t.k); A.ino(t.r, o); } return o; };
A.post = (t, o = []) => { if (t) { A.post(t.l, o); A.post(t.r, o); o.push(t.k); } return o; };
A.level = t => { const o = [], q = t ? [t] : []; while (q.length) { const x = q.shift(); o.push(x.k); x.l && q.push(x.l); x.r && q.push(x.r); } return o; };
const rotL = t => { const r = t.r; t.r = r.l; r.l = t; return r; }, rotR = t => { const l = t.l; t.l = l.r; l.r = t; return l; };
const ins = (t, k) => { if (!t) return { k, l: null, r: null }; if (k < t.k) t.l = ins(t.l, k); else if (k > t.k) t.r = ins(t.r, k); return t; };
A.bstOf = ks => ks.reduce(ins, null);
const has = (t, k) => t && (t.k === k || has(k < t.k ? t.l : t.r, k));
// mode: 'max' = Max(LTree) như code slide, 'min' = Min(RTree)
const del = (t, k, mode, note) => {
  if (!t) return t;
  if (k < t.k) t.l = del(t.l, k, mode, note); else if (k > t.k) t.r = del(t.r, k, mode, note);
  else if (!t.l || !t.r) { note.push(!t.l && !t.r ? `${k} là lá: gỡ thẳng.` : `${k} chỉ có một con: nối con đó lên thay chỗ.`); return t.l || t.r; }
  else if (mode === 'min') { let q = t.r; while (q.l) q = q.l; note.push(`${k} có hai con: thay bằng nút nhỏ nhất của cây con phải là ${q.k}.`); t.k = q.k; t.r = del(t.r, q.k, mode, []); }
  else { let q = t.l; while (q.r) q = q.r; note.push(`${k} có hai con: thay bằng nút lớn nhất của cây con trái là ${q.k}.`); t.k = q.k; t.l = del(t.l, q.k, mode, []); }
  return t;
};
A.bstDel = (t, k, mode = 'max') => del(copy(t), k, mode, []);
A.bst = (ops, mode = 'max') => {
  let t = null; const F = [{ tree: null, m: 'Cây rỗng.' }];
  for (const x of ops) {
    if (x < 0) { const n = []; if (!has(t, -x)) n.push(`Không có khóa ${-x} trong cây.`); t = del(t, -x, mode, n); F.push({ tree: copy(t), m: `Xóa ${-x}. ` + n.join(' ') }); }
    else {
      const path = []; let c = t; while (c && c.k !== x) { path.push(`${x} ${x < c.k ? '<' : '>'} ${c.k}`); c = x < c.k ? c.l : c.r; }
      const dup = !!c; t = ins(t, x); F.push({ tree: copy(t), hot: [x], m: dup ? `${x} đã có trong cây, bỏ qua.` : `Chèn ${x}` + (path.length ? ': ' + path.join(', ') + '.' : ' làm gốc.') });
    }
  }
  F.push({ tree: copy(t), m: `Trước: ${J(A.pre(t))}. Giữa: ${J(A.ino(t))}. Sau: ${J(A.post(t))}. Chiều cao ${H(t)}.` });
  return { frames: F, t };
};
A.avl = (ops, mode = 'max') => {
  let t = null; const F = [{ tree: null, bf: 1, m: 'Cây rỗng.' }], rots = [];
  // Tìm nút lệch thấp nhất rồi quay; lặp vì khi xóa có thể phải quay nhiều nơi
  const fix = (n, up) => {
    if (!n) return n;
    n.l = fix(n.l, up); n.r = fix(n.r, up);
    const b = bf(n); if (Math.abs(b) < 2) return n;
    const c = b < 0 ? n.l : n.r, cb = bf(c), type = b < 0 ? (cb > 0 ? 'LR' : 'LL') : (cb < 0 ? 'RL' : 'RR');
    rots.push({ type, at: n.k });
    up(n, { hot: [n.k], m: `Nút ${n.k} lệch (yếu tố cân bằng ${b > 0 ? '+' : ''}${b}), con ${c.k} có ${cb > 0 ? '+' : ''}${cb}: dạng ${type}.` });
    const k = n.k;
    if (type === 'LR') n.l = rotL(c); if (type === 'RL') n.r = rotR(c);
    n = b < 0 ? rotR(n) : rotL(n);
    up.msg = { LL: `Quay phải tại ${k}.`, RR: `Quay trái tại ${k}.`, LR: `Quay trái tại ${c.k} rồi quay phải tại ${k}.`, RL: `Quay phải tại ${c.k} rồi quay trái tại ${k}.` }[type] + ` ${n.k} lên thay.`;
    up.hot = n.k; return n;
  };
  for (const x of ops) {
    const n = []; if (x < 0) { t = del(t, -x, mode, n); } else t = ins(t, x);
    F.push({ tree: copy(t), bf: 1, hot: [x], m: x < 0 ? `Xóa ${-x}. ${n.join(' ')}` : `Chèn ${x}.` });
    for (let g = 0; g < 20; g++) {
      const before = copy(t), c0 = rots.length; let first = null;
      const up = (n, f) => { if (!first) first = f; };
      // chỉ sửa một chỗ mỗi vòng
      const one = m => { if (!m) return m; m.l = one(m.l); if (rots.length > c0) return m; m.r = one(m.r); if (rots.length > c0) return m; return Math.abs(bf(m)) < 2 ? m : fixOne(m, up); };
      const fixOne = (m, u) => fix(m, u);
      t = one(t); if (rots.length === c0) break;
      F.push({ tree: before, bf: 1, ...first }); F.push({ tree: copy(t), bf: 1, hot: [up.hot], m: up.msg });
    }
  }
  F.push({ tree: copy(t), bf: 1, m: `Trước (NLR): ${J(A.pre(t))}. Chiều cao ${H(t)}. Các phép quay: ${rots.length ? rots.map(r => `${r.type} tại ${r.at}`).join(', ') : 'không có'}.` });
  return { frames: F, t, rots };
};
A.dsw = (ks, slide) => {
  let t = A.bstOf(ks); const F = [{ tree: copy(t), m: 'Cây tìm kiếm ban đầu.' }]; let n = A.pre(t).length, right = 0;
  const d = { k: null, l: null, r: t }; let p = d;
  while (p.r) { if (p.r.l) { const k = p.r.k; p.r = rotR(p.r); right++; F.push({ tree: copy(d.r), hot: [p.r.k], m: `Bước 1: quay phải tại ${k}.` }); } else p = p.r; }
  F.push({ tree: copy(d.r), m: `Hết bước 1: cây suy biến thành chuỗi ${J(A.ino(d.r))} sau ${right} phép quay phải.` });
  const left = c => { const at = []; let q = d; for (let i = 0; i < c && q.r && q.r.r; i++) { at.push(q.r.k); q.r = rotL(q.r); q = q.r; } return at; };
  let total = 0; const doit = (c, w) => { const at = left(c); total += at.length; if (at.length) F.push({ tree: copy(d.r), m: `${w}: quay trái tại ${J(at)} (cách một nút quay một lần).` }); };
  let m;
  if (slide) { m = ((n - 1) >> 1) - 1; const M = m; if (m > 0) { doit(m, `Lần đầu, M = ⌊(${n} − 1)/2⌋ − 1 = ${M}`); while (m >= 1) { doit(m, `M = ${m}`); m >>= 1; } } }
  else { m = 1; while (2 * m + 1 <= n) m = 2 * m + 1; const M = m; if (n - m) doit(n - m, `m = ${M}, quay n − m = ${n - m} lần`); m >>= 1; while (m >= 1) { doit(m, `m = ${m}`); m >>= 1; } }
  F.push({ tree: copy(d.r), m: `Xong. Chiều cao ${H(d.r)}, tổng ${right} phép quay phải và ${total} phép quay trái.` });
  return { frames: F, t: d.r, right, left: total };
};
// Cây biểu thức từ chuỗi trung tố (toán hạng 1 ký tự)
A.expr = s => {
  const pr = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, '^': 3 }, v = [], o = [], F = [];
  const ap = () => { const k = o.pop(), r = v.pop(), l = v.pop(); v.push({ k, l, r }); };
  const snap = m => F.push({ tree: copy(v[v.length - 1]) || null, out: `Ngăn xếp toán tử: ${o.join(' ') || '(rỗng)'}. Số cây con đang chờ: ${v.length}.`, m });
  for (const c of s.replace(/\s/g, '')) {
    if (c === '(') { o.push(c); snap('Gặp (: đẩy vào ngăn xếp.'); }
    else if (c === ')') { while (o.length && o[o.length - 1] !== '(') ap(); o.pop(); snap('Gặp ): ghép cây cho tới dấu ( tương ứng.'); }
    else if (pr[c]) { while (o.length && pr[o[o.length - 1]] && (pr[o[o.length - 1]] > pr[c] || (pr[o[o.length - 1]] === pr[c] && c !== '^'))) ap(); o.push(c); snap(`Toán tử ${c}: ghép các toán tử ưu tiên cao hơn hoặc bằng trước, rồi đẩy ${c}.`); }
    else { v.push({ k: c, l: null, r: null }); snap(`Toán hạng ${c}: thành một nút lá.`); }
  }
  while (o.length) ap(); const t = v[0];
  F.push({ tree: copy(t), m: `Tiền tố: ${A.pre(t).join(' ')}. Hậu tố: ${A.post(t).join(' ')}.` });
  return { frames: F, t };
};

/* ---------- Tìm kiếm ---------- */
A.binary = (a, K) => {
  const F = []; let b = 0, e = a.length - 1, c = 0; const mids = [];
  while (b <= e) {
    const m = (b + e) >> 1; c++; mids.push(a[m]);
    F.push({ arr: [...a], range: [b, e], hot: [m], ptr: { b, m, e }, m: `b = ${b}, e = ${e}, m = ${m}: so ${K} với ${a[m]}. ` + (a[m] === K ? 'Tìm thấy.' : K < a[m] ? 'Nhỏ hơn, sang nửa trái.' : 'Lớn hơn, sang nửa phải.') });
    if (a[m] === K) return { frames: F, pos: m, c, mids }; if (K < a[m]) e = m - 1; else b = m + 1;
  }
  F.push({ arr: [...a], range: [1, 0], m: `b > e: không có ${K} trong dãy. Đã xét ${c} phần tử giữa.` }); return { frames: F, pos: -1, c, mids };
};
A.nextSlide = p => { // đúng quy tắc slide: k lớn nhất, 0<k<j, p[k]≠p[j], p[0..k-1]=p[j-k..j-1]; không có thì 0
  return [...p].map((_, j) => { for (let k = j - 1; k > 0; k--) if (p[k] !== p[j] && p.slice(0, k) === p.slice(j - k, j)) return k; return 0; });
};
A.lps = p => [...p].map((_, j) => { for (let k = j; k > 0; k--) if (p.slice(0, k) === p.slice(j - k + 1, j + 1)) return k; return 0; });
A.kmp = (V, P) => {
  const nx = A.nextSlide(P), F = []; let i = 0, j = 0, cmp = 0;
  F.push({ kmp: { V, P, at: 0 }, table: [['j', ...[...P].map((_, x) => x)], ['P[j]', ...P], ['next[j]', ...nx]], m: 'Tính bảng next trước, chỉ dựa vào mẫu P.' });
  const T = F[0].table;
  while (j < P.length && i - j <= V.length - P.length) {
    const s = i; while (j < P.length && V[i] === P[j]) { i++; j++; cmp++; }
    if (j === P.length) break; cmp++;
    const f = { kmp: { V, P, at: i - j, ok: j, bad: i }, table: T, hotCol: j + 1 };
    if (j === 0) { F.push({ ...f, m: `Lệch ngay ký tự đầu (V[${i}]): tăng i.` }); i++; }
    else { F.push({ ...f, m: `Khớp ${j} ký tự, lệch tại V[${i}] ≠ P[${j}]: giữ i = ${i}, j = next[${j}] = ${nx[j]}.` }); j = nx[j]; }
  }
  const pos = j === P.length ? i - j : -1;
  F.push({ kmp: { V, P, at: pos < 0 ? 0 : pos, ok: pos < 0 ? 0 : P.length }, table: T, m: pos < 0 ? 'Không tìm thấy mẫu.' : `Tìm thấy P tại vị trí ${pos}, sau ${cmp} phép so sánh ký tự.` });
  return { frames: F, pos, next: nx, cmp };
};
A.hash = (keys, m, mode) => {
  const F = [], T = Array(m).fill(null), chains = Array.from({ length: m }, () => []), probes = {}; let col = 0;
  const step = { linear: (k, i) => i, quad: (k, i) => i * i, quad2: (k, i) => i + i * i, double: (k, i) => i * (1 + k % (m - 1)) }[mode];
  const fr = (hot, msg) => F.push(mode === 'chain' ? { buckets: chains.map(c => [...c]), hot, m: msg } : { arr: T.map(x => x ?? ''), hot, idx: 1, m: msg });
  fr([], `Bảng rỗng, m = ${m}, h(k) = k mod ${m}.`);
  for (const k of keys) {
    const h = k % m;
    if (mode === 'chain') { if (chains[h].length) col++; chains[h].push(k); fr([h], `${k} mod ${m} = ${h}: thêm vào cuối danh sách của ô ${h}.`); continue; }
    const tr = []; let ok = -1;
    for (let i = 0; i < m; i++) { const x = (h + step(k, i)) % m; tr.push(x); if (T[x] === null) { ok = x; break; } col++; }
    probes[k] = tr; if (ok >= 0) T[ok] = k;
    fr(ok >= 0 ? [ok] : [], ok < 0 ? `${k}: thử hết ${m} lần (${J(tr)}) không có ô trống, tràn.` : tr.length === 1 ? `${k} mod ${m} = ${h}: ô ${h} trống, đặt vào.` : `${k} mod ${m} = ${h}: thử lần lượt ô ${J(tr)}, đặt vào ô ${ok}.`);
  }
  return { frames: F, T, chains, probes, col };
};

/* ---------- Đồ thị ---------- */
A.parseG = s => {
  const E = [], V = new Set();
  for (const m of s.matchAll(/([A-Za-z0-9]+)\s*(-|>)\s*([A-Za-z0-9]+)(?:\s*:\s*(\d+))?/g)) { E.push({ u: m[1], v: m[3], d: m[2] === '>', w: m[4] === undefined ? null : +m[4] }); V.add(m[1]); V.add(m[3]); }
  const cmp = (a, b) => (isNaN(a) || isNaN(b)) ? (a < b ? -1 : 1) : a - b;
  return { V: [...V].sort(cmp), E, cmp };
};
A.adj = (G, u) => { const r = new Map(); for (const e of G.E) { if (e.u === u) r.set(e.v, e.w ?? 1); if (!e.d && e.v === u) r.set(e.u, e.w ?? 1); } return [...r].sort((a, b) => G.cmp(a[0], b[0])); };
A.dfs = (G, s) => {
  const vis = [], F = [{ g: { vis: [], used: [] }, m: `Bắt đầu từ ${s}. Trong các đỉnh kề, đi vào đỉnh nhỏ hơn trước.` }], used = [], st = [];
  const go = u => { vis.push(u); st.push(u); F.push({ g: { vis: [...vis], hot: u, used: [...used] }, out: `Ngăn xếp gọi: ${st.join(' → ')}`, m: `Thăm ${u}. Thứ tự: ${J(vis)}.` });
    for (const [v] of A.adj(G, u)) if (!vis.includes(v)) { used.push([u, v]); go(v); }
    st.pop(); if (st.length) F.push({ g: { vis: [...vis], hot: st[st.length - 1], used: [...used] }, out: `Ngăn xếp gọi: ${st.join(' → ')}`, m: `${u} hết đỉnh kề chưa thăm: quay về ${st[st.length - 1]}.` }); };
  go(s); return { frames: F, order: vis };
};
A.bfs = (G, s) => {
  const vis = [], q = [s], seen = new Set([s]), used = [], F = [{ g: { vis: [], used: [], q: [s] }, out: `Hàng đợi: ${s}`, m: `Đưa ${s} vào hàng đợi.` }];
  while (q.length) { const u = q.shift(), add = []; vis.push(u); for (const [v] of A.adj(G, u)) if (!seen.has(v)) { seen.add(v); q.push(v); add.push(v); used.push([u, v]); }
    F.push({ g: { vis: [...vis], hot: u, used: [...used], q: [...q] }, out: `Hàng đợi: ${q.join(', ') || '(rỗng)'}`, m: `Lấy ${u} ra và thăm. ` + (add.length ? `Thêm ${J(add)} vào cuối hàng đợi.` : 'Không có đỉnh mới.') + ` Thứ tự: ${J(vis)}.` }); }
  return { frames: F, order: vis };
};
A.dijkstra = (G, s) => {
  const D = {}, P = {}, Fx = []; G.V.forEach(v => D[v] = Infinity); D[s] = 0;
  const show = x => x === Infinity ? '∞' : x, rows = [['F', ...G.V]], F = [], used = () => Object.entries(P).map(([v, u]) => [u, v]);
  while (Fx.length < G.V.length) {
    const u = G.V.filter(v => !Fx.includes(v)).reduce((a, b) => D[b] < D[a] ? b : a); if (D[u] === Infinity) break;
    Fx.push(u); const ch = [];
    for (const [v, w] of A.adj(G, u)) if (!Fx.includes(v) && D[u] + w < D[v]) { ch.push(`dist[${v}]: ${show(D[v])} → ${D[u] + w}`); D[v] = D[u] + w; P[v] = u; }
    rows.push([`+${u}`, ...G.V.map(v => show(D[v]) + (P[v] ? ` (${P[v]})` : ''))]);
    F.push({ g: { vis: [...Fx], hot: u, used: used() }, table: rows.map(r => [...r]), hotRow: rows.length - 1, m: `Đưa ${u} vào F với dist = ${D[u]}. ` + (ch.length ? 'Cập nhật ' + ch.join('; ') + '.' : 'Không có gì để cập nhật.') });
  }
  const path = v => { const p = [v]; while (P[p[0]]) p.unshift(P[p[0]]); return p; };
  F.push({ g: { vis: Fx, used: used() }, table: rows, m: 'Đường đi ngắn nhất: ' + G.V.filter(v => v !== s && D[v] < Infinity).map(v => `${path(v).join('→')} (${D[v]})`).join('; ') + '.' });
  return { frames: F, D, P, order: Fx, path };
};
const comp = (V, T) => { const p = {}; V.forEach(v => p[v] = v); const f = x => p[x] === x ? x : f(p[x]); T.forEach(e => p[f(e.u)] = f(e.v)); return f; };
A.kruskal = G => {
  const S = G.E.map((e, i) => ({ ...e, i })).sort((a, b) => a.w - b.w || a.i - b.i), T = [], no = [], F = [{ g: { vis: [], used: [] }, m: 'Sắp cạnh tăng dần: ' + S.map(e => `${e.u}–${e.v} (${e.w})`).join(', ') + '.' }];
  for (const e of S) { if (T.length === G.V.length - 1) break; const f = comp(G.V, T), ok = f(e.u) !== f(e.v); if (ok) T.push(e); else no.push(e);
    F.push({ g: { vis: [], used: T.map(x => [x.u, x.v]), bad: ok ? null : [e.u, e.v] }, m: ok ? `Chọn ${e.u}–${e.v} (${e.w}). Đã có ${T.length}/${G.V.length - 1} cạnh, tổng ${T.reduce((s, x) => s + x.w, 0)}.` : `Bỏ ${e.u}–${e.v} (${e.w}) vì tạo chu trình.` }); }
  const W = T.reduce((s, x) => s + x.w, 0); F.push({ g: { vis: G.V, used: T.map(x => [x.u, x.v]) }, m: `Đủ ${T.length} cạnh. Tổng trọng số cây khung cực tiểu: ${W}.` });
  return { frames: F, T, W, no };
};
A.prim = (G, s) => {
  const I = [s], T = [], F = [{ g: { vis: [s], hot: s, used: [] }, m: `Bắt đầu từ ${s}.` }];
  while (I.length < G.V.length) { const c = G.E.filter(e => I.includes(e.u) !== I.includes(e.v)).sort((a, b) => a.w - b.w); if (!c.length) break; const e = c[0], x = I.includes(e.u) ? e.v : e.u; I.push(x); T.push(e);
    F.push({ g: { vis: [...I], hot: x, used: T.map(y => [y.u, y.v]) }, m: `Các cạnh nối ra ngoài: ${c.map(y => `${y.u}–${y.v} (${y.w})`).join(', ')}. Chọn ${e.u}–${e.v} (${e.w}), kết nạp ${x}.` }); }
  const W = T.reduce((q, x) => q + x.w, 0); F.push({ g: { vis: I, used: T.map(y => [y.u, y.v]) }, m: `Xong. Tổng trọng số: ${W}. Thứ tự kết nạp: ${J(I)}.` });
  return { frames: F, T, W, order: I };
};
A.bellman = (G, s) => {
  const D = {}; G.V.forEach(v => D[v] = Infinity); D[s] = 0; const arcs = G.E.flatMap(e => e.d ? [e] : [e, { u: e.v, v: e.u, w: e.w }]), sh = x => x === Infinity ? '∞' : x, rows = [['Vòng', ...G.V], ['0', ...G.V.map(v => sh(D[v]))]], F = [{ g: { vis: [s], used: [] }, table: rows.map(r => [...r]), m: 'Khởi tạo.' }];
  for (let i = 1; i < G.V.length; i++) { let c = 0; for (const e of arcs) if (D[e.u] + e.w < D[e.v]) { D[e.v] = D[e.u] + e.w; c++; } rows.push([i, ...G.V.map(v => sh(D[v]))]); F.push({ g: { vis: G.V.filter(v => D[v] < Infinity), used: [] }, table: rows.map(r => [...r]), hotRow: rows.length - 1, m: `Vòng ${i}: nới lỏng mọi cung, ${c} lần cập nhật.` + (c ? '' : ' Không đổi gì nên dừng sớm được.') }); if (!c) break; }
  return { frames: F, D };
};

/* ---------- Ngăn xếp, hàng đợi, đệ quy ---------- */
A.lifo = (ops, kind) => {
  const s = [], out = [], F = [{ arr: [], line: kind, m: kind === 'stack' ? 'Ngăn xếp rỗng. Đỉnh ở bên phải.' : 'Hàng đợi rỗng. Đầu ở bên trái, cuối ở bên phải.' }];
  for (const x of ops) { if (x === '-') { const v = s.length ? (kind === 'stack' ? s.pop() : s.shift()) : null; if (v !== null) out.push(v); F.push({ arr: [...s], line: kind, out: `Đã lấy ra: ${J(out) || '(chưa có)'}`, m: v === null ? 'Đang rỗng, không lấy ra được.' : `Lấy ra ${v}.` }); } else { s.push(x); F.push({ arr: [...s], line: kind, hot: [s.length - 1], out: `Đã lấy ra: ${J(out) || '(chưa có)'}`, m: `Thêm ${x}.` }); } }
  return { frames: F, out, left: s };
};
A.hanoi = n => {
  const P = { A: Array.from({ length: n }, (_, i) => n - i), B: [], C: [] }, sn = () => ({ A: [...P.A], B: [...P.B], C: [...P.C] }), F = [{ pegs: sn(), n, m: `${n} đĩa ở cột A, cần chuyển sang C.` }]; let c = 0; const mv = [];
  const go = (k, a, b, d) => { if (!k) return; go(k - 1, a, d, b); const x = P[a].pop(); P[d].push(x); c++; mv.push(a + d); F.push({ pegs: sn(), n, m: `Bước ${c}/${2 ** n - 1}: chuyển đĩa ${x} từ ${a} sang ${d}.` }); go(k - 1, b, a, d); };
  go(n, 'A', 'B', 'C'); return { frames: F, moves: mv };
};
A.fact = n => {
  const F = [], st = []; for (let k = n; k > 1; k--) { st.push(`${k} × Fact(${k - 1})`); F.push({ calls: [...st], m: `Gọi Fact(${k}): chưa tính được, cất vào ngăn xếp và gọi Fact(${k - 1}).` }); }
  let r = 1; F.push({ calls: [...st, 'Fact(1) = 1'], m: 'Gặp trường hợp cơ sở: trả về 1, bắt đầu quay lui.' });
  for (let k = 2; k <= n; k++) { st.pop(); r *= k; F.push({ calls: [...st, `Fact(${k}) = ${r}`], m: `Quay lui: Fact(${k}) = ${k} × ${r / k} = ${r}.` }); } return { frames: F, r };
};
A.rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
globalThis.A = A;
}
