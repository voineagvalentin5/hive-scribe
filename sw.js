// Hive Scribe service worker.
// App shell (HTML, fonts, icons) is precached. Bible data (data/...) goes to a separate cache ("hsdata")
// as chapters are visited, or all at once via "Download entire canon for offline".
const CACHE = 'hive-scribe-20261228-crossings-r60';
const DATA = 'hsdata';
const PRECACHE = ["./", "index.html", "js/i18n.js?v=20261223-r48", "js/ark3d.js?v=20261223-r48", "js/apibible.config.js?v=20261205-r15", "js/plus.js?v=20261224-r57", "kids/kids.css?v=20261213-r29", "kids/kids.js?v=20261214-r33", "kids/stories.js?v=20261214-r33", "kids/stories-fr.js?v=20261214-r33", "kids/stories-es.js?v=20261214-r33", "kids/scribelets-icon-64.png", "kids/scribelets-icon-128.png", "kids/scribelets-icon-256.png", "manifest.webmanifest", "fonts/fonts.css", "fonts/NotoSerif-italic-latin.woff2", "fonts/NotoSerif-normal-greek-ext.woff2", "fonts/NotoSerif-normal-greek.woff2", "fonts/NotoSerif-normal-latin.woff2", "fonts/NotoSerifHebrew-normal-hebrew.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/favicon-16.png", "brand/logo-dark-64.png", "brand/logo-light-64.png", "brand/brand-full-640.webp", "vendor/three.module.min.js", "studies/red-sea.json","studies/es/red-sea.json","studies/fr/red-sea.json","studies/jordan-crossing.json","studies/es/jordan-crossing.json","studies/fr/jordan-crossing.json","studies/jericho.json","studies/es/jericho.json","studies/fr/jericho.json", "studies/index.json", "studies/genesis-scripture-side.json", "studies/oneness-of-god.json", "studies/genesis-mirrors-arches.json", "studies/eden-new-jerusalem.json", "struggles/index.json", "struggles/fear.json", "struggles/anxiety.json", "struggles/grief.json", "struggles/forgiveness.json", "struggles/anger.json", "struggles/loneliness.json", "struggles/money.json", "struggles/marriage.json", "struggles/temptation.json", "struggles/doubt.json", "struggles/es/anxiety.json", "struggles/es/fear.json", "struggles/es/forgiveness.json", "struggles/es/grief.json", "struggles/fr/anxiety.json", "struggles/fr/fear.json", "struggles/fr/forgiveness.json", "struggles/fr/grief.json", "struggles/es/anger.json", "struggles/es/loneliness.json", "struggles/es/money.json", "struggles/fr/anger.json", "struggles/fr/loneliness.json", "struggles/fr/money.json", "struggles/es/doubt.json", "struggles/es/marriage.json", "struggles/es/temptation.json", "struggles/fr/doubt.json", "struggles/fr/marriage.json", "struggles/fr/temptation.json", "studies/es/genesis-scripture-side.json", "studies/es/oneness-of-god.json", "studies/fr/genesis-scripture-side.json", "studies/fr/oneness-of-god.json", "studies/es/daniel-70-weeks.json", "studies/fr/daniel-70-weeks.json", "studies/es/genesis-mirrors-arches.json", "studies/fr/genesis-mirrors-arches.json", "studies/fr/eden-new-jerusalem.json", "studies/es/eden-new-jerusalem.json", "studies/ark-of-the-covenant.json", "studies/fr/ark-of-the-covenant.json", "studies/es/ark-of-the-covenant.json", "studies/broken-then-opened.json", "studies/fr/broken-then-opened.json", "studies/es/broken-then-opened.json", "studies/widows-oil.json", "studies/fr/widows-oil.json", "studies/es/widows-oil.json", "js/armor3d.js?v=20261224-r53", "studies/armor-of-god.json", "studies/fr/armor-of-god.json", "studies/es/armor-of-god.json", "studies/burdens-of-isaiah.json", "studies/fr/burdens-of-isaiah.json", "studies/es/burdens-of-isaiah.json", "img/bi/manifest.json"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(path => new Request(path, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hive-scribe-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Keep museum pages out of the offline Bible reader's index slot.
  if (req.mode === 'navigate' && url.pathname.includes('/museum/noah/')) {
    e.respondWith(fetch(req, {cache:'reload'}).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req)));
    return;
  }
  if (req.mode === 'navigate') {
    // Bypass the 10-minute GitHub Pages / Fastly cache so theme and CSS fixes show up on reload.
    e.respondWith(fetch(req, {cache: 'reload'}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html', {ignoreSearch: true})));
    return;
  }
  if (url.pathname.includes('/struggles/') || url.pathname.includes('/studies/')) {   // study files: network first so edits show up, cached copy when offline
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req)));
    return;
  }
  if (url.pathname.includes('/data/')) {
    if (url.pathname.endsWith('/data/index.json')) {   // network first: picks up data updates
      e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(DATA).then(c => c.put(url.href, copy)); } return r; })
        .catch(() => caches.open(DATA).then(c => c.match(url.href))));
      return;
    }
    e.respondWith(caches.open(DATA).then(c => c.match(url.href).then(hit => hit || fetch(req).then(r => {
      if (r.ok) c.put(url.href, r.clone());
      return r;
    }))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
