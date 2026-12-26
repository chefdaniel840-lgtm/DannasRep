// Notificaciones de pedidos de costeo: al tocarlas, vuelve a la pestaña abierta
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.url.includes('costeo'));
    return w ? w.focus() : clients.openWindow('costeo.html');
  }));
});
