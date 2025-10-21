AOS.init();

/* header 스크롤 나타나고 사라지기 */
let lastScroll = 0;
const header = document.querySelector("header");
const totalMenu01 = document.querySelector(".totalMenu");

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    // totalMenu가 열려있으면 헤더는 항상 보여야 함
    if (totalMenu01.classList.contains("active")) {
        header.classList.remove("hide");
        header.classList.add("show");
        return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        // 스크롤 내릴 때 → 헤더 숨김
        header.classList.add("hide");
        header.classList.remove("show");
    } else {
        // 스크롤 올릴 때 → 헤더 보임
        header.classList.remove("hide");
        header.classList.add("show");
    }

    lastScroll = currentScroll;
});

/* nav 열고 닫기 */
const menuBtn = document.querySelector('.menuBtn');
const totalMenu = document.querySelector('.totalMenu');
const dim = document.querySelector('.dim');
const menuText = document.querySelector('.menuText');
const gnbItems = document.querySelectorAll('.totalMenu ul li > a');

// 메뉴 열기/닫기
function toggleMenu() {
    const isActive = totalMenu.classList.contains('active');

    menuBtn.classList.toggle('active');
    totalMenu.classList.toggle('active');
    dim.classList.toggle('active');

    // 메뉴 텍스트 변경
    menuText.textContent = isActive ? '메뉴' : '닫기';
}

menuBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMenu();
});

// dim 클릭 시 메뉴 닫기
dim.addEventListener('click', () => {
    if (totalMenu.classList.contains('active')) {
        toggleMenu();
    }
});

// 서브 메뉴 슬라이드 토글
gnbItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const parentLi = item.parentElement;
        if (parentLi.querySelector('ul')) {
            e.preventDefault();
            parentLi.classList.toggle('open');
        }
    });
});

/* footer img영역 scroll zoom */
const defaultImg = document.querySelector('footer .footerMain .defaultImg');
const btn = document.querySelector('footer .footerMain .btn');
const footer = document.querySelector('footer .footerMain');

function updateDefaultImg() {
  // 버튼 hover 시 숨김
  if (btn.matches(':hover')) {
    defaultImg.style.transform = 'translate(-50%, -50%) scale(0)';
    defaultImg.style.opacity = 0;
    return;
  }

  const footerRect = footer.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // progress 계산: 푸터 bottom이 화면 bottom에 닿을 때 1
  let progress = (windowHeight - (footerRect.bottom - footerRect.height)) / footerRect.height;
  progress = Math.min(Math.max(progress, 0), 1); // 0~1 제한

  // scale, opacity 적용
  const scale = progress;   
  const opacity = progress; 

  defaultImg.style.transform = `translate(-50%, -50%) scale(${scale})`;
  defaultImg.style.opacity = opacity;
}

// 스크롤 & 리사이즈 이벤트
window.addEventListener('scroll', updateDefaultImg);
window.addEventListener('resize', updateDefaultImg);

// 버튼 hover 이벤트
btn.addEventListener('mouseenter', () => {
  defaultImg.style.transform = 'translate(-50%, -50%) scale(0)';
  defaultImg.style.opacity = 0;
});
btn.addEventListener('mouseleave', () => {
  updateDefaultImg();
});

// 초기 상태
updateDefaultImg();

/* 헤더 예약하기 모달창 */
document.addEventListener("DOMContentLoaded", function () {
    const reserveBtns = document.querySelectorAll(".reser");  // 헤더/푸터 모든 예약하기 버튼
    const modal = document.querySelector(".modalReserve");
    const modalBox = document.querySelector(".modalReserveBox");

    // 모든 예약하기 버튼 클릭 시 모달 열기
    reserveBtns.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            modal.style.display = "flex"; // flex로 열리게
        });
    });

    // 모달 배경 클릭 시 닫기 (모달 내용 제외)
    modal.addEventListener("click", function (e) {
        if (!modalBox.contains(e.target)) {
            modal.style.display = "none";
        }
    });
});


//반응형 메뉴
document.addEventListener("DOMContentLoaded", () => {
  const menuItems = document.querySelectorAll(".totalMenu > div > ul > li");

  function initAccordion() {
    menuItems.forEach(li => {
      const topLink = li.querySelector("a:first-child");
      const sub = li.querySelector("ul");
      if (!topLink || !sub) return;

      // 중복 이벤트 방지
      if (topLink.dataset.accordionInit) return;
      topLink.dataset.accordionInit = true;

      // 모바일 초기 상태: 모든 서브 메뉴 닫기
      if (window.innerWidth <= 1023) {
        li.classList.remove("open");
        sub.style.maxHeight = "0px";
        sub.style.overflow = "hidden";
        sub.style.transition = "max-height 0.3s ease";
      }

      // 클릭 이벤트
      topLink.addEventListener("click", e => {
        if (window.innerWidth > 1023) return; // PC에서는 무시
        e.preventDefault();

        const isOpen = li.classList.contains("open");

        // 다른 메뉴 닫기 (아코디언)
        menuItems.forEach(other => {
          if (other !== li) {
            other.classList.remove("open");
            const otherSub = other.querySelector("ul");
            if (otherSub) otherSub.style.maxHeight = "0px";
          }
        });

        // 현재 메뉴 열기/닫기
        if (isOpen) {
          sub.style.maxHeight = sub.scrollHeight + "px";
        } else {
          sub.style.maxHeight = "0px";
        }
      });
    });
  }

  // 초기 적용
  initAccordion();
});