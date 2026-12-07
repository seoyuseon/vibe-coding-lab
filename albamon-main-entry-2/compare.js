(function(){
  'use strict';

  /* ============ 메인 진입점 시안 비교 · 2차 ============ */
  // 1차(albamon-main-entry/)를 복제했다. 2차 안에서도 이름을 다시 붙였다(2026-12-07 — 11/23의 A-1·A-2·B안은 지웠다, 커밋 a455064에 남아 있다).
  // 사용자 초안 Figma 탐색구조 Track '[메인 추천피드 진입점 고도화] 다시 잡은 초안 (2026.12.03)'(6850:296008) 아래 프레임.
  // a  : A안 지금 메인(대조군) — 상단 추천 카드 + 더보기
  // b1 : B-1안 — 퀵메뉴(흰 카드) 아래 칩 탭 '최근 검색 · 최근 본 · 최근 지원' + 피드 공고 미리보기(2개씩 가로로 넘김) + '김모니님을 위한 실시간 추천'
  // b2 : B-2안 — B-1과 같은 구성을 라인 탭으로, 탭 아래부터 필터까지 회색 구역
  // b3 : B-3안 — 추천 기준 제목 + 칩 탭 + 공고 2개 + 버튼을 주황 박스로 묶음(가로로 넘기지 않음)
  // c1 : C-1안 — 헤더 아래 라인 탭 '홈 · 실시간 추천' + 추천 공고 5개가 넘어가는 롤링 카드(toptabs.js)
  // 바텀 탭: A안은 지금 탭 바, B·C안은 떠 있는 탭 바(tabbar.css — 다른 쪽에서 진행할 수 있게 됨 · 사용자 2026-12-07).
  // 링크로 고를 수 있다: ?ver=a | b1 | b2 | b3 | c1 (지정이 없으면 b1). 예전 ?ver=asis는 A안으로 연다(내부 공유 링크).
  // 시안을 늘릴 때는 VERSIONS, index.html의 data-ver-pick 버튼(PC 막대·모바일 시트), 설명 패널 항목을 함께 추가한다.
  //   main: 메인 모양(asis = 운영 메인 | card = 퀵메뉴 아래 피드 미리보기 | tab = 상단 탭 + 롤링 카드) → body[data-main]
  //   feed: 피드를 여는 방식(push = 밀어 들어오는 화면 | top = 메인 상단 탭) → body[data-feed]
  //   tabbar: 바텀 탭 모양(asis = 지금 탭 바 | float = 떠 있는 탭 바) → body[data-tabbar]
  //   그 밖의 화면 차이(B-1·B-2·B-3 모양)는 body[data-ver]로 나눈다.
  var VERSIONS = {
    a: { label: 'A · 현재', short: 'A', main: 'asis', feed: 'push', tabbar: 'asis' },
    b1: { label: 'B-1 · 칩 탭', short: 'B-1', main: 'card', feed: 'push', tabbar: 'float' },
    b2: { label: 'B-2 · 라인 탭', short: 'B-2', main: 'card', feed: 'push', tabbar: 'float' },
    b3: { label: 'B-3 · 추천 박스', short: 'B-3', main: 'card', feed: 'push', tabbar: 'float' },
    c1: { label: 'C-1 · 상단 탭 + 롤링', short: 'C-1', main: 'tab', feed: 'top', tabbar: 'float' }
  };
  var ALIAS = { asis: 'a' };
  var DEFAULT = 'b1';
  var $ = function(id){ return document.getElementById(id); };
  var body = document.body;
  var fab = $('cmp-fab');

  var asked = new URLSearchParams(location.search).get('ver');
  asked = ALIAS[asked] || asked;
  var ver = VERSIONS[asked] ? asked : DEFAULT;
  function apply(){
    body.dataset.ver = ver;
    body.dataset.main = VERSIONS[ver].main;
    body.dataset.feed = VERSIONS[ver].feed;
    body.dataset.tabbar = VERSIONS[ver].tabbar;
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
