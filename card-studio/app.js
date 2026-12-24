{
const $ = id => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Inside the iPhone app, native code saves files and photos, plays haptics and sends phone movement (see ios/Wajh). */
const nat = window.webkit?.messageHandlers?.wajh, boot = window.wajhBoot || {}, tell = m => nat ? nat.postMessage(m) : Promise.resolve(null), buzz = k => { tell({ do: 'buzz', k }).catch(() => {}); };
const alone = !nat && window.top === window.self && !window.claude;   // running from its own address, not inside claude.ai

const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
Object.assign(EN, { all: 'All', custom: 'Your design', added: 'Added to your wallet', removed: 'Card removed', undo: 'Undo', hold1: 'Hold near the reader', ready: 'This is your card', idea: 'A calm night over the desert, gold moon', thinking: 'Designing…', aifail: 'That didn\'t work. Try again in a moment.', saved: 'Saved', nosave: 'Saving was blocked here. Press and hold the picture instead.', badphoto: 'That picture could not be opened. Try a JPEG or PNG.', here: 'Your wallet is kept in this browser.', sync: 'Your wallet is saved to your account. Cards with a photo stay on this device.', full: 'This browser is out of space, so the card was not kept. Save its image instead.', namePh: 'Your name', inPhotos: 'Saved to Photos', denied: 'Allow Wajh to add photos in Settings, then try again.', phone: 'Your wallet is kept on this iPhone.' });
const AR = { brand: 'وجه', starter: 'نماذج للبداية. أضف تصميمًا ليحل محلها.', hint: 'اسحب البطاقة لتصفّح التصاميم', shuffle: 'فاجئني', add: 'أضف للمحفظة', tilt: 'إمالة', skins: 'التصاميم', studio: 'الاستوديو', wallet: 'المحفظة', none: 'لا توجد تصاميم مطابقة. ألغِ أحد الفلاتر.', make: 'صمّمها على ذوقك', ai: 'اوصف البطاقة وكلود يصمّمها', go: 'صمّم', photo: 'صورتك الخاصة', pick: 'اختر صورة', nophoto: 'إزالة الصورة', zoom: 'تكبير', px: 'يمين ويسار', py: 'أعلى وأسفل', pattern: 'النقشة', size: 'الحجم', seed: 'شكل جديد', colours: 'الألوان', finish: 'اللمسة', border: 'الإطار', emblem: 'الشعار', text: 'نص على البطاقة', texttip: 'في الزاوية العليا ليظهر حتى والبطاقات متراكمة. لا تكتب رقم بطاقتك هنا أبدًا.', chip: 'إظهار الشريحة', tap: 'جرّبها عند الجهاز', save: 'احفظها أو ضعها على الآيفون', edit: 'عدّل في الاستوديو', front: 'انقلها للأمام', del: 'إزالة', demo: 'معاينة فقط، لا تتم أي عملية دفع', again: 'أعد العرض', sh1: 'احفظ بطاقتك', hold: 'على الجوال يمكنك أيضًا الضغط مطولًا على الصورة لحفظها.', png: 'احفظ صورة البطاقة', wallp: 'احفظها كخلفية', real: 'ضعها على بطاقتك الحقيقية', r0: 'لا تتيح Apple للتطبيقات طريقة رسمية لتغيير صورة بطاقة البنك، فالبنك هو من يختارها. توجد أدوات غير رسمية تغيّرها من الكمبيوتر.', r1: 'احفظ صورة البطاقة أعلاه. مقاسها \u20661536 × 969\u2069 بكسل، وهو مقاس صور بطاقات Wallet.', r2: 'على الكمبيوتر، افتح أداة تغيير صور البطاقات ووصّل الآيفون بالكيبل.', r3: 'اختر بطاقتك هناك، ثم اختر هذه الصورة وطبّقها.', tools: 'أدوات مفتوحة المصدر لذلك:', risk: 'هذه الأدوات من مطورين آخرين ولم نختبرها. تأكد أن الأداة تدعم إصدار iOS لديك وخذ نسخة احتياطية أولًا. قد يوقفها تحديث iOS أو يعيد صورة البنك. لا يمكن تغيير Apple Card بهذه الطريقة.', all: 'الكل', custom: 'تصميمك', added: 'أضيفت إلى محفظتك', removed: 'أزيلت البطاقة', undo: 'تراجع', hold1: 'قرّبه من الجهاز', ready: 'هذه بطاقتك', idea: 'ليلة هادئة فوق الصحراء وقمر ذهبي', thinking: 'جارٍ التصميم…', aifail: 'لم ينجح ذلك. حاول بعد قليل.', saved: 'تم الحفظ', nosave: 'الحفظ غير متاح هنا. اضغط مطولًا على الصورة بدلًا من ذلك.', badphoto: 'تعذّر فتح الصورة. جرّب JPEG أو PNG.', here: 'محفظتك محفوظة في هذا المتصفح.', sync: 'محفظتك محفوظة في حسابك. البطاقات التي فيها صورة تبقى على هذا الجهاز.', full: 'لا توجد مساحة في المتصفح فلم تُحفظ البطاقة. احفظ صورتها بدلًا من ذلك.', namePh: 'اسمك', share: 'مشاركة أو AirDrop', inPhotos: 'حُفظت في الصور', denied: 'اسمح لوجه بإضافة الصور من الإعدادات ثم حاول مجددًا.', phone: 'محفظتك محفوظة على هذا الآيفون.' };

const store = nat ? { get: k => boot[k] ?? null, set(k, v) { boot[k] = v; tell({ do: 'set', k, v: JSON.stringify(v) }).catch(() => k === 'cards' && toast(t('full'))); return true; } } : { get(k) { try { return JSON.parse(localStorage.getItem('wajh.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('wajh.' + k, JSON.stringify(v)); return true; } catch { return false; } } };

/* Anything loaded from storage or written by Claude is checked against the known options. */
const num = (v, a, b, d) => Number.isFinite(+v) && v !== null ? Math.min(b, Math.max(a, +v)) : d;
const clean = d => { d = d || {}; const o = {
  f: FAM[d.f] ? d.f : 'dunes', c: [0, 1, 2, 3].map(i => /^#[0-9a-f]{6}$/i.test(d.c?.[i]) ? d.c[i] : PAL.lapis[i + 2]), s: num(d.s, 0, 1e9, 1) | 0, k: num(d.k, .6, 1.8, 1),
  m: FIN[d.m] ? d.m : 'matte', e: EMB[d.e] ? d.e : 'none', z: num(d.z, .5, 2.2, 1), n: String(d.n || '').replace(/[\d٠-٩][\d٠-٩ -]{4,}/g, '').slice(0, 24), b: BOR[d.b] ? d.b : 'none', h: !!d.h };
  if (/^data:image\/(jpeg|png|webp);base64,/.test(d.ph)) Object.assign(o, { ph: d.ph, px: num(d.px, 0, 1, .5), py: num(d.py, 0, 1, .5), pz: num(d.pz, 1, 3, 1) }); return o; };
const same = (a, b) => JSON.stringify(clean(a)) === JSON.stringify(clean(b));

let lang = store.get('lang') || (/^ar/i.test(navigator.language) ? 'ar' : 'en'), view = 'skins';
let cur = clean(store.get('draft') || DESIGNS.find(x => x.id === 'sadu-crimson').d), past = [], next = [];
let cards = (store.get('cards') || []).map(x => ({ id: String(x.id), o: +x.o || 0, d: clean(x.d), u: x.u })), sel = null, fam = '', hue = '';
let db = null, home = '', dl = null, ask = null;
const t = k => (lang === 'ar' ? AR[k] : EN[k]) ?? EN[k], L = a => a[lang === 'ar' ? 1 : 0];
const title = d => { const x = !d.ph && DESIGNS.find(x => x.d.f === d.f && x.d.c.join() === d.c.join()); return x ? (lang === 'ar' ? `${L(FAM[x.d.f])} ${L(PAL[x.p])}` : `${L(PAL[x.p])} ${L(FAM[x.d.f]).toLowerCase()}`) : d.n || t('custom'); };
const newCard = () => { const c = document.createElement('div'); c.className = 'card'; c.append(document.createElement('canvas')); return c; };

/* The page takes its colour from the card: dark cards sit on a lit field, pale cards on a deep one. */
function field(d) {
  const dark = lum(mix(d.c[0], d.c[1], .4)) < .2; const src = [d.c[1], d.c[2], d.c[0]].sort((a, b) => sat(b) - sat(a))[0];
  let f = dark ? mix(src, '#ffffff', .5) : mix(src, '#000000', .6); for (let i = 0; i < 12 && (dark ? lum(f) < .4 : lum(f) > .06); i++) f = mix(f, dark ? '#ffffff' : '#000000', .15);
  const s = document.documentElement.style; s.setProperty('--field', f); s.setProperty('--on', dark ? '#141214' : '#ffffff'); bar(f, !dark); return f;
}
function bar(c, light) { tell({ do: 'bar', c, light }).catch(() => {}); }   // status bar colour
const sat = h => { const c = hex(h); return Math.max(...c) - Math.min(...c); };

const faces = $$('.face'); let topF = 0, busy = 0, away = false;
function hero(dir) {
  const d = cur, w = Math.min(1536, Math.round((($('hero').clientWidth || 340) * Math.min(devicePixelRatio || 1, 3)) / 64) * 64 || 960);
  if (dir) { topF ^= 1; faces[topF].style.zIndex = 1; faces[topF ^ 1].style.zIndex = 0; }
  const f = faces[topF]; f.classList.toggle('holo', d.m === 'holo'); if (!dir) faces[topF ^ 1].style.visibility = 'hidden';
  f.style.visibility = ''; paint(f.firstElementChild, d, w);
  if (dir && !calm) { faces[topF ^ 1].style.visibility = ''; f.animate([{ transform: `translateY(${dir * -46}%) scale(.95)`, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => { faces[topF ^ 1].style.visibility = 'hidden'; faces[topF].style.visibility = ''; }; }
  else faces[topF ^ 1].style.visibility = 'hidden';
  $('name').textContent = $('mname').textContent = title(d); mini(dir); field(view === 'wallet' && sel ? shown().find(x => x.id === sel)?.d || d : d);
}
/* On a phone the current card shrinks into the top bar once the big one scrolls away. */
const narrow = matchMedia('(max-width:899px)');
function mini(dir) { const on = away && view === 'skins' && narrow.matches; document.body.classList.toggle('mini', on); if (!on) return; const c = $('mini').querySelector('.card'); paint(c.firstChild, cur, 280); if (dir && !calm) c.animate([{ transform: 'translateY(-50%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 200); }
const seen = new IntersectionObserver(e => { away = !e[e.length - 1].isIntersecting; mini(); }, { rootMargin: '-64px 0px 0px' });
$('mtop').onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); $('madd').onclick = () => $('add').click();
let raf, saver; const live = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => hero()); clearTimeout(saver); saver = setTimeout(() => store.set('draft', cur), 400); };
function put(d, dir, keep) { if (!keep) { past.push(cur); if (past.length > 60) past.shift(); next = []; } cur = clean(d); hero(dir); store.set('draft', cur); marks(); if (view === 'studio') fields(); }

/* Skins */
const list = () => DESIGNS.filter(x => (!fam || x.d.f === fam) && (!hue || x.p === hue));
const lazy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lazy.unobserve(e.target); paint(e.target.querySelector('canvas'), DESIGNS.find(x => x.id === e.target.dataset.id).d, 400); } }), { rootMargin: '300px' });
function skins() {
  $('fams').replaceChildren(...[['', [EN.all, AR.all]], ...Object.entries(FAM)].map(([k, v]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = L(v); b.setAttribute('aria-pressed', fam === k); b.onclick = () => { fam = k; $$('.chip', $('fams')).forEach(x => x.setAttribute('aria-pressed', x === b)); grid(); }; return b; }));
  $('hues').replaceChildren(...Object.entries(PAL).map(([k, v]) => { const b = document.createElement('button'); b.className = 'dot'; b.style.background = `linear-gradient(135deg,${v[2]} 50%,${v[3]} 50%)`; b.ariaLabel = L(v); b.title = L(v); b.setAttribute('aria-pressed', hue === k); b.onclick = () => { hue = hue === k ? '' : k; $$('.dot', $('hues')).forEach(x => x.setAttribute('aria-pressed', x === b && !!hue)); grid(); }; return b; }));
  grid();
}
function grid() {
  const xs = list(); $('none').hidden = !!xs.length;
  $('grid').replaceChildren(...xs.map(x => { const b = document.createElement('button'), s = document.createElement('span'); b.dataset.id = x.id; s.textContent = title(x.d); b.append(newCard(), s); b.onclick = () => put(x.d, 1); lazy.observe(b); return b; })); marks();
}
const marks = () => { $$('#grid button').forEach(b => b.setAttribute('aria-pressed', same(DESIGNS.find(x => x.id === b.dataset.id).d, cur))); $('undo').disabled = !past.length; $('redo').disabled = !next.length; };
function step(n) { const xs = list().length ? list() : DESIGNS, i = xs.findIndex(x => same(x.d, cur)); buzz('tick'); put(xs[((i < 0 ? (n > 0 ? 0 : -1) : i + n) + xs.length) % xs.length].d, n > 0 ? 1 : -1); }
$('shuffle').onclick = () => {
  if (busy) return; const xs = list().length > 1 ? list() : DESIGNS, was = cur; past.push(was); next = []; let i = 0; const n = calm ? 1 : 15; busy = 1; let last = -1;
  (function go() { let q; do q = Math.floor(Math.random() * xs.length); while (q === last); last = q; buzz('tick'); put(xs[q].d, 1, true); if (++i < n) setTimeout(go, 70 + (i / n) ** 3 * 330); else busy = 0; })();
};

/* Tilt and swipe */
{ const h = $('hero'); let x0 = null, y0;
  const tilt = (u, v) => { for (const s of [h.style, $('pay').querySelector('.card').style]) { s.setProperty('--ry', (u - .5) * 22 + 'deg'); s.setProperty('--rx', (.5 - v) * 18 + 'deg'); s.setProperty('--mx', u * 100 + '%'); s.setProperty('--my', v * 100 + '%'); } }, rest = () => ['--rx', '--ry', '--mx', '--my'].forEach(p => h.style.removeProperty(p));
  h.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; h.setPointerCapture(e.pointerId); };
  h.onpointermove = e => { if (calm) return; const b = h.getBoundingClientRect(); tilt(Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))); };
  h.onpointerup = e => { const dx = e.clientX - x0; if (x0 !== null && view === 'skins' && !busy && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - y0)) step(dx < 0 ? 1 : -1); x0 = null; if (e.pointerType !== 'mouse') rest(); };
  h.onpointercancel = h.onpointerleave = () => { x0 = null; rest(); };
  h.onkeydown = e => { const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (n && view === 'skins' && !busy) { e.preventDefault(); step(n); } };
  if (nat && !calm) window.wajhTilt = (u, v) => { if (x0 === null && view !== 'wallet' || $('pay').open) tilt(u, v); };
  if (alone && !calm && 'DeviceOrientationEvent' in window && matchMedia('(pointer:coarse)').matches) { $('tilt').hidden = false; $('tilt').onclick = async () => { try { if (DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return; let b0 = null; addEventListener('deviceorientation', e => { if (e.gamma === null) return; b0 ??= e.beta; tilt(Math.min(1, Math.max(0, .5 + e.gamma / 60)), Math.min(1, Math.max(0, .5 + (e.beta - b0) / 60))); }); $('tilt').hidden = true; } catch {} }; }
}

/* Studio */
const press = (box, items, key, make) => $(box).replaceChildren(...items.map(([k, v]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; make(b, v, k); b.onclick = () => put({ ...cur, [key]: k, ...(key === 'f' ? { ph: null } : {}) }); return b; }));
function studio() {
  press('pats', Object.entries(FAM), 'f', (b, v) => { const s = document.createElement('span'); s.textContent = L(v); b.append(newCard(), s); });
  press('fin', Object.entries(FIN), 'm', (b, v) => { b.className = 'chip'; b.textContent = L(v); }); press('bor', Object.entries(BOR), 'b', (b, v) => { b.className = 'chip'; b.textContent = L(v); });
  press('embs', Object.entries(EMB), 'e', (b, v, k) => { b.ariaLabel = b.title = L(v); if (v[2]) b.innerHTML = `<svg viewBox="0 0 100 100"><path d="${v[2]}"/></svg>`; else b.textContent = k === 'mono' ? (lang === 'ar' ? 'أ ب' : 'AB') : L(v); });
  $('pals').replaceChildren(...Object.entries(PAL).map(([k, v]) => { const b = document.createElement('button'); b.className = 'dot'; b.dataset.k = v.slice(2).join(); b.style.background = `conic-gradient(${v.slice(2).map((c, i) => `${c} ${i * 25}% ${i * 25 + 25}%`).join()})`; b.ariaLabel = b.title = L(v); b.onclick = () => put({ ...cur, c: v.slice(2) }); return b; }));
  $('wells').replaceChildren(...[0, 1, 2, 3].map(i => { const e = document.createElement('input'); e.type = 'color'; e.id = 'c' + i; e.ariaLabel = `${t('colours')} ${i + 1}`; let was; e.oninput = () => { was ??= cur; cur = { ...cur, c: cur.c.map((c, j) => j === i ? e.value : c) }; live(); }; e.onchange = () => { if (was) { past.push(was); next = []; was = null; } marks(); fields(); }; return e; }));
  $('n').placeholder = t('namePh'); $('idea').placeholder = t('idea');
}
let patKey = '';
function fields() {
  [['pats', 'f'], ['fin', 'm'], ['bor', 'b'], ['embs', 'e']].forEach(([b, k]) => $$('button', $(b)).forEach(x => x.setAttribute('aria-pressed', x.dataset.k === cur[k] && !(k === 'f' && cur.ph)))); $$('button', $('pals')).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cur.c.join()));
  cur.c.forEach((c, i) => $('c' + i).value = c); ['k', 'z', 'px', 'py', 'pz'].forEach(k => $(k).value = cur[k] ?? (k === 'pz' ? 1 : .5)); if ($('n') !== document.activeElement) $('n').value = cur.n; $('h').checked = cur.h; $('pctl').hidden = $('nophoto').hidden = !cur.ph; $('z').disabled = cur.e === 'none'; marks();
  const key = cur.c.join() + lang; if (key !== patKey) { patKey = key; $$('#pats button').forEach(b => paint(b.querySelector('canvas'), { f: b.dataset.k, c: cur.c, s: 7, k: 1.5, m: 'matte' }, 220)); }
}
['k', 'z', 'px', 'py', 'pz', 'n', 'h'].forEach(k => { const e = $(k); let was; e.addEventListener('input', () => { was ??= cur; cur = clean({ ...cur, [k]: k === 'h' ? e.checked : k === 'n' ? e.value : +e.value }); live(); }); e.addEventListener('change', () => { if (was) { past.push(was); next = []; was = null; } if (k === 'n') e.value = cur.n; marks(); }); });
$('seed').onclick = () => put({ ...cur, s: Math.floor(Math.random() * 1e6), ph: null });
$('undo').onclick = () => { if (past.length) { next.push(cur); put(past.pop(), 0, true); } }; $('redo').onclick = () => { if (next.length) { past.push(cur); put(next.pop(), 0, true); } };
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && view === 'studio' && !/^(text|)$/.test(document.activeElement.type ?? 'x')) { e.preventDefault(); $(e.shiftKey ? 'redo' : 'undo').click(); } });
$('nophoto').onclick = () => put({ ...cur, ph: null });
$('file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f); try { const i = await loadPhoto(u), s = Math.min(1, 1536 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); put({ ...cur, ph: c.toDataURL('image/jpeg', .84), px: .5, py: .5, pz: 1 }); } catch { toast(t('badphoto')); } photos.delete(u); URL.revokeObjectURL(u); };
$('ai').onsubmit = async e => {
  e.preventDefault(); const q = $('idea').value.trim() || t('idea'); $('aigo').disabled = true; $('aimsg').textContent = t('thinking');
  try { const r = await ask.json(`Design the face of a card for this idea: ${JSON.stringify(q)}\nAnswer with JSON only: {"f":pattern,"c":[4 hex colours],"k":pattern size 0.6-1.8,"m":finish,"e":emblem,"z":emblem size 0.5-2.2,"b":border,"n":short text or ""}\npattern: ${Object.keys(FAM).join(', ')} (sadu = Bedouin weaving, zellige = star tiles, night = stars and moon, contour = map lines, facet = low-poly, blocks = Bauhaus shapes)\nfinish: ${Object.keys(FIN).join(', ')}\nemblem: ${Object.keys(EMB).join(', ')} (mono = initials of n)\nborder: ${Object.keys(BOR).join(', ')}\nColours are #rrggbb in this order: deep base, mid tone, accent, line colour. Line must contrast strongly with base. Use "none" for emblem unless it helps. Only fill n if the idea asks for words.`, { cache: false });
    if (!FAM[r?.f]) throw 0; put({ ...r, s: Math.floor(Math.random() * 1e6) }, 1); $('aimsg').textContent = ''; } catch { $('aimsg').textContent = t('aifail'); } $('aigo').disabled = false; };

/* Wallet: the last card is at the front */
const starters = ['sadu-crimson', 'metal-silver', 'zellige-emerald', 'night-lapis'].map(id => ({ id: 's-' + id, d: clean(DESIGNS.find(x => x.id === id).d) }));
const shown = () => cards.length ? cards : starters;
function wallet() {
  const xs = shown(); if (!xs.some(x => x.id === sel)) sel = xs[xs.length - 1].id;
  $('stack').className = cards.length ? '' : 'starter'; $('stack').replaceChildren(...xs.map(x => { const b = document.createElement('button'), c = newCard(); b.className = x.id === sel ? 'on' : ''; b.ariaLabel = title(x.d); b.setAttribute('aria-pressed', x.id === sel); b.append(c); paint(c.firstChild, x.d, 720); b.onclick = () => { sel = x.id; $$('#stack button').forEach(q => { q.className = q === b ? 'on' : ''; q.setAttribute('aria-pressed', q === b); }); pick(); }; return b; })); pick(); badge();
}
const at = () => shown().find(x => x.id === sel) || shown()[0], badge = () => { $('count').textContent = cards.length; $('count').hidden = !cards.length; };
const pick = () => { $('wname').textContent = title(at().d); field(at().d); const s = !cards.length; $('del').hidden = s; $('front').hidden = s; $('front').disabled = at() === shown()[shown().length - 1]; $('where').textContent = t(nat ? 'phone' : db ? 'sync' : 'here'); };
const keep = () => store.set('cards', cards), doc = x => db.doc(`data/users/${home}/${x.id}`);
const push = async x => { if (!db || x.d.ph) return; try { await doc(x).set({ o: x.o, d: JSON.stringify(x.d) }); delete x.u; keep(); } catch {} };
$('add').onclick = () => { const x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), o: Date.now(), d: clean(cur), u: 1 }; cards.push(x); if (!keep()) { cards.pop(); keep(); return toast(t('full')); } push(x); buzz('done'); sel = x.id; badge(); toast(t('added'), t('wallet'), () => go('wallet')); };
$('front').onclick = () => { const x = at(); x.o = Date.now(); x.u = 1; cards.sort((a, b) => a.o - b.o); keep(); push(x); wallet(); };
$('edit').onclick = () => { const d = at().d; go('studio'); put(d, 1); };
$('del').onclick = () => { const x = at(); cards = cards.filter(q => q !== x); keep(); if (db && !x.d.ph) doc(x).delete().catch(() => {}); wallet(); toast(t('removed'), t('undo'), () => { x.u = 1; cards.push(x); cards.sort((a, b) => a.o - b.o); keep(); push(x); sel = x.id; wallet(); }); };

/* Reader preview */
let timer; const play = () => { const p = $('pay'); p.classList.remove('done'); $('paymsg').textContent = t('hold1'); clearTimeout(timer); timer = setTimeout(() => { p.classList.add('done'); $('paymsg').textContent = t('ready'); }, 2300); };
$('tap').onclick = () => { const x = at(), p = $('pay'); paint(p.querySelector('.card canvas'), x.d, 1152); $('peek').replaceChildren(...shown().filter(q => q !== x).slice(-3).map((q, i) => { const c = newCard(); c.style.top = i * 26 + 'px'; paint(c.firstChild, q.d, 720); return c; })); p.showModal(); bar('#000000', true); play(); if (!calm) p.querySelector('.card').animate([{ transform: 'translateY(70vh) scale(.9)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.85,.25,1)' }); };
$('again').onclick = play; $('pay').onclose = () => { clearTimeout(timer); field(at().d); };

/* Export */
const blob = c => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png')); let shot = null, url;
async function card() { const c = document.createElement('canvas'); await document.fonts?.ready; await paint(c, at().d, W); return c; }
const b64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
async function out(b, name) {
  if (nat) { try { $('smsg').textContent = t(await tell({ do: 'photo', data: await b64(b) }) === 'denied' ? 'denied' : 'inPhotos'); buzz('done'); } catch { $('smsg').textContent = t('nosave'); } return; }
  try { if (dl) await dl.save({ filename: name, data: b }); else if (alone) { const f = new File([b], name, { type: 'image/png' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); } } else throw 0; $('smsg').textContent = t('saved'); }
  catch (e) { $('smsg').textContent = e?.name === 'AbortError' || e?.code === 'declined' ? '' : t('nosave'); }
}
$('save').onclick = async () => { $('smsg').textContent = ''; shot = null; $('png').disabled = $('wallp').disabled = $('share').disabled = true; $('shot').alt = title(at().d); $('shot').removeAttribute('src'); $('sheet').showModal(); $('sheet').scrollTop = 0; const c = await card(); shot = { b: await blob(c), c }; URL.revokeObjectURL(url); $('shot').src = url = URL.createObjectURL(shot.b); $('png').disabled = $('wallp').disabled = $('share').disabled = false; };
$('share').hidden = !nat; $('share').onclick = async () => tell({ do: 'share', name: 'wajh-card-1536x969.png', data: await b64(shot.b) }).catch(() => $('smsg').textContent = t('nosave'));
$('png').onclick = () => out(shot.b, 'wajh-card-1536x969.png');
$('wallp').onclick = async () => { const c = document.createElement('canvas'); c.width = 1206; c.height = 2622; const g = c.getContext('2d'), f = field(at().d), w = 1040, h = w * H / W, x = 83, y = 1240; g.fillStyle = f; g.fillRect(0, 0, 1206, 2622); g.save(); g.shadowColor = '#0008'; g.shadowBlur = 90; g.shadowOffsetY = 50; rr(g, x, y, w, h, 48); g.fillStyle = f; g.fill(); g.restore(); rr(g, x, y, w, h, 48); g.clip(); g.drawImage(shot.c, x, y, w, h); out(await blob(c), 'wajh-wallpaper.png'); };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close()); $('sheet').onclick = e => { if (e.target === $('sheet') && e.offsetY < 0) $('sheet').close(); };

let tt; function toast(m, act, fn) { const e = $('toast'); e.textContent = m; if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { e.textContent = ''; fn(); }; e.append(b); } clearTimeout(tt); tt = setTimeout(() => e.textContent = '', 5000); }
function go(v) { $('toast').textContent = ''; view = v; document.body.dataset.view = v; $$('nav button').forEach(b => b.dataset.go === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); scrollTo(0, 0); if (v === 'wallet') wallet(); else { hero(); if (v === 'studio') fields(); } }
$$('nav button').forEach(b => b.onclick = () => go(b.dataset.go));
function speak() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('lang').lang = lang === 'ar' ? 'en' : 'ar'; patKey = ''; skins(); studio(); go(view); badge(); }
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); speak(); };

seen.observe($('hero')); narrow.onchange = () => mini();
const start = s => { if (s?.cur) cur = clean(s.cur); if (['skins', 'studio', 'wallet'].includes(s?.view)) view = s.view; speak(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ cur, view })); hot?.ready ? hot.ready(start) : start(hot?.data);
document.fonts?.load?.('600 76px Alexandria', 'Aأ').then(() => hero()).catch(() => {});
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => hero(), 150); });

/* Extras that exist only inside claude.ai */
const use = n => window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
use('downloads').then(x => dl = x); use('sample').then(x => { ask = x; $('ai').hidden = !x; });
Promise.all([use('db'), use('user')]).then(async ([d, u]) => { const id = d && u && await u.id(); if (!id) return;
  d.collection('data/users/' + id).onSnapshot(s => { if (s.metadata?.fromCache) return; const first = !db; db = d; home = id; const far = s.docs.map(q => { const v = q.data(); let c = {}; try { c = JSON.parse(v.d); } catch {} return { id: q.id, o: +v.o || 0, d: clean(c) }; }), ids = new Set(far.map(x => x.id)), mine = cards.filter(x => !ids.has(x.id) && (x.u || x.d.ph)); cards = [...far, ...mine].sort((a, b) => a.o - b.o); keep(); badge(); if (first) mine.forEach(push); if (view === 'wallet') wallet(); }, () => {});
}).catch(() => {});

if (alone && location.protocol.startsWith('http')) { document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Wajh">'); navigator.serviceWorker?.register('sw.js').catch(() => {}); }
}
