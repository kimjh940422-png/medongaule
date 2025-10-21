// 이미지 슬라이더
var swiper = new Swiper(".gardenSwiper", {
  effect: "fade",
  autoplay: {
    delay: 5000,
    disableOnInteraction: true,
  },
});

/* tab */
document.addEventListener("DOMContentLoaded", () => {
  const tabBtns  = document.querySelectorAll(".gardenTab .tabMenu .tab-btn");
  const tabItems = document.querySelectorAll(".gardenTab .tabList > li");

  // 초기 첫 탭 활성화
  if (tabBtns.length && tabItems.length) {
    tabBtns[0].classList.add("active");
    tabItems[0].classList.add("active");
  }

  tabBtns.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const target = btn.dataset.target;   // 버튼의 data-target 읽기

      // 1) 버튼 active 처리
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // 2) 콘텐츠 active 처리
      tabItems.forEach(item => {
        const group = item.dataset.group;  // 콘텐츠의 data-group 읽기
        item.classList.toggle("active", group === target);
      });
    });
  });
});

/* 탭 이미지 슬라이더*/
var swiper = new Swiper(".tabSwiper", {
  loop: true,
  slidesPerView: 1.5,
  spaceBetween: 45,
  centeredSlides: true, // 활성 슬라이드 중앙 배치
  initialSlide: 1, // 시작 슬라이드 인덱스
  navigation: {
    nextEl: ".swiper-buttonNext",
    prevEl: ".swiper-buttonPrev",
  },
});
