/* 동자당 — 아기동자 팩폭사주
   Vanilla JS SPA: 60갑자 계산(lunar-javascript) · 결과 · 부적 · 관상 */

(() => {
  'use strict';

  /* 테스트 기간: 전 챕터 무료 오픈. 유료화할 때 이 값을 false로 바꾸면
     Ch.3~5 잠금/블러와 결제 CTA가 다시 켜진다. */
  const FREE_OPEN = true;

  /* ---------------- helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const STEM_EL = { 甲:'목', 乙:'목', 丙:'화', 丁:'화', 戊:'토', 己:'토', 庚:'금', 辛:'금', 壬:'수', 癸:'수' };
  const BRANCH_EL = { 子:'수', 丑:'토', 寅:'목', 卯:'목', 辰:'토', 巳:'화', 午:'화', 未:'토', 申:'금', 酉:'금', 戌:'토', 亥:'수' };
  const EL_ORDER = ['목','화','토','금','수'];
  const EL_HANJA = { 목:'木', 화:'火', 토:'土', 금:'金', 수:'水' };

  const rngFrom = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    let a = h >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];
  const pickMany = (rng, arr, n) => {
    const pool = arr.slice(), out = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
    return out;
  };

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  /* ---------------- menus & copy ---------------- */
  const ELEM_LINE = {
    목: '시작은 누구보다 빠른데, 마무리에서 힘이 빠지는 타입이야. 이번엔 불 붙은 김에 끝까지 가.',
    화: '열은 확실한데 오래 못 가. 지금 그 뜨거운 김에 미뤄둔 거 다 끝내.',
    토: '기반은 두꺼운데 고집이 세. 안 바꿔도 되는 걸 바꾸려다 판을 날리는 게 네 문제야.',
    금: '칼같이 정리하는 건 좋은데, 그 칼로 사람까지 베는 게 문제야. 말 한 번만 아껴.',
    수: '생각이 많아서 결정이 느려. 이번엔 고민 대신 마감을 봐. 머리보다 손이 먼저야.'
  };

  const MENUS = {
    pass: {
      label: '합격·추합',
      kicker: '합격·추합 사주',
      ch1: '동자가 원서 봤다',
      greeting: '언니 나 믿지? 근데 거기 쓰면 추합 기다리다 목 빠진다?',
      verdicts: [
        '결론부터 말할게. 네 원서는 실력이 아니라 ‘한 칸’ 때문에 결과가 뒤집혀.',
        '지금 네 계획은 반은 맞고 반은 틀렸어. 틀린 반이 하필 제일 중요한 칸이야.',
        '추합 전화는 와. 근데 네가 제일 기다리는 그 학교는 아닐 확률이 높아.',
        '네 사주는 ‘붙을 사람’ 쪽인데, 네가 스스로 그 칸을 지우고 있어. 아깝다 진짜.'
      ],
      advices: [
        '지원은 안정 1, 상향 1, 미친 1로 나눠. 근데 미친 칸은 진짜 미친 데로 가야지, 애매한 데 쓰면 돈만 날려.',
        '예비 번호 받았다고 바로 포기하지 마. 3차까지는 버텨. 네 사주는 뒷심으로 붙는 구조야.',
        '면접 가면 아는 척 좀 해. 너 조용히 있으면 손해 보는 일주야.',
        '발표 후에 남들 반응 보면서 흔들리지 마. 네 운은 남 시선 보면 새는 타입이야.'
      ],
      keywords: ['뒷심', '한 칸', '멘탈', '추합', '마감', '집중력', '버티기', '안정 지원'],
      lock5: '추합·면접 타이밍 전략',
      strategy: [
        '추합 연락은 오후 2시에서 5시 사이에 몰려. 그 시간엔 폰 뒤집어 놓지 마.',
        '면접은 오전보다 오후가 좋아. 네 사주는 해가 기울 때 말이 트여.',
        '원서 마감 하루 전에 바꾸지 마. 네가 그때 바꾼 칸은 거의 다 후회로 끝났어.'
      ]
    },
    newyear: {
      label: '2027 신년',
      kicker: '2027 신년 사주',
      ch1: '동자가 2027년 봤다',
      greeting: '좋은 말만 듣고 싶으면 뒤로 가라 ㅋ 근데 왔으니까 해줄게.',
      verdicts: [
        '2027년은 네가 ‘버티는 해’가 아니라 ‘판을 바꾸는 해’야. 근데 그 판을 잘못 고를 확률이 40%야.',
        '좋은 말만 듣고 싶으면 뒤로 가라 했지. 2027년 상반기는 생각보다 빡세.',
        '운은 오는데 네가 준비 안 돼 있으면 그냥 지나가. 2027년이 딱 그 해야.',
        '2027년 네 사주는 ‘한 번 크게’가 아니라 ‘두 번 적당히’야. 욕심내면 둘 다 놓쳐.'
      ],
      advices: [
        '1~3월은 저장, 4~6월은 확장, 7~9월은 정리, 10~12월은 수확. 이 리듬만 지켜.',
        '돈 나가는 일은 5월에 몰려. 그때 카드 긁으면 연말까지 맞아.',
        '사람 때문에 웃고 사람 때문에 울 해야. 새 사람보다 옛 사람을 챙겨.',
        '10월에 온 기회는 놓치면 3년 뒤에 와. 그때까지 안 기다려도 돼, 지금 잡아.'
      ],
      keywords: ['전환점', '5월 주의', '재정비', '귀인', '두 번의 기회', '체력', '정리', '수확'],
      lock5: '2027년 맞춤 전략',
      strategy: [
        '3월에 시작한 일은 9월에 한 번 접어야 해. 접는 게 아니라 고르는 거야.',
        '8월엔 사람을 조심해. 특히 돈 얘기 꺼내는 오래된 사람.',
        '12월에 들어온 제안은 거절하지 마. 그게 내년을 바꿔.'
      ]
    },
    job: {
      label: '취업·이직',
      kicker: '취업·이직 사주',
      ch1: '동자가 서류 봤다',
      greeting: '오빠 서류 또 광탈했지? 이리 와 봐. 이유 다 적혀 있으니까.',
      verdicts: [
        '서류 광탈은 스펙 때문이 아니야. 네 문장이 ‘나’ 얘기만 해서 그래.',
        '이직 타이밍은 왔어. 근데 지금 회사에서 인정받는 그 타이밍이랑 겹치면 또 못 가.',
        '면접관은 네 사주를 몰라. 그러니까 네가 먼저 다 보여줘야 하는데, 너 잘 안 하잖아.',
        '네 이력서는 ‘성실한 사람’으로 읽혀. 그건 광탈이야. ‘이걸 바꾼 사람’으로 읽혀야 붙어.'
      ],
      advices: [
        '이력서는 ‘했다’ 말고 ‘바꿨다’로 써. 숫자 하나만 넣어도 광탈이 줄어.',
        '이직은 3월 이후로 잡아. 그 전엔 조건만 보고, 그 뒤엔 사람을 봐.',
        '연봉 협상 때 먼저 말하지 마. 네 사주는 먼저 말하면 깎이는 구조야.',
        '회사에서 인정받는 것과 돈 받는 건 다른 얘기야. 둘 다 원하면 한 번은 참아야 해.'
      ],
      keywords: ['타이밍', '3월', '협상', '포트폴리오', '숫자', '인맥', '이직', '조건'],
      lock5: '이직·면접 타이밍 전략',
      strategy: [
        '지금 회사에서 인정받기 시작한 그 시점이 이직 타이밍이야. 이상하게 들려도 사실이야.',
        '면접은 화요일 오후가 제일 좋아. 월요일은 네가 말을 너무 많이 해.',
        '연봉은 상대가 먼저 숫자를 말할 때까지 기다려. 네가 먼저 열면 300이 깎여.'
      ]
    },
    love: {
      label: '연애·재회',
      kicker: '연애·재회 사주',
      ch1: '동자가 그 사람 봤다',
      greeting: '야, 아직도 그 사람 연락 기다려? 정신 차려. 근데 올까 안 올까는 알려줄게.',
      verdicts: [
        '그 사람 연락은 와. 근데 네가 원하는 말은 안 와.',
        '재회는 가능해. 근데 그 사람이 변해서가 아니라 네가 지쳐서 다시 만나는 거야.',
        '새 사람은 이미 네 주변에 있어. 네가 ‘그 사람’만 보고 있어서 안 보이는 것뿐이야.',
        '네 사주는 ‘먼저 다 주는’ 구조야. 그래서 상대가 네 값을 모르는 거야.'
      ],
      advices: [
        '먼저 연락하지 마. 이번엔 네가 기다리는 쪽이 아니라 받는 쪽이 돼야 해.',
        '그 사람이 다시 와도 예전처럼 하면 또 끝나. 첫 대화에서 그걸 바꿔.',
        '3월과 10월에 인연 자리가 열려. 그때 집에 있으면 안 돼. 나가 있어.',
        '연락 오면 바로 답하지 마. 하루는 두고 답해. 그 하루가 판을 바꿔.'
      ],
      keywords: ['재회', '3월', '10월', '연락', '거리두기', '새 인연', '자존심', '속도'],
      lock5: '재회·연락 타이밍 전략',
      strategy: [
        '재회 연락은 상대가 먼저 해. 네가 하면 3주 더 늦어져.',
        '그 사람이 술 마신 밤에 오는 연락은 진심이 아니야. 다음 날 아침에 확인해.',
        '3월 셋째 주에 열리는 자리는 무조건 가. 거기서 시작되는 인연이 진짜야.'
      ]
    }
  };

  const MONTH_PHRASES = [
    ['몸만 상하고 성과는 없어. 책상 정리나 해.', 2],
    ['작게 시작한 게 크게 붙어. 방향만 맞으면 돼.', 4],
    ['사람 때문에 판이 흔들려. 말 아끼는 게 이득.', 2],
    ['돈 나갈 일이 한 번 크게 와. 그날은 결정 미뤄.', 2],
    ['네가 미룬 일이 돌아와. 도망치면 두 배.', 2],
    ['운이 열려. 기회는 오전에 잡아야 잡혀.', 4],
    ['체력이 바닥. 쉬는 것도 전략이야.', 2],
    ['오래된 인연이 다시 들어와. 반가워도 조건 봐.', 3],
    ['작은 실수 하나가 크게 번져. 확인 두 번.', 2],
    ['결실이 나. 근데 하나만 챙겨, 욕심내면 놓쳐.', 5],
    ['새 사람이 들어오는 달. 나가 있어야 만나.', 4],
    ['정리하고 마무리. 다음 해 판이 여기서 갈려.', 3]
  ];

  const ELEM_KEYWORD = { 목:'성장', 화:'열정', 토:'안정', 금:'결단', 수:'지혜' };

  /* ---------------- state ---------------- */
  const state = {
    menu: 'pass',
    name: '',
    gender: 'f',
    birth: '',
    calendar: 'solar',
    time: 'unknown',
    result: null,
    compat: null
  };

  /* ---------------- saju engine ---------------- */
  function computeSaju({ y, m, d, hour, calendar }) {
    let solarY = y, solarM = m, solarD = d, lunarStr = '';
    if (calendar === 'lunar') {
      const sol = Lunar.fromYmd(y, m, d).getSolar();
      solarY = sol.getYear(); solarM = sol.getMonth(); solarD = sol.getDay();
      lunarStr = `음력 ${y}.${m}.${d}`;
    }
    const solar = Solar.fromYmdHms(solarY, solarM, solarD, hour, 30, 0);
    const lunar = solar.getLunar();
    const ec = lunar.getEightChar();
    const hasTime = hour !== null;

    const pillars = {
      year: ec.getYear(),
      month: ec.getMonth(),
      day: ec.getDay(),
      time: hasTime ? ec.getTime() : null
    };

    const chars = [];
    ['year', 'month', 'day', 'time'].forEach(k => {
      const p = pillars[k];
      if (!p) return;
      chars.push(STEM_EL[p[0]]);
      chars.push(BRANCH_EL[p[1]]);
    });

    const counts = { 목:0, 화:0, 토:0, 금:0, 수:0 };
    chars.forEach(e => { if (counts[e] !== undefined) counts[e]++; });
    const total = chars.length;
    const pct = {};
    EL_ORDER.forEach(e => pct[e] = Math.round(counts[e] / total * 100));
    // fix rounding so it sums to 100
    let sum = EL_ORDER.reduce((a, e) => a + pct[e], 0);
    if (sum !== 100) {
      const maxEl = EL_ORDER.slice().sort((a, b) => pct[b] - pct[a])[0];
      pct[maxEl] += 100 - sum;
    }

    const dominant = EL_ORDER.slice().sort((a, b) => counts[b] - counts[a])[0];
    const lacking = EL_ORDER.filter(e => counts[e] === 0);
    const weakest = EL_ORDER.slice().sort((a, b) => counts[a] - counts[b])[0];

    const GAN = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
    const ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
    const HANGUL60 = ['갑자','을축','병인','정묘','무진','기사','경오','신미','임신','계유',
      '갑술','을해','병자','정축','무인','기묘','경진','신사','임오','계미',
      '갑신','을유','병술','정해','무자','기축','경인','신묘','임진','계사',
      '갑오','을미','병신','정유','무술','기해','경자','신축','임인','계묘',
      '갑진','을사','병오','정미','무신','기유','경술','신해','임자','계축',
      '갑인','을묘','병진','정사','무오','기미','경신','신유','임술','계해'];
    const dayHanja = pillars.day;
    const gi = GAN.indexOf(dayHanja[0]);
    const zi = ZHI.indexOf(dayHanja[1]);
    const dayIndex = ((gi * 6 - zi * 5) % 60 + 60) % 60;
    const dayHangul = HANGUL60[dayIndex];

    return {
      solar: `${solarY}.${solarM}.${solarD}`,
      lunarStr: lunar.toString(),
      pillars,
      dayHanja,
      counts, pct, total,
      dominant, lacking, weakest,
      hasTime,
      dayHangul,
      dayIndex
    };
  }

  /* ---------------- view routing ---------------- */
  const NAV_FOR = { home: 'home', input: null, result: null, face: 'face', charm: 'charm', compat: null, 'compat-result': null };

  function setNav(view) {
    const navKey = NAV_FOR[view];
    $$('.nav-item').forEach(a => a.classList.toggle('is-on', a.dataset.nav === navKey));
    document.body.classList.toggle('no-nav', navKey === null);
    $('#bottomNav').hidden = navKey === null;
  }

  function show(view, opts = {}) {
    $$('.view').forEach(v => { v.hidden = v.id !== 'view-' + view; });
    const isHome = view === 'home';
    $('#brand').hidden = !isHome;
    $('#badge2027').hidden = !isHome;
    $('#backBtn').hidden = isHome;
    $('#appbarTitle').hidden = isHome;
    const titles = { input: '사주 보기', result: '사주 결과', face: '팩폭 관상', charm: '부적함', compat: '팩폭 궁합', 'compat-result': '궁합 결과' };
    $('#appbarTitle').textContent = titles[view] || '';
    setNav(view);
    window.scrollTo(0, 0);
  }

  function route() {
    const h = (location.hash || '#home').replace('#', '');
    const [view, arg] = h.split('/');
    if (view === 'input') {
      state.menu = MENUS[arg] ? arg : 'pass';
      renderInput();
      show('input');
    } else if (view === 'result') {
      if (!state.result) { location.hash = '#home'; return; }
      show('result');
    } else if (view === 'face') {
      show('face');
    } else if (view === 'compat') {
      initCompatInput();
      show('compat');
    } else if (view === 'compat-result') {
      if (!state.compat) { location.hash = '#compat'; return; }
      show('compat-result');
    } else if (view === 'charm') {
      renderCharms();
      show('charm');
    } else {
      show('home');
    }
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  /* ---------------- input ---------------- */
  function renderInput() {
    const m = MENUS[state.menu];
    $('#inputMenuChip').textContent = m.label;
    $('#inputGreeting').textContent = m.greeting;
  }

  function bindSeg(sel, onPick) {
    $$(sel + ' .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$(sel + ' .seg-btn').forEach(b => b.classList.remove('is-on'));
        btn.classList.add('is-on');
        onPick(btn);
      });
    });
  }

  bindSeg('#fGender', btn => { state.gender = btn.dataset.g; });
  bindSeg('#fCalendar', btn => { state.calendar = btn.dataset.c; });

  $('#submitSaju').addEventListener('click', () => {
    const y = +$('#fYear').value, m = +$('#fMonth').value, d = +$('#fDay').value;
    if (!y || !m || !d) { toast('생년월일 알려줘야 봐주지 ㅋ'); return; }
    const date = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const nameInput = $('#fName').value.trim();
    const timeSel = $('#fTime').value;
    state.name = nameInput || (state.gender === 'f' ? '언니' : '오빠');
    state.birth = date;
    state.time = timeSel;

    const hour = timeSel === 'unknown' ? null : Number(timeSel) * 2;
    let saju;
    try {
      saju = computeSaju({ y, m, d, hour, calendar: state.calendar });
    } catch (err) {
      toast('그 날짜는 음력에 없어. 다시 확인해줘');
      return;
    }
    state.result = buildResult({ saju, menu: state.menu, name: state.name, gender: state.gender, birth: date, time: timeSel, hasName: !!nameInput });
    renderResult();
    go('#result');
  });

  /* ---------------- result build ---------------- */
  function buildResult({ saju, menu, name, gender, birth, time, hasName }) {
    const rng = rngFrom(`${name}|${birth}|${menu}|${gender}|${time}`);
    const M = MENUS[menu];
    const cute = gender === 'f' ? '언니' : '오빠';
    const rude = '야';

    const verdict = pick(rng, M.verdicts);
    const advice = pick(rng, M.advices);
    const stars = 3 + Math.round(rng() * 2);
    const elemLine = ELEM_LINE[saju.dominant];

    const addr = hasName ? `${cute} ${name}` : cute;
    const paras = [
      `${addr}. ${verdict}`,
      `${rude}, 네 일주가 ${saju.dayHanja}이고 ${saju.dominant}(${EL_HANJA[saju.dominant]}) 기운이 제일 세. ${elemLine}`,
      advice
    ];

    const kw = pickMany(rng, M.keywords, 3);
    kw.push(ELEM_KEYWORD[saju.dominant]);
    const keywords = kw.slice(0, 3);

    const months = MONTH_PHRASES.map((p, i) => `${i + 1}월 · ${'★'.repeat(p[1])}${'☆'.repeat(5 - p[1])} ${p[0]}`);
    const caution = MONTH_PHRASES
      .map((p, i) => ({ n: i + 1, s: p[1] }))
      .sort((a, b) => a.s - b.s || a.n - b.n)
      .slice(0, 2)
      .sort((a, b) => a.n - b.n)
      .map(o => `${o.n}월`)
      .join(', ');
    const benefElem = EL_ORDER[(EL_ORDER.indexOf(saju.dominant) + 2) % 5];
    const benefAge = ['30대', '40대', '50대', '60대'][Math.floor(rng() * 4)];
    const benefSex = gender === 'f' ? '여성' : '남성';

    return {
      menu, name, gender, saju, keywords, birth, time,
      paras,
      months,
      caution,
      benefactor: `${EL_HANJA[benefElem]}(${benefElem}) 기운이 강한 ${benefAge} ${benefSex} — 이 사람이 네 귀인이야.`,
      stars,
      strategy: M.strategy,
      lock5Title: M.lock5
    };
  }

  function renderResult() {
    const R = state.result;
    const M = MENUS[R.menu];
    $('#resultKicker').textContent = `${M.kicker} · 2027`;
    $('#resultTitle').innerHTML = `${escapeHtml(R.name)}의<br>사주, 까봤다`;

    const p = R.saju;
    $('#pillarChips').innerHTML = [
      `<span><b>일주</b>${p.dayHanja}</span>`,
      `<span><b>${p.dominant}</b>${Math.round(p.pct[p.dominant])}%</span>`,
      `<span><b>태어난 시</b>${p.hasTime ? '있음' : '모름'}</span>`,
      `<span><b>${R.menu === 'pass' ? '합격운' : R.menu === 'love' ? '인연운' : R.menu === 'job' ? '커리어운' : '신년운'}</b>${'★'.repeat(R.stars)}${'☆'.repeat(5 - R.stars)}</span>`
    ].join('');

    $('#ch1Title').textContent = M.ch1;
    $('#ch1Body').innerHTML = R.paras.map(t => `<p>${tone(t)}</p>`).join('');

    // 오행
    const ob = EL_ORDER.map(el => {
      const v = Math.round(p.pct[el]);
      return `<div class="ob-row">
        <span class="ob-label">${el}</span>
        <span class="ob-bar"><span class="ob-fill" style="width:${Math.max(v, 2)}%"></span></span>
        <span class="ob-pct">${v}%</span>
      </div>`;
    }).join('');
    const lackTxt = p.lacking.length
      ? `${p.lacking.join('·')} 기운이 아예 없어. ${p.lacking[0]}을 채우는 사람·공간을 가까이 둬.`
      : `${p.weakest} 기운이 제일 약해. 무리하면 여기서 무너져.`;
    $('#obaek').innerHTML = ob + `<p class="ob-note"><b>${p.dominant}</b> ${Math.round(p.pct[p.dominant])}% · ${lackTxt}</p>`;

    $('#keywords').innerHTML = R.keywords.map(k => `<span>${k}</span>`).join('');

    $('#lock3').innerHTML = R.months.map(m => `<p>${m}</p>`).join('');
    $('#lock4').innerHTML = `<p>조심할 달: ${R.caution}</p><p>귀인: ${R.benefactor}</p><p>피할 것: ${pick(rngFrom(R.name + 'avoid'), ['충동 계약', '밤 술자리', '오래된 약속', '큰 지출'])}</p>`;
    $('#lock5Title').textContent = R.lock5Title;
    $('#lock5').innerHTML = R.strategy.map(s => `<p>· ${s}</p>`).join('');

    $('#openReport').dataset.type = 'saju';
    drawCharm(R);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function tone(s) {
    return escapeHtml(s).replace(/‘([^’]+)’/g, '<em>‘$1’</em>');
  }
  /* 궁합 문구는 계산값을 <em>으로 강조하므로 escape 후 그 태그만 되살린다. */
  function tone2(s) {
    return escapeHtml(s)
      .replace(/‘([^’]+)’/g, '<em>‘$1’</em>')
      .replace(/&lt;em&gt;/g, '<em>')
      .replace(/&lt;\/em&gt;/g, '</em>');
  }

  /* ---------------- charm canvas ---------------- */
  function drawCharm(R, canvas = $('#charmCanvas')) {
    if (!canvas) return;
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, W, H);

    const g = ctx.createRadialGradient(W / 2, 520, 40, W / 2, 760, 780);
    g.addColorStop(0, 'rgba(210,178,118,0.22)');
    g.addColorStop(0.5, 'rgba(210,178,118,0.06)');
    g.addColorStop(1, 'rgba(11,11,13,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(210,178,118,0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.strokeStyle = 'rgba(210,178,118,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    ctx.textAlign = 'center';

    ctx.fillStyle = '#D2B276';
    ctx.font = '700 44px "Gowun Batang", serif';
    ctx.fillText('동자당', W / 2, 148);
    ctx.fillStyle = 'rgba(243,239,230,0.45)';
    ctx.font = '400 24px "Gowun Batang", serif';
    ctx.fillText('아기동자 팩폭사주', W / 2, 192);

    const cx = W / 2, cy = 468, r = 190;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 12, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(210,178,118,0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = 'rgba(243,239,230,0.42)';
    ctx.font = '400 24px "Gowun Batang", serif';
    ctx.fillText('일 주', W / 2, 762);

    ctx.fillStyle = '#F3EFE6';
    ctx.font = '700 168px "Gowun Batang", serif';
    ctx.fillText(R.saju.dayHanja, W / 2, 902);

    ctx.strokeStyle = 'rgba(210,178,118,0.32)';
    ctx.beginPath();
    ctx.moveTo(W / 2 - 80, 948);
    ctx.lineTo(W / 2 + 80, 948);
    ctx.stroke();

    ctx.fillStyle = '#F3EFE6';
    ctx.font = '700 50px "Gowun Batang", serif';
    ctx.fillText(`${R.name}의 ${MENUS[R.menu].label}`, W / 2, 1024);

    ctx.fillStyle = 'rgba(243,239,230,0.45)';
    ctx.font = '400 24px "Gowun Batang", serif';
    ctx.fillText('2027 · 동자가 찍어준 부적', W / 2, 1068);

    ctx.fillStyle = '#D2B276';
    ctx.font = '700 42px "Gowun Batang", serif';
    ctx.fillText(R.keywords.join('  ·  '), W / 2, 1172);

    ctx.fillStyle = 'rgba(243,239,230,0.72)';
    ctx.font = '400 32px "Gowun Batang", serif';
    wrapText(ctx, '“좋은 말만 듣고 싶으면 뒤로 가라 했지.”', W / 2, 1274, 760, 46);

    ctx.save();
    ctx.translate(W / 2, 1530);
    ctx.strokeStyle = 'rgba(196,81,74,0.85)';
    ctx.lineWidth = 6;
    ctx.strokeRect(-92, -92, 184, 184);
    ctx.fillStyle = 'rgba(196,81,74,0.95)';
    ctx.font = '700 112px "Gowun Batang", serif';
    ctx.fillText('符', 0, 42);
    ctx.restore();

    ctx.fillStyle = 'rgba(243,239,230,0.3)';
    ctx.font = '400 22px "Gowun Batang", serif';
    ctx.fillText('생년월일시로 계산한 60갑자 사주', W / 2, 1748);
    ctx.fillText('재미로 보는 사주입니다', W / 2, 1788);

    const img = new Image();
    img.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 760, 40, 560, 560, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(210,178,118,0.65)';
      ctx.lineWidth = 3;
      ctx.stroke();
    };
    img.src = 'assets/banner_1.jpg';

    if (!drawCharm._fontsReady && document.fonts) {
      document.fonts.ready.then(() => {
        drawCharm._fontsReady = true;
        drawCharm(R);
      });
    }
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split('');
    let line = '', yy = y;
    for (let n = 0; n < words.length; n++) {
      const test = line + words[n];
      if (ctx.measureText(test).width > maxWidth && n > 0) {
        ctx.fillText(line, x, yy);
        line = words[n];
        yy += lineHeight;
      } else line = test;
    }
    ctx.fillText(line, x, yy);
    return yy;
  }

  function charmThumb(canvas) {
    const t = document.createElement('canvas');
    t.width = 540; t.height = 960;
    t.getContext('2d').drawImage(canvas, 0, 0, 540, 960);
    return t.toDataURL('image/jpeg', 0.74);
  }

  function currentCharmPayload() {
    const R = state.result;
    return {
      id: 'c' + Date.now(),
      name: R.name,
      menu: MENUS[R.menu].label,
      day: R.saju.dayHanja,
      keywords: R.keywords,
      date: new Date().toLocaleDateString('ko-KR'),
      thumb: charmThumb($('#charmCanvas'))
    };
  }

  function loadCharms() {
    try { return JSON.parse(localStorage.getItem('dongja_charms') || '[]'); } catch (e) { return []; }
  }
  function saveCharms(list) {
    try { localStorage.setItem('dongja_charms', JSON.stringify(list.slice(0, 24))); } catch (e) {}
  }

  $('#saveCharm').addEventListener('click', () => {
    const c = $('#charmCanvas');
    c.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `동자당_부적_${state.result ? state.result.name : '사주'}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('부적 저장했어. 스토리에 올려 ㅋ');
    }, 'image/png');
  });

  $('#keepCharm').addEventListener('click', () => {
    const list = loadCharms();
    list.unshift(currentCharmPayload());
    saveCharms(list);
    toast('부적함에 담았어 ㅋ');
  });

  /* ---------------- charms view ---------------- */
  function renderCharms() {
    const list = loadCharms();
    const wrap = $('#charmList');
    const empty = $('#charmEmpty');
    if (!list.length) {
      wrap.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    wrap.innerHTML = list.map(c => `
      <div class="charm-item" data-id="${c.id}">
        <img src="${c.thumb}" alt="">
        <div class="ci-body">
          <strong>${escapeHtml(c.name)} · ${escapeHtml(c.menu)}</strong>
          <span>${escapeHtml(c.sub || (c.day + '일주'))} · ${escapeHtml(c.date)}</span>
          <em>${(c.keywords || []).map(escapeHtml).join(' · ')}</em>
        </div>
        <span class="ci-go">보기</span>
      </div>`).join('');
    $$('.charm-item', wrap).forEach(el => {
      el.addEventListener('click', () => {
        const c = list.find(x => x.id === el.dataset.id);
        if (c) openCharmModal(c);
      });
    });
  }

  function openCharmModal(c) {
    const card = $('#modalCard');
    card.innerHTML = `
      <h4>${escapeHtml(c.name)}의 부적</h4>
      <p>${escapeHtml(c.menu)} · ${escapeHtml(c.sub || (c.day + '일주'))} · ${escapeHtml(c.date)}</p>
      <div class="charm-big"><img src="${c.thumb}" alt="부적"></div>
      <div class="modal-actions">
        <button class="btn-ghost" id="delCharm">부적함에서 빼기</button>
      </div>
      <button class="close" data-close="1">닫기</button>`;
    openModal();
    $('#delCharm', card).addEventListener('click', () => {
      saveCharms(loadCharms().filter(x => x.id !== c.id));
      closeModal(); renderCharms();
      toast('부적 하나 뺐어');
    });
  }

  /* ---------------- face (관상) ---------------- */
  const faceState = { img: null, metrics: null, analyzed: false };

  function resetFace() {
    faceState.img = null; faceState.metrics = null; faceState.analyzed = false;
    $('#faceImg').hidden = true; $('#faceEmpty').hidden = false;
    $('#faceResult').hidden = true;
    $('#scanLine').hidden = true; $('#scanStatus').hidden = true;
  }

  function loadFaceImage(src) {
    const img = $('#faceImg');
    img.onload = () => {
      img.hidden = false;
      $('#faceEmpty').hidden = true;
      $('#faceResult').hidden = true;
      startScan(img);
    };
    img.src = src;
  }

  $('#faceFile').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => loadFaceImage(ev.target.result);
    reader.readAsDataURL(f);
  });

  $('#faceSample').addEventListener('click', () => {
    loadFaceImage('assets/thumb_face.jpg');
  });

  function analyzeImage(img) {
    const w = 220, h = 260;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;

    let sum = 0, warm = 0, n = 0;
    const lum = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const l = 0.299 * r + 0.587 * g + 0.114 * b;
        sum += l; lum.push(l); n++;
        if (r - b > 16) warm++;
      }
    }
    const avg = sum / n;
    let variance = 0;
    for (const l of lum) variance += (l - avg) * (l - avg);
    const contrast = Math.sqrt(variance / n);

    // symmetry: mirrored difference
    let diff = 0, m = 0;
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w / 2; x += 2) {
        const i1 = (y * w + x) * 4, i2 = (y * w + (w - 1 - x)) * 4;
        diff += Math.abs(data[i1] - data[i2]) + Math.abs(data[i1 + 1] - data[i2 + 1]) + Math.abs(data[i1 + 2] - data[i2 + 2]);
        m++;
      }
    }
    const symmetry = Math.max(0, Math.min(1, 1 - (diff / m) / 170));

    return {
      brightness: Math.round(avg),
      contrast: Math.round(contrast),
      symmetry: Math.round(symmetry * 100),
      warmth: Math.round(warm / n * 100),
      ratio: Math.round(img.naturalWidth / img.naturalHeight * 100) / 100
    };
  }

  function startScan(img) {
    const metrics = analyzeImage(img);
    faceState.metrics = metrics;
    $('#scanLine').hidden = false;
    $('#scanStatus').hidden = false;
    const steps = ['이마 보는 중…', '눈 보는 중…', '코 보는 중…', '입 보는 중…', '팔자 보는 중…'];
    let i = 0;
    $('#scanStatus').textContent = steps[0];
    const iv = setInterval(() => {
      i++;
      if (i < steps.length) $('#scanStatus').textContent = steps[i];
    }, 460);
    setTimeout(() => {
      clearInterval(iv);
      $('#scanLine').hidden = true;
      $('#scanStatus').hidden = true;
      renderFaceResult(metrics);
      faceState.analyzed = true;
    }, 2450);
  }

  function renderFaceResult(m) {
    const rng = rngFrom(`face|${m.brightness}|${m.contrast}|${m.symmetry}|${m.warmth}`);
    const eye = m.contrast > 42
      ? '눈에 힘이 있고 시선이 매섭다. 사람들이 네 눈을 피하는 이유가 있어.'
      : '눈이 부드럽다. 대신 화날 때 눈이 먼저 말해. 숨기려 해도 티 나.';
    const nose = m.symmetry > 74
      ? '코가 반듯해서 돈이 새지 않는 얼굴. 모으는 재주는 있는데 쓰는 걸 못 버텨.'
      : '코선이 살짝 기울었어. 판단이 빠른 대신 계산이 앞서. 그게 인연을 놓쳐.';
    const mouth = m.warmth > 12
      ? '입이 붉고 도톰하다. 말로 사람 끌고, 말로 사람 잃는 상이야.'
      : '입이 얇고 단단하다. 말 아껴서 손해 본 적 없지만, 그 침묵이 서운함을 만들어.';
    const years = m.brightness > 120
      ? '초년운은 밝고, 중년에 한 번 크게 꺾인다. 그 고비만 넘기면 뒤가 길어.'
      : '초년은 조용했고 중년운이 열리는 얼굴. 30대 중반부터 사람이 붙어.';

    $('#faceHeadline').textContent = '동자가 얼굴 봤다';
    $('#faceBody').innerHTML =
      `<p>봤어. 안 좋은 말 해도 안 울 사람이지? 그럼 바로 갈게.</p>
       <p>네 얼굴은 <em>${m.symmetry > 74 ? '좌우가 반듯한' : '한쪽으로 힘이 실린'}</em> 상이야. ${m.brightness > 120 ? '전체적으로 밝은 편이라 첫인상이 좋아' : '어두운 편이라 첫인상은 무뚝뚝한데, 두 번째 만남에서 뒤집혀'}.</p>`;

    $('#faceGrid').innerHTML = `
      <div class="face-cell"><strong>눈</strong><span>${eye}</span></div>
      <div class="face-cell"><strong>코</strong><span>${nose}</span></div>
      <div class="face-cell"><strong>입</strong><span>${mouth}</span></div>
      <div class="face-cell"><strong>초년·중년운</strong><span>${years}</span></div>`;

    const kw = pickMany(rng, ['강한 눈','복 코','말의 입','뒷심','손재주','인복','고집','야무짐'], 3);
    $('#faceSummary').innerHTML = `동자 요약 — ${kw.join(' · ')}<br><span style="color:#A29E95">대칭 ${m.symmetry}% · 밝기 ${m.brightness} · 혈색 ${m.warmth}%</span>`;

    renderFaceExtra(m, rng);

    $('#faceResult').hidden = false;
    $('#faceResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderFaceExtra(m, rng) {
    const money = m.symmetry > 74
      ? '재물운은 재는 쪽이야. 큰돈은 한 번에 안 들어오는데, 새는 데를 막으면 쌓여. 조용한 수입이 너한테 맞아.'
      : '재물운은 들어오는 문이 넓고 나가는 문이 더 넓어. 벌 때보다 쓸 때를 조심해. 이번 달 카드값이 답을 알려줄 거야.';
    const spouse = m.warmth > 12
      ? '배우자운은 말 많은 사람. 네가 말리는 사람보다 떠드는 사람이 맞아. 그 사람이 네 어두운 얼굴을 웃게 해.'
      : '배우자운은 조용하고 단단한 사람. 화려한 사람에 끌리겠지만, 네가 오래 가는 쪽은 말 아끼는 사람이야.';
    const move = m.brightness > 120
      ? '올해 이사·이직은 봄보다 가을이 좋아. 9~10월에 온 자리는 한 번은 들어가 봐. 거기서 판이 바뀌어.'
      : '올해 이사·이직은 상반기가 좋아. 미루면 내년까지 끌려. 지금 자리가 편해서 못 움직이는 거야, 기회가 없어서가 아니야.';
    $('#faceExtra').innerHTML = `<p>${money}</p><p>${spouse}</p><p>${move}</p>`;
  }

  $('#faceReport').addEventListener('click', () => openReportModal('face'));

  /* ---------------- modal ---------------- */
  function openModal() {
    $('#modalWrap').hidden = false;
    document.body.classList.add('modal-open');
  }
  function closeModal() {
    $('#modalWrap').hidden = true;
    document.body.classList.remove('modal-open');
  }
  $('#modalWrap').addEventListener('click', e => {
    if (e.target.dataset.close) closeModal();
  });

  function openReportModal(kind) {
    const card = $('#modalCard');

    if (kind === 'face') {
      card.innerHTML = `
        <h4>풀버전 관상 리포트</h4>
        <p>지금은 결제 연동 전 프로토타입이야. 얼굴 사진은 기기 밖으로 안 나가고, 요약만 복사해뒀어.</p>
        <div class="summary">관상 요약
· 얼굴: 대칭 ${faceState.metrics ? faceState.metrics.symmetry : '-'}% · 밝기 ${faceState.metrics ? faceState.metrics.brightness : '-'} · 혈색 ${faceState.metrics ? faceState.metrics.warmth : '-'}%
· 무료: 눈/코/입/초년·중년운
· 풀버전: 재물운 · 배우자운 · 올해 이사/이직 타이밍</div>
        <p style="margin-top:10px">오픈카톡이나 구글폼 링크를 연결하면 여기서 바로 주문돼.</p>
        <div class="modal-actions">
          <button class="btn-primary" data-close="1">주문 링크 준비 중이야</button>
          <button class="btn-ghost" data-close="1">닫기</button>
        </div>`;
      openModal();
      navigator.clipboard?.writeText('관상 풀버전 리포트 요청').catch(() => {});
      return;
    }

    const R = state.result;
    const summary = `[동자당] 풀버전 사주 리포트 요청
이름: ${R.name} (${R.gender === 'f' ? '언니' : '오빠'})
메뉴: ${MENUS[R.menu].label}
생년월일: ${R.birth} (${state.calendar === 'lunar' ? '음력' : '양력'})
태어난 시간: ${R.time === 'unknown' ? '모름' : '있음'}
일주: ${R.saju.dayHanja}
오행: ${EL_ORDER.map(e => e + ' ' + Math.round(R.saju.pct[e]) + '%').join(' · ')}
키워드: ${R.keywords.join(', ')}`;

    card.innerHTML = `
      <h4>아기동자 풀버전 리포트</h4>
      <p>지금은 결제 연동 전 프로토타입이야. 네 사주 요약은 방금 복사해뒀어 — 오픈카톡/구글폼에 붙여넣으면 바로 주문돼.</p>
      <div class="summary">${escapeHtml(summary)}</div>
      <div class="modal-actions">
        <button class="btn-primary" data-close="1">오픈카톡 주문 (준비 중)</button>
        <button class="btn-ghost" data-close="1">구글폼 주문 (준비 중)</button>
      </div>
      <p style="margin-top:10px;color:#7A7772">※ 풀버전 2,900원 · Ch.3~5 (월별 흐름 / 조심할 달·귀인 / 맞춤 전략)</p>
      <button class="close" data-close="1">닫기</button>`;
    openModal();
    navigator.clipboard?.writeText(summary).then(
      () => toast('사주 요약 복사했어 ㅋ'),
      () => {}
    ).catch(() => {});
  }

  $('#openReport').addEventListener('click', () => openReportModal('saju'));

  /* ============================================================
     팩폭 궁합 (우정 · 연인)
     lunar-javascript 실제 60갑자로 두 사람의 일간·일지·오행을 비교한다.
     ============================================================ */

  const COMPAT = { mode: 'friend' };

  const TIME_LIST = [
    ['unknown', '시간 모름'],
    ['0', '자시 (23:30–01:30)'], ['1', '축시 (01:30–03:30)'], ['2', '인시 (03:30–05:30)'],
    ['3', '묘시 (05:30–07:30)'], ['4', '진시 (07:30–09:30)'], ['5', '사시 (09:30–11:30)'],
    ['6', '오시 (11:30–13:30)'], ['7', '미시 (13:30–15:30)'], ['8', '신시 (15:30–17:30)'],
    ['9', '유시 (17:30–19:30)'], ['10', '술시 (19:30–21:30)'], ['11', '해시 (21:30–23:30)']
  ];
  const TIME_OPTIONS_HTML = TIME_LIST
    .map(([v, l]) => `<option value="${v}"${v === 'unknown' ? ' selected' : ''}>${l}</option>`).join('');

  const COMPAT_GREETING = {
    friend: '“둘이 왜 붙어 다니는지, 동자가 다 봐줄게.”',
    lover: '“쟤랑 나, 진짜 맞는 걸까? 동자가 봐줄게.”'
  };

  const SHENG = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };   // 목생화 …
  const GEUK = { 목: '토', 토: '수', 수: '화', 화: '금', 금: '목' };    // 목극토 …
  const GAN_HAP_SET = new Set(['甲己', '己甲', '乙庚', '庚乙', '丙辛', '辛丙', '丁壬', '壬丁', '戊癸', '癸戊']);
  const ZHI_YUKHAP = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const ZHI_SAMHAP = [['申', '子', '辰'], ['亥', '卯', '未'], ['寅', '午', '戌'], ['巳', '酉', '丑']];
  const ZHI_CHUNG = new Set(['子午', '午子', '丑未', '未丑', '寅申', '申寅', '卯酉', '酉卯', '辰戌', '戌辰', '巳亥', '亥巳']);
  const ZHI_HYEONG = new Set(['子卯', '卯子', '寅巳', '巳寅', '巳申', '申巳', '寅申', '申寅',
    '丑戌', '戌丑', '戌未', '未戌', '丑未', '未丑', '辰辰', '午午', '酉酉', '亥亥']);
  const ZHI_HAE = new Set(['子未', '未子', '丑午', '午丑', '寅巳', '巳寅', '卯辰', '辰卯', '申亥', '亥申', '酉戌', '戌酉']);

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));
  const fillTpl = (s, c) => s.replace(/\{(\w+)\}/g, (m, k) => (c[k] !== undefined ? c[k] : m));

  /* ---------------- 궁합 분석 (실제 계산) ---------------- */
  function analyzeCompat(A, B) {
    const ga = A.saju.dayHanja[0], gb = B.saju.dayHanja[0];
    const za = A.saju.dayHanja[1], zb = B.saju.dayHanja[1];
    const ea = STEM_EL[ga], eb = STEM_EL[gb];

    let gan;
    if (GAN_HAP_SET.has(ga + gb)) gan = { key: 'hap', label: '천간합', pts: 15 };
    else if (ea === eb) gan = { key: 'same', label: '같은 기운', pts: 2 };
    else if (SHENG[ea] === eb) gan = { key: 'give', label: '상생', pts: 9 };
    else if (SHENG[eb] === ea) gan = { key: 'take', label: '상생', pts: 9 };
    else if (GEUK[ea] === eb) gan = { key: 'press', label: '상극', pts: -11 };
    else gan = { key: 'pressed', label: '상극', pts: -11 };

    const zhis = [];
    if (ZHI_YUKHAP[za] === zb) zhis.push({ key: 'yukhap', label: '육합', pts: 15 });
    const trio = ZHI_SAMHAP.find(g => g.includes(za) && g.includes(zb) && za !== zb);
    if (trio) zhis.push({ key: 'samhap', label: '삼합', pts: 12, group: trio.join('') });
    if (ZHI_CHUNG.has(za + zb)) zhis.push({ key: 'chung', label: '충', pts: -16 });
    if (ZHI_HYEONG.has(za + zb)) zhis.push({ key: 'hyeong', label: '형', pts: -9 });
    if (ZHI_HAE.has(za + zb)) zhis.push({ key: 'hae', label: '해', pts: -7 });
    if (za === zb) zhis.push({ key: 'same', label: '같은 자리', pts: 5 });
    if (!zhis.length) zhis.push({ key: 'none', label: '무난', pts: 0 });
    const zhiPts = zhis.reduce((s, z) => s + z.pts, 0);

    // 오행 중복도 / 보완도: 두 사람 오행 비율의 겹치는 면적
    const pa = A.saju.pct, pb = B.saju.pct;
    const overlap = clamp(EL_ORDER.reduce((s, e) => s + Math.min(pa[e], pb[e]), 0), 0, 100);
    const comp = 100 - overlap;

    let raw = 54 + gan.pts + zhiPts + (comp - 55) * 0.28;
    const score = Math.max(30, Math.min(98, Math.round(raw)));

    const band = score >= 85 ? 'top' : score >= 72 ? 'high' : score >= 58 ? 'mid' : score >= 45 ? 'low' : 'bad';

    // 믿음·위험 지표
    const cA = A.saju.counts, cB = B.saju.counts;
    const leakA = cA.화 * 2 + cA.목 - cA.수;
    const leakB = cB.화 * 2 + cB.목 - cB.수;
    const secretTrust = clamp(52 + zhiPts * 0.8 + gan.pts * 0.4 - Math.max(leakA, leakB) * 3, 18, 94);
    const moneyTrust = clamp(46 + zhiPts * 0.9 + (gan.key === 'hap' ? 8 : 0) + comp * 0.12
      - (zhis.some(z => z.key === 'chung') ? 10 : 0), 12, 92);

    const impulse = p => p.saju.counts.화 * 2 + p.saju.counts.목 + (p.saju.lacking.includes('수') ? 2 : 0);
    const cling = p => p.saju.counts.토 * 2 + p.saju.counts.금 + p.saju.counts.수;
    const cheatRisk = clamp(18 + (impulse(A) + impulse(B)) * 3.2 - (zhis.some(z => z.key === 'yukhap') ? 12 : 0)
      - (gan.key === 'hap' ? 8 : 0), 6, 88);
    const clingRisk = clamp(30 + (cling(A) + cling(B)) * 3.4 + (zhis.some(z => z.key === 'hyeong') ? 10 : 0)
      + (zhis.some(z => z.key === 'yukhap') ? 6 : 0), 10, 92);

    return {
      ga, gb, za, zb, gan, zhis, zhiPts, trioGroup: trio ? trio.join('') : '',
      overlap, comp, score, band, secretTrust, moneyTrust, cheatRisk, clingRisk,
      leakA, leakB, impulseA: impulse(A), impulseB: impulse(B), clingA: cling(A), clingB: cling(B),
      A, B
    };
  }

  const BAND_LABEL = {
    friend: { top: '운명 찐친 상', high: '찐친 상', mid: '노력형 상', low: '애증 상', bad: '물과 기름 상' },
    lover: { top: '천생연분 상', high: '불꽃 상', mid: '밀당 상', low: '애증 상', bad: '한 끗 차이 상' }
  };

  const NICKS = {
    friend: {
      top: ['평생 단짝', '운명 찐친', '가족보다 가족'],
      high: ['찐텐션 콤비', '말 안 해도 통하는 사이', '이 구역 최강 케미'],
      mid: ['손발은 안 맞는 단짝', '노력형 베프', '한 끗 아쉬운 케미'],
      low: ['애증의 콤비', '붙었다 떨어지는 사이', '경계선 친구'],
      bad: ['물과 기름', '웃으면서 칼 꽂는 사이', '한 번 크게 깨질 사이']
    },
    lover: {
      top: ['천생연분', '운명의 상대', '이별이 안 어울리는 사이'],
      high: ['불꽃 케미', '심장 뛰는 사이', '눈만 봐도 아는 사이'],
      mid: ['밀당 장인', '노력형 연애', '끌리는데 피곤한 사이'],
      low: ['애증의 연애', '재회를 반복할 사이', '설렘 반 불안 반'],
      bad: ['한 끗 차이', '스쳐 갈 인연', '사랑이 전쟁 되는 사이']
    }
  };

  const BAND_LINE = {
    friend: {
      top: '솔직히 이런 조합 드물어. {A}도 {B}도 이 관계를 돈이나 자존심에 걸지 마. 그게 제일 아까운 조합이야.',
      high: '이 정도면 평생 친구 감이야. 근데 지금처럼만 해. 한쪽이 더 바빠지면 서운해할 쪽이 정해져 있어.',
      mid: '친한데 편하지만은 않지? 그게 정상이야. 근데 지금 이 관계를 “그냥 오래된 친구”로 두면 그대로 굳어.',
      low: '둘이 왜 붙어 다니는지 동자가 더 궁금해. 좋아서 붙어 있는 게 아니라 익숙해서 붙어 있는 거야. 그거 구분해야 해.',
      bad: '이건 동자가 봐도 위험해. 지금 사이 좋아 보이는 건 한쪽이 참고 있어서야. 그 참는 사람이 언제 터질지가 문제야.'
    },
    lover: {
      top: '이건 동자도 부러운 조합이야. 근데 이런 궁합일수록 방심해. 편해지면 설렘을 안 챙기거든. 거기서 식어.',
      high: '충분히 오래 갈 궁합이야. 근데 지금 이 불꽃에 기대지 마. 불꽃은 타서 없어지고, 남는 건 습관이야.',
      mid: '끌리는데 피곤한 사이야. 안 맞는 게 아니라 안 맞춰 본 거야. 한 번은 규칙을 정해서 만나 봐.',
      low: '솔직히 말할게. 지금 좋은 건 초반이라 그래. 6개월 뒤에 같은 말을 할 수 있는지가 진짜야.',
      bad: '동자가 딱 잘라 말할게. 이건 사랑이 아니라 전쟁이야. 한 번 크게 싸우면 그대로 끝나. 그 전에 말해야 해.'
    }
  };

  const GAN_COPY = {
    hap: {
      f: '{A}랑 {B}는 일간이 {ga}{gb}로 천간합이야. 이건 노력해서 되는 게 아니라 자석처럼 붙는 사이야. 문제는 둘이 너무 붙어서 안 좋은 습관까지 같이 늘어난다는 거지. 한 명이 늦으면 둘 다 늦어.',
      l: '{A}랑 {B}는 일간이 {ga}{gb}로 천간합이야. 첫 만남에서 이상하게 눈이 갔을 거야. 그건 기분이 아니라 합 때문이야. 근데 합은 끈이 세서 헤어져도 자꾸 돌아와. 좋은 쪽으로 쓰면 평생 가고, 나쁜 쪽으로 쓰면 못 끊는 관계가 돼.'
    },
    give: {
      f: '{A}가 {B}를 생해주는 구조야. {A}가 먼저 연락하고, 먼저 사과하고, 먼저 챙겨. {B}는 그게 고마운 줄 알면서도 점점 당연해져. 이 관계에서 지치는 쪽은 항상 {A}야.',
      l: '{A}가 {B}를 생해주는 구조야. {A}가 먼저 다가갔고, 먼저 좋아했고, 지금도 {A}가 더 애쓰고 있어. {B}는 편해. 근데 편한 게 사랑인 줄 알면 {A}가 먼저 지쳐.'
    },
    take: {
      f: '{B}가 {A}를 생해주는 구조야. {B}가 먼저 챙기고, 먼저 기다리고, 먼저 양보해. {A}는 그게 이미 당연해져 있어. 이 관계에서 지치는 쪽은 {B}야.',
      l: '{B}가 {A}를 생해주는 구조야. {B}가 더 좋아하고 더 애쓰고 있어. {A}는 알면서도 모른 척하지? 그 모른 척이 {B}를 제일 지치게 해.'
    },
    same: {
      f: '둘 다 {aEl} 기운이야. 말 안 해도 통하는 대신 둘 다 물러서지 않아. 사과는 늘 먼저 지친 쪽이 하는데, 그게 {A}거나 {B}야. 그래서 한 번 틀어지면 오래 가.',
      l: '둘 다 {aEl} 기운이야. 처음엔 “나랑 똑같다”고 설렜을 거야. 그게 끌림이었고, 지금 제일 부딪히는 지점이야. 둘 다 같은 방식으로 화내고 같은 방식으로 삐져.'
    },
    press: {
      f: '{A}가 {B}를 누르는 구조야. {A}는 그냥 말한 건데 {B}는 명령으로 들어. {B}가 웃으면서 속으로 세고 있는 거, {A}는 몰라. 이게 쌓이면 어느 날 갑자기 {B}가 멀어진다.',
      l: '{A}가 {B}를 누르는 구조야. 그래서 {B}는 좋아하면서도 자꾸 기가 죽어. {A}는 “내가 뭐 잘못했어?”라고 하는데, 그 말이 또 누르는 거야.'
    },
    pressed: {
      f: '{B}가 {A}를 누르는 구조야. {B}는 세게 말할 생각이 없었는데 {A}는 상처받아. {A}가 웃고 넘기지만, 넘긴 게 아니라 쌓인 거야.',
      l: '{B}가 {A}를 누르는 구조야. {B}가 무심코 한 말에 {A}가 하루 종일 흔들려. 이 관계에서 감정 기복이 큰 쪽은 {A}야.'
    }
  };

  const ZHI_COPY = {
    yukhap: {
      f: '일지가 {za}{zb}로 육합이야. 이건 진짜 드물어. 둘이 있으면 주변에서 “쟤네 또 붙어 있네” 소리 들어. 근데 육합은 끈이 세서 한 번 엉키면 못 끊는 게 문제야.',
      l: '일지가 {za}{zb}로 육합이야. 몸이 먼저 알아본 사이야. 거리, 손, 눈맞춤 — 설명 안 해도 통했지. 이건 오래 가는 끈이야. 다만 둘만의 세계에 갇히면 밖이 안 보여.'
    },
    samhap: {
      f: '일지가 {groupName} 삼합으로 묶여 있어. 취향이 겹치고 말이 통하는 이유가 여기 있어. 셋이 모이면 둘 중 하나가 소외되는 자리가 생기는 것만 조심해.',
      l: '일지가 {groupName} 삼합으로 묶여 있어. 취향, 웃음 코드, 좋아하는 게 겹쳐. 이게 설렘의 정체야. 다만 삼합은 셋이 되면 흔들려. 친구를 끼고 다니면 안 돼.'
    },
    chung: {
      f: '일지가 {za}{zb}로 정면충이야. 좋아서 붙었는데 생활 리듬이 정반대야. 약속 시간, 연락 텀, 돈 쓰는 방식 — 여기서 다 부딪혀. 싸우는 이유가 다 사소한 거야.',
      l: '일지가 {za}{zb}로 정면충이야. 끌림은 확실한데 리듬이 안 맞아. 첫 데이트부터 시간이 어긋났을 거야. 이건 노력으로 되는 게 아니라 규칙을 정해야 되는 문제야.'
    },
    hyeong: {
      f: '일지에 형이 걸려 있어. 편한데 자꾸 한쪽이 다른 쪽을 닮으려다 삐뚤어져. 말로 콕 찌르는 습관, 둘 다 고쳐야 해. 그거 하나만 없애도 사이가 두 배 편해져.',
      l: '일지에 형이 걸려 있어. 가까운데 자꾸 서로를 찌르게 돼. “난 너를 위해서”라는 말이 제일 위험해. 그 말 다음에 나오는 게 잔소리야.'
    },
    hae: {
      f: '일지에 해가 있어. 겉으론 웃는데 속으로 계산이 쌓여. 이건 나중에 한 번에 터지는 타입이야. 지금 그 서운한 거, 그때 말해.',
      l: '일지에 해가 있어. 싸운 척 안 하고 넘어가. 근데 안 넘어갔어. 그게 쌓여서 어느 날 한 번에 터지면 그때는 되돌릴 수 없어.'
    },
    same: {
      f: '일지가 똑같아. 거울 보는 것 같아서 편한데 둘 다 같은 실수 해. 한 명이 정신 차려야 둘 다 산다.',
      l: '일지가 똑같아. 좋을 때는 최고인데 안 좋을 때는 둘이 같이 가라앉아. 누가 먼저 끌어올릴지 정해 놓지 않으면 같이 수장돼.'
    },
    none: {
      f: '일지가 서로 얽히지 않아. 좋게 말하면 서로 간섭 안 하고, 나쁘게 말하면 남이야. 이 사이는 감정보다 규칙으로 유지해.',
      l: '일지가 서로 얽히지 않아. 그래서 편한데, 편한 게 오래 가는 건 아니야. 한쪽이 마음을 안 꺼내면 그냥 아는 사이로 끝나.'
    }
  };

  /* ---------------- 입력 화면 ---------------- */
  function compatPersonHTML(k) {
    const isA = k === 'A';
    return `<div class="person" data-person="${k}">
      <div class="person-head">
        <span class="person-no">${isA ? 1 : 2}</span>
        <strong>${isA ? '내 정보' : '상대방 정보'}</strong>
        <em>${isA ? '나' : '상대'}</em>
      </div>
      <div class="form">
        <label class="field">
          <span class="field-label">이름 <em>${isA ? '닉네임이어도 돼' : '비워도 돼'}</em></span>
          <input class="input" id="c${k}Name" type="text" maxlength="12" placeholder="${isA ? '예: 홍길동' : '예: 김철수'}">
        </label>
        <div class="field">
          <span class="field-label">동자가 뭐라고 부를까</span>
          <div class="seg" id="c${k}Gender" role="group">
            <button type="button" class="seg-btn is-on" data-g="f">언니</button>
            <button type="button" class="seg-btn" data-g="m">오빠</button>
          </div>
        </div>
        <div class="field">
          <div class="field-top">
            <span class="field-label">생년월일</span>
            <div class="seg seg-mini" id="c${k}Calendar">
              <button type="button" class="seg-btn is-on" data-c="solar">양력</button>
              <button type="button" class="seg-btn" data-c="lunar">음력</button>
            </div>
          </div>
          <div class="date-row">
            <select class="input select" id="c${k}Year" aria-label="태어난 해"></select>
            <select class="input select" id="c${k}Month" aria-label="태어난 달"></select>
            <select class="input select" id="c${k}Day" aria-label="태어난 날"></select>
          </div>
        </div>
        <div class="field">
          <span class="field-label">태어난 시간 <em>모르면 넘어가도 됨</em></span>
          <select class="input select" id="c${k}Time">${TIME_OPTIONS_HTML}</select>
        </div>
      </div>
    </div>`;
  }

  function initCompatInput() {
    const wrap = $('#compatPeople');
    if (!wrap || wrap.dataset.ready) return;
    wrap.innerHTML = compatPersonHTML('A') + compatPersonHTML('B');
    wrap.dataset.ready = '1';

    ['A', 'B'].forEach(k => {
      fillDateSelects($('#c' + k + 'Year'), $('#c' + k + 'Month'), $('#c' + k + 'Day'));
    });

    bindSeg('#cMode', btn => {
      COMPAT.mode = btn.dataset.mode;
      $('#compatGreeting').textContent = COMPAT_GREETING[COMPAT.mode];
    });
  }

  function readCompatPerson(k) {
    const y = +$('#c' + k + 'Year').value, m = +$('#c' + k + 'Month').value, d = +$('#c' + k + 'Day').value;
    if (!y || !m || !d) return null;
    const rawName = ($('#c' + k + 'Name').value || '').trim();
    const gender = $('#c' + k + 'Gender .seg-btn.is-on').dataset.g;
    const calendar = $('#c' + k + 'Calendar .seg-btn.is-on').dataset.c;
    const time = $('#c' + k + 'Time').value;
    const hour = time === 'unknown' ? null : Number(time) * 2;
    const fallback = gender === 'f' ? (k === 'A' ? '언니' : '그 언니') : (k === 'A' ? '오빠' : '그 오빠');
    let saju;
    try {
      saju = computeSaju({ y, m, d, hour, calendar });
    } catch (e) {
      return { error: true };
    }
    return {
      key: k, name: rawName || fallback, rawName, gender, calendar, time,
      hasTime: hour !== null, saju,
      birth: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    };
  }

  /* ---------------- 궁합 결과 만들기 ---------------- */
  function buildCompat({ A, B, mode }) {
    const an = analyzeCompat(A, B);
    const rng = rngFrom(`${A.birth}|${A.time}|${B.birth}|${B.time}|${mode}|${an.score}`);
    const m = mode === 'lover' ? 'l' : 'f';

    const ctx = {
      A: A.name, B: B.name,
      ga: an.ga, gb: an.gb, za: an.za, zb: an.zb,
      aEl: STEM_EL[an.ga], bEl: STEM_EL[an.gb],
      groupName: an.trioGroup
    };

    const nick = pick(rng, NICKS[mode][an.band]);
    const bandLabel = BAND_LABEL[mode][an.band];

    const zhiPrimary = an.zhis[0];
    const zhiKey = zhiPrimary.key;
    const hasChung = an.zhis.some(z => z.key === 'chung');
    const hasHyeong = an.zhis.some(z => z.key === 'hyeong');
    const hasHae = an.zhis.some(z => z.key === 'hae');
    const hasHap = an.zhis.some(z => z.key === 'yukhap' || z.key === 'samhap') || an.gan.key === 'hap';

    // 대화가 가벼운 쪽 / 무거운 쪽 (비밀·바람기 문구용)
    const X = an.leakA >= an.leakB ? A.name : B.name;
    const Y = X === A.name ? B.name : A.name;
    const Ximpulse = an.impulseA >= an.impulseB ? A.name : B.name;
    const Xcling = an.clingA >= an.clingB ? A.name : B.name;

    const ch1 = [
      `${A.name}, ${B.name}. 둘 다 손 내려놔. 동자가 봤어. <em>${an.score}점</em>. 이름 붙이면 <em>${nick}</em>이야.`,
      fillTpl(GAN_COPY[an.gan.key][m], ctx),
      fillTpl(ZHI_COPY[zhiKey][m], ctx),
      fillTpl(BAND_LINE[mode][an.band], ctx)
    ];

    let ch3, ch4, ch5, t3, t4, t5;
    if (mode === 'friend') {
      t3 = '같이 일하면 어떨까';
      t4 = '돈 · 비밀, 믿어도 돼?';
      t5 = '손절 주의 포인트';

      const work = [];
      if (an.gan.key === 'give' || an.gan.key === 'take') {
        const maker = an.gan.key === 'give' ? A.name : B.name;
        const taker = an.gan.key === 'give' ? B.name : A.name;
        work.push(`같이 일하면 ${maker}가 밀어붙이고 ${taker}가 받아주는 구조야. ${maker}가 아이디어, ${taker}가 마무리면 딱이야. 근데 ${maker}가 마무리까지 떠안으면 둘 다 터져.`);
      } else if (an.gan.key === 'same') {
        work.push('둘 다 앞에 나서려고 해서 회의가 안 끝나. 시작 전에 “이번엔 누가 결정”만 정해. 그거 하나로 싸움이 절반 줄어.');
      } else if (an.gan.key === 'press' || an.gan.key === 'pressed') {
        const boss = an.gan.key === 'press' ? A.name : B.name;
        work.push(`${boss}가 결정하고 나머지가 따라가면 일은 빨라. 근데 그게 반복되면 한 명은 동료가 아니라 직원이 돼. 결정권을 번갈아 가져.`);
      } else {
        work.push('역할이 안 겹쳐서 오히려 좋아. 한 명이 앞, 한 명이 뒤를 맡으면 시너지가 나. 같은 자리를 두고 다투지만 않으면 돼.');
      }
      if (hasChung) work.push('일은 되는데 사이가 상해. 업무 밖에서까지 붙어 있으면 감정이 먼저 망가져. 회의 끝나면 각자 집에 가.');
      if (hasHap) work.push('같이 일하면 주변이 “쟤네 뭐야” 소리 해. 그 정도로 손발이 맞아. 다만 둘만 아는 얘기로 팀을 나누면 다른 사람이 못 들어와.');
      work.push('돈은 무조건 반반, 기록은 남겨. 이 사이는 말로만 하면 나중에 기억이 달라져. 그때 사이가 깨지는 거야.');

      const money = [];
      if (hasChung) money.push('돈 얘기 나오면 사이가 흔들려. 같이 사업하지 마. 빌려주면 못 받을 사이야. 이건 사주가 그렇게 생겨서 그래.');
      else if (hasHae) money.push(`돈은 각자. 특히 ${X}는 말 안 한 금액을 기억하고 있어. 그게 나중에 “너 그때”로 나와.`);
      else if (hasHap) money.push('돈은 오히려 잘 맞아. 한 명이 벌고 한 명이 관리하면 되는데, 관리하는 쪽을 먼저 정해야 해. 안 정하면 둘 다 손해 봐.');
      else money.push('돈은 작게, 자주. 큰돈 한 번에 엮이면 사이가 돈이 돼. 그때부터는 친구가 아니야.');

      money.push(an.secretTrust >= 65
        ? `${X}는 비밀을 지켜. 근데 지킨 채로 너를 평가해. 그러니까 아무 말이나 하지 마.`
        : `${X}한테 비밀을 말하지 마. 술 한 잔에 다 나와. 나쁜 사람이라서가 아니라 입이 가벼운 사주야.`);
      money.push(`결론. 비밀 신뢰도 <em>${an.secretTrust}%</em>, 돈 신뢰도 <em>${an.moneyTrust}%</em>. 비밀은 반은 믿어도 되고, 돈은 계약서 없이는 믿지 마.`);

      const cut = [];
      const triggers = [];
      if (hasChung) triggers.push('약속 시간. 둘 다 이거에 예민해. 한 번은 웃고 두 번은 선 넘어.');
      if (hasHyeong) triggers.push(`뒷담. ${X}가 남한테 하는 말이 너한테도 돌아와. 그 순간이 오면 사이는 끝이야.`);
      if (hasHae) triggers.push('공동 지인, 아니면 이성 문제. 여기서 한 번 깨지면 복구가 안 돼.');
      if (an.gan.key === 'press' || an.gan.key === 'pressed') triggers.push('돈 빌려주기. 한 번 빌려주면 관계가 바뀌어. 친구에서 채권자가 돼.');
      if (hasHap) triggers.push('의존. 둘이 너무 붙으면 한 명이 다른 친구를 다 잃어. 그때 서운함이 시작돼.');
      if (!triggers.length) triggers.push(`서로의 연애. ${X}가 애인 얘기를 안 하는 순간부터 사이가 어긋나.`);
      cut.push(`손절 트리거는 이거야. ${triggers.slice(0, 2).join(' ')}`);
      cut.push(an.score >= 72
        ? '근데 이 궁합이면 손절까지 갈 일은 잘 없어. 싸워도 다시 붙어. 대신 “미안”을 아끼지 마. 그거 하나로 10년 더 가.'
        : '지금 그 서운한 거, 그때그때 말해. 쌓아두면 어느 날 연락 끊고 끝나. 그게 제일 흔한 결말이야.');
      cut.push('동자 결론. 손절은 안 해도 돼. 대신 선 하나는 그어. 그 선을 넘는 순간이 오면 미련 없이 정리해. 그게 너를 지키는 거야.');

      ch3 = work; ch4 = money; ch5 = cut;
    } else {
      t3 = '첫인상과 끌림 포인트';
      t4 = '싸우는 패턴 · 바람기 주의보';
      t5 = '오래 가는 비결';

      const first = [];
      if (an.gan.key === 'hap') {
        first.push(`${A.name}는 ${B.name}를 처음 봤을 때 이유 없이 눈이 갔을 거야. ${B.name}도 부인하지 마. 그게 천간합의 힘이야. 설명이 안 되는 끌림은 대개 이거 때문이야.`);
      } else if (an.gan.key === 'give' || an.gan.key === 'take') {
        const first1 = an.gan.key === 'give' ? A.name : B.name;
        const second = an.gan.key === 'give' ? B.name : A.name;
        first.push(`먼저 다가간 쪽은 ${first1}야. ${second}는 그때 그 마음보다 지금 편한 게 커졌어. 그래서 ${first1}가 서운해. 이 구조는 사랑이 식어서가 아니라 당연해져서 흔들려.`);
      } else if (an.gan.key === 'same') {
        first.push('닮은 사람끼리 끌린 케이스야. 처음엔 “이 사람은 나를 이해해”였는데, 지금은 “왜 나랑 똑같이 굴어”야. 끌림과 짜증의 재료가 같아.');
      } else {
        first.push('첫인상은 별로였을 확률이 높아. 근데 자꾸 신경 쓰였지? 상극의 끌림은 그렇게 시작해. 싫은데 눈이 가는 게 제일 오래 가.');
      }
      if (zhiKey === 'yukhap') first.push('첫 스킨십, 첫 눈맞춤에서 “이 사람이다” 느꼈을 거야. 몸이 먼저 반응하는 사이는 말로 설명이 안 돼. 이건 무기야. 근데 그걸로 다 해결하려고 하면 안 돼.');
      else if (zhiKey === 'chung') first.push('첫 만남부터 뭔가 어긋났지. 시간, 장소, 말투. 근데 그 어긋남이 자극이었어. 그래서 계속 신경 쓰였고.');
      else if (zhiKey === 'samhap') first.push('취향이 겹쳐서 빨리 가까워졌어. 좋아하는 것, 싫어하는 것, 웃긴 포인트까지. 그래서 “운명 같다”고 느꼈을 거야.');
      else if (zhiKey === 'none') first.push('끌림이 설명이 안 될 거야. 딱히 겹치는 게 없는데 자꾸 보게 되는. 그래서 애매하게 시작됐지.');
      first.push('설렘은 보통 6개월에서 1년이면 식어. 그때 뭐가 남는지가 진짜야. 지금은 그 시기를 준비해.');

      const fight = [];
      if (zhiKey === 'chung') fight.push('싸우면 결론 없이 시간만 가. 둘 다 이기려고 해서 마지막엔 늘 “그래서 네가 뭘 잘못했는데”로 끝나. 싸움을 이기려 하지 말고 30분 쉬어. 그게 답이야.');
      else if (zhiKey === 'hyeong') fight.push('싸우면 말로 찌르고 다음 날 아무 일 없던 척. 이게 제일 오래 상처 남겨. 사과는 “미안” 한마디면 돼. 변명 붙이면 사과가 아니야.');
      else if (zhiKey === 'hae') fight.push('싸운 척 안 하고 쌓아뒀다가 한 번에 터뜨려. 그때 나오는 말은 되돌릴 수 없어. 화나면 그날 말해. 하루만 넘겨도 말이 달라져.');
      else if (zhiKey === 'yukhap') fight.push('싸워도 금방 붙어. 근데 그게 해결이 아니라 덮는 거야. 덮은 게 세 번 쌓이면 한 번에 온다. 그때는 붙는 걸로도 안 풀려.');
      else if (zhiKey === 'same') fight.push('둘 다 삐지면 먼저 연락을 안 해. 그래서 늘 누가 먼저 지는지 싸워. 규칙 하나 정해. “24시간 안에 먼저 연락하는 쪽이 이기는 거.”');
      else fight.push('싸우면 각자 방에 들어가. 화해를 안 해. 그게 습관이 되면 조용히 끝나. 조용한 이별이 제일 무서운 거야.');
      if (hasChung && hasHyeong) fight.push('충에 형까지 걸렸어. 이 조합은 자존심 싸움이 되면 끝이 안 보여. 한 명이 먼저 “내가 정리할게”라고 나서야 해.');
      fight.push(`바람기 주의보. 위험한 쪽은 <em>${Ximpulse}</em>야. 바람 피울 사주는 아니야. 대신 관심이 없으면 다른 데서 채워. 그게 더 위험해. 위험도 <em>${an.cheatRisk}%</em>.`);
      fight.push(`집착 주의보. 확인 안 하면 불안해지는 쪽은 <em>${Xcling}</em>야. 폰 보는 순간 끝나. 보고 싶으면 “어디야” 말고 “보고 싶어”라고 해. 같은 뜻인데 결과가 완전히 달라. 집착 위험도 <em>${an.clingRisk}%</em>.`);

      const keep = [];
      const lackA = A.saju.lacking.length ? A.saju.lacking.join('·') : A.saju.weakest;
      const lackB = B.saju.lacking.length ? B.saju.lacking.join('·') : B.saju.weakest;
      keep.push(`${A.name}는 ${lackA}이 모자라고, ${B.name}는 ${lackB}가 모자라. 서로 그걸 채워주는 게 이 관계의 무기야. 같이 있으면 이상하게 안정되는 날이 있잖아. 그게 이거야.`);
      if (an.comp >= 60) keep.push(`오행 보완도 ${an.comp}%. 서로 없는 걸 갖고 있어. 그래서 오래 같이 있으면 둘 다 조금씩 나아져. 이런 궁합은 흔하지 않아.`);
      else keep.push(`오행 겹침이 ${an.overlap}%야. 비슷한 것끼리 모인 사이. 편하지만 같이 망하는 길도 빨라. 한 명이 흔들리면 다른 명도 같이 가라앉아.`);
      keep.push(an.score >= 72
        ? '그래서 비결은 하나야. “고마워”를 아끼지 마. 이 궁합은 사랑이 아니라 습관으로 무너져. 당연해지는 순간부터 식는 거야.'
        : '비결은 규칙이야. 싸울 때 나가는 말 한 개, 연락 텀 하루. 딱 두 개만 정해. 사랑은 그 위에서 자라.');
      keep.push(an.score < 58
        ? '한 가지 더. 3개월만 서로 안 보고 지내 봐. 그때 후회하면 진짜고, 편하면 습관이야. 그거 확인하고 결정해도 안 늦어.'
        : '마지막으로. 이 사람을 네 편으로 만들고 싶으면 약점을 보여줘. 동자가 봤을 때 이 궁합은 완벽한 척하는 순간부터 어긋나.');

      ch3 = first; ch4 = fight; ch5 = keep;
    }

    const kw = [];
    kw.push(an.gan.label);
    an.zhis.forEach(z => { if (z.key !== 'none') kw.push(z.label); });
    kw.push(an.comp >= 60 ? '오행 보완' : '오행 중복');
    kw.push(bandLabel.replace(' 상', ''));

    return {
      mode, A, B, an, nick, bandLabel, score: an.score,
      ch1, ch3, ch4, ch5, t3, t4, t5,
      keywords: kw.slice(0, 4)
    };
  }

  /* ---------------- 궁합 결과 렌더 ---------------- */
  function renderCompatResult() {
    const R = state.compat;
    if (!R) return;
    const an = R.an;
    const modeLabel = R.mode === 'lover' ? '연인 궁합' : '우정 궁합';

    $('#compatKicker').textContent = `${modeLabel} · 2027`;
    $('#compatTitle').innerHTML = `${escapeHtml(R.A.name)} <em style="color:#D2B276;font-style:normal">×</em> ${escapeHtml(R.B.name)}<br>궁합, 까봤다`;

    const ring = $('#scoreRing');
    ring.style.setProperty('--p', R.score);
    $('#scoreNum').innerHTML = `${R.score}<small>점</small>`;
    $('#scoreNick').textContent = R.nick;
    $('#scoreBand').textContent = R.bandLabel;
    $('#scoreLine').textContent = fillTpl(BAND_LINE[R.mode][an.band], { A: R.A.name, B: R.B.name });

    $('#compatChips').innerHTML = [
      `<span><b>${R.A.name}</b>${an.ga}${an.za}</span>`,
      `<span><b>${R.B.name}</b>${an.gb}${an.zb}</span>`,
      `<span><b>보완</b>${an.comp}%</span>`,
      `<span><b>신뢰</b>비밀 ${an.secretTrust}%</span>`
    ].join('');

    $('#cch1').innerHTML = R.ch1.map(t => `<p>${tone2(t)}</p>`).join('');

    $('#pillarPair').innerHTML = `
      <div class="pp"><span class="pp-name">${escapeHtml(R.A.name)}</span><span class="pp-pillar">${an.ga}${an.za}</span><span class="pp-el">${STEM_EL[an.ga]} · ${BRANCH_EL[an.za]}</span></div>
      <div class="pp-x">合</div>
      <div class="pp"><span class="pp-name">${escapeHtml(R.B.name)}</span><span class="pp-pillar">${an.gb}${an.zb}</span><span class="pp-el">${STEM_EL[an.gb]} · ${BRANCH_EL[an.zb]}</span></div>`;

    $('#cmpLegend').innerHTML =
      `<span class="lg-a"><i></i>${escapeHtml(R.A.name)}</span><span class="lg-b"><i></i>${escapeHtml(R.B.name)}</span>`;

    $('#cmpBars').innerHTML = EL_ORDER.map(el => {
      const a = Math.round(R.A.saju.pct[el]), b = Math.round(R.B.saju.pct[el]);
      return `<div class="cmp-row">
        <span class="ob-label">${el}</span>
        <span class="cmp-bars">
          <span class="cmp-bar a"><i style="width:${Math.max(a, 1)}%"></i></span>
          <span class="cmp-bar b"><i style="width:${Math.max(b, 1)}%"></i></span>
        </span>
        <span class="cmp-pct">${a} / ${b}</span>
      </div>`;
    }).join('');

    const lackA = R.A.saju.lacking.length ? R.A.saju.lacking.join('·') : R.A.saju.weakest;
    const lackB = R.B.saju.lacking.length ? R.B.saju.lacking.join('·') : R.B.saju.weakest;
    $('#cmpNote').innerHTML = `<b>${escapeHtml(R.A.name)}</b> ${lackA} 부족 · <b>${escapeHtml(R.B.name)}</b> ${lackB} 부족<br>` +
      `오행 겹침 <b>${an.overlap}%</b> · 보완 <b>${an.comp}%</b> · ${an.zhis.map(z => z.label).join(' + ')}`;

    $('#compatKeywords').innerHTML = R.keywords.map(k => `<span>${escapeHtml(k)}</span>`).join('');

    $('#cch3Title').textContent = R.t3;
    $('#cch4Title').textContent = R.t4;
    $('#cch5Title').textContent = R.t5;
    $('#cch3').innerHTML = R.ch3.map(t => `<p>${tone2(t)}</p>`).join('');
    $('#cch4').innerHTML = R.ch4.map(t => `<p>${tone2(t)}</p>`).join('');
    $('#cch5').innerHTML = R.ch5.map(t => `<p>${tone2(t)}</p>`).join('');

    drawCompatCharm(R);
  }

  /* ---------------- 궁합 부적 ---------------- */
  function drawCompatCharm(R, canvas = $('#compatCharm')) {
    if (!canvas) return;
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const an = R.an;

    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, W, H);

    const g = ctx.createRadialGradient(W / 2, 560, 40, W / 2, 820, 820);
    g.addColorStop(0, 'rgba(210,178,118,0.2)');
    g.addColorStop(0.5, 'rgba(210,178,118,0.055)');
    g.addColorStop(1, 'rgba(11,11,13,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(210,178,118,0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.strokeStyle = 'rgba(210,178,118,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    ctx.textAlign = 'center';

    ctx.fillStyle = '#D2B276';
    ctx.font = '700 44px "Gowun Batang", serif';
    ctx.fillText('동자당', W / 2, 146);
    ctx.fillStyle = 'rgba(243,239,230,0.45)';
    ctx.font = '400 24px "Gowun Batang", serif';
    ctx.fillText('아기동자 팩폭궁합', W / 2, 190);

    // 두 사람 일주
    ctx.fillStyle = 'rgba(243,239,230,0.42)';
    ctx.font = '400 22px "Gowun Batang", serif';
    ctx.fillText(R.A.name, 300, 330);
    ctx.fillText(R.B.name, 780, 330);

    ctx.fillStyle = '#F3EFE6';
    ctx.font = '700 118px "Gowun Batang", serif';
    ctx.fillText(an.ga + an.za, 300, 470);
    ctx.fillText(an.gb + an.zb, 780, 470);

    ctx.fillStyle = 'rgba(196,81,74,0.9)';
    ctx.font = '700 58px "Gowun Batang", serif';
    ctx.fillText('合', W / 2, 432);

    ctx.strokeStyle = 'rgba(210,178,118,0.3)';
    ctx.beginPath();
    ctx.moveTo(140, 540); ctx.lineTo(940, 540);
    ctx.stroke();

    // 점수
    ctx.font = '400 24px "Gowun Batang", serif';
    ctx.fillStyle = 'rgba(243,239,230,0.42)';
    ctx.fillText('궁 합 점 수', W / 2, 640);

    ctx.fillStyle = '#D2B276';
    ctx.font = '700 168px "Gowun Batang", serif';
    ctx.fillText(String(an.score), W / 2, 812);

    ctx.fillStyle = 'rgba(243,239,230,0.5)';
    ctx.font = '400 26px "Gowun Batang", serif';
    ctx.fillText(R.mode === 'lover' ? '연인 궁합' : '우정 궁합', W / 2, 872);

    ctx.fillStyle = '#F3EFE6';
    ctx.font = '700 66px "Gowun Batang", serif';
    ctx.fillText(R.nick, W / 2, 990);

    ctx.fillStyle = 'rgba(210,178,118,0.9)';
    ctx.font = '400 32px "Gowun Batang", serif';
    ctx.fillText(R.keywords.join('  ·  '), W / 2, 1070);

    ctx.fillStyle = 'rgba(243,239,230,0.7)';
    ctx.font = '400 30px "Gowun Batang", serif';
    const line = an.comp >= 60
      ? `서로 없는 기운을 채워주는 사이 · 보완 ${an.comp}%`
      : `비슷한 기운끼리 모인 사이 · 겹침 ${an.overlap}%`;
    wrapText(ctx, line, W / 2, 1160, 780, 44);

    ctx.save();
    ctx.translate(W / 2, 1520);
    ctx.strokeStyle = 'rgba(196,81,74,0.85)';
    ctx.lineWidth = 6;
    ctx.strokeRect(-92, -92, 184, 184);
    ctx.fillStyle = 'rgba(196,81,74,0.95)';
    ctx.font = '700 112px "Gowun Batang", serif';
    ctx.fillText('符', 0, 42);
    ctx.restore();

    ctx.fillStyle = 'rgba(243,239,230,0.3)';
    ctx.font = '400 22px "Gowun Batang", serif';
    ctx.fillText('두 사람의 생년월일시로 계산한 60갑자 궁합', W / 2, 1742);
    ctx.fillText('재미로 보는 사주입니다', W / 2, 1784);

    if (!drawCompatCharm._fontsReady && document.fonts && document.fonts.load) {
      document.fonts.load('700 100px "Gowun Batang"').then(() => {
        drawCompatCharm._fontsReady = true;
        drawCompatCharm(R);
      }).catch(() => {});
    }
  }

  function compatCharmPayload() {
    const R = state.compat;
    const an = R.an;
    return {
      id: 'cc' + Date.now(),
      name: `${R.A.name} × ${R.B.name}`,
      menu: R.mode === 'lover' ? '연인 궁합' : '우정 궁합',
      day: `${an.ga}${an.za} × ${an.gb}${an.zb}`,
      sub: `${an.score}점 · ${R.nick}`,
      keywords: R.keywords,
      date: new Date().toLocaleDateString('ko-KR'),
      thumb: charmThumb($('#compatCharm'))
    };
  }

  /* ---------------- 궁합 이벤트 ---------------- */
  $('#submitCompat').addEventListener('click', () => {
    const A = readCompatPerson('A');
    const B = readCompatPerson('B');
    if (!A || !B) { toast('둘 다 생년월일 알려줘야 봐주지 ㅋ'); return; }
    if (A.error || B.error) { toast('그 날짜는 음력에 없어. 다시 확인해줘'); return; }
    state.compat = buildCompat({ A, B, mode: COMPAT.mode });
    renderCompatResult();
    go('#compat-result');
  });

  $('#saveCompatCharm').addEventListener('click', () => {
    const c = $('#compatCharm');
    c.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      const nm = state.compat ? `${state.compat.A.name}x${state.compat.B.name}` : '궁합';
      a.download = `동자당_궁합부적_${nm}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('궁합 부적 저장했어. 스토리에 올려 ㅋ');
    }, 'image/png');
  });

  $('#keepCompatCharm').addEventListener('click', () => {
    if (!state.compat) return;
    const list = loadCharms();
    list.unshift(compatCharmPayload());
    saveCharms(list);
    toast('부적함에 담았어 ㅋ');
  });

  /* ---------------- nav & back ---------------- */
  document.addEventListener('click', e => {
    const goEl = e.target.closest('[data-go]');
    if (goEl) {
      e.preventDefault();
      const view = goEl.dataset.go;
      if (view === 'input') {
        const menu = goEl.dataset.menu || 'pass';
        go('#input/' + menu);
      } else if (view === 'compat') {
        go('#compat');
      } else {
        go('#' + view);
      }
    }
  });

  $('#backBtn').addEventListener('click', () => {
    if (history.length > 1) history.back();
    else go('#home');
  });

  window.addEventListener('hashchange', route);

  /* ---------------- init ---------------- */
  function fillDateSelects(ySel, mSel, dSel) {
    const now = new Date().getFullYear();
    ySel.innerHTML = '<option value="">년</option>' + Array.from({ length: now - 1899 }, (_, i) => now - i)
      .map(y => `<option value="${y}">${y}</option>`).join('');
    mSel.innerHTML = '<option value="">월</option>' + Array.from({ length: 12 }, (_, i) => i + 1)
      .map(m => `<option value="${m}">${m}</option>`).join('');
    const setDays = () => {
      const y = +ySel.value || 2000, m = +mSel.value || 1;
      const days = new Date(y, m, 0).getDate();
      const cur = dSel.value;
      dSel.innerHTML = '<option value="">일</option>' + Array.from({ length: days }, (_, i) => i + 1)
        .map(d => `<option value="${d}">${d}</option>`).join('');
      if (cur && +cur <= days) dSel.value = cur;
    };
    ySel.addEventListener('change', setDays);
    mSel.addEventListener('change', setDays);
    setDays();
  }

  /* 무료 오픈 상태를 화면에 반영. FREE_OPEN=false면 Ch.3~5 잠금/CTA가 살아난다. */
  function applyFreeState() {
    const locked = !FREE_OPEN;
    $$('.chapter[data-lock]').forEach(sec => {
      sec.classList.toggle('locked', locked);
      const free = $('.ch-tag', sec), lock = $('.lock-tag', sec), veil = $('.blur-veil', sec);
      if (free) free.hidden = locked;
      if (lock) lock.hidden = !locked;
      if (veil) veil.hidden = !locked;
    });
    const dock = $('#reportDock');
    if (dock) dock.hidden = !locked;
    const faceDock = $('#faceReportDock');
    if (faceDock) faceDock.hidden = !locked;
  }

  function boot() {
    fillDateSelects($('#fYear'), $('#fMonth'), $('#fDay'));
    applyFreeState();
    if (!location.hash) location.replace('#home');
    route();
    // preload font for canvas
    if (document.fonts && document.fonts.load) {
      document.fonts.load('700 100px "Gowun Batang"').catch(() => {});
      document.fonts.load('400 30px "Gowun Batang"').catch(() => {});
    }
  }
  boot();
})();
