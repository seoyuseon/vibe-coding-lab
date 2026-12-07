(function(){
  'use strict';

  /* ============ 메인 → 실시간 추천 피드 ============ */
  // 바텀 탭(홈 · 커뮤니티 · 지도 · 채팅 · MY, 동작 없음): A안은 지금 탭 바, B·C안은 떠 있는 탭 바(tabbar.css · 사용자 2026-12-07).
  // 1차 A안의 추천 탭·툴팁은 넣지 않았다(1차 폴더에 남아 있다).
  // 메인 '더보기'·B안 버튼·'이어서 보기' (body[data-feed]):
  //   push(A·B-1·B-2·B-3) → 피드가 오른쪽에서 밀려 들어온다(뒤로 가기·밀어서 뒤로 가기로 닫는다).
  //   top(C-1) → 메인 상단 '실시간 추천' 탭으로 바꾸고 맨 위로 올린다(toptabs.js).
  var $ = function(id){ return document.getElementById(id); };
  var body = document.body;
  var feed = $('feed');
  var detail = $('detail');
  var pushed = false;

  function feedScroller(){ return window.recFeed && window.recFeed.scroller; }
  function paint(){
    feed.classList.toggle('is-pushed', pushed);
    if ('inert' in feed) feed.inert = !pushed;
    body.dataset.screen = pushed ? 'feed' : 'home';
  }

  function push(){
    if (pushed) return;
    var sc = feedScroller();
    if (sc) sc.scrollTop = 0;
    pushed = true;
    paint();
    if (window.mainNav) window.mainNav.push('feed');
  }
  function pop(via){
    if (!pushed) return;
    pushed = false;
    paint();
    if (via !== 'swipe' && window.mainNav) window.mainNav.pop('feed');
  }
  $('feed-back').addEventListener('click', function(){ pop('back'); });
  window.addEventListener('main:back', function(e){
    if (e.detail.kind === 'feed') pop('swipe');
  });

  // opts.from: 피드를 n번째 공고(0부터)가 위에 오게 연다 (B안 '이어서 보기').
  function openFeed(opts){
    if (body.dataset.feed === 'top'){
      if (window.topTabs) window.topTabs.select('rec', { toTop: true });
      return;
    }
    push();
    if (opts && opts.from != null) scrollFeedTo(opts.from);
  }
  function scrollFeedTo(n){
    var sc = feedScroller();
    var card = sc && sc.querySelector('[data-feed="card:' + n + '"]');
    if (!card) return;
    sc.scrollTop += card.getBoundingClientRect().top - sc.getBoundingClientRect().top - 8;
  }

  // 시안을 바꾸면 메인 맨 위에서 다시 본다.
  function reset(){
    if (pushed){
      feed.classList.add('no-anim');
      pop();
      void feed.offsetWidth;
      feed.classList.remove('no-anim');
    }
    if (window.topTabs) window.topTabs.reset();
    if (window.homeScroller) window.homeScroller.scrollTop = 0;
    var sc = feedScroller();
    if (sc) sc.scrollTop = 0;
    if (window.homeMain) window.homeMain.resetTop();
  }

  // 공고뷰가 열려 있으면 모바일 시안 전환 버튼을 숨긴다 (compare.css).
  if (window.MutationObserver){
    new MutationObserver(function(){
      body.classList.toggle('is-detail', detail.classList.contains('is-open'));
    }).observe(detail, { attributes: true, attributeFilter: ['class'] });
  }

  paint();
  window.mainTabs = { reset: reset, openFeed: openFeed };
})();
