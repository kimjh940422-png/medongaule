const allCheck = document.getElementById("all");
const checkboxes = document.querySelectorAll(
  '.registerBox input[type="checkbox"]:not(#all)'
);

// 전체 동의 클릭 시 → 나머지 체크박스도 동일하게
allCheck.addEventListener("change", () => {
  checkboxes.forEach(chk => {
    chk.checked = allCheck.checked;
  });
});

// 개별 체크박스 상태 변경 시 → 전체 동의 체크 여부 갱신
checkboxes.forEach(chk => {
  chk.addEventListener("change", () => {
    // 모든 개별 체크박스가 체크됐는지 확인
    const allChecked = [...checkboxes].every(c => c.checked);
    allCheck.checked = allChecked;
  });
});

/* 약관동의 자세히보기 모달창 */
document.addEventListener("DOMContentLoaded", function () {
  // 두 모달 모두 열기 버튼
  const useBtns = document.querySelectorAll(".btnUseMore");   // service 모달 열기
  const infoBtns = document.querySelectorAll(".btnInfoMore"); // policy 모달 열기

  const serviceModal = document.querySelector(".serviceModalArea");
  const policyModal = document.querySelector(".policyModalArea");

  const serviceBox = document.querySelector(".serviceModal");
  const policyBox = document.querySelector(".policyModal");

  const closeServiceBtn = document.querySelector(".btnUseClose");
  const closePolicyBtn = document.querySelector(".btnInfoClose");

  // 🔹 모달 열기 함수
  function openModal(modal) {
    modal.style.display = "flex";   // display 먼저 켜주고
    setTimeout(() => {
      modal.classList.add("show");  // opacity 1로 전환
    }, 10);
  }

  // 🔹 모달 닫기 함수
  function closeModal(modal) {
    modal.classList.remove("show"); // opacity 0으로
    setTimeout(() => {
      modal.style.display = "none"; // transition 끝나고 안 보이게
    }, 300);
  }

  // Service 모달 열기
  useBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(serviceModal);
    });
  });

  // Policy 모달 열기
  infoBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(policyModal);
    });
  });

  // 배경 클릭 닫기 (Service)
  serviceModal.addEventListener("click", function (e) {
    if (!serviceBox.contains(e.target)) {
      closeModal(serviceModal);
    }
  });

  // 배경 클릭 닫기 (Policy)
  policyModal.addEventListener("click", function (e) {
    if (!policyBox.contains(e.target)) {
      closeModal(policyModal);
    }
  });

  // X 버튼 닫기
  if (closeServiceBtn) {
    closeServiceBtn.addEventListener("click", () => closeModal(serviceModal));
  }
  if (closePolicyBtn) {
    closePolicyBtn.addEventListener("click", () => closeModal(policyModal));
  }
});