/* Meu RH · Posto Trevo — recebe o aviso do fim do intervalo (notificação pelo Firebase).
   Não guarda nada em cache: o app continua sempre abrindo a versão mais nova. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { corpo: e.data ? e.data.text() : '' }; }
  const p = d.data || d.notification || d;
  const titulo = p.titulo || p.title || 'Meu RH · Posto Trevo';
  e.waitUntil(self.registration.showNotification(titulo, {
    body: p.corpo || p.body || '', icon: './icone-meurh-192.png', badge: './icone-meurh-192.png',
    tag: p.tag || 'meurh', renotify: true, requireInteraction: true, vibrate: [300, 120, 300, 120, 300]
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const abertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = abertas.find(c => /[?&]meurh/.test(c.url));
    if (app) return app.focus();
    return self.clients.openWindow('./?meurh');
  })());
});
