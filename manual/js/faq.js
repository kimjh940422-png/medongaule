document.addEventListener("DOMContentLoaded", () => {
  const tabLinks = document.querySelectorAll(".tabMenu a");
  const faqItems = document.querySelectorAll(".faqList .faqArea");
  const faqTitles = document.querySelectorAll(".faqTitle");

  /* --- 탭 필터링 --- */
  tabLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      tabLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      const target = link.dataset.target;
      faqItems.forEach((item) => {
        const group = item.querySelector("h3").dataset.group;
        if (target === "all" || group === target) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  /* --- FAQ 아코디언 --- */
  faqTitles.forEach((title) => {
    title.addEventListener("click", (e) => {
      e.preventDefault();

      // 1) 클릭한 패널
      const currentPanel = title.nextElementSibling;

      // 2) 모든 패널 닫기
      document.querySelectorAll(".faqArea .panel").forEach((panel) => {
        if (panel !== currentPanel) {
          panel.style.display = "none";
        }
      });

      // 3) 클릭한 패널 토글
      if (currentPanel.style.display === "block") {
        currentPanel.style.display = "none";
      } else {
        currentPanel.style.display = "block";
      }
    });
  });
});

// 화살표 방향 전환
document.querySelectorAll(".faqTitle").forEach((title) => {
  title.addEventListener("click", (e) => {
    e.preventDefault();
    const panel = title.nextElementSibling;

    // 다른 화살표 초기화
    document.querySelectorAll(".faqTitle").forEach((t) => {
      if (t !== title) t.classList.remove("active");
    });

    // 현재 화살표 토글
    title.classList.toggle("active");
  });
});

// 페이지nav
document.addEventListener("DOMContentLoaded", () => {
  const tabLinks = document.querySelectorAll(".tabMenu a");
  const faqItems = document.querySelectorAll(".faqList .faqArea");
  const pageLinks = document.querySelectorAll(".pageNum");
  const btnStart = document.querySelector(".start");
  const btnPrev = document.querySelector(".prev");
  const btnNext = document.querySelector(".next");
  const btnLast = document.querySelector(".last");

  const tabPages = {};
  tabLinks.forEach((link) => {
    tabPages[link.dataset.target] = 1;
  });

  let currentTab = "all";

  function getPages(tabTarget) {
    let items = Array.from(faqItems).filter((item) => {
      const group = item.querySelector("h3").dataset.group;
      return tabTarget === "all" || group === tabTarget;
    });

    // reservation 탭은 강제로 1페이지에 모든 아이템
    if (tabTarget === "reservation") {
      return [{ items: items }]; // 1페이지만
    }

    const firstPageCount =
      items.findIndex((item) =>
        item.querySelector("h3").textContent.includes("관람 당일 예매 및 취소")
      ) + 1 || items.length;

    return [
      { items: items.slice(0, firstPageCount) },
      { items: items.slice(firstPageCount) },
    ].filter((page) => page.items.length > 0);
  }

  function renderPage(tabTarget, pageNum) {
    currentTab = tabTarget;
    const pages = getPages(tabTarget);
    tabPages[tabTarget] = pageNum;

    faqItems.forEach((item) => (item.style.display = "none"));

    if (pages[pageNum - 1]) {
      pages[pageNum - 1].items.forEach(
        (item) => (item.style.display = "block")
      );
    }

    // 페이지 번호 active & 1페이지만 있을 때 2페이지 숨김
    pageLinks.forEach((link) => {
      const num = Number(link.dataset.page);
      link.classList.toggle("active", num === pageNum);
      if (pages.length === 1 && num > 1) {
        link.style.display = "none";
      } else {
        link.style.display = "inline-block";
      }
    });

    // 버튼 표시/숨김
    btnPrev.classList.toggle("hide", pageNum === 1);
    btnStart.classList.toggle("hide", pageNum === 1);
    btnNext.classList.toggle("hide", pageNum === pages.length);
    btnLast.classList.toggle("hide", pageNum === pages.length);
  }

  tabLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      tabLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      const target = link.dataset.target;
      const pageNum = tabPages[target] || 1;
      renderPage(target, pageNum);
    });
  });

  btnStart.addEventListener("click", (e) => {
    e.preventDefault();
    renderPage(currentTab, 1);
  });
  btnPrev.addEventListener("click", (e) => {
    e.preventDefault();
    if (tabPages[currentTab] > 1)
      renderPage(currentTab, tabPages[currentTab] - 1);
  });
  btnNext.addEventListener("click", (e) => {
    e.preventDefault();
    const pages = getPages(currentTab);
    if (tabPages[currentTab] < pages.length)
      renderPage(currentTab, tabPages[currentTab] + 1);
  });
  btnLast.addEventListener("click", (e) => {
    e.preventDefault();
    const pages = getPages(currentTab);
    renderPage(currentTab, pages.length);
  });

  // 페이지 번호 클릭 이벤트
  pageLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const num = Number(link.dataset.page);
      renderPage(currentTab, num);
    });
  });

  // 초기 렌더
  renderPage(currentTab, tabPages[currentTab]);
});
