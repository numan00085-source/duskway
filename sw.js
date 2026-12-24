// Duskway service worker: lets the site install as an app and keeps visited pages available offline.
// It never shows notifications. The ad network's push lines were removed; any old sign-up is cancelled when this version starts.
var C='dw-v1';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.registration.pushManager?self.registration.pushManager.getSubscription().then(function(s){return s&&s.unsubscribe()}).catch(function(){}):0}).then(function(){return self.registration.getNotifications?self.registration.getNotifications().then(function(n){n.forEach(function(x){x.close()})}).catch(function(){}):0}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/^\/api\//.test(new URL(r.url).pathname))return;
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r)}))});
