(function(){
  'use strict';

  /* ============ C-1안 상단 탭 + 롤링 카드 (toptabs.css) ============ */
  // 사용자 초안 Figma 탐색구조 Track 'C-1 type'(7012:272424, 2026-12-03). 헤더 아래 '홈 · 실시간 추천' 탭으로 메인과 피드를 메인 스크롤 안에서 바꾼다.
  // 탭 줄은 위에 붙지 않고 내용과 함께 스크롤된다(운영 메인은 헤더와 공통 필터가 위에 붙어서 탭까지 붙일 수 없다 — 사용자 2026-11-18).
  // 스크롤 위치: 탭 줄이 보이면 그 자리를 그대로 두고 새 탭을 처음부터, 탭 줄이 가려져 있으면 그 탭이 보던 곳(최소 탭 줄 바로 아래)으로.
  // 추천 패널 내용은 피드 화면(feed.js)을 복제한다.
  var $ = function(id){ return document.getElementById(id); };
  var body = document.body;
  var scroller = $('home-scroll');
  var header = $('home-header');
  var bar = $('d-tabs');
  if (!scroller || !bar) return;
  var tabs = Array.prototype.slice.call(bar.querySelectorAll('[data-dtab]'));
  var panels = { home: document.querySelector('.dp-home'), rec: $('dp-rec') };
  var ORDER = ['home', 'rec'];
  var current = 'home';
  var saved = { home: 0, rec: 0 };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 추천 패널: 피드의 필터 칩·카드·새로고침을 그대로 복제 ---- */
  var cards = window.jobFeed ? window.jobFeed.buildFeed() : [];
  var feedFilter = document.querySelector('#feed .feed-filter');
  var feedList = $('feed-list');
  var feedRefresh = document.querySelector('#feed .feed-refresh');
  if (feedFilter) panels.rec.appendChild(feedFilter.cloneNode(true));
  if (feedList){
    var list = feedList.cloneNode(true);
    list.removeAttribute('id');
    panels.rec.appendChild(list);
  }
  if (feedRefresh){
    var refresh = feedRefresh.cloneNode(true);
    refresh.classList.add('d-refresh');
    document.querySelector('.screen.home').appendChild(refresh);
  }
  panels.rec.addEventListener('click', function(e){
    if (e.target.closest('.fc-actions')) return;
    var t = e.target.closest('[data-feed^="card:"]');
    if (!t) return;
    var c = cards[Number(t.dataset.feed.split(':')[1])];
    if (c && window.jobDetail) window.jobDetail.open(c);
  });

  /* ---- 롤링 카드 (toptabs.css .c-roll) ----
     추천 사유가 있는 피드 공고 앞 5개를 피드 순서대로 돌린다(Figma 예시 문구 대신 피드와 같은 공고 — 누르면 그 공고로 간다).
     3초마다 지금 공고가 위로 빠지고 다음 공고가 아래에서 올라온다(검색어 순위처럼 · 사용자 2026-12-07). 5번째 다음은 1번째.
     C-1안 홈 탭에서 카드가 절반 넘게 보일 때만 넘긴다. 마우스를 올리거나 누르고 있으면 멈춘다. 동작 줄이기면 넘기지 않는다.
     누르면 실시간 추천 탭으로 바꾸고 그 공고가 탭 줄 바로 아래 오게 한다. */
  var ROLL_N = 5;
  var ROLL_HOLD = 3000;
  var roll = $('c-roll');
  var rollView = $('c-roll-view');
  var rollJobs = [];
  cards.some(function(c, i){
    if (c.reason) rollJobs.push({ c: c, i: i });
    return rollJobs.length >= ROLL_N;
  });
  var reasonText = window.jobFeed ? window.jobFeed.reasonText : function(){ return ''; };
  var rollItems = rollJobs.map(function(n, k){
    var item = document.createElement('div');
    item.className = 'c-roll-item' + (k === 0 ? ' is-on' : '');
    var badge = document.createElement('span');
    badge.className = 'fc-badge';
    var icon = document.createElement('img');
    icon.src = 'assets/feed/reason.svg'; icon.width = 14; icon.height = 14; icon.alt = '';
    badge.appendChild(icon);
    var label = document.createElement('span');
    label.textContent = reasonText(n.c.reason);
    badge.appendChild(label);
    item.appendChild(badge);
    var title = document.createElement('p');
    title.className = 'c-roll-title';
    title.textContent = n.c.title;
    item.appendChild(title);
    if (k !== 0) item.setAttribute('aria-hidden', 'true');
    rollView.appendChild(item);
    return item;
  });
  var rollAt = 0;
  var rollTimer = 0;
  var rollSeen = false;
  var rollHeld = false;

  function rollTo(i, instant){
    if (i === rollAt) return;
    var cur = rollItems[rollAt];
    var next = rollItems[i];
    rollAt = i;
    rollItems.forEach(function(it, k){ if (k !== i) it.setAttribute('aria-hidden', 'true'); });
    next.removeAttribute('aria-hidden');
    if (instant){
      rollItems.forEach(function(it){ it.classList.add('no-anim'); it.classList.remove('is-on', 'is-out'); });
      next.classList.add('is-on');
      void next.offsetWidth;
      rollItems.forEach(function(it){ it.classList.remove('no-anim'); });
      return;
    }
    // 다음 공고는 아래(기본 위치)에서 출발하도록 이전 표시를 지우고 올린다.
    rollItems.forEach(function(it){ if (it !== cur && it !== next) it.classList.remove('is-out'); });
    cur.classList.remove('is-on');
    cur.classList.add('is-out');
    next.classList.add('no-anim');
    next.classList.remove('is-out');
    void next.offsetWidth;
    next.classList.remove('no-anim');
    next.classList.add('is-on');
  }
  function rolling(){
    return body.dataset.feed === 'top' && current === 'home' && rollSeen && !rollHeld && !reduceMotion && !document.hidden && rollItems.length > 1;
  }
  function scheduleRoll(){
    clearTimeout(rollTimer);
    if (!rolling()) return;
    rollTimer = setTimeout(function(){
      if (!rolling()) return;
      rollTo((rollAt + 1) % rollItems.length);
      scheduleRoll();
    }, ROLL_HOLD);
  }
  function resetRoll(){
    clearTimeout(rollTimer);
    rollTo(0, true);
  }
  if ('IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(en){ rollSeen = en.intersectionRatio >= 0.5; });
      scheduleRoll();
    }, { threshold: [0, 0.5, 1] }).observe(roll);
  } else {
    rollSeen = true;
  }
  function hold(on){ rollHeld = on; scheduleRoll(); }
  roll.addEventListener('pointerenter', function(e){ if (e.pointerType === 'mouse') hold(true); });
  roll.addEventListener('pointerleave', function(){ hold(false); });
  roll.addEventListener('pointerdown', function(){ hold(true); });
  roll.addEventListener('pointerup', function(e){ if (e.pointerType !== 'mouse') hold(false); });
  roll.addEventListener('pointercancel', function(){ hold(false); });
  document.addEventListener('visibilitychange', scheduleRoll);

  function openRolled(){
    var n = rollJobs[rollAt];
    select('rec', n ? { card: n.i } : { toTop: true });
  }
  roll.addEventListener('click', openRolled);
  roll.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openRolled(); }
  });

  /* ---- 탭 ---- */
  function paint(){
    body.dataset.top = current;
    tabs.forEach(function(t){ t.setAttribute('aria-selected', t.dataset.dtab === current ? 'true' : 'false'); });
    if (current === 'rec') bar.classList.add('is-seen');   // 알림 점은 한 번 들어가 보면 사라진다
    scheduleRoll();
  }
  function slideIn(name, dir){
    if (reduceMotion) return;
    var p = panels[name];
    p.classList.remove('is-in-r', 'is-in-l');
    void p.offsetWidth;
    p.classList.add('is-in-' + dir);
  }
  Object.keys(panels).forEach(function(k){
    panels[k].addEventListener('animationend', function(){ panels[k].classList.remove('is-in-r', 'is-in-l'); });
  });

  // opts.toTop: 맨 위에서 / opts.card: 추천 탭에서 피드 n번째 공고(0부터)가 탭 줄 바로 아래 오게(롤링 카드)
  function select(name, opts){
    opts = opts || {};
    if (!panels[name]) return;
    var from = current;
    if (name !== from){
      var y = scroller.scrollTop;
      var tabH = bar.offsetTop + bar.offsetHeight - header.offsetHeight;   // 이만큼 내리면 탭 줄이 헤더 밑으로 가려진다
      saved[from] = y;
      current = name;
      paint();
      if (opts.toTop || opts.card != null) scroller.scrollTop = 0;
      else if (y < tabH) scroller.scrollTop = y;
      else scroller.scrollTop = Math.max(saved[name] || 0, tabH);
      slideIn(name, ORDER.indexOf(name) > ORDER.indexOf(from) ? 'r' : 'l');
    } else if (opts.toTop){
      scroller.scrollTop = 0;
    }
    if (opts.card != null) scrollToCard(opts.card);
  }
  function scrollToCard(n){
    var card = panels.rec.querySelector('[data-feed="card:' + n + '"]');
    if (!card || n === 0) return;
    var top = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    scroller.scrollTop += top - header.offsetHeight - 12;
  }
  bar.addEventListener('click', function(e){
    var t = e.target.closest('[data-dtab]');
    if (t) select(t.dataset.dtab);
  });

  function reset(){
    current = 'home';
    saved = { home: 0, rec: 0 };
    bar.classList.remove('is-seen');
    resetRoll();
    paint();
  }

  paint();
  window.topTabs = { select: select, reset: reset };
})();
