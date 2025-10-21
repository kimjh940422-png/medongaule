/* 스크롤 영역 */
const fixedBoxes = document.querySelectorAll(".fixedArea .fixedLeft");
const years = document.querySelectorAll(".scrollRight > li");
const scrollArea = document.querySelector(".scrollArea");

window.addEventListener("scroll", () => {
  
  years.forEach((li, index) => {
    const rect = li.getBoundingClientRect();

    // li 영역 안에 스크롤이 들어오면
    if (rect.top < window.innerHeight * 0.3 && rect.bottom > window.innerHeight * 0.3) {
      activeBox = index;
    }
  });

  // 모든 박스 숨김
  fixedBoxes.forEach(box => box.classList.remove("active"));

  // 현재 영역에 맞는 fixedLeft 표시
  if (activeBox !== null) {
    if (activeBox <= 3) {
      document.querySelector(".fixed01").classList.add("active");
    } else if (activeBox <= 8) {
      document.querySelector(".fixed02").classList.add("active");
    } else {
      document.querySelector(".fixed03").classList.add("active");
    }
  }

  // scrollArea 아래 끝에 도달하면 fixedLeft 고정 위치 조정
  const fixedArea = document.querySelector(".fixedArea");
  const fixedHeight = fixedArea.offsetHeight;
  const scrollTop = window.scrollY;
  const areaTop = fixedArea.offsetTop;

  fixedBoxes.forEach(box => {
    if (scrollTop < areaTop) {
      // scrollArea 위쪽: 부모 영역 시작점에 고정
      box.style.position = "sticky";
      box.style.top = "0";
    } else  if (scrollTop > areaTop + fixedHeight - box.offsetHeight - 100) {
      // 스크롤이 아래 끝을 지나면 fixedLeft 위치를 sticky로 바꿈
      box.style.position = "sticky";
      box.style.top = (fixedHeight - box.offsetHeight) + "px";
    } else {
      // 그 외에는 fixed
      box.style.position = "fixed";
      box.style.top = "100px";
    }
  });
  
});


// hovreImg
const spans = document.querySelectorAll('.scrollRight li span');
const imgInner = document.querySelector('.imgInner');
const imgTag = imgInner.querySelector('img'); // 내부 img 태그
let intervalId;

spans.forEach(span => {
  span.addEventListener('mouseenter', () => {
    const imgList = span.getAttribute('data-img').split(',');
    let index = 0;

    // 첫 번째 이미지 표시
    imgTag.src = imgList[index];
    imgTag.classList.add('show');
    imgInner.classList.add('active');

    // 이미지 순차 슬라이드
    intervalId = setInterval(() => {
      index = (index + 1) % imgList.length;

      // fade-out current
      imgTag.classList.remove('show');

      setTimeout(() => {
        // 이미지 변경 후 fade-in
        imgTag.src = imgList[index];
        imgTag.classList.add('show');
      }, 200); // CSS transition 시간과 맞춤
    }, 2000); // 2초마다 사진 전환
  });

  span.addEventListener('mouseleave', () => {
    clearInterval(intervalId);
    imgInner.classList.remove('active');
    imgTag.classList.remove('show');
  });
});