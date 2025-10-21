/* 오늘 날짜 가져오기 */
const today = new Date();
const year = today.getFullYear();
const month = today.getMonth() + 1;
const day = today.getDate();
const days = ['일', '월', '화', '수', '목', '금', '토'];
const dayOfWeek = days[today.getDay()];
document.getElementById('today').textContent = `${year}. ${month.toString().padStart(2,'0')}. ${day.toString().padStart(2,'0')} ${dayOfWeek}요일`;

/* building img hover */
const spans = document.querySelectorAll('.buildingLeft .blackText span');
const slides = document.querySelectorAll('.buildingright figure .slide');

spans.forEach(span => {
  span.addEventListener('mouseenter', () => {
    const targetText = span.textContent.trim();

    // 이미지 활성화
    slides.forEach(slide => {
      if (slide.querySelector('img').alt === targetText) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // 글자 활성화
    spans.forEach(s => s.classList.remove('active'));
    span.classList.add('active');
  });

  // mouseleave에서는 아무 동작도 하지 않음
});

/* view영역 스와이퍼 */
let swiper = new Swiper(".viewSwiper", {
    effect: "fade",
    loop: true,
    centeredSlides: true, // 활성 슬라이드 중앙 배치
    autoplay: {
        delay: 3000,
        disableOnInteraction: false, // 사용자가 스와이프해도 계속 자동 재생
    },
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true, // 활성화 확대 , 비활성화 축소
        clickable: true, // pagination을 클릭하여 스와이프 이동
    },
    initialSlide: 4  // 시작 슬라이드 인덱스
});