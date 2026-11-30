/* 브라우저 선택창
   - [앱으로 설치하기]를 누르면 언제나 띄움 (지금 여기서 설치 / 크롬 / 네이버 / 기본 브라우저) */
(function(){
  if(window.__inappSheet)return;window.__inappSheet=1;
  var ua=navigator.userAgent||'';
  var kakao=/KAKAOTALK/i.test(ua), naver=/NAVER\(inapp|NAVER\//i.test(ua), line=/ Line\//i.test(ua);
  var inapp=kakao||naver||line||/Instagram|FBAN|FBAV|DaumApps|everytimeApp|BAND\/|; wv\)/i.test(ua);
  var ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document), android=/Android/i.test(ua);
  var samsung=/SamsungBrowser/i.test(ua);
  function url(){return location.href.split('#')[0]}
  function go(u){location.href=u}
  function chrome(){var u=url(),np=u.replace(/^https?:\/\//,''),enc=encodeURIComponent(u);
    if(android)go('intent://'+np+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+enc+';end');
    else if(ios)go(u.replace(/^https:\/\//,'googlechromes://').replace(/^http:\/\//,'googlechrome://'));
    else go(u)}
  function naverApp(){go('naversearchapp://inappbrowser?url='+encodeURIComponent(url())+'&target=new&version=6')}
  function system(){var u=url(),np=u.replace(/^https?:\/\//,''),enc=encodeURIComponent(u);
    if(kakao)return go('kakaotalk://web/openExternal?url='+enc);
    if(line)return go(u+(u.indexOf('?')<0?'?':'&')+'openExternalBrowser=1');
    if(android)return go('intent://'+np+'#Intent;scheme=https;S.browser_fallback_url='+enc+';end');
    tipShow(ios?'오른쪽 아래(또는 위) <b>⋯ 메뉴 → Safari로 열기</b>를 눌러 주세요.':'브라우저 메뉴에서 <b>다른 브라우저로 열기</b>를 눌러 주세요.')}
  var css='.iasx{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fffaf1;border-top:3px solid #5b4636;border-radius:22px 22px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.25);padding:16px 16px calc(16px + env(safe-area-inset-bottom));font-family:"Jua","Noto Sans KR",sans-serif;color:#5b4636;text-align:center;max-height:88vh;overflow:auto}'+
    '.iasx[hidden],.iasx [hidden]{display:none!important}.iasx h3{margin:2px 0 4px;font-size:19px;font-weight:400}.iasx p{margin:0 0 12px;font-family:"Noto Sans KR",sans-serif;font-size:13.5px;color:#7a6450}'+
    '.iasx .b{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:12px;font:inherit;font-size:17px;border:2.5px solid #5b4636;border-radius:14px;box-shadow:0 3px 0 #5b4636;cursor:pointer;color:#fff}'+
    '.iasx .i{background:#e0664f}.iasx .c{background:#4285f4}.iasx .n{background:#03c75a}.iasx .s{background:#6f9650}.iasx .x{background:none;border:0;box-shadow:none;color:#8a6d4f;font-size:14px;margin:2px 0 0;padding:6px}'+
    '.iasx .tip{background:#fff3b8;border-radius:10px;padding:8px 10px;color:#5b4636;text-align:left}.iasx-bg{position:fixed;inset:0;z-index:99998;background:rgba(40,28,18,.35)}.iasx-bg[hidden]{display:none}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var bg=document.createElement('div');bg.className='iasx-bg';bg.hidden=true;
  var d=document.createElement('div');d.className='iasx';d.hidden=true;d.setAttribute('role','dialog');
  var prompter=null;
  function tipShow(h){var t=d.querySelector('.tip');if(t){t.innerHTML=h;t.hidden=false}}
  function hereGuide(){
    if(inapp)return '이 앱 안에서는 설치가 안 돼요. 아래 브라우저 버튼으로 먼저 열어 주세요.';
    if(ios)return '아래 <b>공유 버튼(□↑)</b> → <b>홈 화면에 추가</b>를 눌러 주세요.';
    if(samsung)return '아래 <b>≡ 메뉴 → 현재 페이지 추가 → 홈 화면</b>을 눌러 주세요.';
    return '오른쪽 위 <b>⋮ 메뉴 → 앱 설치</b>(또는 <b>홈 화면에 추가</b>)를 눌러 주세요. 메뉴에 없으면 아래 <b>크롬으로 열기</b>를 눌러 주세요.'}
  function render(mode){
    var inst=mode==='install';
    d.innerHTML='<h3>'+(inst?'어디서 설치할까요?':'앱 안 브라우저에서 열렸어요')+'</h3>'+
      '<p>'+(inst?(inapp?'카카오톡 안에서는 설치가 안 돼요. 아래 브라우저로 열어서 [앱으로 설치하기]를 한 번 더 눌러 주세요.':'지금 브라우저에서 바로 설치하거나, 다른 브라우저로 열어서 설치할 수 있어요.'):(kakao?'카카오톡':naver?'네이버 앱':'이 앱')+' 안에서는 홈 화면 설치·로그인이 잘 안 돼요.<br>아래 버튼을 누르면 바로 넘어가요.')+'</p>'+
      (inst&&!inapp?'<button type="button" class="b i" data-a="i">'+(prompter?'⬇ 지금 바로 설치하기':'⬇ 지금 이 브라우저에서 설치하기')+'</button>':'')+
      '<button type="button" class="b c" data-a="c">크롬으로 열기</button>'+
      (naver?'':'<button type="button" class="b n" data-a="n">네이버로 열기</button>')+
      '<button type="button" class="b s" data-a="s">'+(ios?'Safari(기본 브라우저)로 열기':'기본 브라우저로 열기')+'</button>'+
      '<p class="tip" hidden></p>'+
      '<button type="button" class="b x" data-a="x">'+(inst?'닫기':'그냥 여기서 볼게요')+'</button>'}
  function close(){d.hidden=true;bg.hidden=true}
  function open(mode){render(mode);d.hidden=false;bg.hidden=false}
  function mount(){document.body.appendChild(bg);document.body.appendChild(d);
    bg.addEventListener('click',close);
    d.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
      if(a==='i'){if(prompter&&!inapp){var p=prompter;prompter=null;close();try{p()}catch(_){}}else tipShow(hereGuide())}
      else if(a==='c')chrome();else if(a==='n')naverApp();else if(a==='s')system();
      else{close();if(!d._inst){try{sessionStorage.setItem('iasx_off','1')}catch(_){}}}});
  }/* 처음 들어올 때는 자동으로 띄우지 않음 — [앱으로 설치하기]를 눌렀을 때만 */
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
  /* 설치 버튼에서 호출: fn = 지금 바로 설치하는 함수(없으면 null) */
  window.openInstallChooser=function(fn){prompter=typeof fn==='function'?fn:null;d._inst=true;open('install');return true};
  window.showOpenOutside=function(){if(!inapp)return false;d._inst=false;open('inapp');return true};
  window.isInappBrowser=inapp;
  /* 휴대폰에 깔린 브라우저로 넘기기: 안드로이드는 시스템이 브라우저 목록(또는 기본 브라우저)을 띄움 */
  window.openInSystemBrowser=function(){var u=url(),np=u.replace(/^https?:\/\//,''),enc=encodeURIComponent(u);
    if(android){go('intent://'+np+'#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url='+enc+';end');return true}
    if(kakao){go('kakaotalk://web/openExternal?url='+enc);return true}
    if(line){go(u+(u.indexOf('?')<0?'?':'&')+'openExternalBrowser=1');return true}
    return false};
})();
