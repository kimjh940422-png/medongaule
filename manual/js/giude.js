const menuItems = document.querySelectorAll(".fixedLeft li");
  const sections = document.querySelectorAll(".scrollBox > div");
  const offset = 80; // 상단 여백

  // 스크롤 이벤트로 active 토글
  window.addEventListener("scroll", () => {
    let scrollPosition = window.scrollY || window.pageYOffset;

    sections.forEach((section, index) => {
      const sectionTop = section.offsetTop - offset; // 상단 여백 보정
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        menuItems.forEach(li => li.classList.remove("active"));
        menuItems[index].classList.add("active");
      }
    });
  });

  // 클릭 시 부드럽게 이동 (상단 여백 100px)
  menuItems.forEach((li, index) => {
    li.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionTop = sections[index].offsetTop - offset;
      window.scrollTo({ top: sectionTop, behavior: "smooth" });
    });
  });