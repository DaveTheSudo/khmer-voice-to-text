/* Offline support for Khmer Voice to Text.
   Keeps a copy of the page, the spelling word list, the fonts and the MP4 reader, so the site
   opens without internet once it has been opened online. The speech and clean-up models and
   the speech engine are kept by the page itself (Cache Storage), not here, so nothing big is
   stored twice. Gemini and the model downloads always go straight to the network. */
const SHELL = 'kvt-shell-v1';
const EXTERNAL = 'kvt-ext-v1';
const SHELL_FILES = ['./', './index.html', './spell/khmer-words.txt', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './favicon.png', './apple-touch-icon.png'];
const FONTS_CSS = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Kantumruy+Pro:wght@400;500;600;700&family=Koulen&display=swap';
const MP4BOX = 'https://cdn.jsdelivr.net/npm/mp4box@0.5.3/dist/mp4box.all.min.js';
const EXTERNAL_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL);
    await shell.addAll(SHELL_FILES.map(u => new Request(u, { cache: 'reload' })));
    // fonts and the MP4 reader: best effort, the page still works without them
    const ext = await caches.open(EXTERNAL);
    try {
      const css = await fetch(FONTS_CSS, { mode: 'cors' });
      if (css.ok) {
        const text = await css.clone().text();
        await ext.put(FONTS_CSS, css);
        const fonts = [...new Set((text.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g) || []))];
        await Promise.all(fonts.map(async f => {
          try { const r = await fetch(f, { mode: 'cors' }); if (r.ok) await ext.put(f, r); } catch (e) {}
        }));
      }
    } catch (e) {}
    try { const r = await fetch(MP4BOX, { mode: 'cors' }); if (r.ok) await ext.put(MP4BOX, r); } catch (e) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys())
      if ((k.startsWith('kvt-shell-') && k !== SHELL) || (k.startsWith('kvt-ext-') && k !== EXTERNAL)) await caches.delete(k);
    await self.clients.claim();
  })());
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;

  // The page: newest copy from the network when online (so updates arrive), saved copy offline
  if (same && (req.mode === 'navigate' || url.pathname.endsWith('/index.html'))) {
    event.respondWith((async () => {
      const shell = await caches.open(SHELL);
      try {
        const res = await Promise.race([fetch(req, { cache: 'no-cache' }), timeout(6000)]);
        if (res && res.ok) { shell.put('./index.html', res.clone()); return res; }
        throw new Error('bad response');
      } catch (e) {
        return (await shell.match('./index.html')) || (await shell.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Other files of this site (word list, samples, icons): saved copy first, refreshed in the background
  if (same && url.pathname.startsWith(new URL('./', self.location).pathname) && !url.pathname.endsWith('/sw.js')) {
    event.respondWith((async () => {
      const shell = await caches.open(SHELL);
      const hit = await shell.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => { if (res.ok && res.status === 200) shell.put(req, res.clone()); return res; });
      if (hit) { event.waitUntil(net.catch(() => {})); return hit; }
      return net;
    })());
    return;
  }

  // Fonts and the MP4 reader (fixed versions): saved copy first
  if (EXTERNAL_HOSTS.includes(url.hostname) && !url.pathname.includes('onnxruntime-web')) {
    event.respondWith((async () => {
      const ext = await caches.open(EXTERNAL);
      const hit = await ext.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') ext.put(req, res.clone());
      return res;
    })());
  }
  // everything else (models, speech engine, Gemini): not touched here
});
