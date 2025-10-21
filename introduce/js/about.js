// ====== 설정값 ======
  const LIFT_VH = 50;      // 각 문장이 위로 이동하는 거리
  const FADE_LATE = 0.40;  // 문장이 위로 더 많이 올라갔을 때부터 서서히 사라짐(불투명도 시작 시점)

  // 마지막 세그먼트(배경 전환 + 연출) 내부 타임라인 (0~1)
  const BG_END      = 0.45; // 0~BG_END: bg1→bg2 크로스페이드
  const VEIL_IN     = 0.50; // VEIL_IN~VEIL_PEAK: 어둡게 상승
  const VEIL_PEAK   = 0.70; // 피크(가장 어두움)
  const TEXT_IN_S   = 0.70; // TEXT_IN_S~TEXT_IN_E: 최종 텍스트 페이드 인 & 올라오기
  const TEXT_IN_E   = 0.92; // 텍스트가 완전히 나타나는 지점
  const VEIL_OUT    = 0.50; // VEIL_OUT~1.0: 어둡게를 서서히 해제(투명)

  const hero = document.getElementById('wrap');
  function setHeroHeight(){ hero.style.height = `${TOTAL_SEG*100}vh`; }
  const bg1  = document.getElementById('bg1');
  const bg2  = document.getElementById('bg2');
  const veil = document.getElementById('veil');
  const finalText = document.getElementById('finalText');
  const msgs = Array.from(document.querySelectorAll('.msg'));

  const N = msgs.length;          // 문장 개수
  let TOTAL_SEG = N + 1;        // 문장 전환 N-1 + 마지막 연출 1
  // 모바일 버전과 데스크탑 버전의 높이를 다르게 설정하는 함수
function setHeroHeight() {
  // 모바일 화면 사이즈를 체크 (540px 이하)
  const isMobile = window.innerWidth <= 540;

  // 모바일에서는 50vh, 데스크탑에서는 100vh
  if (isMobile) {
    hero.style.height = `${TOTAL_SEG * 10}vh`;  // 모바일에서 높이를 줄임
  } else {
    hero.style.height = `${TOTAL_SEG * 100}vh`; // 데스크탑에서는 원래 높이
  }
}

  const clamp01 = v => Math.max(0, Math.min(1, v));
  const lerp = (a,b,t)=> a + (b-a)*t;
  const invLerp = (a,b,v)=> clamp01((v-a) / (b-a));
  const easeInOut = t => (t<.5) ? 2*t*t : 1 - Math.pow(-2*t+2,2)/2;

  function onScroll(){
    const winH = innerHeight;
    const totalScrollable = hero.offsetHeight - winH;
    const p = clamp01((scrollY - hero.offsetTop) / totalScrollable);  // 전체 진행 0~1
    const segLen = 1 / TOTAL_SEG;
    let segIndex = Math.floor(p / segLen);
    if (segIndex >= TOTAL_SEG) segIndex = TOTAL_SEG - 1;
    const local = clamp01((p - segIndex*segLen) / segLen);            // 세그먼트 내 0~1

    // 초기 모든 문장 리셋
    msgs.forEach(el => { el.style.opacity = 0; el.style.transform = 'translateY(0)'; });

    // 문장 전환 (0 ~ N-2 세그먼트)
    if (segIndex <= N-2) {
      const cur = segIndex, next = segIndex + 1;

      // 현재 문장: 중앙 -> 위로 이동, FADE_LATE 이후부터 서서히 사라짐
      const fade = (local < FADE_LATE) ? 1 : 1 - invLerp(FADE_LATE, 1, local);
      msgs[cur].style.transform = `translateY(${-LIFT_VH*local}vh)`;
      msgs[cur].style.opacity   = String(fade);

      // 다음 문장: 아래 -> 중앙
      msgs[next].style.transform = `translateY(${LIFT_VH*(1-local)}vh)`;
      msgs[next].style.opacity   = String(local);

      // 배경/베일/최종문장 상태 초기화
      bg1.style.opacity = '1'; bg2.style.opacity = '0';
      veil.style.opacity = '0';
      finalText.style.opacity = '0';
      finalText.style.transform = 'translateY(18vh)';
    }
    // 마지막 문장 세그먼트(문장 위로 + 마지막 연출 진입 준비)
    else if (segIndex === N-1) {
      // 마지막 문장 위로 & 페이드아웃(늦게)
      const fade = 1 - local; // 마지막 문장은 끝까지 함께 사라져도 자연스러움
      msgs[N-1].style.transform = `translateY(${-LIFT_VH*local}vh)`;
      msgs[N-1].style.opacity   = String(fade);

      // ===== 마지막 연출 타임라인 =====
      // 1) 배경 크로스페이드
      const bgT = clamp01(local / BG_END);
      const bgEase = easeInOut(bgT);
      bg1.style.opacity = String(1 - bgEase);
      bg2.style.opacity = String(bgEase);

      // 2) 베일(어둡게) - 올라갔다가 내려오기
      let veilAlpha = 0;
      if (local >= VEIL_IN && local <= VEIL_PEAK) {
        const t = invLerp(VEIL_IN, VEIL_PEAK, local);
        veilAlpha = lerp(0.15, 0, easeInOut(t)); 
      } else if (local > VEIL_PEAK && local <= VEIL_OUT) {
        const t = invLerp(VEIL_PEAK, VEIL_OUT, local);
        veilAlpha = lerp(0.6, 0.15, easeInOut(t)); 
      } else if (local > VEIL_OUT) {
        const t = invLerp(VEIL_OUT, 1.0, local);
        veilAlpha = lerp(0, 0.3, easeInOut(t)); // 점점 어둡게
      }
      veil.style.opacity = String(veilAlpha);

      // 3) 최종 중앙 텍스트: TEXT_IN_S~TEXT_IN_E에서 페이드인 + 살짝 위로
      if (local >= TEXT_IN_S) {
        const t = invLerp(TEXT_IN_S, TEXT_IN_E, local); // 0~1
        const e = easeInOut(t);
        finalText.style.opacity   = String(e);
        finalText.style.transform = `translateY(${lerp(18, 0, e)}vh)`;
      } else {
        finalText.style.opacity   = '0';
        finalText.style.transform = 'translateY(18vh)';
      }
    }
  }

  onScroll();
  addEventListener('scroll', onScroll, { passive:true });

  AOS.init();