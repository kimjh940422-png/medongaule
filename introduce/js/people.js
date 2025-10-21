// 함께한 사람들 이미지 슬라이더
var swiper = new Swiper(".peopleSwiper", {
  effect: "fade",
  autoplay: {
    delay: 5000,
    disableOnInteraction: true,
  },
});

/* tab */
document.addEventListener("DOMContentLoaded", function () {
  const tabBtns = document.querySelectorAll(".tabMenu .tab-btn");
  const playItems = document.querySelectorAll(".tabList .allItem");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.dataset.target;

      // 탭버튼 활성화
      tabBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // 리스트 필터링
      playItems.forEach((item) => {
        if (target === "all" || item.dataset.group === target) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});


AOS.init();