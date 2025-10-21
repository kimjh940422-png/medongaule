// 1) Swiper(이미지 슬라이드) 만들기
const scenerySwiper = new Swiper(".scenerySwiper", {
  loop: true,                 // 끝까지 가면 처음으로 돌아옴
  navigation: {               // 다음/이전 버튼
    nextEl: ".swiper-buttonNext",
    prevEl: ".swiper-buttonPrev",
  },
});

// 2) 썸네일(li) 각각에 클릭 이벤트 달기
document.querySelectorAll(".content li").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();

    // 클릭한 썸네일의 data-target 값(=사진 번호)
    const target = item.dataset.target;

    // 3) 진짜 슬라이드들 중에서 같은 data-group 찾기
    const realSlides = document.querySelectorAll(
      ".scenerySwiper .swiper-slide:not(.swiper-slide-duplicate)"
    );
    const index = [...realSlides].findIndex(
      slide => slide.dataset.group === target
    );

    // 4) 모달 열고 그 사진으로 이동
    document.querySelector(".scenerySwiper").classList.add("active");
    scenerySwiper.slideToLoop(index); // 해당 사진부터 보여줌
    scenerySwiper.update();           // 크기·위치 다시 계산
  });
});

// 5) 닫기 버튼 누르면 모달 숨기기
document.querySelector(".closeBtn").addEventListener("click", e => {
  e.preventDefault();
  document.querySelector(".scenerySwiper").classList.remove("active");
});