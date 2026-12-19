// In-app PDF reader for the Resources tab. Pages are drawn with PDF.js straight from
// Fantasy Flight's file server (it allows this site to load them), so nothing is copied into the repo.
// Only the pages near the screen are kept drawn, so big books don't run a phone out of memory.

const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';
let lib = null;
async function pdfjs() {
  if (!lib) {
    lib = import(PDFJS + 'pdf.min.mjs').then(m => {
      m.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
      return m;
    });
    lib.catch(() => { lib = null; });
  }
  return lib;
}

const KEEP = 6;          // how many drawn pages to keep at once
const cache = new Map(); // url -> loading task promise (reuse while the page is open)

export function openPdf(host, doc, { esc, store, onClose }) {
  const key = 'pdf-page:' + doc.id;
  let pdf = null, pages = [], baseW = 0, zoom = 1, current = 1, closed = false;
  const drawn = new Map(); // page number -> render task / done
  host.innerHTML = `
    <div class="pdfv" role="region" aria-label="${esc(doc.label)}">
      <div class="pdfv-bar">
        <button class="ghost pdfv-back" aria-label="Back to the list">‹ Back</button>
        <div class="pdfv-title"><b>${esc(doc.label)}</b>${doc.group ? `<span>${esc(doc.group)}</span>` : ''}</div>
        <div class="pdfv-tools">
          <select class="pdfv-toc" aria-label="Jump to a chapter" hidden></select>
          <span class="pdfv-nav">
            <button class="ghost pdfv-prev" aria-label="Previous page">‹</button>
            <label><span class="sr">Page</span><input class="pdfv-page" type="number" inputmode="numeric" min="1" value="1"></label>
            <span class="pdfv-count">/ –</span>
            <button class="ghost pdfv-next" aria-label="Next page">›</button>
          </span>
          <span class="pdfv-zoom">
            <button class="ghost pdfv-out" aria-label="Zoom out">−</button>
            <button class="ghost pdfv-fit" aria-label="Fit to width">Fit</button>
            <button class="ghost pdfv-in" aria-label="Zoom in">+</button>
          </span>
          <a class="pdfv-orig" href="${esc(doc.url)}" target="_blank" rel="noopener">Download</a>
        </div>
      </div>
      <div class="pdfv-status" role="status"><div class="pdfv-meter"><i></i></div><span>Opening…</span></div>
      <div class="pdfv-pages"></div>
    </div>`;
  const $ = s => host.querySelector(s);
  const wrap = $('.pdfv-pages'), status = $('.pdfv-status');
  const say = (t, frac) => {
    status.hidden = false;
    status.querySelector('span').textContent = t;
    status.querySelector('i').style.width = frac == null ? '' : Math.round(frac * 100) + '%';
    status.classList.toggle('busy', frac == null);
  };

  const fitWidth = () => Math.max(200, Math.min(wrap.clientWidth - 2, 960)); // a readable page on big screens
  const scaleFor = () => (fitWidth() / baseW) * zoom;

  function layout() {
    const s = scaleFor();
    for (const p of pages) {
      p.el.style.width = Math.round(p.w * s) + 'px';
      p.el.style.height = Math.round(p.h * s) + 'px';
    }
    for (const [n, t] of drawn) { if (t.cancel) t.cancel(); drawn.delete(n); clear(n); pages[n - 1]?.el.classList.remove('ready'); }
    observeAll();
  }

  function clear(n) { const c = pages[n - 1]?.el.querySelector('canvas'); if (c) { c.width = c.height = 0; c.remove(); } }

  async function draw(n) {
    if (drawn.has(n) || !pdf) return;
    const p = pages[n - 1];
    const job = { cancel: null };
    drawn.set(n, job);
    try {
      const page = await pdf.getPage(n);
      if (closed || drawn.get(n) !== job) return;
      const vp0 = page.getViewport({ scale: 1 });
      if (Math.abs(vp0.width - p.w) > 1 || Math.abs(vp0.height - p.h) > 1) { // odd-sized page
        p.w = vp0.width; p.h = vp0.height;
        const s0 = scaleFor();
        p.el.style.width = Math.round(p.w * s0) + 'px'; p.el.style.height = Math.round(p.h * s0) + 'px';
      }
      const css = scaleFor();
      // Sharp on retina, but cap the canvas size: iPhones refuse very large canvases.
      let px = css * Math.min(devicePixelRatio || 1, 2);
      const maxPx = 4096 * 4096;
      if (p.w * px * p.h * px > maxPx) px = Math.sqrt(maxPx / (p.w * p.h));
      const vp = page.getViewport({ scale: px });
      const c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      const task = page.render({ canvasContext: c.getContext('2d'), viewport: vp });
      job.cancel = () => task.cancel();
      await task.promise;
      if (closed || drawn.get(n) !== job) { c.width = c.height = 0; return; }
      clear(n);
      p.el.prepend(c);
      p.el.classList.add('ready');
      // Forget the pages furthest from where we are.
      if (drawn.size > KEEP) {
        const far = [...drawn.keys()].sort((a, b) => Math.abs(b - current) - Math.abs(a - current));
        for (const m of far.slice(0, drawn.size - KEEP)) { drawn.get(m).cancel?.(); drawn.delete(m); clear(m); pages[m - 1].el.classList.remove('ready'); }
      }
    } catch (e) {
      if (e?.name !== 'RenderingCancelledException') drawn.delete(n);
    }
  }

  // Draw what's on screen (plus a screen's worth either side).
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) draw(+e.target.dataset.n);
  }, { rootMargin: '600px 0px' });
  // The current page is the one under a line a third of the way down the screen.
  let st = 0;
  const onScroll = () => {
    if (st) return;
    st = requestAnimationFrame(() => {
      st = 0;
      if (!pages.length) return;
      const y = stickyH() + (innerHeight - stickyH()) / 3;
      let lo = 0, hi = pages.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (pages[mid].el.getBoundingClientRect().top <= y) lo = mid; else hi = mid - 1; }
      const n = lo + 1;
      if (n !== current) { current = n; $('.pdfv-page').value = n; store.set(key, n); }
    });
  };
  function observeAll() { io.disconnect(); for (const p of pages) io.observe(p.el); }

  function go(n) {
    n = Math.min(Math.max(1, n | 0), pages.length);
    if (!pages[n - 1]) return;
    const top = pages[n - 1].el.getBoundingClientRect().top + scrollY - stickyH() - 6;
    window.scrollTo({ top });
    current = n; $('.pdfv-page').value = n; store.set(key, n);
  }
  const stickyH = () => $('.pdfv-bar').offsetHeight;

  async function buildToc() {
    try {
      const outline = await pdf.getOutline();
      if (!outline?.length) return;
      const opts = [];
      const walk = async (items, depth) => {
        for (const it of items) {
          if (opts.length > 300) return;
          let n = null;
          try {
            const dest = typeof it.dest === 'string' ? await pdf.getDestination(it.dest) : it.dest;
            if (dest?.[0]) n = (await pdf.getPageIndex(dest[0])) + 1;
          } catch { /* no target */ }
          if (n) opts.push(`<option value="${n}">${'\u2003'.repeat(depth)}${esc(it.title)}</option>`);
          if (it.items?.length && depth < 2) await walk(it.items, depth + 1);
        }
      };
      await walk(outline, 0);
      if (!opts.length || closed) return;
      const sel = $('.pdfv-toc');
      sel.innerHTML = '<option value="">Contents…</option>' + opts.join('');
      sel.hidden = false;
    } catch { /* no contents */ }
  }

  async function load() {
    say('Opening…', 0);
    try {
      const m = await pdfjs();
      let task = cache.get(doc.url);
      if (!task) {
        // No range requests: FFG's server allows plain downloads from this site but not partial ones.
        const t = m.getDocument({ url: doc.url, disableRange: true, isEvalSupported: false });
        t.onProgress = ({ loaded, total }) => {
          if (closed) return;
          if (total) say(`Downloading… ${(loaded / 1048576).toFixed(1)} of ${(total / 1048576).toFixed(1)} MB`, loaded / total);
          else say(`Downloading… ${(loaded / 1048576).toFixed(1)} MB`);
        };
        task = t.promise;
        cache.set(doc.url, task);
        task.catch(() => cache.delete(doc.url));
      }
      pdf = await task;
      if (closed) return;
      const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
      baseW = first.width;
      $('.pdfv-count').textContent = '/ ' + pdf.numPages;
      $('.pdfv-page').max = pdf.numPages;
      pages = Array.from({ length: pdf.numPages }, (_, i) => {
        const el = document.createElement('div');
        el.className = 'pdfv-sheet'; el.dataset.n = i + 1;
        el.setAttribute('aria-label', `Page ${i + 1}`);
        wrap.append(el);
        return { el, w: first.width, h: first.height };
      });
      status.hidden = true;
      layout();
      const saved = +store.get(key);
      if (saved > 1 && saved <= pdf.numPages) requestAnimationFrame(() => go(saved));
      buildToc();
    } catch (e) {
      if (closed) return;
      status.hidden = false;
      status.classList.remove('busy');
      status.querySelector('.pdfv-meter').hidden = true;
      status.querySelector('span').innerHTML = `This file couldn't be opened here${navigator.onLine ? '' : ' (you seem to be offline)'}. `
        + `<a href="${esc(doc.url)}" target="_blank" rel="noopener">Open it in a new tab</a> instead.`;
    }
  }

  // Controls
  $('.pdfv-back').addEventListener('click', () => onClose());
  $('.pdfv-prev').addEventListener('click', () => go(current - 1));
  $('.pdfv-next').addEventListener('click', () => go(current + 1));
  $('.pdfv-page').addEventListener('change', e => go(+e.target.value));
  $('.pdfv-toc').addEventListener('change', e => { if (e.target.value) go(+e.target.value); e.target.value = ''; });
  const rezoom = z => { const at = current; zoom = Math.min(4, Math.max(.5, z)); layout(); go(at); };
  $('.pdfv-in').addEventListener('click', () => rezoom(zoom * 1.25));
  $('.pdfv-out').addEventListener('click', () => rezoom(zoom / 1.25));
  $('.pdfv-fit').addEventListener('click', () => rezoom(1));
  let lastW = 0, rt = 0;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (pdf && wrap.clientWidth !== lastW) { lastW = wrap.clientWidth; const at = current; layout(); go(at); } }, 200); };
  const onKey = e => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(current + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(current - 1); e.preventDefault(); }
    if (e.key === 'Escape') onClose();
  };
  addEventListener('resize', onResize);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('keydown', onKey);
  load().then(() => { lastW = wrap.clientWidth; });

  // Returns a function that tears the reader down.
  return () => {
    closed = true;
    io.disconnect();
    removeEventListener('resize', onResize);
    removeEventListener('scroll', onScroll);
    removeEventListener('keydown', onKey);
    for (const [n, t] of drawn) { t.cancel?.(); clear(n); }
    drawn.clear();
    host.innerHTML = '';
  };
}
