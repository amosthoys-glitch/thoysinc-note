// thoysinc.com 홈 스크립트 — 옆으로 붙은 카드 여섯 장(🎨 디자인 시안 2026-12-24-www-cards, thoys-design ff70a80 cards.js 그대로 옮김).
// 없거나 늦어도 글·링크는 HTML에 다 있고 아래로 쌓여 읽혀요(검색용). 있으면:
//  모든 폭(12/24 사용자 "겹친 카드" — PC처럼 폴드·휴대폰도) — 여섯 장이 한 화면에 옆으로 겹쳐요. 한 장만 넓게 열리고 나머지는 기둥.
//    PC·폴드: 기둥에 그림과 이름 / 휴대폰(599 이하): 종이 가장자리만. 기둥·위 점을 누르거나, 휴대폰·폴드에서 옆으로 밀면 다음·이전 카드가 열려요.
//    폴드·휴대폰은 열린 카드 글이 화면보다 길면 카드가 아래로 늘어나요(카드 안에서 따로 스크롤하지 않아요). 위아래 스크롤은 그대로.
// 키보드: Tab으로 카드 단추, ←→(↑↓) Home End로 옆 카드, Enter·Space로 열기. 옛 링크(#gn·#ds → Thoys 앱, #blog·#sr·#moah 등)로 열어도 그 카드가 열려요.
// 누른 것 세기: 'thoys:track' 이벤트를 보내면 /src/scripts/analytics.ts가 받아 보내요(home_card_open = 카드 펼치기, home_card_link = 카드 안 단추·링크). 카드 이름과 링크 주소만, 개인정보는 없어요.
(function () {
  var d = document, root = d.documentElement;

  // 1) 마감 D-숫자: 지금 home.js와 같은 규칙(여는 날 애리조나 기준, 당일 '오늘 마감', 지난 마감은 빠짐). 시험: ?today=2026-12-31
  (function(){var W={"ko":{"today":"오늘 마감","big":"오늘","none":"지금 가까운 마감은 없어요. 새로 나오면 여기에 적어요."},"en":{"today":"Due today","big":"Today","none":"No deadlines coming up right now. New articles will flag the next one."}},w=W[document.documentElement.lang]||W.ko;
  var t=new URLSearchParams(location.search).get('today')||new Intl.DateTimeFormat('en-CA',{timeZone:'America/Phoenix'}).format(new Date()),T=Date.parse(t),first=null;
  document.querySelectorAll('li[data-due]').forEach(function(li){var n=Math.round((Date.parse(li.getAttribute('data-due'))-T)/864e5);if(n<0){li.parentNode.removeChild(li);return;}li.querySelector('b').textContent=n===0?w.today:'D-'+n;li.classList.toggle('today',n===0);if(!first)first=[n,li];});
  var tear=document.querySelector('.tear');
  if(!first){if(tear)tear.hidden=true;document.querySelectorAll('ol.dues').forEach(function(o){var li=document.createElement('li');li.className='none';li.textContent=w.none;o.appendChild(li);});return;}
  var n=first[0],li=first[1];
  if(tear){tear.hidden=false;tear.querySelector('.big').textContent=n===0?w.big:'D-'+n;tear.querySelector('.when').textContent=li.querySelector('.dd').textContent+(n===0?' · '+w.today:'');tear.querySelector('.what').textContent=li.querySelector('.dw').textContent;}})();

  var track = function (name, props) { try { d.dispatchEvent(new CustomEvent('thoys:track', { detail: { name: name, props: props } })); } catch (e) {} };
  var deck = d.querySelector('main.deck');
  if (!deck || !('querySelector' in deck)) return;
  var cards = [].slice.call(deck.children).filter(function (c) { return c.classList.contains('card'); });
  if (!cards.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // 12/24: 모든 폭이 '겹친 카드'(wide)예요. 예전 '옆으로 미는 카드'(not wide) 코드는 이 조건 하나만 바꾸면 돌아와요
  var wide = matchMedia('all');
  root.classList.add('cards');
  deck.style.setProperty('--n1', cards.length - 1);
  [].forEach.call(deck.querySelectorAll('.rise'), function (e) { e.classList.add('in'); });

  var plain = function (el) { if (!el) return ''; var c = el.cloneNode(true); [].forEach.call(c.querySelectorAll('br'), function (b) { b.replaceWith(' '); }); return c.textContent.replace(/\s+/g, ' ').trim(); };
  var NS = 'http://www.w3.org/2000/svg';

  // 2) 카드마다: 안의 글·그림을 .cin 하나로 묶고, 앞에 카드 단추(.spine: 접혔을 때 보이는 이름·그림 기둥)
  cards.forEach(function (c, i) {
    var inn = d.createElement('div'); inn.className = 'cin'; inn.id = c.id + '-body';
    while (c.firstChild) inn.appendChild(c.firstChild);
    c.appendChild(inn);
    var name = plain(c.querySelector('.eb')), head = plain(c.querySelector('h1, h2'));
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'spine'; b.id = c.id + '-tab';
    b.setAttribute('aria-controls', inn.id); b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', name + (head ? ' — ' + head : ''));
    var pic = d.createElement('span'); pic.className = 'sp-pic'; pic.setAttribute('aria-hidden', 'true');
    var im = function (src, cls) { var x = d.createElement('img'); x.src = src; x.alt = ''; x.className = cls || ''; x.decoding = 'async'; pic.appendChild(x); };
    if (c.id === 'blog') {
      var big = c.querySelector('.tear .big'), when = c.querySelector('.tear .when');
      if (big && !c.querySelector('.tear').hidden) { pic.className += ' sp-d'; pic.innerHTML = '<b></b><i></i>'; pic.querySelector('b').textContent = big.textContent; pic.querySelector('i').textContent = when ? when.textContent : ''; }
    } else if (c.id === 'apps') {
      [].forEach.call(c.querySelectorAll('.apps img'), function (x) { im(x.getAttribute('src'), 'sp-ic'); });
    } else if (c.id === 'retire' || c.id === 'sr') {
      var ri = c.querySelector('.ric'); if (ri) im(ri.getAttribute('src'), 'sp-ic sp-one');
    } else if (c.id === 'moah') {
      var s = c.querySelector('.mq svg'); if (s) pic.appendChild(s.cloneNode(true));
      pic.className += ' sp-m'; ['g1', 'g2', 'g3'].forEach(function (g) { var x = d.createElement('i'); x.className = g; pic.appendChild(x); });
    } else {
      var ic = c.querySelector('.zoom.ic img'), dev = c.querySelector('.dev img');
      if (ic) im(ic.getAttribute('src'), 'sp-ic sp-one');
      else if (dev) { pic.className += ' sp-ph'; im(dev.getAttribute('src')); }
    }
    var lab = d.createElement('span'); lab.className = 'sp-lab'; lab.setAttribute('aria-hidden', 'true'); lab.textContent = name;
    var more = d.createElement('span'); more.className = 'sp-more'; more.setAttribute('aria-hidden', 'true');
    more.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.appendChild(pic); b.appendChild(lab); b.appendChild(more);
    c.insertBefore(b, inn);
    b.addEventListener('click', function () { if (i !== cur) track('home_card_open', { card: c.id, from: 'card' }); open(i, { hash: true, user: true }); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, j = -1;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % cards.length;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + cards.length) % cards.length;
      else if (k === 'Home') j = 0; else if (k === 'End') j = cards.length - 1;
      if (j < 0) return;
      e.preventDefault();
      var t = cards[j].querySelector('.spine'); t.focus({ preventScroll: true });
      if (!wide.matches) slideTo(j);
    });
    // 접힌 카드 아무 데나 눌러도 열려요(PC는 기둥 전체가 단추, 휴대폰은 카드 전체를 단추가 덮어요)
  });

  // 첫 화면 무게(12/24 www 적용 때 더함): 첫 카드와 바로 옆 카드 말고는 카드 안 그림을 잠깐 받지 않아요.
  // 카드가 옆으로 붙으면 브라우저의 늦게 받기(lazy)가 옆 카드 그림까지 바로 받아서예요. 그 카드를 열거나 밀면(warm), 또는 첫 화면이 뜬 뒤 한가할 때 받아요.
  // HTML에는 주소가 그대로 있어서 스크립트가 없을 때와 검색에는 그대로 보여요. 기둥 그림(위에서 만든 것)은 건드리지 않아요.
  cards.forEach(function (c, k) {
    if (k <= 1) return;
    [].forEach.call(c.querySelectorAll('.cin img[loading="lazy"]'), function (x) {
      if (x.complete && x.naturalWidth) return;
      if (x.getAttribute('src')) { x.setAttribute('data-hs', x.getAttribute('src')); x.removeAttribute('src'); }
    });
  });

  var dots = [].slice.call(d.querySelectorAll('.dots a'));
  var cur = -1, last = 0;
  // 누른 카드로 옮겨 가는 중(going = 그 카드 번호)에는 '멈추면 접기'를 쉬어요. 빨리 연달아 누르면 앞 움직임이 끝나며 방금 연 카드를 접던 것(12/24)
  //   도착하면 풀고, 손으로 밀기 시작하면 바로 풀어요. 혹시 도착 신호가 없어도 3초 뒤에는 풀어요(느린 폰에서 끝 카드까지 1초 넘게 걸려요)
  var going = -1, goT = 0;
  function aim(i) { going = i; clearTimeout(goT); goT = setTimeout(function () { going = -1; }, 3000); }
  function letGo() { going = -1; clearTimeout(goT); }
  function slideTo(i, now) {
    var c = cards[i], pad = parseFloat(getComputedStyle(deck).scrollPaddingLeft) || 16;
    deck.scrollTo({ left: c.offsetLeft - deck.offsetLeft - pad, behavior: now || reduce.matches ? 'auto' : 'smooth' });
  }
  // 그림 미리 부르기: 여는 카드와 바로 옆 카드의 그림을 지금 받아 풀어 둬요(늦게 떠서 흰 칸이 보이지 않게)
  function warm(i) {
    [i - 1, i, i + 1].forEach(function (k) {
      if (k < 0 || k >= cards.length) return;
      [].forEach.call(cards[k].querySelectorAll('img'), function (x) {
        if (x.hasAttribute('data-hs')) { x.setAttribute('src', x.getAttribute('data-hs')); x.removeAttribute('data-hs'); }
        if (x.loading === 'lazy') x.loading = 'eager';
        if (x.decode && !x._w) { x._w = 1; x.decode().catch(function () { x._w = 0; }); }
      });
    });
  }
  // 휴대폰: 열린 카드를 접어요(다른 카드로 밀고 멈췄을 때)
  function fold() {
    if (cur < 0) return;
    cards[cur].classList.remove('open');
    cards[cur].querySelector('.spine').setAttribute('aria-expanded', 'false');
    cards[cur].querySelector('.cin').setAttribute('inert', '');
    cur = -1;
  }
  function mark(i) { dots.forEach(function (a, k) { a.classList.toggle('on', k === i); if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  function open(i, o) {
    o = o || {};
    if (i === cur && !o.force) { if (!wide.matches && o.user) { aim(i); slideTo(i); } return; }
    cur = i; last = i; warm(i);
    cards.forEach(function (c, k) {
      var on = k === i, inn = c.querySelector('.cin');
      c.classList.toggle('open', on);
      c.querySelector('.spine').setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) inn.removeAttribute('inert'); else inn.setAttribute('inert', '');
    });
    mark(i);
    if (o.hash && history.replaceState) history.replaceState(null, '', '#' + cards[i].id);
    if (!wide.matches) {
      aim(i); slideTo(i);
      // 휴대폰: 연 카드 머리가 화면 위로 지나가 있으면 머리부터 보이게
      var top = cards[i].getBoundingClientRect().top;
      if (o.user && top < 64) window.scrollBy({ top: top - 76, behavior: reduce.matches ? 'auto' : 'smooth' });
    } else if (o.user && deck.getBoundingClientRect().top < -40) {
      window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
  }
  // 옛 링크: 가늠(#gn)·Dollar Steps(#ds) 카드는 Thoys 앱 카드 안으로 들어갔어요
  var ALIAS = { gn: 'apps', ds: 'apps' };
  var byId = function (id) { id = ALIAS[id] || id; for (var k = 0; k < cards.length; k++) if (cards[k].id === id) return k; return -1; };

  // 카드 안 단추·링크(다른 사이트·페이지로 가는 것)
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.cin a[href]');
    if (!a || a.getAttribute('href').charAt(0) === '#') return;
    var c = a.closest('.card'), u = a.href.split('?')[0];
    track('home_card_link', { card: c ? c.id : '', href: u, kind: a.classList.contains('cta') ? 'cta' : a.classList.contains('sub') ? 'sub' : 'link' });
  });
  // 3) 위 점·'곧 마감인 것 보기 ↓' 같은 #카드 링크는 그 카드를 열어요(페이지가 튀지 않게)
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var k = byId(a.getAttribute('href').slice(1));
    if (k < 0) return;
    e.preventDefault();
    if (k !== cur) track('home_card_open', { card: cards[k].id, from: a.closest('.dots') ? 'dots' : 'link' });
    open(k, { hash: true, user: true });
    cards[k].querySelector('.spine').focus({ preventScroll: true });
  });
  addEventListener('hashchange', function () { var k = byId(location.hash.slice(1)); if (k >= 0) open(k, { user: true }); });

  // 4) 휴대폰: 옆으로 밀면 위 점이 지금 보이는 카드를 따라가요
  //    멈추면: 그 카드와 옆 카드 그림을 미리 부르고, 열려 있던 다른 카드는 접어요(그 카드 높이만큼 아래가 비지 않게)
  var raf = 0, still = 0, best = 0, quiet = false;
  var near = function () { var x = deck.scrollLeft, bk = 0, bd = 1e9; if (x >= deck.scrollWidth - deck.clientWidth - 2) return cards.length - 1; /* 끝까지 밀면 마지막 카드 */ cards.forEach(function (c, k) { var dd = Math.abs(c.offsetLeft - deck.offsetLeft - 16 - x); if (dd < bd) { bd = dd; bk = k; } }); return bk; };
  var settle = function () {
    still = 0; if (wide.matches || quiet) return; best = near();
    if (going >= 0) { if (best !== going) return; letGo(); } // 아직 가는 중: 앞 움직임의 멈춤은 접지 않아요
    mark(best); warm(best); if (cur >= 0 && cur !== best) fold();
  };
  // 손으로 밀면(손가락·트랙패드) 옮겨 가기를 풀어서, 전처럼 멈춘 자리에서 접혀요. 누르기만 하면 손가락이 안 움직여 그대로예요
  deck.addEventListener('touchmove', letGo, { passive: true });
  deck.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) letGo(); }, { passive: true });
  deck.addEventListener('scroll', function () {
    if (wide.matches) return;
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; best = near(); mark(best); });
    clearTimeout(still); still = setTimeout(settle, 160);
  }, { passive: true });
  if ('onscrollend' in deck) deck.addEventListener('scrollend', function () { clearTimeout(still); settle(); });
  var onMode = function () {
    root.classList.toggle('wide', wide.matches);
    if (wide.matches && cur < 0) open(last, { force: true }); // PC에서는 늘 한 장이 열려 있어요
    if (!wide.matches && cur >= 0) requestAnimationFrame(function () { slideTo(cur, true); }); else mark(cur);
  };
  if (wide.addEventListener) wide.addEventListener('change', onMode); else wide.addListener(onMode);

  // 4-1) 손가락으로 옆으로 밀면 다음·이전 카드를 열어요(휴대폰 가장자리는 좁아서 누르기 어려워요). 위아래로 내리는 건 막지 않아요
  var sx = 0, sy = 0, st = 0, sOK = false;
  deck.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) { sOK = false; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); sOK = true; }, { passive: true });
  deck.addEventListener('touchend', function (e) {
    if (!sOK || !wide.matches) return; sOK = false;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.6 || Date.now() - st > 900) return;
    var j = (cur < 0 ? last : cur) + (dx < 0 ? 1 : -1);
    if (j < 0 || j >= cards.length) return;
    track('home_card_open', { card: cards[j].id, from: 'swipe' });
    open(j, { hash: true, user: true });
  }, { passive: true });
  deck.addEventListener('touchcancel', function () { sOK = false; }, { passive: true });

  // 5) 처음: 주소에 #카드가 있으면 그 카드, 없으면 첫 카드(그랜드캐니언)
  var k0 = byId(location.hash.slice(1));
  root.classList.toggle('wide', wide.matches);
  open(k0 < 0 ? 0 : k0, { force: true });
  if (k0 >= 0) {
    // 브라우저가 #카드로 먼저 내려간 것을 되돌리고, 휴대폰에서는 그 카드까지 바로(움직임 없이) 옆으로 옮겨요.
    // 그림·글꼴이 늦게 들어와 자리가 바뀌어도 다시 맞춰요. 그동안은 '멈추면 접기'를 쉬어요
    quiet = true;
    var back = function () { window.scrollTo(0, 0); if (!wide.matches && cur >= 0) slideTo(cur, true); };
    back(); requestAnimationFrame(back);
    addEventListener('load', function () { back(); setTimeout(back, 150); setTimeout(function () { back(); quiet = false; mark(cur); }, 500); }, { once: true });
  }
  // 첫 화면이 뜬 뒤 남은 그림도 한가할 때 미리 불러 둬요
  addEventListener('load', function () { var go = function () { for (var k = 0; k < cards.length; k += 3) warm(k + 1); }; if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 1200); }, { once: true });
  requestAnimationFrame(function () { root.classList.add('ready'); });
})();
