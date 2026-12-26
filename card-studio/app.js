{
const $ = id => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Inside the iPhone app, native code saves files and photos, plays haptics and sends phone movement (see ios/Wajh). */
const nat = window.webkit?.messageHandlers?.wajh, boot = window.wajhBoot || {}, tell = m => nat ? nat.postMessage(m) : Promise.resolve(null), buzz = k => { tell({ do: 'buzz', k }).catch(() => {}); };
const alone = !nat && window.top === window.self && !window.claude;   // running from its own address, not inside claude.ai

const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
Object.assign(EN, { all: 'All', custom: 'Your design', added: 'Added to your wallet', removed: 'Card removed', undo: 'Undo', skip: 'Tap to skip', hold1: 'Hold near the reader', ready: 'This is your card', idea: 'A calm night over the desert, gold moon', thinking: 'Designing…', aifail: 'That didn\'t work. Try again in a moment.', saved: 'Saved', nosave: 'Saving was blocked here. Press and hold the picture instead.', badphoto: 'That picture could not be opened. Try a JPEG or PNG.', here: 'Your wallet is kept in this browser.', sync: 'Your wallet is saved to your account. Cards with a photo stay on this device.', full: 'This browser is out of space, so the card was not kept. Save its image instead.', namePh: 'Your name', inPhotos: 'Saved to Photos', denied: 'Allow Talon to add photos in Settings, then try again.', phone: 'Your wallet is kept on this iPhone.' });
const AR = { brand: 'Talon', skip: 'المس للتخطي', starter: 'نماذج للبداية. أضف تصميمًا ليحل محلها.', hint: 'اسحب البطاقة لتصفّح التصاميم', shuffle: 'فاجئني', add: 'أضف للمحفظة', tilt: 'إمالة', skins: 'التصاميم', studio: 'الاستوديو', wallet: 'المحفظة', none: 'لا توجد تصاميم مطابقة. ألغِ أحد الفلاتر.', make: 'صمّمها على ذوقك', ai: 'اوصف البطاقة وكلود يصمّمها', go: 'صمّم', photo: 'صورتك الخاصة', pick: 'اختر صورة', nophoto: 'إزالة الصورة', zoom: 'تكبير', px: 'يمين ويسار', py: 'أعلى وأسفل', pattern: 'النقشة', size: 'الحجم', seed: 'شكل جديد', colours: 'الألوان', finish: 'اللمسة', border: 'الإطار', emblem: 'الشعار', text: 'نص على البطاقة', texttip: 'في الزاوية العليا ليظهر حتى والبطاقات متراكمة. لا تكتب رقم بطاقتك هنا أبدًا.', chip: 'إظهار الشريحة', tap: 'جرّبها عند الجهاز', save: 'احفظها أو ضعها على الآيفون', edit: 'عدّل في الاستوديو', front: 'انقلها للأمام', del: 'إزالة', demo: 'معاينة فقط، لا تتم أي عملية دفع', again: 'أعد العرض', sh1: 'احفظ بطاقتك', hold: 'على الجوال يمكنك أيضًا الضغط مطولًا على الصورة لحفظها.', png: 'احفظ صورة البطاقة', wallp: 'احفظها كخلفية', real: 'ضعها على بطاقتك الحقيقية', r0: 'لا تتيح Apple للتطبيقات طريقة رسمية لتغيير صورة بطاقة البنك، فالبنك هو من يختارها. توجد أدوات غير رسمية تغيّرها من الكمبيوتر.', r1: 'احفظ صورة البطاقة أعلاه. مقاسها \u20661536 × 969\u2069 بكسل، وهو مقاس صور بطاقات Wallet.', r2: 'على الكمبيوتر، افتح أداة تغيير صور البطاقات ووصّل الآيفون بالكيبل.', r3: 'اختر بطاقتك هناك، ثم اختر هذه الصورة وطبّقها.', tools: 'أدوات مفتوحة المصدر لذلك:', risk: 'هذه الأدوات من مطورين آخرين ولم نختبرها. تأكد أن الأداة تدعم إصدار iOS لديك وخذ نسخة احتياطية أولًا. قد يوقفها تحديث iOS أو يعيد صورة البنك. لا يمكن تغيير Apple Card بهذه الطريقة.', all: 'الكل', custom: 'تصميمك', added: 'أضيفت إلى محفظتك', removed: 'أزيلت البطاقة', undo: 'تراجع', hold1: 'قرّبه من الجهاز', ready: 'هذه بطاقتك', idea: 'ليلة هادئة فوق الصحراء وقمر ذهبي', thinking: 'جارٍ التصميم…', aifail: 'لم ينجح ذلك. حاول بعد قليل.', saved: 'تم الحفظ', nosave: 'الحفظ غير متاح هنا. اضغط مطولًا على الصورة بدلًا من ذلك.', badphoto: 'تعذّر فتح الصورة. جرّب JPEG أو PNG.', here: 'محفظتك محفوظة في هذا المتصفح.', sync: 'محفظتك محفوظة في حسابك. البطاقات التي فيها صورة تبقى على هذا الجهاز.', full: 'لا توجد مساحة في المتصفح فلم تُحفظ البطاقة. احفظ صورتها بدلًا من ذلك.', namePh: 'اسمك', share: 'مشاركة أو AirDrop', inPhotos: 'حُفظت في الصور', denied: 'اسمح لـ Talon بإضافة الصور من الإعدادات ثم حاول مجددًا.', phone: 'محفظتك محفوظة على هذا الآيفون.' };

const store = nat ? { get: k => boot[k] ?? null, set(k, v) { boot[k] = v; tell({ do: 'set', k, v: JSON.stringify(v) }).catch(() => k === 'cards' && toast(t('full'))); return true; } } : { get(k) { try { return JSON.parse(localStorage.getItem('wajh.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('wajh.' + k, JSON.stringify(v)); return true; } catch { return false; } } };

/* Anything loaded from storage or written by Claude is checked against the known options. */
const num = (v, a, b, d) => Number.isFinite(+v) && v !== null ? Math.min(b, Math.max(a, +v)) : d;
const clean = d => { d = d || {}; const o = {
  f: FAM[d.f] ? d.f : 'dunes', c: [0, 1, 2, 3].map(i => /^#[0-9a-f]{6}$/i.test(d.c?.[i]) ? d.c[i] : PAL.lapis[i + 2]), s: num(d.s, 0, 1e9, 1) | 0, k: num(d.k, .6, 1.8, 1),
  m: FIN[d.m] ? d.m : 'matte', e: EMB[d.e] ? d.e : 'none', z: num(d.z, .5, 2.2, 1), n: String(d.n || '').replace(/[\d٠-٩][\d٠-٩ -]{4,}/g, '').slice(0, 24), b: BOR[d.b] ? d.b : 'none', h: !!d.h };
  if (/^data:image\/(jpeg|png|webp);base64,/.test(d.ph)) Object.assign(o, { ph: d.ph, px: num(d.px, 0, 1, .5), py: num(d.py, 0, 1, .5), pz: num(d.pz, 1, 3, 1) }); return o; };
const same = (a, b) => JSON.stringify(clean(a)) === JSON.stringify(clean(b));

let lang = store.get('lang') || 'en', view = 'skins';
let cur = clean(store.get('draft') || DESIGNS.find(x => x.id === 'falcon-black').d), past = [], next = [];
let cards = (store.get('cards') || []).map(x => ({ id: String(x.id), o: +x.o || 0, d: clean(x.d), u: x.u })), sel = null, fam = '', hue = '';
let db = null, home = '', dl = null, ask = null;
const t = k => (lang === 'ar' ? AR[k] : EN[k]) ?? EN[k], L = a => a[lang === 'ar' ? 1 : 0];
const title = d => { const p = !d.ph && Object.values(PAL).find(v => v.slice(2).join() === d.c.join()); return p ? (lang === 'ar' ? `${L(FAM[d.f])} ${L(p)}` : `${L(p)} ${L(FAM[d.f]).toLowerCase()}`) : d.n || t('custom'); };
const newCard = () => { const c = document.createElement('div'); c.className = 'card'; c.append(document.createElement('canvas')); return c; };

/* The page takes its colour from the card: dark cards sit on a lit field, pale cards on a deep one. */
function field(d) {
  const dark = lum(mix(d.c[0], d.c[1], .4)) < .2; const src = [d.c[1], d.c[2], d.c[0]].sort((a, b) => sat(b) - sat(a))[0];
  let f = dark ? mix(src, '#ffffff', .5) : mix(src, '#000000', .6); for (let i = 0; i < 12 && (dark ? lum(f) < .4 : lum(f) > .06); i++) f = mix(f, dark ? '#ffffff' : '#000000', .15);
  const s = document.documentElement.style; s.setProperty('--field', f); s.setProperty('--on', dark ? '#141214' : '#ffffff'); bar(f, !dark); return f;
}
function bar(c, light) { tell({ do: 'bar', c, light }).catch(() => {}); }   // status bar colour
const sat = h => { const c = hex(h); return Math.max(...c) - Math.min(...c); };

const faces = $$('.face'); let topF = 0, busy = 0, away = false, settle = null;
const sharp = () => Math.min(1536, Math.round((($('hero').clientWidth || 340) * Math.min(devicePixelRatio || 1, 3)) / 64) * 64 || 960);
const swing = x => `translate(${x}px,${Math.abs(x) * .13}px) rotate(${x / 22}deg)`;
/* The card underneath, shown while the top one is dragged. Half size until it lands, so the drag never stutters. */
function under(d) { const f = faces[topF ^ 1]; faces[topF].style.zIndex = 1; f.style.zIndex = 0; f.style.visibility = ''; f.classList.toggle('holo', d.m === 'holo'); return paint(f.firstElementChild, d, Math.round(sharp() / 2)); }
/* Throw the top card off the side it was moving towards. */
function toss(from) {
  const old = faces[topF], f = faces[topF ^= 1], way = from.way, x = way * ($('hero').clientWidth * 1.1 + 60);
  old.style.transform = ''; const a = old.animate([{ transform: swing(from.x) }, { transform: swing(x), opacity: 1, offset: .75 }, { transform: swing(x * 1.15), opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.3,.5,.5,1)', fill: 'forwards' });
  const b = f.animate([{ transform: 'scale(.93)' }, { transform: 'scale(1.02)', offset: .7 }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
  settle = () => { settle = null; a.cancel(); b.cancel(); old.style.visibility = 'hidden'; f.style.zIndex = 1; old.style.zIndex = 0; paint(f.firstElementChild, cur, sharp()); }; const mine = settle; b.onfinish = () => settle === mine && mine();
}
function hero(dir, from) {
  settle?.(); const d = cur, w = sharp();
  if (from && !calm) { if (!from.ready) under(d); toss(from); $('name').textContent = $('mname').textContent = title(d); mini(dir); field(d); return; }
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
function put(d, dir, keep, from) { if (!keep) { past.push(cur); if (past.length > 60) past.shift(); next = []; } cur = clean(d); hero(dir, from); store.set('draft', cur); marks(); if (view === 'studio') fields(); }

/* Skins */
const list = () => DESIGNS.filter(x => (!fam || x.d.f === fam) && (!hue || x.p === hue));
const lazy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lazy.unobserve(e.target); paint(e.target.querySelector('canvas'), DESIGNS.find(x => x.id === e.target.dataset.id).d, 400); } }), { rootMargin: '300px' });
function skins() {
  $('fams').replaceChildren(...[['', [EN.all, AR.all]], ...Object.entries(LUX)].map(([k, v]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = L(v); b.setAttribute('aria-pressed', fam === k); b.onclick = () => { fam = k; $$('.chip', $('fams')).forEach(x => x.setAttribute('aria-pressed', x === b)); grid(); }; return b; }));
  $('hues').replaceChildren(...Object.entries(MET).map(([k, v]) => { const b = document.createElement('button'); b.className = 'dot'; b.style.background = `linear-gradient(135deg,${v[2]} 50%,${v[3]} 50%)`; b.ariaLabel = L(v); b.title = L(v); b.setAttribute('aria-pressed', hue === k); b.onclick = () => { hue = hue === k ? '' : k; $$('.dot', $('hues')).forEach(x => x.setAttribute('aria-pressed', x === b && !!hue)); grid(); }; return b; }));
  grid();
}
function grid() {
  const xs = list(); $('none').hidden = !!xs.length;
  $('grid').replaceChildren(...xs.map(x => { const b = document.createElement('button'), s = document.createElement('span'); b.dataset.id = x.id; s.textContent = title(x.d); b.append(newCard(), s); b.onclick = () => put(x.d, 1); lazy.observe(b); return b; })); marks();
}
const marks = () => { $$('#grid button').forEach(b => b.setAttribute('aria-pressed', same(DESIGNS.find(x => x.id === b.dataset.id).d, cur))); $('undo').disabled = !past.length; $('redo').disabled = !next.length; };
function near(n) { const xs = list().length ? list() : DESIGNS, i = xs.findIndex(x => same(x.d, cur)); return xs[((i < 0 ? (n > 0 ? 0 : -1) : i + n) + xs.length) % xs.length].d; }
function step(n, from) { buzz('tick'); put(near(n), n, false, from || { x: 0, way: -n }); }

/* Surprise me: the cards spin past on a drum, one slams into place, then it drops into the page. */
const nap = ms => new Promise(r => setTimeout(r, ms)), frame = () => new Promise(requestAnimationFrame);
let reelEnd = null;
$('shuffle').onclick = async () => {
  if (busy) return; const all = list().length > 1 ? list() : DESIGNS, others = all.filter(x => !same(x.d, cur)), mixed = others.map(x => [Math.random(), x.d]).sort((a, b) => a[0] - b[0]).map(x => x[1]), win = mixed[0];
  if (calm) { put(win, 1); return; }
  const r = $('reel'), q = s => r.querySelector(s), drum = q('.drum'), wash = q('.wash'), big = q('.big'), h = $('hero'), anims = []; let live = true; busy = 1;
  const go = (el, k, o) => { const a = el.animate(k, { fill: 'forwards', ...o }); anims.push(a); return a; };
  reelEnd = () => { if (!live) return; live = false; reelEnd = null; busy = 0; h.style.visibility = ''; r.close(); anims.forEach(a => a.cancel()); drum.replaceChildren(); field(cur); };
  drum.replaceChildren(); q('.skip').hidden = false; r.showModal(); bar('#0a0a0c', true); go(q('.black'), { opacity: [0, 1] }, 180); await nap(190); if (!live) { put(win, 0); return; }
  put(win, 0); bar('#0a0a0c', true); big.textContent = title(cur);

  const N = 14, pool = mixed.slice(1, 7), step = drum.clientHeight * .98, cards = [];
  for (const d of pool) { const c = newCard(); c.style.opacity = 0; paint(c.firstChild, d, 448); drum.append(c); cards.push(c); await frame(); if (!live) return; }
  const last = newCard(), src = faces[topF].firstElementChild, lc = last.firstChild; last.style.opacity = 0; lc.width = src.width; lc.height = src.height; lc.getContext('2d').drawImage(src, 0, 0); drum.append(last);
  const T = 2000, t0 = performance.now(); let seen = -1, buzzed = 0;
  for (let now = t0; ; now = await frame()) {
    if (!live) return; const x = Math.min(1, Math.max(0, (now - t0) / T)), pos = N * (1 - (1 - x) ** 3);
    const place = (c, i) => { const o = i - pos, a = Math.abs(o); if (a > 1.9) { c.style.opacity = 0; return; } c.style.opacity = Math.max(0, 1 - a * .55); c.style.zIndex = 9 - Math.round(a * 4); c.style.transform = `translate3d(0,${o * step}px,${-a * 130}px) rotateX(${-o * 34}deg)`; };
    cards.forEach((c, k) => { const m = cards.length, i = k + m * Math.round((pos - k) / m); if (i < N) place(c, i); else c.style.opacity = 0; }); place(last, N);
    if (Math.round(pos) !== seen) { seen = Math.round(pos); if (now - buzzed > 55) { buzzed = now; buzz('tick'); } }
    if (x === 1) break;
  }
  cards.forEach(c => c.remove()); last.style.cssText = ''; q('.skip').hidden = true;
  go(last, [{ transform: 'none' }, { transform: 'scale(1.2)', offset: .58, easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.2,.7,.4,1)' }); await nap(290); if (!live) return;

  buzz('slam'); field(cur); last.classList.add('lit'); sparks(q('.sparks'), cur.c, () => live);
  go(wash, { clipPath: ['circle(0 at 50% 46%)', 'circle(120% at 50% 46%)'] }, { duration: 520, easing: 'cubic-bezier(.15,.7,.3,1)' });
  go(drum, { transform: ['none', 'translateY(9px) scale(.975)', 'translateY(-4px) scale(1.008)', 'none'] }, { duration: 340, easing: 'ease-out' });
  go(big, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 140, easing: 'cubic-bezier(.2,.8,.3,1)' });
  await nap(1250); if (!live) return;

  const a = last.getBoundingClientRect(), b = h.getBoundingClientRect(); h.style.visibility = 'hidden';
  go(last, [{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})` }], { duration: 420, easing: 'cubic-bezier(.4,0,.15,1)' });
  go(big, { opacity: 0 }, 160); for (const s of ['.black', '.wash']) go(q(s), { opacity: 0 }, { duration: 340, delay: 60 }); go(q('.sparks'), { opacity: 0 }, 200);
  await nap(430); reelEnd?.();
};
$('reel').onclick = () => reelEnd?.(); $('reel').onkeydown = e => { if (e.key !== 'Tab') { e.preventDefault(); reelEnd?.(); } }; $('reel').oncancel = e => { e.preventDefault(); reelEnd?.(); };

/* Slivers of the card's own metal, thrown from its edges when it lands. */
function sparks(cv, c, live) {
  const k = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, g = cv.getContext('2d'); cv.width = w * k; cv.height = h * k;
  const box = $('reel').querySelector('.drum').getBoundingClientRect(), cx = w / 2, cy = box.top + box.height / 2, tint = [c[2], c[3], c[1], '#ffffff'];
  const ps = Array.from({ length: 120 }, (_, i) => { const a = Math.random() * 6.283, s = 260 + Math.random() * 620; return { x: cx + Math.cos(a) * box.width * .46, y: cy + Math.sin(a) * box.height * .46, u: Math.cos(a) * s, v: Math.sin(a) * s - 120, r: Math.random() * 6.3, q: (Math.random() - .5) * 16, l: 4 + Math.random() * 12, w: 1.5 + Math.random() * 3, c: tint[i % 4], d: .55 + Math.random() * .6 }; });
  let was = performance.now(), age = 0;
  (function draw(now) { const dt = Math.min(.04, Math.max(0, now - was) / 1000); was = now; age += dt; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); if (!live() || age > 1.2) return;
    for (const p of ps) { const z = 1 - age / p.d; if (z <= 0) continue; p.x += p.u * dt; p.y += p.v * dt; p.u *= 1 - 2.2 * dt; p.v = p.v * (1 - 2.2 * dt) + 900 * dt; p.r += p.q * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.min(1, z * 2); g.fillStyle = p.c; g.fillRect(-p.l / 2, -p.w / 2, p.l, p.w * (.4 + Math.abs(Math.sin(p.r * 2)))); g.restore(); } requestAnimationFrame(draw); })(was);
}

/* Add to wallet: a copy of the card lifts off and drops into the Wallet tab. */
function fly() {
  if (calm) return; const tab = $$('nav button').find(b => b.dataset.go === 'wallet'), mini = document.body.classList.contains('mini'), from = mini ? $('mini').querySelector('.card') : $('hero'), src = mini ? from.firstChild : faces[topF].firstElementChild;
  const a = from.getBoundingClientRect(), b = tab.querySelector('svg').getBoundingClientRect(), c = newCard(), cv = c.firstChild; c.classList.add('fly'); cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0);
  c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px`; document.body.append(c); const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2, s = 26 / a.width;
  c.animate([{ transform: 'none' }, { transform: 'translateY(-14px) scale(1.05) rotate(-2deg)', offset: .24, easing: 'cubic-bezier(.5,0,.75,.6)' }, { transform: `translate(${x}px,${y}px) scale(${s}) rotate(10deg)`, opacity: 1 }], { duration: 620, easing: 'ease-out' }).onfinish = () => { c.remove(); buzz('tick'); tab.animate({ transform: ['none', 'scale(1.16)', 'scale(.96)', 'none'] }, { duration: 340, easing: 'ease-out' }); };
  if (!mini) $('hero').animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 0, transform: 'scale(.9)', offset: .35 }, { opacity: 1, transform: 'none' }], { duration: 620, easing: 'ease-out' });
}
/* Opening the wallet deals the cards out, back to front. */
function deal() { if (calm) return; const bs = $$('#stack button'), gap = Math.min(70, 420 / bs.length); bs.forEach((b, i) => b.animate([{ transform: `translateY(46vh) rotate(${i % 2 ? 5 : -5}deg)`, opacity: 0 }, { opacity: 1, offset: .4 }, {}], { duration: 460, delay: i * gap, easing: 'cubic-bezier(.2,.85,.25,1)', fill: 'backwards' })); }

/* Tilt and swipe */
{ const h = $('hero'); let x0 = null, y0, x1, t1, v = 0, drag = 0;
  const let_go = () => { const f = faces[topF], x = drag && x1 - x0; if (!drag) return; drag = 0; f.style.transform = ''; const a = f.animate([{ transform: swing(x) }, { transform: `translate(${x * -.06}px,0px) rotate(0deg)`, offset: .7 }, { transform: 'none' }], { duration: 320, easing: 'ease-out' }); settle = () => { settle = null; a.cancel(); faces[topF ^ 1].style.visibility = 'hidden'; }; const mine = settle; a.onfinish = () => settle === mine && mine(); };
  const tilt = (u, v) => { for (const s of [h.style, $('pay').querySelector('.card').style]) { s.setProperty('--ry', (u - .5) * 22 + 'deg'); s.setProperty('--rx', (.5 - v) * 18 + 'deg'); s.setProperty('--mx', u * 100 + '%'); s.setProperty('--my', v * 100 + '%'); } }, rest = () => ['--rx', '--ry', '--mx', '--my'].forEach(p => h.style.removeProperty(p));
  h.onpointerdown = e => { if (busy) return; settle?.(); x0 = x1 = e.clientX; y0 = e.clientY; t1 = e.timeStamp; v = drag = 0; h.setPointerCapture(e.pointerId); };
  h.onpointermove = e => { if (calm) return;
    if (x0 !== null && view === 'skins' && !busy) { const dx = e.clientX - x0, dt = e.timeStamp - t1; if (dt > 0) v = v * .4 + (e.clientX - x1) / dt * .6; x1 = e.clientX; t1 = e.timeStamp;
      if (drag || Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { const n = dx < 0 ? 1 : -1; if (drag !== n) { drag = n; rest(); under(near(n)); } faces[topF].style.transform = swing(dx); return; } }
    const b = h.getBoundingClientRect(); tilt(Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))); };
  h.onpointerup = e => { const dx = e.clientX - x0, flick = e.timeStamp - t1 < 90 && Math.abs(v) > .45 && Math.abs(dx) > 16 && v * dx > 0; if (x0 !== null && view === 'skins' && !busy && (drag || calm) && (Math.abs(dx) > 70 || flick) && Math.abs(dx) > (calm ? Math.abs(e.clientY - y0) : 0)) { drag = 0; step(dx < 0 ? 1 : -1, { x: dx, way: Math.sign(dx), ready: true }); } else let_go(); x0 = null; if (e.pointerType !== 'mouse') rest(); };
  h.onpointercancel = h.onpointerleave = () => { let_go(); x0 = null; rest(); };
  h.onkeydown = e => { const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (n && view === 'skins' && !busy) { e.preventDefault(); step(n); } };
  if (nat && !calm) window.wajhTilt = (u, v) => { if (x0 === null && view !== 'wallet' || $('pay').open) tilt(u, v); };
  if (alone && !calm && 'DeviceOrientationEvent' in window && matchMedia('(pointer:coarse)').matches) { $('tilt').hidden = false; $('tilt').onclick = async () => { try { if (DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return; let b0 = null; addEventListener('deviceorientation', e => { if (e.gamma === null) return; b0 ??= e.beta; tilt(Math.min(1, Math.max(0, .5 + e.gamma / 60)), Math.min(1, Math.max(0, .5 + (e.beta - b0) / 60))); }); $('tilt').hidden = true; } catch {} }; }
}

/* Studio */
const press = (box, items, key, make) => $(box).replaceChildren(...items.map(([k, v]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; make(b, v, k); b.onclick = () => put({ ...cur, [key]: k, ...(key === 'f' ? { ph: null } : {}) }); return b; }));
function studio() {
  press('pats', Object.entries({ ...LUX, ...FAM }), 'f', (b, v) => { const s = document.createElement('span'); s.textContent = L(v); b.append(newCard(), s); });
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
  try { const r = await ask.json(`Design the face of a card for this idea: ${JSON.stringify(q)}\nAnswer with JSON only: {"f":pattern,"c":[4 hex colours],"k":pattern size 0.6-1.8,"m":finish,"e":emblem,"z":emblem size 0.5-2.2,"b":border,"n":short text or ""}\npattern: ${Object.keys(FAM).join(', ')} (sadu = Bedouin weaving, zellige = star tiles, night = stars and moon, contour = map lines, facet = low-poly, blocks = Bauhaus shapes; pure, falcon, oasis, rosebud, crescent, strap = arabesque, orbit, rays, lines and meadow are engraved metal cards)\nfinish: ${Object.keys(FIN).join(', ')}\nemblem: ${Object.keys(EMB).join(', ')} (mono = initials of n)\nborder: ${Object.keys(BOR).join(', ')}\nColours are #rrggbb in this order: deep base, mid tone, accent, line colour. Line must contrast strongly with base. Use "none" for emblem unless it helps. Only fill n if the idea asks for words.`, { cache: false });
    if (!FAM[r?.f]) throw 0; put({ ...r, s: Math.floor(Math.random() * 1e6) }, 1); $('aimsg').textContent = ''; } catch { $('aimsg').textContent = t('aifail'); } $('aigo').disabled = false; };

/* Wallet: the last card is at the front */
const starters = ['oasis-yellow', 'strap-green', 'rosebud-blush', 'falcon-black'].map(id => ({ id: 's-' + id, d: clean(DESIGNS.find(x => x.id === id).d) }));
const shown = () => cards.length ? cards : starters;
function wallet() {
  const xs = shown(); if (!xs.some(x => x.id === sel)) sel = xs[xs.length - 1].id;
  $('stack').className = cards.length ? '' : 'starter'; $('stack').replaceChildren(...xs.map(x => { const b = document.createElement('button'), c = newCard(); b.className = x.id === sel ? 'on' : ''; b.ariaLabel = title(x.d); b.setAttribute('aria-pressed', x.id === sel); b.append(c); paint(c.firstChild, x.d, 720); b.onclick = () => { sel = x.id; $$('#stack button').forEach(q => { q.className = q === b ? 'on' : ''; q.setAttribute('aria-pressed', q === b); }); pick(); }; return b; })); pick(); badge();
}
const at = () => shown().find(x => x.id === sel) || shown()[0], badge = () => { $('count').textContent = cards.length; $('count').hidden = !cards.length; };
const pick = () => { $('wname').textContent = title(at().d); field(at().d); const s = !cards.length; $('del').hidden = s; $('front').hidden = s; $('front').disabled = at() === shown()[shown().length - 1]; $('where').textContent = t(nat ? 'phone' : db ? 'sync' : 'here'); };
const keep = () => store.set('cards', cards), doc = x => db.doc(`data/users/${home}/${x.id}`);
const push = async x => { if (!db || x.d.ph) return; try { await doc(x).set({ o: x.o, d: JSON.stringify(x.d) }); delete x.u; keep(); } catch {} };
$('add').onclick = () => { const x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), o: Date.now(), d: clean(cur), u: 1 }; cards.push(x); if (!keep()) { cards.pop(); keep(); return toast(t('full')); } push(x); buzz('done'); sel = x.id; badge(); fly(); toast(t('added'), t('wallet'), () => go('wallet')); };
$('front').onclick = () => { const x = at(); x.o = Date.now(); x.u = 1; cards.sort((a, b) => a.o - b.o); keep(); push(x); wallet(); };
$('edit').onclick = () => { const d = at().d; go('studio'); put(d, 1); };
$('del').onclick = () => { const x = at(); cards = cards.filter(q => q !== x); keep(); if (db && !x.d.ph) doc(x).delete().catch(() => {}); wallet(); toast(t('removed'), t('undo'), () => { x.u = 1; cards.push(x); cards.sort((a, b) => a.o - b.o); keep(); push(x); sel = x.id; wallet(); }); };

/* Reader preview */
let timer; const play = () => { const p = $('pay'); p.classList.remove('done'); $('paymsg').textContent = t('hold1'); clearTimeout(timer); timer = setTimeout(() => { p.classList.add('done'); $('paymsg').textContent = t('ready'); }, 2300); };
$('tap').onclick = () => { const x = at(), p = $('pay'); paint(p.querySelector('.card canvas'), x.d, 1152); $('peek').replaceChildren(...shown().filter(q => q !== x).slice(-3).map((q, i) => { const c = newCard(); c.style.top = i * 26 + 'px'; paint(c.firstChild, q.d, 720); return c; })); p.showModal(); bar('#000000', true); play(); if (!calm) p.querySelector('.card').animate([{ transform: 'translateY(70vh) scale(.9)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.85,.25,1)' }); };
$('again').onclick = play; $('pay').onclose = () => { clearTimeout(timer); field(at().d); };

/* Export */
/* Browsers may put toBlob off until they are idle, sometimes for many seconds. If it is late, encode the picture directly. */
const blob = c => new Promise((ok, no) => {
  const late = setTimeout(() => { try { const s = atob(c.toDataURL('image/png').split(',')[1]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ok(new Blob([u], { type: 'image/png' })); } catch (e) { no(e); } }, 800);
  c.toBlob(b => { clearTimeout(late); b ? ok(b) : no(Error('encode')); }, 'image/png');
});
 let shot = null, url;
async function card() { const c = document.createElement('canvas'); await document.fonts?.ready; await paint(c, at().d, W); return c; }
const b64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
async function out(b, name) {
  if (nat) { try { $('smsg').textContent = t(await tell({ do: 'photo', data: await b64(b) }) === 'denied' ? 'denied' : 'inPhotos'); buzz('done'); } catch { $('smsg').textContent = t('nosave'); } return; }
  try { if (dl) await dl.save({ filename: name, data: b }); else if (alone) { const f = new File([b], name, { type: 'image/png' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); } } else throw 0; $('smsg').textContent = t('saved'); }
  catch (e) { $('smsg').textContent = e?.name === 'AbortError' || e?.code === 'declined' ? '' : t('nosave'); }
}
$('save').onclick = async () => { $('smsg').textContent = ''; shot = null; $('png').disabled = $('wallp').disabled = $('share').disabled = true; $('shot').alt = title(at().d); $('shot').removeAttribute('src'); $('sheet').showModal(); $('sheet').scrollTop = 0; const c = await card(); shot = { b: await blob(c), c }; URL.revokeObjectURL(url); $('shot').src = url = URL.createObjectURL(shot.b); $('png').disabled = $('wallp').disabled = $('share').disabled = false; };
$('share').hidden = !nat; $('share').onclick = async () => tell({ do: 'share', name: 'talon-card-1536x969.png', data: await b64(shot.b) }).catch(() => $('smsg').textContent = t('nosave'));
$('png').onclick = () => out(shot.b, 'talon-card-1536x969.png');
$('wallp').onclick = async () => { const c = document.createElement('canvas'); c.width = 1206; c.height = 2622; const g = c.getContext('2d'), f = field(at().d), w = 1040, h = w * H / W, x = 83, y = 1240; g.fillStyle = f; g.fillRect(0, 0, 1206, 2622); g.save(); g.shadowColor = '#0008'; g.shadowBlur = 90; g.shadowOffsetY = 50; rr(g, x, y, w, h, 48); g.fillStyle = f; g.fill(); g.restore(); rr(g, x, y, w, h, 48); g.clip(); g.drawImage(shot.c, x, y, w, h); try { await out(await blob(c), 'talon-wallpaper.png'); } catch { $('smsg').textContent = t('nosave'); } };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close()); $('sheet').onclick = e => { if (e.target === $('sheet') && e.offsetY < 0) $('sheet').close(); };

let tt; function toast(m, act, fn) { const e = $('toast'); e.textContent = m; if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { e.textContent = ''; fn(); }; e.append(b); } clearTimeout(tt); tt = setTimeout(() => e.textContent = '', 5000); }
function go(v) { const was = view; $('toast').textContent = ''; view = v; document.body.dataset.view = v; $$('nav button').forEach(b => b.dataset.go === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); scrollTo(0, 0); if (v === 'wallet') { wallet(); if (was !== v) deal(); } else { hero(); if (v === 'studio') fields(); } }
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

if (alone && location.protocol.startsWith('http')) { navigator.serviceWorker?.register('sw.js').catch(() => {}); }
}
