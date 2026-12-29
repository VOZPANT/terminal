/* Mínimo: solo permite instalar la página como app. No guarda nada en caché,
   así la terminal siempre carga la versión más reciente y en línea. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () {});
