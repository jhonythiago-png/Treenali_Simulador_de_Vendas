// Service worker mínimo: habilita instalação como app sem cachear nada
// (sempre busca a versão mais nova no GitHub Pages).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
