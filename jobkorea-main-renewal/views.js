(function(){
  'use strict';

  /* ============ 시안 탭 목록 — 탭·설명은 여기 한 곳에서 관리한다 ============ */
  // 탭 순서 = 이 배열 순서. PC 가운데 탭 · 모바일 토글 · 설명(PC 카드 / 모바일 바텀시트)을 모두 여기서 그린다.
  // 시안을 늘릴 때(C · D …): 아래 배열에 한 항목을 넣고, index.html의 .phone 안에 화면 하나
  //   <div class="view is-hidden" data-view-name="(key)" aria-hidden="true" inert> … </div> 를 붙인다. 자세한 순서는 CLAUDE.md '시안 탭'.
  //   key    : 화면 이름. index.html의 data-view-name과 같게 쓴다. 주소 뒤 #(key)로도 열린다(예전 #live).
  //   letter : 탭 앞 알파벳. 주소 뒤 #(소문자)로 그 탭을 연다(#a · #b …).
  //   name   : 탭 이름
  //   bar    : 그 화면의 아래 탭 바 — 'float'(떠 있는 탭 바) | 'fixed'(바닥에 붙은 탭 바). 모바일 토글이 뜨는 높이가 달라진다.
  //   theme  : 모바일 브라우저 위쪽 색(theme-color)
  //   lead   : 설명 첫 문장
  //   points : [제목, 내용] 줄 (없어도 된다)
  //   note   : 설명 맨 아래 작은 글씨 (없어도 된다)
  // 설명 문구는 '~어요' 체로 짧게 쓴다. A(현재 운영)는 화면에 실제로 있는 것만, B(개편안)는 기능 목록이 아니라 이렇게 방향을 잡은 이유를
  //   사용자가 말한 의도만으로 쓴다(지어내지 않음). 공개 레포라 사내 수치·팀 목표·회의·슬랙 내용·광고 이야기·사내 도구 이름·실제 회사 이름은 넣지 않는다.
  var VIEWS = [
    {
      key: 'live', letter: 'A', name: '현재 운영', bar: 'fixed', theme: '#ffffff',
      lead: '지금 운영 중인 앱 홈(로그인 후) 화면이에요.',
      note: '위에서 큐레이션 JOB까지만 옮겼고, 눌러도 반응하지 않아요. 사진은 무료 이미지 사이트(Unsplash)의 예시 사진이에요. 회사 이름과 숫자는 지어낸 예시예요.'
    },
    {
      key: 'renewal', letter: 'B', name: '개편안', bar: 'float', theme: '#f4f6f7',
      lead: '검색하지 않아도 홈에서 바로 공고를 둘러볼 수 있게 하는 데 의미를 둔 1차 초안이에요.',
      points: [
        ['검색 없이 둘러보기', '추천 공고를 첫 화면부터 바로 피드로 이어지게 했어요. 검색으로 따로 가지 않아도 홈을 내리는 것만으로 공고 탐색이 시작되길 바랐어요.'],
        ['덜어낸 홈', '지금 홈에서 꼭 필요한 것만 남기는 걸 기준으로 삼았어요. 검색은 없애지 않고 위쪽 아이콘으로 작게 줄였고, 추천이 알맞은 공고를 보여 준다는 전제라 \'오늘의 AI 추천\' 같은 이름표도 일부러 뺐어요.'],
        ['그래도 남긴 바로가기', '다 덜어내기보다 편의는 조금 남겨 두는 게 맞다고 봤어요. 저장 공고 · 지원 내역처럼 피드에 담기 어려운 곳은 한 번에 가는 게 편하고, 정말 가고 싶은 곳이어야 쓰이니 직접 추가할 수 있게 했어요.'],
        ['사이사이 다른 섹션', '공고가 한 줄로 길게만 이어지지 않게, 중간중간 흐름을 바꿔 주는 섹션을 끼웠어요. 사진형 카드, 공고를 보고 오면 생기는 비슷한 공고, 관심 기업 소식이 그 자리예요.'],
        ['상단 필터', '홈 피드가 공고를 보는 주된 곳이 된다면 필터는 꼭 있어야 한다고 봤어요. 지금은 스크롤하면 나타나는데, 첫 화면에서 바로 좁혀 보고 싶은 사람에게는 안 보이는 점을 아직 고민하고 있어요.']
      ],
      note: '공고뷰는 임시 화면이에요. 사진은 무료 이미지 사이트(Unsplash)의 예시 사진이고, 공고 · 회사 이름과 숫자는 지어낸 예시예요.'
    }
  ];
  var DEFAULT_KEY = 'renewal';   // 주소에 표시가 없을 때 처음 뜨는 탭

  /* ============ 그리기 ============ */
  var $ = function(id){ return document.getElementById(id); };
  var slice = function(list){ return Array.prototype.slice.call(list); };
  var body = document.body;
  var phone = $('phone');
  var tabs = $('view-switch');
  var infoBtn = $('view-info');
  var desc = $('view-desc');
  var descTitle = $('view-desc-title');
  var descBody = $('view-desc-body');
  var closeBtn = $('view-desc-close');
  var backdrop = $('view-desc-backdrop');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var byKey = {};
  VIEWS.forEach(function(v){ byKey[v.key] = v; });

  function esc(s){
    return String(s).replace(/[&<>"]/g, function(ch){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
  function label(v){ return v.letter + ' · ' + v.name; }

  // 탭 버튼(PC 가운데 탭과 모바일 토글이 같은 버튼). 3개 이상이면 모바일에서는 고른 탭만 이름까지, 나머지는 알파벳만 보인다(views.css .is-many).
  tabs.innerHTML = VIEWS.map(function(v){
    return '<button type="button" role="tab" data-view-pick="' + esc(v.key) + '" aria-label="' + esc(label(v)) + '">' +
      '<span class="vs-key">' + esc(v.letter) + '</span><span class="vs-name"> · ' + esc(v.name) + '</span>' +
    '</button>';
  }).join('');
  tabs.classList.toggle('is-many', VIEWS.length >= 3);
  var picks = slice(tabs.querySelectorAll('[data-view-pick]'));
  var views = slice(document.querySelectorAll('[data-view-name]'));

  function renderDesc(v){
    descTitle.textContent = label(v);
    var html = '<p class="vd-lead">' + esc(v.lead) + '</p>';
    if (v.points && v.points.length){
      html += '<dl class="vd-points">' + v.points.map(function(p){
        return '<div class="vd-point"><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>';
      }).join('') + '</dl>';
    }
    if (v.note) html += '<p class="vd-note">' + esc(v.note) + '</p>';
    descBody.innerHTML = html;
    descBody.scrollTop = 0;
    infoBtn.setAttribute('aria-label', label(v) + ' 설명 보기');
  }

  /* ============ 탭 전환 ============ */
  // 화면은 모두 그대로 두고 보이는 쪽만 바꾼다 → 탭마다 스크롤 위치·열린 공고뷰·비슷해요 묶음이 그대로 남는다.
  function fromHash(){
    var h = location.hash.replace(/^#/, '').toLowerCase();
    for (var i = 0; i < VIEWS.length; i++){
      if (h === VIEWS[i].letter.toLowerCase() || h === VIEWS[i].key) return VIEWS[i].key;
    }
    return DEFAULT_KEY;
  }

  function show(key, writeUrl){
    var v = byKey[key] || byKey[DEFAULT_KEY];
    phone.setAttribute('data-view', v.key);
    body.setAttribute('data-view-bar', v.bar);
    views.forEach(function(el){
      var on = el.getAttribute('data-view-name') === v.key;
      el.classList.toggle('is-hidden', !on);
      if (on) el.removeAttribute('inert'); else el.setAttribute('inert', '');
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    picks.forEach(function(b){
      b.setAttribute('aria-selected', b.getAttribute('data-view-pick') === v.key ? 'true' : 'false');
    });
    if (themeColor) themeColor.setAttribute('content', v.theme);
    renderDesc(v);
    if (writeUrl){
      // 기록을 쌓지 않고 주소만 바꾼다(뒤로 가기는 공고뷰·설명 시트 닫기에 그대로 쓰인다).
      var url = location.pathname + location.search + '#' + v.letter.toLowerCase();
      try { history.replaceState(history.state, '', url); } catch (e) {}
    }
  }

  picks.forEach(function(b){
    b.addEventListener('click', function(){ show(b.getAttribute('data-view-pick'), true); });
  });
  window.addEventListener('hashchange', function(){ show(fromHash(), false); });
  show(fromHash(), false);

  /* ============ 설명 바텀시트 (모바일) ============ */
  // PC에서는 설명이 카드로 늘 보이고, 모바일에서는 토글 옆 'i'를 누르면 같은 내용이 바텀시트로 올라온다.
  // 닫기: × · 어두운 바탕 누르기 · 휴대폰 뒤로 가기 · Esc
  var mobile = window.matchMedia('(max-width:520px)');
  function isOpen(){ return body.classList.contains('vd-open'); }

  function openSheet(){
    if (isOpen()) return;
    body.classList.add('vd-open');
    desc.setAttribute('role', 'dialog');
    desc.setAttribute('aria-modal', 'true');
    infoBtn.setAttribute('aria-expanded', 'true');
    try { history.pushState({ jkSheet: 1 }, ''); } catch (e) {}
    try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
  }
  function closeSheet(){
    if (!isOpen()) return;
    body.classList.remove('vd-open');
    desc.removeAttribute('role');
    desc.removeAttribute('aria-modal');
    infoBtn.setAttribute('aria-expanded', 'false');
    if (mobile.matches){
      try { infoBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }
  function requestClose(){
    if (history.state && history.state.jkSheet) history.back();
    else closeSheet();
  }

  infoBtn.addEventListener('click', openSheet);
  closeBtn.addEventListener('click', requestClose);
  backdrop.addEventListener('click', requestClose);
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && isOpen()) requestClose();
  });
  window.addEventListener('popstate', closeSheet);
  // 화면이 넓어져 PC 모양이 되면 시트 상태를 푼다.
  var onWidth = function(){ if (!mobile.matches) closeSheet(); };
  if (mobile.addEventListener) mobile.addEventListener('change', onWidth);
  else if (mobile.addListener) mobile.addListener(onWidth);
})();
