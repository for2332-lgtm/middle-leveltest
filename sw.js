/* 자가 제거용 서비스워커: 이 앱 전용 캐시만 비우고 스스로 등록 해제 */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys()
      .then(function(keys){ return Promise.all(keys.filter(function(k){return k.indexOf('oasis-middle')===0;}).map(function(k){return caches.delete(k);})); })
      .then(function(){ return self.registration.unregister(); })
      .then(function(){ return self.clients.matchAll(); })
      .then(function(cs){ cs.forEach(function(c){ try{ c.navigate(c.url); }catch(e){} }); })
      .catch(function(){})
  );
});
self.addEventListener('fetch', function(e){ /* 네트워크 우선, 캐시 사용 안 함 */ });
