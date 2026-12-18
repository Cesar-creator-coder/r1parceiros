// R1 SHOP DELIVERY - notificacao de verdade (Firebase Cloud Messaging)
// Este arquivo recebe a notificacao mesmo com o aplicativo fechado.
// A chave publica VAPID e colada na Central > Modulos & APIs (item 4).
// Sem a chave, a notificacao atual (painel aberto/minimizado) continua valendo.
importScripts("https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.1/firebase-messaging-compat.js");
firebase.initializeApp({
apiKey: "AIzaSyDr1B-SDuq4V1lxbrgCHm8TyLSIdfEohZY",
      authDomain: "r1-parceiros.firebaseapp.com",
      projectId: "r1-parceiros",
      storageBucket: "r1-parceiros.firebasestorage.app",
      messagingSenderId: "511261654273",
      appId: "1:511261654273:web:0dfbfa8e92828db829ef00"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  self.registration.showNotification(n.title || d.title || "🛵 R1 SHOP DELIVERY", {
    body: n.body || d.body || "Nova corrida/pedido no R1.",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    vibrate: [200, 100, 200],
    data: { url: d.url || "./index.html" }
  });
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
