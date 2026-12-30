// Offline support. `npm run precache` rewrites the two lines below.
const VERSION = 'b786029217ee';
const FILES = ['./', './icons/apple-touch-icon.png', './icons/digital-futurist-logo.jpg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './index.html', './manifest.webmanifest', './src/ai/connect.js', './src/ai/errors.js', './src/ai/fallback.js', './src/ai/fixes.js', './src/ai/index.js', './src/ai/key-card.js', './src/ai/limits.js', './src/ai/local.js', './src/ai/openrouter.js', './src/ai/picker.js', './src/ai/queries.js', './src/ai/rank.js', './src/ai/settings-screen.js', './src/ai/sidebar.js', './src/ai/state.js', './src/app/app.js', './src/app/choices.js', './src/app/compare-screen.js', './src/app/evidence.js', './src/app/history.js', './src/app/next.js', './src/app/result.js', './src/app/sample-history.js', './src/app/sample-postings.js', './src/app/sample-results.js', './src/app/sample.js', './src/app/save.js', './src/app/skills.js', './src/app/state.js', './src/app/terms-view.js', './src/boot.js', './src/core/backup.js', './src/core/db.js', './src/core/dom.js', './src/core/files.js', './src/core/schema.js', './src/core/store.js', './src/core/sw-register.js', './src/core/theme-boot.js', './src/core/theme.js', './src/core/toast.js', './src/core/validate.js', './src/main.js', './src/rules/compare.js', './src/rules/gaps.js', './src/rules/job.js', './src/rules/match.js', './src/rules/skills/ai.js', './src/rules/skills/cloud.js', './src/rules/skills/data.js', './src/rules/skills/devops.js', './src/rules/skills/frameworks.js', './src/rules/skills/index.js', './src/rules/skills/languages.js', './src/rules/skills/practices.js', './src/rules/skills/security.js', './src/rules/skills/testing.js', './src/rules/skills/tools.js', './src/rules/terms.js', './src/ui/about-screen.js', './src/ui/autosave.js', './src/ui/banners.js', './src/ui/data-screen.js', './src/ui/dialog.js', './src/ui/empty.js', './src/ui/explain.js', './src/ui/links.js', './src/ui/sample-data.js', './src/ui/sample-screen.js', './src/ui/shell.js', './styles/ai.css', './styles/app.css', './styles/base.css', './styles/components.css', './styles/fonts/APACHE.txt', './styles/fonts/OFL.txt', './styles/fonts/caveat.woff2', './styles/fonts/eczar.woff', './styles/fonts/librefranklin.woff', './styles/fonts/robotomono.woff', './styles/fonts/spacegrotesk.woff', './styles/fonts/worksans.woff', './styles/look.css', './styles/themes.css'];

const PREFIX = 'keyword-match-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', (event) => {
  const requests = FILES.map((file) => new Request(new URL(file, self.location), { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)));
});

// Other apps share this origin, so only this app's old caches may be deleted.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !url.href.startsWith(new URL('./', self.location).href)) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      if (request.mode === 'navigate') return (await cache.match(new URL('./index.html', self.location))) ?? fetch(request);
      return fetch(request);
    }),
  );
});
