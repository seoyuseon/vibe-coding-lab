(function(){
  'use strict';

  /* ============ A · 현재 운영 화면 (Figma 유선 Draft '로그인 후' 59:26730) ============ */
  // 위에서부터 Figma 프레임에 보이는 곳(큐레이션 JOB '더보기'까지, 약 1,650px)만 그렸다. 그 아래 모듈은 그리지 않았다.
  // 공개 레포라 회사 이름·공고 제목의 회사 이름은 모두 지어낸 이름이고, 로고는 회색 칸이다. 배너 사진은 무료 예시 사진(Unsplash, assets/photos/CREDITS.md)이다.
  // 카드·배너·칩은 눌러도 아무 일 없다(공고뷰 연결 없음).
  var IC = 'assets/live/';

  // 오늘의 AI 추천 (CardJobPopularity 272)
  var AI_CARDS = [
    { t: '2026년도 (주)솔빛제약 사업(본)부별 계약직, 인턴 사원 채용', c: '(주)솔빛제약', due: 'D-51',
      tags: [['brand', '인사담당자'], ['gray', '서울 강남구'], ['gray', '신입'], ['gray', '합격축하금']], pay: '5,000만원 이상' },
    { t: '[바람결 호텔 부산] 각 분야별 신입 및 경력직 공개 채용', c: '바람결리조트(주)', due: 'D-51',
      tags: [['gray', '경영·비즈니스기획 외'], ['gray', '신입']], pay: '면접 후 결정' }
  ];

  // 맞춤JOB 사진 배너 (CardJobImageBanner 288×140) — 예시 사진 위에 Figma의 어두운 막을 그대로 얹는다.
  // shade: a = 위쪽 진하게(1·2번째 카드), b = 아래쪽 살짝(3번째 카드)
  // photo: assets/photos/ 안 파일 이름. 1·2번째는 같은 공고라 같은 사진.
  var BANNERS = [
    { c: '하루랩', t: '하루랩 Product Manager 테크니컬 매니저 채용', tag: '평균연봉 6,000만원 이상', shade: 'a', photo: 'office-hallway.jpg' },
    { c: '하루랩', t: '하루랩 Product Manager 테크니컬 매니저 채용', tag: '평균연봉 6,000만원 이상', shade: 'a', photo: 'office-hallway.jpg' },
    { c: '(주)다솜러닝', t: 'Product Manager 테크니컬 매니저', tag: '평균연봉 6,000만원 이상', shade: 'b', photo: 'meeting-room.jpg' }
  ];
  var BANNER_PAGE = { now: 3, total: 33 };

  // 추천 테마 (CardJobBasic 272)
  var THEME_CARD = { t: '2026 물결송금 IT 직군 신입·경력 채용', c: '물결송금', due: 'D-11' };
  var THEMES = [
    { title: '눈여겨볼 만한 공고', cards: [THEME_CARD, THEME_CARD],
      tags: [['brand', '인사담당자'], ['gray', '서울 강남구'], ['gray', '경력 2년↑']] },
    { title: '나의 커리어를 빛낼 공고', cards: [THEME_CARD, THEME_CARD],
      tags: [['gray', '인기 급상승 채용공고']] }
  ];

  // 큐레이션 JOB
  var CURATION_CHIPS = [
    { label: 'AI 추천', icon: 'system-ai_line-16.svg', on: true },
    { label: '지역맞춤', icon: 'system-pin-16.svg' },
    { label: '직무맞춤', icon: 'system-career-16.svg' },
    { label: '전공맞춤', icon: 'system-school-16.svg' },
    { label: '탄탄한규모', icon: 'system-company-16.svg' }
  ];
  var CURATION = [
    { t: 'Product Designer', c: '테이블온', due: 'D-11', tags: [['ad', 'AD'], ['brand', '인사담당자'], ['gray', '경력 2년↑']] },
    { t: 'Product Manager (2년차 이상)', c: '초록포털', due: 'D-18', tags: [['violet', '강력추천'], ['gray', '시스템엔지니어 외'], ['gray', '경력 2년↑']] },
    { t: 'Product Manager (리더급)', c: '테이블온', due: 'D-24', tags: [['violet', '추천'], ['brand', '인사담당자 외'], ['gray', '서울 강남구'], ['gray', '경력 2년↑']] }
  ];

  /* ============ 그리기 ============ */
  function esc(s){
    return String(s).replace(/[&<>"]/g, function(ch){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
  function icon(name, size, cls){
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + IC + name + '" width="' + size + '" height="' + size + '" alt="">';
  }
  // 태그 20 · 11 SemiBold. brand = 파랑 + 과녁 아이콘, violet = 보라 + AI 아이콘, ad = 테두리만
  function tag(t){
    var kind = t[0], text = esc(t[1]);
    var lead = kind === 'brand' ? icon('system-target_on-12.svg', 12)
             : kind === 'violet' ? icon('system-ai-violet-12.svg', 12) : '';
    return '<span class="lv-tag lv-tag--' + kind + '">' + lead + text + '</span>';
  }
  function tags(list){ return '<div class="lv-tags">' + list.map(tag).join('') + '</div>'; }
  function meta(p){
    return '<p class="lv-meta"><span class="lv-company">' + esc(p.c) + '</span><span class="lv-due">' + esc(p.due) + '</span></p>';
  }
  var SCRAP = icon('system-scrap-22.svg', 22, 'lv-scrap');

  function aiCard(p){
    return '' +
      '<article class="lv-pcard">' +
        '<div class="lv-pcard-main">' +
          '<h3 class="lv-pcard-title">' + esc(p.t) + '</h3>' +
          meta(p) +
          tags(p.tags) +
        '</div>' +
        '<div class="lv-pcard-foot">' +
          '<span class="lv-pay">' + icon('system-money-16.svg', 16) + esc(p.pay) + '</span>' +
          SCRAP +
        '</div>' +
      '</article>';
  }

  function bannerCard(b){
    return '' +
      '<article class="lv-banner lv-banner--' + b.shade + '" style="background-image:url(assets/photos/' + esc(b.photo) + ')">' +
        '<div class="lv-banner-top">' +
          '<span class="lv-banner-company">' + esc(b.c) + '</span>' +
          '<span class="lv-tag lv-tag--ad-dark">AD</span>' +
        '</div>' +
        '<div class="lv-banner-body">' +
          '<h3 class="lv-banner-title">' + esc(b.t) + '</h3>' +
          '<div class="lv-tags"><span class="lv-tag lv-tag--on-photo">' + esc(b.tag) + '</span></div>' +
        '</div>' +
      '</article>';
  }

  function basicCard(p, tagList, cls){
    return '' +
      '<article class="lv-bcard ' + (cls || '') + '">' +
        '<div class="lv-bcard-head">' +
          '<div class="lv-bcard-text">' +
            '<h3 class="lv-bcard-title">' + esc(p.t) + '</h3>' +
            meta(p) +
          '</div>' +
          SCRAP +
        '</div>' +
        tags(tagList) +
      '</article>';
  }

  function sectionTitle(text, ad){
    return '<div class="lv-title"><h2>' + esc(text) + '</h2>' + (ad ? '<span class="lv-tag lv-tag--ad">AD</span>' : '') + '</div>';
  }

  var html = '';

  // 오늘의 AI 추천 (59:26733) — 카드 뒤 무지갯빛 번짐(BG) + 카드 위 번짐(효과 2겹)은 Figma SVG 그대로
  html += '' +
    '<section class="lv-ai" aria-label="오늘의 AI 추천">' +
      '<div class="lv-ai-glow-top" aria-hidden="true"><img src="' + IC + 'ai-glow-top.svg" alt=""><img src="' + IC + 'ai-glow-top.svg" alt=""></div>' +
      '<img class="lv-ai-glow" src="' + IC + 'ai-glow-card.svg" alt="" aria-hidden="true">' +
      '<div class="lv-ai-box">' +
        '<p class="lv-ai-head">' + icon('system-ai-16.svg', 16) + '오늘의 AI 추천</p>' +
        '<p class="lv-ai-desc">AI가 지원 이력과 관심 활동을 반영해 선별했어요</p>' +
        '<div class="lv-ai-row lv-hscroll">' + AI_CARDS.map(aiCard).join('') + '</div>' +
      '</div>' +
    '</section>';

  // 맞춤JOB 사진 배너 (59:26911) — 가운데 카드 기준으로 양옆이 조금 보인다. 넘기지는 않는다.
  html += '' +
    '<section class="lv-banners" aria-label="맞춤 공고 배너">' +
      '<div class="lv-banner-track">' + BANNERS.map(bannerCard).join('') + '</div>' +
      '<span class="lv-counter"><b>' + BANNER_PAGE.now + '</b><i>/</i>' + BANNER_PAGE.total + icon('system-arrowright02-12.svg', 12) + '</span>' +
    '</section>';

  // 대기업 채용 공고 배너 (59:27001)
  html += '' +
    '<div class="lv-alert-wrap">' +
      '<div class="lv-alert">' +
        icon('emoji-officebuilding-16.svg', 16) +
        '<span class="lv-alert-text">대기업 채용 공고 한눈에 보기</span>' +
        icon('system-arrowright02-20.svg', 20, 'lv-alert-arrow') +
      '</div>' +
    '</div>';

  // 추천 테마 2개 (59:27003 · 59:27052)
  html += THEMES.map(function(th){
    return '' +
      '<section class="lv-theme">' +
        sectionTitle(th.title, true) +
        '<div class="lv-theme-row lv-hscroll">' + th.cards.map(function(p){ return basicCard(p, th.tags, 'lv-bcard--theme'); }).join('') + '</div>' +
      '</section>';
  }).join('');

  // 큐레이션 JOB (59:27057)
  html += '' +
    '<section class="lv-curation">' +
      sectionTitle('큐레이션 JOB', false) +
      '<div class="lv-chips-wrap">' +
        '<div class="lv-chips">' + CURATION_CHIPS.map(function(ch){
          return '<span class="lv-chip' + (ch.on ? ' is-on' : '') + '">' + icon(ch.icon, 16) + esc(ch.label) + '</span>';
        }).join('') + '</div>' +
        '<span class="lv-chips-fade" aria-hidden="true"></span>' +
        '<span class="lv-chips-more">' + icon('system-arrowdown02-16.svg', 16) + '</span>' +
      '</div>' +
      '<div class="lv-curation-list">' +
        CURATION.map(function(p){ return basicCard(p, p.tags, 'lv-bcard--list'); }).join('') +
        '<button class="lv-more" type="button">더보기' + icon('system-arrowdown02-14.svg', 14) + '</button>' +
      '</div>' +
    '</section>';

  document.getElementById('live-content').innerHTML = html;
  // 탭 전환은 views.js.
})();
