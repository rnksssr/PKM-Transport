// PKM Transport service worker: used only to show notifications and open the app when one is tapped.
// It does not cache anything, so page updates always load fresh.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) { list[i].postMessage({ track: id }); return list[i].focus(); }
    }
    return self.clients.openWindow('./' + (id ? '?track=' + encodeURIComponent(id) : ''));
  }));
});
