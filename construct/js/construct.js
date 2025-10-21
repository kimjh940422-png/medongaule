document.addEventListener("scroll", () => {
  const box = document.querySelector(".reveal");
  const rect = box.getBoundingClientRect();
  const windowH = window.innerHeight;

  // 화면에 얼마나 들어왔는지 0~1 계산
  const progress = 1 - Math.min(Math.max(rect.top / windowH, 0), 1);

  // 40% → 0% 사이로 값 계산
  const side = 40 - (40 * progress);
  box.style.clipPath = `inset(0 ${side}% 0 ${side}%)`;
});

/* 디오니소스 .fixed02 텍스트 페이드 효과 */
const moveSections = document.querySelectorAll('.img02, .img03');

const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const el = entry.target;

    // 스크롤 진입 정도(0~1)
    const ratio = Math.min(1, Math.max(0, entry.intersectionRatio));
    // ratio 0일 때 translateY(10%) → ratio 1일 때 translateY(0)
    el.style.transform = `translateY(${10 * (1 - ratio)}%)`;

    if (ratio > 0.9) {        // 90% 이상 보이면 오버레이·텍스트 활성화
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}, { threshold: Array.from({length:11},(_,i)=>i/10) });

moveSections.forEach(el => io.observe(el));