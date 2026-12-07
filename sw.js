// 항상 최신 화면을 먼저 받고, 인터넷이 끊겼을 때만 저장해 둔 화면을 보여줘요.
const C='ichonbot-v8';
// ---- 전날 날씨 알림: 저녁(15시~)엔 내일, 아침(~10시)엔 오늘 이촌동 예보를 하루 한 번 알림으로 ----
const WS='wxal-store',WXN={sun:'맑음',cloud:'흐림',rain:'비',snow:'눈'};
const kst=()=>new Date(Date.now()+9*3600e3),ymd=d=>d.toISOString().slice(0,10);
async function wxalRun(mode){const c=await caches.open(WS),on=await c.match('on');if(!on||(await on.text())!=='1')return;
  const now=kst(),h=now.getUTCHours();let off;if(mode==='test')off=1;else if(h>=15)off=1;else if(h<10)off=0;else return;
  const t=new Date(now.getTime()+off*864e5),day=ymd(t),last=await c.match('last');if(mode!=='test'&&last&&(await last.text())===day)return;
  let j;try{j=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.5225&longitude=126.972&daily=precipitation_sum,snowfall_sum,cloud_cover_mean,precipitation_probability_max,temperature_2m_max,temperature_2m_min&timezone=Asia%2FSeoul&forecast_days=3')).json()}catch(e){return}
  const i=j.daily.time.indexOf(day);if(i<0)return;const D=j.daily,p=D.precipitation_sum[i]||0,sn=D.snowfall_sum[i]||0,cl=D.cloud_cover_mean?D.cloud_cover_mean[i]||0:0,pp=D.precipitation_probability_max?D.precipitation_probability_max[i]:null;
  const k=p>=1?(sn>0?'snow':'rain'):cl>=70?'cloud':'sun';let tip='';try{const T=JSON.parse(await (await c.match('tips')).text())[k];if(T){const pc=T.r==null?'':` 매출 평소 대비 ${T.r>=0?'+':'−'}${Math.abs(T.r*100).toFixed(1)}%`;tip=`${WXN[k]}인 날${pc}`+(T.up.length?`\n▲ 더 나감: ${T.up.join(', ')}`:'')+(T.dn.length?`\n▼ 덜 나감: ${T.dn.join(', ')}`:'')}}catch(e){}
  const wd='일월화수목금토'[t.getUTCDay()],md=(t.getUTCMonth()+1)+'/'+t.getUTCDate();
  await self.registration.showNotification(`${off?'내일':'오늘'}(${md} ${wd}) 이촌동 ${WXN[k]} 예보`,{body:`${Math.round(D.temperature_2m_min[i])}~${Math.round(D.temperature_2m_max[i])}° · 강수 ${p.toFixed(1)}mm${pp!=null?` (확률 ${pp}%)`:''}\n${tip}`.trim(),icon:'icon-192.png',badge:'icon-192.png',tag:'wxal',data:{url:'./#wx'}});
  if(mode!=='test')await c.put('last',new Response(day))}
self.addEventListener('periodicsync',e=>{if(e.tag==='wxal')e.waitUntil(wxalRun('auto'))});
self.addEventListener('message',e=>{const m=e.data&&e.data.wxal;if(m)e.waitUntil(wxalRun(m==='test'?'test':'auto'))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){w.navigate&&w.navigate((e.notification.data||{}).url||'./');return w.focus()}}return clients.openWindow((e.notification.data||{}).url||'./')}))});

self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ichonbot')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&!u.pathname.endsWith('ver.json')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
