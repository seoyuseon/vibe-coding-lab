(function(){
  'use strict';

  /* ============ 더미 공고 ============ */
  // 공개 레포라 회사 이름은 모두 지어낸 이름이다. 직무·지역·경력·마감·매칭률 배치는 Figma 그대로.
  //   t: 제목, c: 회사, ad: 광고(회사 뒤에 '· 광고'), due: 마감(D-day·상시모집, 없으면 공고뷰에서 뺀다)
  //   match: 매칭률(파란 배지), loc: 지역, exp: 경력, g: 비슷한 공고를 고를 직무 묶음
  //   thumb: 썸네일 — 원본 이미지는 로컬 전용(git 제외). 파일이 없으면 회색 칸.
  //          box는 Figma 174×112 칸 안에서 이미지가 놓인 자리 [왼쪽, 위, 너비, 높이] (Figma 크롭 그대로)
  var TH = 'assets/local-thumbs/';
  var POSTS = {
    // 목록 카드 (39:19007)
    p1: { t: 'UI/UX 디자이너 (3년 이상)', c: '하루랩', due: 'D-12', loc: '경기 분당구', exp: '경력 3-5년 이상', g: 'design' },
    p2: { t: 'Product Designer', c: '온결소프트', due: '상시모집', match: '매칭률 80%', loc: '서울 서초구', exp: '경력 5년 이상', g: 'design' },
    p3: { t: 'AI Product Designer', c: '그린마켓', ad: true, due: 'D-7', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'design' },
    p4: { t: 'AI Product Builder', c: '누리네트웍스', due: 'D-30', match: '매칭률 70%', loc: '경기 분당구', exp: '경력 8년 이상', g: 'builder' },
    p5: { t: 'UX Researcher', c: '바다페이먼츠', due: 'D-29', loc: '서울 강남구', exp: '경력 5년 이상', g: 'research' },
    // 이미지 카드 (39:19007)
    g1: { t: 'UX Researcher', c: '바다페이먼츠', due: 'D-29', loc: '서울 강남구', exp: '경력 5년 이상', g: 'research',
          thumb: { src: TH + 'image24027.png', box: [-4, -10, 180.47, 132] } },
    g2: { t: 'AI Product Designer', c: '그린마켓', ad: true, due: 'D-7', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'design',
          thumb: { src: TH + 'image24028.png', box: [-29, -5, 203, 136] } },
    g3: { t: 'AI Product Builder', c: '누리네트웍스', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'builder',
          thumb: { src: TH + 'image24025.png', box: [-19, -27, 228, 167] } },
    g4: { t: 'UI/UX 디자이너', c: '테이블온', loc: '서울 강남구', exp: '경력 5년 이상', g: 'design',
          thumb: { src: TH + 'image24026.png', box: [-15, -55, 229, 168] } },
    // 이미지 카드 뒤 목록 카드 10개 + 관심 기업 섹션 뒤 5개 (Figma에는 위 5개를 복사해 두었지만, 피드가 이어지는 모습을 보려고 모두 다른 공고로 지었다)
    p6:  { t: 'BX 디자이너', c: '달빛스튜디오', due: 'D-14', loc: '서울 마포구', exp: '경력 3년 이상', g: 'design' },
    p7:  { t: '프로덕트 디자이너 (커머스)', c: '소란마켓', due: '상시모집', match: '매칭률 75%', loc: '서울 성동구', exp: '경력 3-5년 이상', g: 'design' },
    p8:  { t: 'UX Writer', c: '새벽에듀', due: 'D-5', loc: '서울 강남구', exp: '경력 2년 이상', g: 'design' },
    p9:  { t: 'AI 서비스 기획자', c: '이랑모빌리티', due: 'D-22', loc: '경기 분당구', exp: '경력 5년 이상', g: 'builder' },
    p10: { t: '모바일 앱 UI 디자이너', c: '푸른케어', ad: true, due: 'D-3', loc: '서울 서초구', exp: '경력 3-5년 이상', g: 'design' },
    p11: { t: 'UX Researcher (정량)', c: '다온랩스', due: 'D-18', match: '매칭률 72%', loc: '경기 성남시', exp: '경력 3년 이상', g: 'research' },
    p12: { t: 'Product Designer (B2B)', c: '마루클라우드', due: '상시모집', loc: '서울 구로구', exp: '경력 5년 이상', g: 'design' },
    p13: { t: '디자인 시스템 디자이너', c: '이음페이', due: 'D-10', loc: '서울 강남구', exp: '경력 5년 이상', g: 'design' },
    p14: { t: 'AI Product Manager', c: '새봄테크', ad: true, due: 'D-27', loc: '경기 성남시', exp: '경력 8년 이상', g: 'builder' },
    p15: { t: 'UI 디자이너 (웹)', c: '산들여행', due: 'D-16', loc: '서울 종로구', exp: '경력 1-3년 이상', g: 'design' },
    p16: { t: '서비스 기획자 (앱)', c: '가람핀테크', due: 'D-8', match: '매칭률 68%', loc: '서울 영등포구', exp: '경력 3-5년 이상', g: 'builder' },
    p17: { t: '모션 디자이너', c: '별빛게임즈', due: 'D-19', loc: '경기 성남시', exp: '경력 3년 이상', g: 'design' },
    p18: { t: 'UX 디자이너 (헬스케어)', c: '푸른케어', due: '상시모집', loc: '서울 서초구', exp: '경력 5년 이상', g: 'design' },
    p19: { t: '사용자 경험 리서처', c: '한결리서치', due: 'D-24', loc: '서울 마포구', exp: '경력 3-5년 이상', g: 'research' },
    p20: { t: 'Product Designer (Growth)', c: '온결소프트', due: 'D-11', match: '매칭률 77%', loc: '서울 서초구', exp: '경력 3-5년 이상', g: 'design' },
    // 관심 기업 소식 카드의 공고 타일 (Figma 92:39440). 제목·마감은 Figma 그대로, 지역·경력은 공고뷰용으로 지었다.
    f1: { t: 'UX Researcher', c: '바다페이먼츠', due: 'D-29', loc: '서울 강남구', exp: '경력 5년 이상', g: 'research' },
    f2: { t: 'Product Designer (Platform)', c: '바다페이먼츠', due: 'D-21', loc: '서울 강남구', exp: '경력 3-5년 이상', g: 'design' },

    // 비슷한 공고 후보 (Figma 50:21431의 카드 4장을 회사 이름만 바꿔 디자인 묶음 앞쪽 sd1~sd4에 두고, 나머지는 같은 느낌으로 지었다)
    sd1: { t: 'Product Designer', c: '테이블온', due: 'D-21', loc: '경기 성남시', exp: '경력 3년 이상', g: 'design' },
    sd2: { t: 'UI/UX 디자이너', c: '초록포털', due: 'D-9', loc: '경기 분당구', exp: '경력 3-5년 이상', g: 'design' },
    sd3: { t: 'UI/UX 디자이너', c: '하루랩', due: 'D-12', loc: '경기 분당구', exp: '경력 3-5년 이상', g: 'design' },
    sd4: { t: 'UI/UX 디자이너', c: '모아핀', due: '상시모집', loc: '경기 분당구', exp: '경력 3-5년 이상', g: 'design' },
    sd5: { t: '프로덕트 디자이너', c: '별빛게임즈', due: 'D-18', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'design' },
    sb1: { t: 'AI Product Builder', c: '하늘데이터', due: 'D-15', loc: '서울 강남구', exp: '경력 5년 이상', g: 'builder' },
    sb2: { t: 'AI 서비스 기획자', c: '온결소프트', due: '상시모집', loc: '서울 서초구', exp: '경력 3-5년 이상', g: 'builder' },
    sb3: { t: 'Product Manager (AI)', c: '모아핀', due: 'D-20', loc: '서울 강남구', exp: '경력 5년 이상', g: 'builder' },
    sb4: { t: 'LLM 프로덕트 매니저', c: '초록포털', due: 'D-11', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'builder' },
    sb5: { t: 'AI 프로덕트 오너', c: '그린마켓', due: 'D-25', loc: '경기 성남시', exp: '경력 8년 이상', g: 'builder' },
    sr1: { t: 'UX Researcher', c: '초록포털', due: 'D-16', loc: '경기 성남시', exp: '경력 3년 이상', g: 'research' },
    sr2: { t: '사용자 리서처', c: '하루랩', due: 'D-12', loc: '경기 분당구', exp: '경력 3-5년 이상', g: 'research' },
    sr3: { t: 'UX 리서치 매니저', c: '그린마켓', due: 'D-8', loc: '경기 성남시', exp: '경력 5년 이상', g: 'research' },
    sr4: { t: 'Product Researcher', c: '별빛게임즈', due: '상시모집', loc: '경기 성남시', exp: '경력 3-5년 이상', g: 'research' },
    sr5: { t: 'UX Researcher', c: '모아핀', due: 'D-27', loc: '서울 강남구', exp: '경력 5년 이상', g: 'research' }
  };
  var SIMILAR_POOL = {
    design: ['sd1', 'sd2', 'sd3', 'sd4', 'sd5'],
    builder: ['sb1', 'sb2', 'sb3', 'sb4', 'sb5'],
    research: ['sr1', 'sr2', 'sr3', 'sr4', 'sr5']
  };
  var SIMILAR_COUNT = 4;   // Figma 50:21431 카드 4장

  // 관심 기업 소식 (Figma 106:39639). 공개 레포라 회사 이름은 지어낸 이름, 로고는 회색 칸.
  // 관심 기업이 없는 사람에게 보일 화면은 아직 정하지 않았다 — 지금은 항상 보인다.
  var FAV = {
    title: '관심 기업에서 디자인 공고가 올라왔어요',
    company: '바다페이먼츠',
    sub: '관심 기업 소식 · 오늘',
    items: ['f1', 'f2']
  };

  // 순서: 목록 5 → 이미지 2×2 → 목록 10 → 관심 기업 섹션 → 목록 5
  // ('@fav'는 목록 사이에 끼우는 관심 기업 섹션 자리)
  var FEED = [
    { type: 'list', items: ['p1', 'p2', 'p3', 'p4', 'p5'] },
    { type: 'grid', items: ['g1', 'g2', 'g3', 'g4'] },
    { type: 'list', items: ['p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15',
                            '@fav',
                            'p16', 'p17', 'p18', 'p19', 'p20'] }
  ];

  /* ============ 그리기 ============ */
  function esc(s){
    return String(s).replace(/[&<>"]/g, function(ch){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
  function companyText(p){ return esc(p.c) + (p.ad ? ' · 광고' : ''); }
  function badges(p, withMatch){
    var out = [];
    if (withMatch && p.match) out.push('<span class="badge badge--brand">' + esc(p.match) + '</span>');
    out.push('<span class="badge badge--gray">' + esc(p.loc) + '</span>');
    out.push('<span class="badge badge--gray">' + esc(p.exp) + '</span>');
    return '<div class="jcard-badges">' + out.join('') + '</div>';
  }
  var STAR = '<img src="assets/icon/general-scrap-fill.svg" width="24" height="24" alt="">';

  // 썸네일: 이미지가 없거나 못 불러오면 img를 지워 회색 칸만 남긴다(깨진 이미지 아이콘이 보이지 않게).
  // box를 % 로 바꿔 두어 카드 폭이 달라도 Figma 크롭 비율을 따른다.
  function thumb(p, cls, useBox){
    var img = '';
    if (p.thumb){
      var b = p.thumb.box;
      var style = useBox
        ? 'left:' + (b[0] / 174 * 100) + '%;top:' + (b[1] / 112 * 100) + '%;width:' + (b[2] / 174 * 100) + '%;height:' + (b[3] / 112 * 100) + '%'
        : 'inset:0';
      img = '<div class="thumb-box" style="' + style + '"><img src="' + esc(p.thumb.src) + '" alt="" onerror="this.parentNode.remove()"></div>';
    }
    return '<div class="thumb ' + cls + '">' + img + '</div>';
  }

  var uidSeq = 0;
  function cardAttrs(pid){ return ' data-pid="' + pid + '" data-uid="c' + (++uidSeq) + '" role="link" tabindex="0"'; }

  function listCard(pid){
    var p = POSTS[pid];
    return '' +
      '<article class="jcard"' + cardAttrs(pid) + '>' +
        '<div class="jcard-head">' +
          '<h3 class="jcard-title">' + esc(p.t) + '</h3>' +
          '<p class="jcard-meta">' +
            '<span class="jcard-company">' + companyText(p) + '</span>' +
            '<span class="jcard-due">' + esc(p.due) + '</span>' +
          '</p>' +
        '</div>' +
        badges(p, true) +
        '<button class="jcard-scrap" type="button" aria-label="스크랩">' + STAR + '</button>' +
      '</article>';
  }

  function gridCard(pid){
    var p = POSTS[pid];
    var meta = [p.c, p.loc, p.exp].concat(p.ad ? ['광고'] : []).map(esc).join(' · ');
    return '' +
      '<article class="gcard"' + cardAttrs(pid) + '>' +
        thumb(p, 'gcard-thumb', true) +
        '<div class="gcard-body">' +
          '<h3 class="gcard-title">' + esc(p.t) + '</h3>' +
          '<p class="gcard-meta">' + meta + '</p>' +
        '</div>' +
      '</article>';
  }

  // 비슷한 공고 카드 (Figma 50:21346): 240 · 제목 16 SemiBold · 회사 13 Regular · 배지 2개 · 별
  function similarCard(pid){
    var p = POSTS[pid];
    return '' +
      '<article class="scard"' + cardAttrs(pid) + '>' +
        '<div class="scard-head">' +
          '<h3 class="scard-title">' + esc(p.t) + '</h3>' +
          '<p class="scard-company">' + esc(p.c) + '</p>' +
        '</div>' +
        badges(p, false) +
        '<button class="jcard-scrap" type="button" aria-label="스크랩">' + STAR + '</button>' +
      '</article>';
  }

  // 관심 기업 소식 (Figma 106:39639 · 카드 92:39440): 섹션 제목 18 Bold · 흰 카드 패딩 16/20 · 머리(회사 표시 40 + 이름 + ···)
  // · 공고 타일 2개(제목 두 줄 + 마감) · '회사 소식 더 보기'. ···와 '회사 소식 더 보기'는 눌러도 아무 일 없음.
  function favSection(){
    var tiles = FAV.items.map(function(pid){
      var p = POSTS[pid];
      return '' +
        '<article class="ftile"' + cardAttrs(pid) + '>' +
          '<h3 class="ftile-title">' + esc(p.t) + '</h3>' +
          '<p class="ftile-due">' + esc(p.due) + '</p>' +
        '</article>';
    }).join('');
    return '' +
      '<section class="fav">' +
        '<h2 class="fav-title">' + esc(FAV.title) + '</h2>' +
        '<div class="fav-card">' +
          '<div class="fav-head">' +
            '<div class="fav-logo"><span class="fav-logo-mark"></span></div>' +
            '<div class="fav-name">' +
              '<p class="fav-company">' + esc(FAV.company) + '</p>' +
              '<p class="fav-sub">' + esc(FAV.sub) + '</p>' +
            '</div>' +
            '<button class="fav-more" type="button" aria-label="더 보기">···</button>' +
          '</div>' +
          '<div class="fav-tiles">' + tiles + '</div>' +
          '<button class="fav-link" type="button">회사 소식 더 보기</button>' +
        '</div>' +
      '</section>';
  }

  var feed = document.getElementById('feed');
  feed.innerHTML = FEED.map(function(block){
    if (block.type === 'grid'){
      return '<div class="grid">' + block.items.map(gridCard).join('') + '</div>';
    }
    return '<div class="list">' + block.items.map(function(id){
      return id === '@fav' ? favSection() : listCard(id);
    }).join('') + '</div>';
  }).join('');

  /* ============ 스크롤하면 상단 필터 ============ */
  // Figma 메모 '스크롤 시에만 필터가 붙도록'. 바로가기 줄이 상단 바 아래로 다 지나가면 나타나고, 다시 보이면 사라진다.
  var phone = document.getElementById('phone');
  var scroller = document.getElementById('home-scroll');
  var topbar = document.getElementById('topbar');
  var shortcuts = document.getElementById('shortcuts');
  function syncTopbar(){
    var statusH = parseFloat(getComputedStyle(scroller).paddingTop) || 0;
    var hidden = shortcuts.getBoundingClientRect().bottom <= scroller.getBoundingClientRect().top + statusH;
    topbar.classList.toggle('is-on', hidden);
  }
  scroller.addEventListener('scroll', syncTopbar, { passive: true });
  window.addEventListener('resize', syncTopbar);
  syncTopbar();

  /* ============ 공고뷰 (임시 화면) ============ */
  var detail = document.getElementById('detail');
  var dtScroll = document.getElementById('dt-scroll');
  var openedCard = null;

  function renderDetail(p){
    var rows = [
      ['근무지역', p.loc],
      ['경력', p.exp]
    ];
    if (p.due) rows.push(['마감', p.due]);
    if (p.match) rows.push(['매칭률', p.match.replace('매칭률 ', '')]);
    dtScroll.innerHTML = '' +
      thumb(p, 'dt-thumb', false) +
      '<div class="dt-body">' +
        '<p class="dt-company"><span>' + companyText(p) + '</span>' + (p.due ? '<span class="jcard-due">' + esc(p.due) + '</span>' : '') + '</p>' +
        '<h2 class="dt-title">' + esc(p.t) + '</h2>' +
        badges(p, true) +
        '<dl class="dt-info">' + rows.map(function(r){ return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' +
        '<section class="dt-section"><h3>상세 요강</h3><div class="dt-placeholder">본문 자리</div></section>' +
      '</div>';
    dtScroll.scrollTop = 0;
  }

  function openDetail(card){
    openedCard = card;
    renderDetail(POSTS[card.getAttribute('data-pid')]);
    detail.classList.add('is-open');
    detail.setAttribute('aria-hidden', 'false');
    // 휴대폰 뒤로 가기·밀어서 뒤로 가기로도 닫히게 기록을 하나 쌓는다.
    try { history.pushState({ jkDetail: 1 }, ''); } catch (e) {}
  }

  function closeDetail(){
    if (!detail.classList.contains('is-open')) return;
    detail.classList.remove('is-open');
    detail.setAttribute('aria-hidden', 'true');
    var card = openedCard;
    openedCard = null;
    if (card) afterView(card);
  }

  document.getElementById('dt-back').addEventListener('click', function(){
    if (history.state && history.state.jkDetail) history.back();
    else closeDetail();
  });
  window.addEventListener('popstate', closeDetail);

  /* ============ 돌아오면 '방금 본 공고랑 비슷해요' ============ */
  // 정한 규칙 (Figma에 없는 부분):
  //  - 본 카드는 제목이 회색으로 바뀐다(Figma 50:20868).
  //  - 비슷한 공고 묶음은 본 카드 바로 아래에 끼운다. 이미지 카드는 그 카드가 있는 줄 바로 아래(가로 전체).
  //  - 카드 하나에 한 번만 끼운다. 같은 카드를 다시 보고 와도 또 넣지 않는다. 다른 카드를 보면 그 아래에 따로 쌓인다.
  //  - 비슷한 공고 묶음 안의 카드를 보고 와도 새 묶음은 만들지 않는다(묶음 안에 묶음이 생기지 않게).
  //  - 관심 기업 소식의 공고 타일을 보고 와도 만들지 않는다(타일은 아무것도 바뀌지 않는다).
  //  - 프로토 화면용 임시 더미 규칙. 실제 추천은 다른 팀 로직이며 단순 필터가 아님 — 같은 직무 묶음 후보에서 본 공고와 회사가 같은 것을 빼고 앞에서 4개를 고른다.
  //  - 스크롤 위치는 그대로 둔다. 묶음은 살짝 떠오르며 나타난다.
  var similarDone = {};

  function pickSimilar(p){
    var pool = SIMILAR_POOL[p.g] || [];
    return pool.filter(function(id){ return POSTS[id].c !== p.c; }).slice(0, SIMILAR_COUNT);
  }

  function afterView(card){
    if (card.classList.contains('ftile')) return;
    card.classList.add('is-viewed');
    var uid = card.getAttribute('data-uid');
    if (similarDone[uid] || card.closest('.similar')) return;
    similarDone[uid] = true;

    var ids = pickSimilar(POSTS[card.getAttribute('data-pid')]);
    if (!ids.length) return;
    var block = document.createElement('section');
    block.className = 'similar is-new';
    block.setAttribute('data-for', uid);
    block.innerHTML = '<h2 class="similar-title">방금 본 공고랑 비슷해요</h2>' +
      '<div class="similar-scroll">' + ids.map(similarCard).join('') + '</div>';
    block.addEventListener('animationend', function(){ block.classList.remove('is-new'); }, { once: true });

    var anchor = card;
    if (card.classList.contains('gcard')){
      // 같은 줄의 오른쪽 카드 뒤로 (이미 그 줄 아래에 묶음이 있으면 그 뒤로)
      var cards = Array.prototype.slice.call(card.parentNode.querySelectorAll(':scope > .gcard'));
      var i = cards.indexOf(card);
      anchor = cards[Math.min(i - (i % 2) + 1, cards.length - 1)];
      while (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains('similar')) anchor = anchor.nextElementSibling;
    }
    anchor.parentNode.insertBefore(block, anchor.nextSibling);
  }

  /* ============ 카드 누르기 ============ */
  // 별(스크랩)은 동작을 만들지 않았다 — 눌러도 공고뷰로 가지 않는다.
  phone.addEventListener('click', function(e){
    if (e.target.closest('.jcard-scrap')) return;
    var card = e.target.closest('[data-pid]');
    if (card && !detail.contains(card)) openDetail(card);
  });
  phone.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' || !e.target.matches('[data-pid]')) return;
    openDetail(e.target);
  });

  /* ============ 모바일 viewport ============ */
  // iOS 주소창이 나타나고 사라질 때 화면 높이를 다시 맞춘다 (style.css --app-h · --app-top).
  var root = document.documentElement;
  function fitViewport(){
    var vv = window.visualViewport;
    root.style.setProperty('--app-h', ((vv && vv.height) || window.innerHeight) + 'px');
    root.style.setProperty('--app-top', ((vv && vv.offsetTop) || 0) + 'px');
  }
  fitViewport();
  window.addEventListener('resize', fitViewport);
  if (window.visualViewport){
    window.visualViewport.addEventListener('resize', fitViewport);
    window.visualViewport.addEventListener('scroll', fitViewport);
  }
})();
