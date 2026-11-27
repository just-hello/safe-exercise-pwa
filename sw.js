const CACHE_NAME = 'safe-exercise-pwa-v6';
const ASSETS = [
  './',
  './styles.css',
  './app.js',
  './components/anatomy.js',
  './components/pose-diagram.js',
  './data/exercises.js',
  './manifest.json',
  './icons/icon.svg'
];

const ALLOWED_ASSET_PATHS = new Set([
  ...ASSETS.map((asset) => new URL(asset, self.location.href).pathname),
  new URL('./index.html', self.location.href).pathname
]);

function offlineResponse() {
  return new Response('Offline', {
    status: 503,
    statusText: 'Service Unavailable',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  let url;
  try {
    url = new URL(event.request.url);
  } catch {
    return;
  }

  // 严格同源与协议边界：不拦截跨域请求或浏览器扩展协议
  if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.origin !== self.location.origin) {
    return;
  }

  // 页面导航请求：网络优先（确保在线时及时获取安全修复与最新策略），断网自动回退缓存
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch('./', { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic' && !res.redirected) {
            const copy = res.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put('./', copy))
            );
          }
          return res;
        })
        .catch(() => caches.match('./').then((cached) => cached || offlineResponse()))
    );
    return;
  }

  // 仅对预置静态资产白名单（且无任意查询参数）使用缓存，防缓存膨胀/污染
  if (url.search || !ALLOWED_ASSET_PATHS.has(url.pathname)) {
    return;
  }

  // 静态资源：缓存优先 + event.waitUntil 保障后台静默更新
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic' && !res.redirected) {
            const copy = res.clone();
            return caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .then(() => res);
          }
          return res;
        })
        .catch(() => cached || offlineResponse());

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      return networkFetch;
    })
  );
});
