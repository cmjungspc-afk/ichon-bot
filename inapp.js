/* 카카오톡·네이버 등 앱 안 브라우저에서 열렸을 때: 크롬 / 네이버 / 기본 브라우저로 바로 넘기는 버튼 */
(function(){
  if(window.__inappSheet)return;window.__inappSheet=1;
  var ua=navigator.userAgent||'';
  var kakao=/KAKAOTALK/i.test(ua), naver=/NAVER\(inapp|NAVER\//i.test(ua), line=/ Line\//i.test(ua);
  var inapp=kakao||naver||line||/Instagram|FBAN|FBAV|DaumApps|everytimeApp|BAND\/|; wv\)/i.test(ua);
  var ios=/iPhone|iPad|iPod/i.test(ua), android=/Android/i.test(ua);
  var url=location.href, enc=encodeURIComponent(url), noProto=url.replace(/^https?:\/\//,'');
  function go(u){location.href=u}
  function chrome(){
    if(android)go('intent://'+noProto+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+enc+';end');
    else if(ios)go(url.replace(/^https:\/\//,'googlechromes://').replace(/^http:\/\//,'googlechrome://'));
    else go(url)}
  function naverApp(){go('naversearchapp://inappbrowser?url='+enc+'&target=new&version=6')}
  function system(){
    if(kakao)return go('kakaotalk://web/openExternal?url='+enc);
    if(line)return go(url+(url.indexOf('?')<0?'?':'&')+'openExternalBrowser=1');
    if(android)return go('intent://'+noProto+'#Intent;scheme=https;S.browser_fallback_url='+enc+';end');
    tip.hidden=false}
  var css='.iasx{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fffaf1;border-top:3px solid #5b4636;border-radius:22px 22px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.25);padding:16px 16px calc(16px + env(safe-area-inset-bottom));font-family:"Jua","Noto Sans KR",sans-serif;color:#5b4636;text-align:center}'+
    '.iasx[hidden],.iasx [hidden]{display:none!important}.iasx h3{margin:2px 0 4px;font-size:19px;font-weight:400}.iasx p{margin:0 0 12px;font-family:"Noto Sans KR",sans-serif;font-size:13.5px;color:#7a6450}'+
    '.iasx .b{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:12px;font:inherit;font-size:17px;border:2.5px solid #5b4636;border-radius:14px;box-shadow:0 3px 0 #5b4636;cursor:pointer;color:#fff}'+
    '.iasx .c{background:#4285f4}.iasx .n{background:#03c75a}.iasx .s{background:#6f9650}.iasx .x{background:none;border:0;box-shadow:none;color:#8a6d4f;font-size:14px;margin:2px 0 0;padding:6px}'+
    '.iasx .tip{background:#fff3b8;border-radius:10px;padding:8px 10px;color:#5b4636}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var d=document.createElement('div');d.className='iasx';d.hidden=true;
  d.innerHTML='<h3>앱 안 브라우저에서 열렸어요</h3><p>'+(kakao?'카카오톡':naver?'네이버 앱':'이 앱')+' 안에서는 홈 화면 설치·로그인이 잘 안 돼요.<br>아래 버튼을 누르면 바로 넘어가요.</p>'+
    '<button type="button" class="b c" data-a="c">크롬으로 열기</button>'+
    (naver?'':'<button type="button" class="b n" data-a="n">네이버로 열기</button>')+
    '<button type="button" class="b s" data-a="s">'+(ios?'Safari(기본 브라우저)로 열기':'기본 브라우저로 열기')+'</button>'+
    '<p class="tip" hidden>오른쪽 아래(또는 위) <b>⋯ 메뉴 → Safari로 열기</b>를 눌러 주세요.</p>'+
    '<button type="button" class="b x" data-a="x">그냥 여기서 볼게요</button>';
  var tip;
  function mount(){document.body.appendChild(d);tip=d.querySelector('.tip');
    d.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
      if(a==='c')chrome();else if(a==='n')naverApp();else if(a==='s')system();else{d.hidden=true;try{sessionStorage.setItem('iasx_off','1')}catch(_){}}});
    var off=false;try{off=sessionStorage.getItem('iasx_off')==='1'}catch(_){}
    if(inapp&&!off)d.hidden=false}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
  /* 다른 화면(설치 버튼 등)에서 다시 띄우기 */
  window.showOpenOutside=function(){if(!inapp)return false;d.hidden=false;return true};
  window.isInappBrowser=inapp;
})();
