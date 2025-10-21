document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.fixedTab li a'); // 모든 탭
    const tabContents = document.querySelectorAll('.tabBox'); // 모든 탭 콘텐츠
    
    // 탭 클릭 시 이벤트 리스너 추가
    tabs.forEach(tab => {
        tab.addEventListener('click', function (e) {
            e.preventDefault();
            
            // 클릭된 탭에 'active' 클래스를 추가하고 나머지 탭에서 제거
            tabs.forEach(item => item.parentElement.classList.remove('active'));
            tab.parentElement.classList.add('active');
            
            // 모든 탭 콘텐츠 숨기기
            tabContents.forEach(content => content.style.display = 'none');
            
            // 클릭된 탭에 해당하는 콘텐츠만 표시
            const targetGroup = tab.getAttribute('data-target');
            const targetContent = document.querySelector(`.tabBox[data-group="${targetGroup}"]`);
            if (targetContent) {
                targetContent.style.display = 'block';
            }
        });
    });

    // 초기 설정: 첫 번째 탭과 콘텐츠를 표시
    tabs[0].parentElement.classList.add('active');
    tabContents[0].style.display = 'block';
});