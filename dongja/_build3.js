  /* ---------------- 카드 문구: 1번(나)에게 / 2번(상대)을 일러주기 ---------------- */
  const CUTE = P => (P.gender === 'm' ? '오빠' : '언니');

  /* 1번(나)에게 직접 말 거는 카드 */
  function meCard(P, f, mode, other) {
    const N = P.name, cute = CUTE(P), O = other.name;
    const L = [];

    if (mode === 'lover') {
      if (f.gwansal) {
        L.push(`먼저 ${cute} ${N} 사주부터 까볼게. 넌 관살혼잡이야. 정관이랑 편관이 같이 있어서 남자가 두 갈래로 꼬여. 네가 한 명 정리 안 하면, 결국 네가 양다리·어장 걸치는 쪽이 돼. “그냥 친한 오빠” 소리 하면서 새벽에 답장하는 거, ${O}도 알고 있어.`);
      } else if (f.mugwan) {
        L.push(`먼저 ${cute} ${N} 사주부터. 넌 관성이 하나도 없어. 이건 남자 인연이 없는 게 아니라 남자를 필요로 안 하는 사주야. 그래서 네 마음이 빨리 식고, ${O} 입장에선 그게 양다리처럼 보여.`);
      } else if (f.jaeda && P.gender !== 'm') {
        L.push(`먼저 ${cute} ${N} 사주부터. 넌 재다야. 돈 버는 재주는 센데 사람 보는 눈이 계산적이야. 조건 보고 만나면 네가 먼저 심심해져서 딴 데 봐.`);
      } else if (f.mujae) {
        L.push(`먼저 ${cute} ${N} 사주부터. 넌 재성이 없어. 여자한테 무관심한 게 아니라 귀찮아하는 쪽이야. 그래서 만나놓고 어느 날 갑자기 잠수 타. ${O} 입장에선 그게 제일 미치는 거야.`);
      } else if (f.jaeda) {
        L.push(`먼저 ${cute} ${N} 사주부터. 넌 재성이 넘쳐. 이성 기운이 따라붙는 팔자라, 네가 마음을 안 잡으면 밖에서 눈이 돌아가. ${O}가 신경 써야 하는 이유야.`);
      } else {
        L.push(`먼저 ${cute} ${N} 사주부터. 넌 바람끼로는 조용한 사주야. 대신 심심하면 마음이 먼저 가. 그게 ${O}한테는 제일 안 보이는 위험인 거지.`);
      }
      if (f.dowa) L.push(`그리고 넌 도화가 깔려 있어. 눈에 띄는 매력이야. 이건 죄가 아니야. 근데 네가 그걸 즐기기 시작하면 ${O}는 불안해져. 네 주변에 늘 누가 있다는 걸 ${O}도 알고 있으니까.`);
      if (f.yeokma) L.push('역마도 있어. 가만히 못 있는 사주라 연락 텀이 길어져. 바쁜 게 아니라 정신이 다른 데 가 있는 거야. 네가 “바빠서”라고 하면 쟤는 못 믿어.');
      if (f.heavy.includes('화')) L.push('화가 과다해. 불 붙으면 앞뒤 안 봐. 시작은 뜨겁고 끝은 재로 남아. 네가 환승이별을 하는 이유가 여기 있어.');
      if (f.heavy.includes('수')) L.push('물이 많아. 감정을 안 보여주고 계산해. 그래서 주변에서 너를 “음흉하다”고 느껴. 틀린 말은 아니야. 들킬 때는 이미 네 안에서 정리 끝나 있거든.');
      if (f.heavy.includes('토')) L.push('흙이 많아. 집착을 사랑으로 착각하는 쪽이 너야. 확인 안 하면 불안해지는 게 너고, 그래서 폰을 보게 되는 것도 너야.');
      if (f.heavy.includes('금')) L.push('칼 같은 사주야. 한 번 마음 접으면 안 돌아봐. 이별도 칼같이 해. 그래서 쟤가 더 붙잡는 거야.');
      if (f.heavy.includes('목')) L.push('나무가 많아. 뻗어나가려는 기운이라 한 사람한테 오래 묶이는 걸 못 견뎌. 네가 사랑보다 성장을 먼저 두는 사주야.');
    } else {
      if (f.biHeavy) {
        L.push(`먼저 ${cute} ${N}부터. 넌 비겁이 과다해. 같은 기운끼리 부딪히는 사주야. ${O}가 잘되면 축하하면서 집에 가서 속으로 세는 게 너야. 질투를 인정하지 않는 게 더 무서운 거야.`);
      } else if (f.jaeda) {
        L.push(`먼저 ${cute} ${N}부터. 넌 재다야. 돈 냄새 맡는 재주는 있는데 그 돈 앞에서 사람이 바뀌어. ${O}랑 돈 얘기 나오면 네가 먼저 계산기 두드리게 돼.`);
      } else if (f.inHeavy) {
        L.push(`먼저 ${cute} ${N}부터. 넌 인성이 많아. 생각이 많고 말이 없어. 연락 끊기면 그게 잠수인지 바쁜 건지 ${O}는 평생 몰라.`);
      } else {
        L.push(`먼저 ${cute} ${N}부터. 넌 뒤에서 딴소리 안 해. 대신 참다가 한 번에 끊어. 그래서 ${O}는 네가 언제 화난 건지도 몰라.`);
      }
      if (f.dowa) L.push(`그리고 넌 도화가 깔렸어. 사람 끄는 힘은 있는데 그게 이성 쪽으로도 새. ${O}랑 사이에 이성 문제가 끼면 네가 손해 보는 쪽이야.`);
      if (f.yeokma) L.push('역마도 있어. 약속 잡아놓고 못 간다고 하는 쪽이 너야. 미안하다고는 하는데 다음에도 또 그래.');
      if (f.sikHeavy) L.push('식상이 넘쳐. 말이 앞서고 약속이 가벼워. “다음에 꼭” 하는 말, 절반은 네가 기억 안 해.');
      if (f.heavy.includes('수')) L.push('물이 많아. 속을 안 보여줘. 그래서 뒤에서 딴소리 나오는 게 너야. 나쁜 뜻이 아니라 쌓아두다가 새는 거야.');
      if (f.heavy.includes('화')) L.push('화가 넘쳐. 좋을 땐 확 들어오는데 화나면 말이 먼저 나가. 그 말이 쟤한테 오면 하루 종일 남아.');
      if (f.heavy.includes('토')) L.push('흙이 많아. 고집에 질투까지 붙었어. 겉으론 찐친인데 속으론 쟤를 견제하고 있는 게 너야.');
      if (f.heavy.includes('금')) L.push('칼 같은 사주야. 정리할 땐 정리해. 이 관계에서 손절하는 쪽은 너야.');
      if (f.heavy.includes('목')) L.push('나무가 많아. 네 얘기 하다가 결국 네 얘기로 끝나. 악의는 없는데 쟤는 서운해.');
    }

    if (!L.length) {
      L.push(mode === 'lover'
        ? `${cute} ${N}, 네 사주엔 큰 사고 칠 구멍은 없어. 근데 무던한 사람이 제일 무서운 거 알아? 참다가 한 번에 가는 거야.`
        : `${cute} ${N}, 네 사주엔 큰 구멍은 없어. 대신 무던한 사람이 제일 무서워. 참다가 한 번에 끊는 게 너야.`);
    }
    return L.slice(0, 3);
  }

  /* 2번(상대)을 1번에게 일러주는 카드 */
  function otherCard(P, f, mode, me) {
    const N = P.name, cute = CUTE(P), M = me.name;
    const isM = P.gender === 'm';
    const L = [];

    if (mode === 'lover') {
      if (isM && f.jaeda) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 재성(여자 기운)이 ${f.jaeCnt}개야. 넘치면 밖에서 눈이 돌아가. 나쁜 놈이라서가 아니라 사주가 그렇게 생겨서, 연락 텀 길어지면 그 사이에 딴생각 품어. “바빠서 못 봤어”가 세 번 나오면 바쁜 게 아니야.`);
      } else if (isM && f.mujae) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 재성이 없어. 바람이 아니라 그냥 사람이 귀찮은 거야. 그래서 연락이 끊기고, 끊긴 사이에 ${M}가 미쳐. 쟤한테는 잠수가 바람보다 나빠.`);
      } else if (!isM && f.gwansal) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 관살혼잡이야. 남자가 두 갈래로 꼬여. 쟤가 정리 안 하면 ${M}가 어장에 걸치는 쪽이 돼. “그냥 친한 오빠” 소리 하면서 새벽에 답장하는 애야.`);
      } else if (!isM && f.mugwan) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 관성이 없어. 남자를 필요로 안 하는 애라 마음이 빨리 식어. ${M}가 아무리 잘해도 쟤 안에서 정리되면 끝이야.`);
      } else if (f.dowa) {
        L.push(`이제 ${N} 사주 봐라. 쟤한테는 이성이 계속 붙어. 도화가 그렇거든. 문제는 쟤가 그걸 막는 게 아니라 즐긴다는 거야. 즐기는 순간 ${M}는 불안해져.`);
      } else {
        L.push(`이제 ${N} 사주 봐라. 쟤는 사주에 바람 끼가 크게 박힌 편은 아니야. 근데 ${f.yeokma ? '역마' : '화'} 때문에 밖에서 만나는 자리가 많아. 사고는 늘 그 자리에서 나.`);
      }
      if (f.yeokma) L.push(`쟤는 역마야. 한자리에 못 있어. 약속 잡아놓고 갑자기 못 간다고 하는 쪽이 쟤야. ${M}가 기다린 시간이 아까운 거지.`);
      if (f.heavy.includes('화')) L.push('쟤는 화가 과다해. 불 붙으면 앞뒤 안 봐. 시작은 뜨겁고 끝은 재로 남아. 환승이별은 대개 쟤 같은 사주에서 나와.');
      if (f.heavy.includes('수')) L.push('쟤는 물이 많아. 감정을 안 보여주고 계산해. 밤에 오는 연락이 다 진심은 아니야. 쟤는 들킬 때쯤엔 이미 마음 정리 끝나 있어.');
      if (f.heavy.includes('토')) L.push(`쟤는 흙이 많아. 집착을 사랑으로 착각해. ${M}를 붙잡는 게 아니라 눌러 앉히려고 해. 숨 쉬려고 하면 “너 변했어” 하는 쪽이 쟤야.`);
      if (f.heavy.includes('금')) L.push('쟤는 칼 같은 사주야. 한 번 마음 접으면 안 돌아봐. 이별도 칼같이 해. 그게 쟤의 냉정함이야.');
      if (f.heavy.includes('목')) L.push('쟤는 나무가 많아. 뻗어나가려는 기운이라 한 사람한테 오래 묶이는 걸 못 견뎌. 쟤는 사랑보다 자기 성장이 먼저야.');
    } else {
      if (f.biHeavy) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 비겁이 과다해. 겉으론 찐친인데 속으론 질투하는 애야. ${M}가 잘되면 축하하면서 집에 가서 기분 나빠해. 그 표정을 한 번 봤다면 이미 늦은 거야.`);
      } else if (f.jaeda) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 재다야. 돈 앞에서 사람이 바뀌어. ${M}랑 돈 얘기 나오면 쟤가 먼저 계산기 두드려.`);
      } else if (f.inHeavy) {
        L.push(`이제 ${N} 사주 봐라. 쟤는 인성이 많아. 말이 없어서 ${M}가 뭘 잘못했는지도 모른 채 연락이 끊겨. 쟤는 잠수로 손절하는 애야.`);
      } else {
        L.push(`이제 ${N} 사주 봐라. 쟤는 뒤에서 딴소리 안 해. 대신 참다가 한 번에 끊어. 그게 ${M}한테는 더 무서운 거야.`);
      }
      if (f.dowa) L.push(`쟤한테는 늘 이성이 붙어. 그래서 둘 사이에 이성 문제가 끼면 ${M}가 손해 보는 쪽이야.`);
      if (f.yeokma) L.push('쟤는 역마야. 약속 잡아놓고 못 간다고 해. 미안하다고는 하는데 다음에도 또 그래.');
      if (f.sikHeavy) L.push('쟤는 식상이 넘쳐. 말이 앞서고 약속이 가벼워. “다음에 꼭” 하는 말, 절반은 기억 안 해.');
      if (f.heavy.includes('수')) L.push('쟤는 물이 많아. 속을 안 보여줘. 그래서 뒤에서 딴소리 나오는 게 쟤야. 쌓아두다가 한 번에 새는 타입이야.');
      if (f.heavy.includes('화')) L.push('쟤는 화가 넘쳐. 좋을 땐 확 들어오는데 화나면 말이 먼저 나가. 그 말이 한 번 나오면 오래 남아.');
      if (f.heavy.includes('토')) L.push('쟤는 흙이 많아. 고집에 질투까지 붙었어. 겉으론 웃으면서 속으론 너를 견제해.');
      if (f.heavy.includes('금')) L.push('쟤는 칼 같은 사주야. 정리할 땐 정리해. 이 관계에서 손절하는 쪽은 쟤야.');
      if (f.heavy.includes('목')) L.push('쟤는 나무가 많아. 네 얘기 하다가 결국 자기 얘기로 끝나. 악의는 없는데 서운해지는 건 너야.');
    }

    if (!L.length) {
      L.push(mode === 'lover'
        ? `${N}는 사주에 큰 사고 칠 구멍은 없어. 근데 무던한 애가 제일 무서운 거 알아? 참다가 한 번에 가.`
        : `${N}는 사주에 큰 구멍은 없어. 대신 무던한 애가 제일 무서워. 참다가 한 번에 끊어.`);
    }
    return L.slice(0, 3);
  }

  /* 성욕 · 스킨십 (1번에게 / 2번을 일러주기) */
  function bedMe(P, f) {
    if (f.heavy.includes('화')) return '네 몸 기질은 뜨겁고 빠른 쪽이야. 시작도 끝도 빨라서, 상대가 아직인데 혼자 끝나 있으면 쟤는 서운해할 거야.';
    if (f.heavy.includes('수')) return '네 몸 기질은 느리고 깊은 쪽이야. 말보다 스킨십으로 확인하지. 그래서 쟤가 “네 속을 모르겠다”고 하는 거야.';
    if (f.heavy.includes('금')) return '넌 절제가 심해. 좋아도 티를 안 내. 그래서 쟤는 네가 싫은 줄 알아. 문 열면 다른데, 열기까지가 오래 걸리는 타입이야.';
    if (f.heavy.includes('토')) return '넌 느린 대신 지구력이 있어. 한 번 열리면 오래 가. 문제는 그게 습관이 되면 설렘이 사라진다는 거야.';
    if (f.heavy.includes('목')) return '넌 새로움에 약해. 같은 방식이 반복되면 확 식어. 그래서 갑자기 차갑게 굴어.';
    return '넌 평균인데 쟤 기분에 따라 확 달라져. 그래서 “어제랑 왜 달라” 소리 듣는 거야.';
  }
  function bedOther(P, f) {
    const N = P.name;
    if (f.heavy.includes('화')) return `쟤는 욕이 센 편이야. 뜨겁고 빠른데 끝도 빨라. ${N}가 아직인데 혼자 끝나 있으면 서운해할 거야.`;
    if (f.heavy.includes('수')) return `쟤는 겉으론 조용한데 속은 깊어. 말보다 스킨십으로 확인하는 타입이라, 주변에서 “음흉하다”는 소리를 들어. 틀린 말은 아니야.`;
    if (f.heavy.includes('금')) return `쟤는 절제가 심해. 좋아도 티를 안 내니까 너는 자기가 싫은 줄 알아. 문 열면 다른데, 열기까지가 오래 걸려.`;
    if (f.heavy.includes('토')) return `쟤는 느린 대신 지구력이 있어. 한 번 열리면 오래 가. 대신 그게 습관이 되면 설렘이 사라져.`;
    if (f.heavy.includes('목')) return `쟤는 새로움에 약해. 같은 방식이 반복되면 확 식어. 그래서 갑자기 차갑게 굴어.`;
    return `쟤는 평균인데 네 기분에 따라 확 달라져. 그래서 “어제랑 왜 달라” 소리를 듣는 거야.`;
  }

  /* 좋은 말 (1번에게 / 2번을 일러주기) */
  function warmMe(P, f, mode, other) {
    const g = goodCore(P, f, 0);
    const O = other.name;
    if (mode === 'lover') {
      return `근데 네 장점도 말해야지. ${CUTE(P)} ${P.name}의 진짜 무기는 ${g.core}${josa(g.core, '이야', '야')}. ${g.sub} ${O}가 괜히 네 곁에 붙어 있는 게 아니야. 문제는 그 힘을 확인받는 데만 쓴다는 거지.`;
    }
    return `좋은 말도 해야지. ${P.name}의 진짜 무기는 ${g.core}${josa(g.core, '이야', '야')}. ${g.sub} ${O}가 널 못 끊는 이유가 바로 그거야. 나쁜 사람이면 끊었지.`;
  }
  function warmOther(P, f, mode, me) {
    const g = goodCore(P, f, 1);
    const M = me.name;
    if (mode === 'lover') {
      return `근데 ${P.name} 좋은 점도 짚어줄게. 쟤는 ${g.core}${josa(g.core, '가', '가')} 있어. ${g.sub} 그래서 네가 괜히 못 놓는 거야.`;
    }
    return `그래도 ${P.name} 좋은 점은 있어. 쟤는 ${g.core}${josa(g.core, '가', '가')} 있어. ${g.sub} 그래서 ${M}가 이 관계를 못 끊는 거야.`;
  }

  /* ---------------- 궁합 결과 만들기 ---------------- */
  function buildCompat({ A, B, mode }) {
    const an = analyzeCompat(A, B);
    const fA = personFlags(A), fB = personFlags(B);
    const rA = riskFor(A, fA), rB = riskFor(B, fB);
    const rng = rngFrom(`${A.birth}|${A.time}|${B.birth}|${B.time}|${mode}|${an.score}`);
    const m = mode === 'lover' ? 'l' : 'f';
    const cuteA = CUTE(A), cuteB = CUTE(B);

    const ctx = {
      A: A.name, B: B.name,
      ga: an.ga, gb: an.gb, za: an.za, zb: an.zb,
      aEl: STEM_EL[an.ga], bEl: STEM_EL[an.gb],
      groupName: an.trioGroup
    };

    const nick = pick(rng, NICKS[mode][an.band]);
    const bandLabel = BAND_LABEL[mode][an.band];

    const zhiKey = an.zhis[0].key;
    const hasChung = an.zhis.some(z => z.key === 'chung');
    const hasHyeong = an.zhis.some(z => z.key === 'hyeong');
    const hasHae = an.zhis.some(z => z.key === 'hae');
    const hasHap = an.zhis.some(z => z.key === 'yukhap' || z.key === 'samhap') || an.gan.key === 'hap';

    const ch1 = [
      `${cuteA} ${A.name}. 오늘 주인공은 너야. ${B.name}는 옆에서 듣기만 해. 동자가 둘 다 봤어. <em>${an.score}점</em>, 이름 붙이면 딱 <em>${nick}</em>.`,
      fillTpl(GAN_COPY[an.gan.key][m], ctx),
      fillTpl(ZHI_COPY[zhiKey][m], ctx),
      fillTpl(BAND_LINE[mode][an.band], ctx)
    ];

    const dx = [
      { role: 'me', person: A, flags: fA, lines: meCard(A, fA, mode, B), bed: mode === 'lover' ? bedMe(A, fA) : '', warm: warmMe(A, fA, mode, B) },
      { role: 'other', person: B, flags: fB, lines: otherCard(B, fB, mode, A), bed: mode === 'lover' ? bedOther(B, fB) : '', warm: warmOther(B, fB, mode, A) }
    ];

    let ch3, ch4, ch5, t3, t4, t5;
    if (mode === 'friend') {
      t3 = '같이 일하면 어떨까';
      t4 = '돈 · 비밀, 믿어도 돼?';
      t5 = '손절 주의 포인트';

      const work = [];
      if (hasChung || hasHyeong || an.moneyTrust < 52) {
        work.push(`결론부터. 너랑 ${B.name}가 동업하면 <em>100% 손절 각</em>이야. 일은 되는데 돈 계산에서 반드시 틀어져. 한 명은 “이 정도 했으면 됐지” 하고, 다른 한 명은 영수증까지 들고 와.`);
      } else if (an.gan.key === 'give' || an.gan.key === 'take') {
        const maker = an.gan.key === 'give' ? A.name : B.name;
        const taker = an.gan.key === 'give' ? B.name : A.name;
        work.push(`같이 일하면 ${maker}가 다 하고 ${taker}가 이름 가져가. ${taker}는 억울할 것도 없어. ${maker}가 알아서 하니까. 문제는 ${maker}가 언젠가 계산하기 시작한다는 거야. 그날이 동업의 끝이야.`);
      } else if (an.gan.key === 'same') {
        work.push('너랑 쟤 둘 다 앞에 나서려고 해서 회의가 안 끝나. 시작 전에 “이번엔 누가 결정”만 정해. 안 정하면 일은 반만 되고 사이는 다 망가져.');
      } else {
        work.push(`같이 일하면 ${A.name}가 밀어붙이고 ${B.name}가 받아주는 구조야. 네가 아이디어, 쟤가 마무리면 딱이야. 근데 네가 마무리까지 떠안으면 둘 다 터져.`);
      }
      work.push(`그리고 솔직히, 너랑 쟤는 웃음 코드가 비슷해서 같이 있으면 시간이 빨라. 그건 돈으로 못 사는 거야. 그 웃음만 지키면 이 관계는 오래 가.`);
      work.push('규칙은 딱 셋. 역할 나누기, 돈 반반, 기록 남기기. 이 셋 중 하나라도 안 지키면 동업은 안 하는 게 맞아.');
      work.push('동자 결론. 둘이 같이 벌이는 일은 “작게, 짧게, 문서로” 해. 크게 벌이면 사이가 먼저 죽어.');

      const money = [];
      if (hasChung || an.moneyTrust < 52) {
        money.push(`돈 얘기 나오면 사이 흔들려. 쟤랑 사업하지 마. 빌려주면 못 받을 사이야. ${B.name}는 갚을 생각은 있는데 순서가 늘 뒤야. 그게 더 미치게 해.`);
      } else if (hasHae) {
        money.push(`돈은 각자. 특히 ${B.name}는 말 안 한 금액을 기억하고 있어. 나중에 “너 그때”로 나와. 그때 네가 얼마나 당황하는지 봐.`);
      } else if (hasHap) {
        money.push('돈은 오히려 잘 맞아. 한 명이 벌고 한 명이 관리하면 되는데, 관리하는 쪽을 먼저 정해야 해. 안 정하면 둘 다 손해 보고 서로 원망해.');
      } else {
        money.push('돈은 작게, 자주. 큰돈 한 번에 엮이면 사이가 돈이 돼. 그때부터는 친구가 아니야. 채권자랑 채무자야.');
      }
      if (an.secretTrust >= 65) {
        money.push(`비밀은 쟤가 지켜. 근데 지킨 채로 너를 평가해. 그러니까 아무 말이나 하지 마.`);
      } else {
        money.push(`비밀은 쟤한테 말하지 마. 술 한 잔에 다 나와. 나쁜 애라서가 아니라 입이 가벼운 사주야. 그리고 그 비밀은 반드시 너한테 돌아와.`);
      }
      money.push(`맨날 쟤가 이용만 하고 급할 땐 잠수 탈 상이야. 평소엔 잘해. 그런데 네가 진짜 급할 때 연락 안 받는 게 ${B.name}야. 그때 너는 이 관계를 다시 계산하게 돼.`);
      money.push(`결론. 비밀 신뢰도 <em>${an.secretTrust}%</em>, 돈 신뢰도 <em>${an.moneyTrust}%</em>. 비밀은 반만, 돈은 문서 없이는 0이야.`);

      const cut = [];
      const triggers = [];
      if (hasChung) triggers.push('약속 시간. 둘 다 이거에 예민해. 한 번은 웃고 두 번은 선 넘어.');
      if (hasHyeong) triggers.push(`뒷담. 쟤가 남한테 하는 말이 너한테도 돌아와. 그리고 그 말은 대개 사실이야.`);
      if (hasHae) triggers.push('공동 지인, 아니면 이성 문제. 여기서 한 번 깨지면 복구가 안 돼.');
      if (an.gan.key === 'press' || an.gan.key === 'pressed') triggers.push('돈 빌려주기. 한 번 빌려주면 관계가 바뀌어. 친구에서 채권자가 돼.');
      if (hasHap) triggers.push('의존. 둘이 너무 붙으면 네가 다른 친구를 다 잃어. 그때 서운함이 시작돼.');
      if (!triggers.length) triggers.push(`서로의 연애. 쟤가 애인 얘기를 안 하는 순간부터 어긋나.`);
      cut.push(`손절 트리거는 이거야. ${triggers.slice(0, 2).join(' ')}`);
      cut.push(`진짜 경고는 따로 있어. 쟤는 지금 너한테 잘해. 근데 네가 쟤보다 잘되면 그 순간 표정이 바뀌어. 그 표정을 봤다면 이미 늦은 거야.`);
      cut.push(an.score >= 72
        ? '그래도 이 궁합이면 손절까지 갈 일은 잘 없어. 싸워도 다시 붙어. 대신 “미안”을 아끼지 마. 그거 하나로 10년 더 가.'
        : '지금 그 서운한 거, 그때그때 말해. 쌓아두면 어느 날 연락 끊고 끝나. 그게 제일 흔한 결말이야.');
      cut.push('동자 결론. 손절은 안 해도 돼. 대신 선 하나는 그어. 그 선을 넘는 순간이 오면 미련 없이 정리해. 그게 너를 지키는 거야.');

      ch3 = work; ch4 = money; ch5 = cut;
    } else {
      t3 = '첫인상과 끌림 포인트';
      t4 = '싸우는 패턴 · 바람기 주의보';
      t5 = '오래 가는 비결';

      const first = [];
      if (an.gan.key === 'hap') {
        first.push(`너, ${B.name} 처음 봤을 때 이유 없이 눈이 갔지? 쟤도 부인 못 해. 그게 천간합의 힘이야. 설명이 안 되는 끌림은 대개 이거 때문이야.`);
      } else if (an.gan.key === 'give' || an.gan.key === 'take') {
        const first1 = an.gan.key === 'give' ? A.name : B.name;
        const second = an.gan.key === 'give' ? B.name : A.name;
        first.push(`먼저 다가간 쪽은 ${first1}야. ${second}는 그때 그 마음보다 지금 편한 게 커졌어. 그래서 ${first1}가 서운해. 이 구조는 사랑이 식어서가 아니라 당연해져서 흔들려.`);
      } else if (an.gan.key === 'same') {
        first.push('너랑 쟤는 닮은 사람끼리 끌린 케이스야. 처음엔 “이 사람은 나를 이해해”였는데, 지금은 “왜 나랑 똑같이 굴어”야. 끌림과 짜증의 재료가 같아.');
      } else {
        first.push('첫인상은 별로였을 확률이 높아. 근데 자꾸 신경 쓰였지? 상극의 끌림은 그렇게 시작해. 싫은데 눈이 가는 게 제일 오래 가.');
      }
      if (fA.dowa) {
        first.push(`그리고 너한테 도화가 있어서, 쟤가 처음에 네한테 꽂힌 거야. 그게 매력인 건 맞아. 근데 그 매력은 쟤한테만 작동하는 게 아니야. 네 주변엔 늘 누가 있어. 그게 쟤의 첫 번째 불안이야.`);
      } else if (fB.dowa) {
        first.push(`쟤한테 도화가 있어서 첫 만남부터 눈에 띄었을 거야. 그게 매력인 건 맞아. 근데 그 매력은 너한테만 작동하는 게 아니야. 쟤 주변엔 늘 누가 있어. 그게 네 첫 번째 불안이고.`);
      } else if (zhiKey === 'yukhap') {
        first.push('첫 스킨십, 첫 눈맞춤에서 “이 사람이다” 느꼈을 거야. 몸이 먼저 반응하는 사이는 말로 설명이 안 돼. 이건 무기야. 근데 그걸로 다 해결하려고 하면 안 돼.');
      } else if (zhiKey === 'chung') {
        first.push('첫 만남부터 뭔가 어긋났지. 시간, 장소, 말투. 근데 그 어긋남이 자극이었어. 그래서 계속 신경 쓰였고.');
      }
      first.push('설렘은 보통 6개월에서 1년이면 식어. 그때 뭐가 남는지가 진짜야. 지금은 그 시기를 준비해.');

      const fight = [];
      if (zhiKey === 'chung') fight.push('너랑 쟤가 싸우면 결론 없이 시간만 가. 둘 다 이기려고 해서 마지막엔 늘 “그래서 네가 뭘 잘못했는데”로 끝나. 싸움을 이기려 하지 말고 30분 쉬어.');
      else if (zhiKey === 'hyeong') fight.push('싸우면 말로 찌르고 다음 날 아무 일 없던 척. 이게 제일 오래 상처 남겨. 사과는 “미안” 한마디면 돼. 변명 붙이면 사과가 아니야.');
      else if (zhiKey === 'hae') fight.push('싸운 척 안 하고 쌓아뒀다가 한 번에 터뜨려. 그때 나오는 말은 되돌릴 수 없어. 화나면 그날 말해.');
      else if (zhiKey === 'yukhap') fight.push('싸워도 금방 붙어. 근데 그게 해결이 아니라 덮는 거야. 덮은 게 세 번 쌓이면 한 번에 온다.');
      else if (zhiKey === 'same') fight.push('둘 다 삐지면 먼저 연락을 안 해. 그래서 늘 누가 먼저 지는지 싸워. “24시간 안에 먼저 연락하는 쪽이 이기는 거”로 정해.');
      else fight.push('싸우면 각자 방에 들어가. 화해를 안 해. 그게 습관이 되면 조용히 끝나. 조용한 이별이 제일 무서운 거야.');

      fight.push(`바람 위험도는 너 <em>${rA.cheat}%</em>, ${B.name} <em>${rB.cheat}%</em>. ${rA.cheat >= rB.cheat ? '높은 쪽이 너야. 네가 먼저 선을 그어' : `높은 쪽이 ${B.name}야. 쟤 폰을 뒤지면 네가 더 아플 거야`}. 밤 연락, 술자리, 이성 친구 — 이 셋은 서로 공개해. 감시가 아니라 신뢰의 값이야.`);

      const clingCand = rA.cling >= rB.cling ? [A, cf(A)] : [B, fB];
      function cf(x) { return x === A ? fA : fB; }
      const [CP, cf2, cr] = clingCand;
      if (cf2.heavy.includes('토') || hasHyeong) {
        fight.push(`집착은 ${CP === A ? '너' : '쟤'} 쪽이 심해. 확인 안 하면 불안해서 못 견뎌. 폰 몰래 보다가 깨질 조합이야. 한 번 보면 끝이야.`);
      } else if (cf2.heavy.includes('수')) {
        fight.push(`${CP === A ? '너는' : '쟤는'} 티 안 내고 혼자 상상해. 답장이 늦으면 시나리오를 써. 그걸로 혼자 화내고 혼자 정리해.`);
      } else {
        fight.push(`${CP === A ? '너는' : '쟤는'} 집착이 아니라 서운함으로 삐져. 말 안 하면 상대는 왜 그러는지 평생 몰라.`);
      }
      fight.push(`집착 위험도 ${CP === A ? '너' : B.name} <em>${cr.cling}%</em>. 70을 넘으면 “어디야” 대신 “보고 싶어”라고 해. 같은 뜻인데 결과가 완전히 달라.`);
      fight.push(bedPair(A, fA, B, fB, an));

      const keep = [];
      const lackA = A.saju.lacking.length ? A.saju.lacking.join('·') : A.saju.weakest;
      const lackB = B.saju.lacking.length ? B.saju.lacking.join('·') : B.saju.weakest;
      keep.push(`너는 ${J(lackA, '이', '가')} 모자라고, 쟤는 ${J(lackB, '이', '가')} 모자라. 서로 그걸 채워주는 게 이 관계의 무기야. 같이 있으면 이상하게 안정되는 날이 있잖아. 그게 이거야.`);
      if (an.comp >= 60) keep.push(`오행 보완도 ${an.comp}%. 서로 없는 걸 갖고 있어. 오래 같이 있으면 둘 다 조금씩 나아져. 이런 궁합은 흔하지 않아.`);
      else keep.push(`오행 겹침이 ${an.overlap}%야. 비슷한 것끼리 모인 사이. 편하지만 같이 망하는 길도 빨라.`);
      if (rA.cheat >= 45 || rB.cheat >= 45) {
        keep.push(`근데 솔직히 말할게. 이 조합은 놔두면 ${rA.cheat >= rB.cheat ? '너' : B.name} 쪽에서 한 번 사고 나. 사랑이 식어서가 아니라 심심해서야. 그래서 둘이 규칙을 정해야 해.`);
      } else {
        keep.push('이 조합은 사고 칠 구멍이 없어. 그래서 더 위험한 게 무관심이야. 싸우지도 않으면서 조용히 남이 되는 거.');
      }
      keep.push(an.score >= 72
        ? '비결은 하나야. “고마워”를 아끼지 마. 이 궁합은 사랑이 아니라 습관으로 무너져.'
        : '비결은 규칙이야. 싸울 때 나가는 말 한 개, 연락 텀 하루. 딱 두 개만 정해. 사랑은 그 위에서 자라.');
      keep.push(an.score < 58
        ? '한 가지 더. 3개월만 서로 안 보고 지내 봐. 그때 후회하면 진짜고, 편하면 습관이야.'
        : '마지막으로. 쟤를 네 편으로 만들고 싶으면 약점을 보여줘. 이 궁합은 완벽한 척하는 순간부터 어긋나.');

      ch3 = first; ch4 = fight; ch5 = keep;
    }

    const kw = [];
    kw.push(an.gan.label);
    an.zhis.forEach(z => { if (z.key !== 'none') kw.push(z.label); });
    kw.push(an.comp >= 60 ? '오행 보완' : '오행 중복');
    kw.push(bandLabel.replace(' 상', ''));

    return {
      mode, A, B, an, nick, bandLabel, score: an.score,
      fA, fB, rA, rB, dx,
      ch1, ch3, ch4, ch5, t3, t4, t5,
      keywords: kw.slice(0, 4)
    };
  }

