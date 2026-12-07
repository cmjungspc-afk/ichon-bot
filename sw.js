// 항상 최신 화면을 먼저 받고, 인터넷이 끊겼을 때만 저장해 둔 화면을 보여줘요.
const C='ichonbot-v8';
// ---- 날씨 알림: 고른 날(당일·전날·전전날)마다, 고른 시간이 지나면 하루 한 번 이촌동 예보를 알림으로 ----
const WS='wxal-store',WXN={sun:'맑음',cloud:'흐림',rain:'비',snow:'눈'};
const kst=()=>new Date(Date.now()+9*3600e3),ymd=d=>d.toISOString().slice(0,10);
async function wxalRun(mode){const c=await caches.open(WS),on=await c.match('on');if(!on||(await on.text())!=='1')return;
  let cfg={offs:[1],h:18};try{const x=await c.match('cfg');if(x)cfg=JSON.parse(await x.text())}catch(e){}
  const now=kst(),h=now.getUTCHours(),today=ymd(now);if(mode!=='test'&&h<cfg.h)return;
  const offs=mode==='test'?[cfg.offs.includes(1)?1:cfg.offs[0]]:cfg.offs;
  let j;try{j=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.5225&longitude=126.972&daily=precipitation_sum,snowfall_sum,cloud_cover_mean,precipitation_probability_max,temperature_2m_max,temperature_2m_min&timezone=Asia%2FSeoul&forecast_days=3')).json()}catch(e){return}
  let T={};try{T=JSON.parse(await (await c.match('tips')).text())}catch(e){}
  for(const off of offs){const lk='last'+off,last=await c.match(lk);if(mode!=='test'&&last&&(await last.text())===today)continue;
    const t=new Date(now.getTime()+off*864e5),day=ymd(t),i=j.daily.time.indexOf(day);if(i<0)continue;
    const D=j.daily,p=D.precipitation_sum[i]||0,sn=D.snowfall_sum[i]||0,cl=D.cloud_cover_mean?D.cloud_cover_mean[i]||0:0,pp=D.precipitation_probability_max?D.precipitation_probability_max[i]:null;
    const k=p>=1?(sn>0?'snow':'rain'):cl>=70?'cloud':'sun',Q=T[k];let tip='';if(Q){const pc=Q.r==null?'':` 매출 평소 대비 ${Q.r>=0?'+':'−'}${Math.abs(Q.r*100).toFixed(1)}%`;tip=`${WXN[k]}인 날${pc}`+(Q.up.length?`\n▲ 더 나감: ${Q.up.join(', ')}`:'')+(Q.dn.length?`\n▼ 덜 나감: ${Q.dn.join(', ')}`:'')}
    const wd='일월화수목금토'[t.getUTCDay()],md=(t.getUTCMonth()+1)+'/'+t.getUTCDate(),when=['오늘','내일','모레'][off];
    await self.registration.showNotification(`${when}(${md} ${wd}) 이촌동 ${WXN[k]} 예보`,{body:`${Math.round(D.temperature_2m_min[i])}~${Math.round(D.temperature_2m_max[i])}° · 강수 ${p.toFixed(1)}mm${pp!=null?` (확률 ${pp}%)`:''}\n${tip}`.trim(),icon:'icon-192.png',badge:'icon-192.png',tag:'wxal'+off,data:{url:'./#wx'}});
    if(mode!=='test')await c.put(lk,new Response(today))}}
self.addEventListener('periodicsync',e=>{if(e.tag==='wxal')e.waitUntil(wxalRun('auto'))});
self.addEventListener('message',e=>{const m=e.data&&e.data.wxal;if(m)e.waitUntil(wxalRun(m==='test'?'test':'auto'))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){w.navigate&&w.navigate((e.notification.data||{}).url||'./');return w.focus()}}return clients.openWindow((e.notification.data||{}).url||'./')}))});

self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ichonbot')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&!u.pathname.endsWith('ver.json')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
