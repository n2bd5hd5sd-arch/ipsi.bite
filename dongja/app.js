/* 동자당 — 아기동자 팩폭사주
   Vanilla JS SPA: 60갑자 계산(lunar-javascript) · 결과 · 부적 · 관상 */

(() => {
  'use strict';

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
    result: null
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
  const NAV_FOR = { home: 'home', input: null, result: null, face: 'face', charm: 'charm' };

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
    const titles = { input: '사주 보기', result: '사주 결과', face: '팩폭 관상', charm: '부적함' };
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
          <span>${escapeHtml(c.day)}일주 · ${escapeHtml(c.date)}</span>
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
      <p>${escapeHtml(c.menu)} · ${escapeHtml(c.day)}일주 · ${escapeHtml(c.date)}</p>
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

    $('#faceResult').hidden = false;
    $('#faceResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  /* ---------------- nav & back ---------------- */
  document.addEventListener('click', e => {
    const goEl = e.target.closest('[data-go]');
    if (goEl) {
      e.preventDefault();
      const view = goEl.dataset.go;
      if (view === 'input') {
        const menu = goEl.dataset.menu || 'pass';
        go('#input/' + menu);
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
  function fillDateSelects() {
    const ySel = $('#fYear'), mSel = $('#fMonth'), dSel = $('#fDay');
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

  function boot() {
    fillDateSelects();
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
