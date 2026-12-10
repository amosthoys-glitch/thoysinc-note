// thoysinc.com/apps 스크립트(홈 방향 2와 같음). 없어도 글은 다 보여요.
// 방문·누르기 기록은 지금 /apps와 같은 이름(data-track: ds_top·sr_demo·sr_more·gn_play·gn_web·gn_more·cv_store·bb_store·bb_more)이에요.
// 첫 화면을 먼저 그린 뒤(한 프레임 뒤) 돌려요. 카드가 화면에 들어오면 흐릿하게 올라오기(한 번) + 위 점 표시. '동작 줄이기'면 처음부터 다 보여요.
(function(run){if(window.requestAnimationFrame)requestAnimationFrame(function(){setTimeout(run,0);});else run();})(function(){
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,els=document.querySelectorAll('.rise');
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px',threshold:.15});els.forEach(function(e){io.observe(e);});}
var dots=document.querySelectorAll('.dots a'),cards=[].slice.call(document.querySelectorAll('.card'));
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=cards.indexOf(e.target);dots.forEach(function(d,k){d.classList.toggle('on',k===i);});}});},{rootMargin:'-40% 0px -55% 0px'});cards.forEach(function(c){so.observe(c);});}})();
});
// 방문 통계: thoysinc.com 다른 페이지와 같은 Application Insights(appi-thoysinc-note)로 보냅니다.
// 쿠키를 쓰지 않아 동의 배너가 필요 없습니다. 원본: thoysinc-note src/scripts/analytics.ts
(function(){
  var KEY = 'e981b35b-c66a-4737-b998-7be12a1a9ffd';
  var URL_ = 'https://centralus-2.in.applicationinsights.azure.com/v2/track';
  var sid = Math.random().toString(36).slice(2, 12);
  // 들어온 경로(?src=azt-board 등, 마케팅 store-report-site-copy.md 3절): 소문자·숫자·하이픈만
  var src = ''; try { src = (new URLSearchParams(location.search).get('src') || '').toLowerCase(); } catch (e) {}
  if (!/^[a-z0-9-]{1,40}$/.test(src)) src = '';
  window.srSource = src;
  function send(type, baseData){
    var body = JSON.stringify({
      name: 'Microsoft.ApplicationInsights.' + KEY.replace(/-/g, '') + '.' + (type === 'PageViewData' ? 'PageView' : 'Event'),
      time: new Date().toISOString(), iKey: KEY,
      tags: { 'ai.operation.name': location.pathname, 'ai.session.id': sid, 'ai.device.type': 'Browser' },
      data: { baseType: type, baseData: Object.assign({ ver: 2 }, baseData) }
    });
    try {
      fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true })
        .catch(function(){ if (navigator.sendBeacon) navigator.sendBeacon(URL_, new Blob([body], { type: 'text/plain;charset=UTF-8' })); });
    } catch (e) {}
  }
  window.srTrack = {
    page: function(){ send('PageViewData', { name: document.title, url: location.href, duration: '00:00:00.000',
      properties: { lang: document.documentElement.lang, referrer: document.referrer || '(direct)', src: src || '(none)' } }); },
    event: function(name, props){ send('EventData', { name: name, properties: Object.assign({ page: location.pathname, lang: document.documentElement.lang, src: src || '(none)' }, props || {}) }); }
  };
})();
if (window.srTrack) { srTrack.page(); document.querySelectorAll('[data-track]').forEach(function (a) { a.addEventListener('click', function () { srTrack.event('cta_' + a.dataset.track); }); }); }
