// thoysinc.com 홈 확정판 스크립트(방향 2). 없어도 글은 다 보여요.
// 첫 화면을 먼저 그린 뒤(한 프레임 뒤) 돌려요 — 첫 그리기(LCP)를 늦추지 않게(12/7 속도). 첫 화면 사진·큰 제목은 이 스크립트와 상관없어요.
(function(run){if(window.requestAnimationFrame)requestAnimationFrame(function(){setTimeout(run,0);});else run();})(function(){
// 1) 카드가 화면에 들어오면 흐릿하게 올라오기(한 번) + 위 점 표시. '동작 줄이기'면 처음부터 다 보여요.
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,els=document.querySelectorAll('.rise');
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px',threshold:.15});els.forEach(function(e){io.observe(e);});}
var dots=document.querySelectorAll('.dots a'),cards=[].slice.call(document.querySelectorAll('.card'));
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=cards.indexOf(e.target);dots.forEach(function(d,k){d.classList.toggle('on',k===i);});}});},{rootMargin:'-40% 0px -55% 0px'});cards.forEach(function(c){so.observe(c);});}})();
// 2) 마감 D-숫자를 여는 날(애리조나) 기준으로 다시 계산 — 당일 '오늘 마감', 지난 마감은 빠져요. 시험: ?today=2026-12-31
(function(){var W={"ko":{"today":"오늘 마감","big":"오늘","none":"지금 가까운 마감은 없어요. 새로 나오면 여기에 적어요."},"en":{"today":"Due today","big":"Today","none":"No deadlines coming up right now. New articles will flag the next one."}},w=W[document.documentElement.lang]||W.ko;
var t=new URLSearchParams(location.search).get('today')||new Intl.DateTimeFormat('en-CA',{timeZone:'America/Phoenix'}).format(new Date()),T=Date.parse(t),first=null;
document.querySelectorAll('li[data-due]').forEach(function(li){var n=Math.round((Date.parse(li.getAttribute('data-due'))-T)/864e5);if(n<0){li.parentNode.removeChild(li);return;}li.querySelector('b').textContent=n===0?w.today:'D-'+n;li.classList.toggle('today',n===0);if(!first)first=[n,li];});
var tear=document.querySelector('.tear');
if(!first){if(tear)tear.hidden=true;document.querySelectorAll('ol.dues').forEach(function(o){var li=document.createElement('li');li.className='none';li.textContent=w.none;o.appendChild(li);});return;}
var n=first[0],li=first[1];
if(tear){tear.hidden=false;tear.querySelector('.big').textContent=n===0?w.big:'D-'+n;tear.querySelector('.when').textContent=li.querySelector('.dd').textContent+(n===0?' · '+w.today:'');tear.querySelector('.what').textContent=li.querySelector('.dw').textContent;}})();
});
