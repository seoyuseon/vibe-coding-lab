(function(){
  'use strict';

  /* ============ 메인 진입점 시안 비교 · 2차 (2026-11-23) ============ */
  // 1차(albamon-main-entry/)를 복제했다. 2차에서 이름을 새로 붙였다 — 1차 이름과 섞지 않는다.
  // asis: 지금 운영 중인 메인
  // a1  : A-1안 피드 미리보기 — 상단 캐러셀 대신 피드 공고 미리보기(축약 카드 2개씩 2묶음 가로로 넘김, 끝에 '이어서 보기' 카드)
  //       + '더 보기' 버튼, 퀵메뉴 카드형. 피드는 밀려 들어온다. (1차 B-2안 · Figma 177:28071 · 206:45106)
  // a2  : A-2안 퀵메뉴 위로 — A-1과 같고 퀵메뉴·필터를 미리보기 위로 올린다(PO 요청 · 사용자 시안 Figma 6126:229210)
  // b   : B안 상단 칩 탭 — 헤더 아래 '홈 · 실시간 추천 알바'(위에 붙지 않음), 상단 카드 없는 운영 메인(toptabs.js · 1차 D안 · Figma 170:18843)
  // 바텀 탭은 모든 시안에서 지금 모양 그대로다(이번 범위 밖 · 사용자 2026-11-23).
  // 링크로 고를 수 있다: ?ver=asis | a1 | a2 | b (지정이 없으면 a1)
  // 시안을 늘릴 때는 VERSIONS, index.html의 data-ver-pick 버튼(PC 막대·모바일 시트), 설명 패널 항목을 함께 추가한다.
  //   main: 메인 모양(asis = 운영 메인 | card = 피드 미리보기 + 더 보기 버튼) → body[data-main]
  //   feed: 피드를 여는 방식(push = 밀어 들어오는 화면 | top = 메인 상단 칩 탭) → body[data-feed]
  //   그 밖의 화면 차이는 body[data-ver]로 나눈다(A-2 순서 등).
  var VERSIONS = {
    asis: { label: '현재', short: '현재', main: 'asis', feed: 'push' },
    a1: { label: 'A-1 · 피드 미리보기', short: 'A-1', main: 'card', feed: 'push' },
    a2: { label: 'A-2 · 퀵메뉴 위로', short: 'A-2', main: 'card', feed: 'push' },
    b: { label: 'B · 상단 칩 탭', short: 'B', main: 'asis', feed: 'top' }
  };
  var DEFAULT = 'a1';
  var $ = function(id){ return document.getElementById(id); };
  var body = document.body;
  var fab = $('cmp-fab');

  var asked = new URLSearchParams(location.search).get('ver');
  var ver = VERSIONS[asked] ? asked : DEFAULT;
  function apply(){
    body.dataset.ver = ver;
    body.dataset.main = VERSIONS[ver].main;
    body.dataset.feed = VERSIONS[ver].feed;
  }
  apply();

  function sync(){
    document.querySelectorAll('[data-ver-pick]').forEach(function(b){
      b.setAttribute('aria-selected', b.dataset.verPick === ver ? 'true' : 'false');
    });
    fab.textContent = VERSIONS[ver].short;
    fab.setAttribute('aria-label', '메인 진입점 시안 선택, 지금 ' + VERSIONS[ver].label);
  }
  function remember(){
    try {
      var u = new URL(location.href);
      u.searchParams.set('ver', ver);
      history.replaceState(history.state, '', u);
    } catch (e) {}
  }
  function setSheet(open){
    body.classList.toggle('cmp-open', open);
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  // 시안을 바꾸면 공고뷰를 닫고 메인 맨 위에서 다시 본다.
  document.addEventListener('click', function(e){
    var pick = e.target.closest('[data-ver-pick]');
    if (!pick) return;
    setSheet(false);
    if (pick.dataset.verPick === ver) return;
    ver = pick.dataset.verPick;
    apply();
    sync();
    remember();
    if (window.jobDetail) window.jobDetail.close();
    if (window.mainTabs) window.mainTabs.reset();
  });
  fab.addEventListener('click', function(){ setSheet(!body.classList.contains('cmp-open')); });
  $('cmp-backdrop').addEventListener('click', function(){ setSheet(false); });
  $('cmp-close').addEventListener('click', function(){ setSheet(false); });
  sync();
})();
