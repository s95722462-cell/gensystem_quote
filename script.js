// 페이지 로드 시 오늘 날짜 설정
document.getElementById('date-input').valueAsDate = new Date();

// 숫자 한글 변환 함수 (간이 버전)
function numberToKorean(number) {
    if (number === 0) return '영 원';
    const units = ['', '만', '억', '조', '경'];
    const num_str = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    let result = '';
    let unit_idx = 0;
    while (number > 0) {
        const part = number % 10000;
        if (part > 0) {
            let part_str = '';
            const n1 = Math.floor(part / 1000);
            const n2 = Math.floor((part % 1000) / 100);
            const n3 = Math.floor((part % 100) / 10);
            const n4 = part % 10;
            if (n1 > 0) part_str += (n1 > 1 ? num_str[n1] : '') + '천';
            if (n2 > 0) part_str += (n2 > 1 ? num_str[n2] : '') + '백';
            if (n3 > 0) part_str += (n3 > 1 ? num_str[n3] : '') + '십';
            if (n4 > 0) part_str += num_str[n4];
            result = part_str + units[unit_idx] + ' ' + result;
        }
        number = Math.floor(number / 10000);
        unit_idx++;
    }
    return result.trim() + ' 원';
}

// 행 계산 및 전체 합계 업데이트
function updateCalculations() {
    const rows = document.querySelectorAll('#items-body tr');
    let total = 0;
    rows.forEach(row => {
        const quantity = parseFloat(row.querySelector('.quantity').value) || 0;
        const unitPriceValue = row.querySelector('.unit-price').value.replace(/,/g, '');
        const unitPrice = parseFloat(unitPriceValue) || 0;
        const amount = quantity * unitPrice;
        row.querySelector('.amount').textContent = amount.toLocaleString('en-US');
        total += amount;
    });
    document.getElementById('total-amount-val').textContent = total.toLocaleString('en-US');
    document.getElementById('summary-total').textContent = total.toLocaleString('en-US');
    document.getElementById('total-krw-text').textContent = numberToKorean(total);
}

// 행 추가
function addRow() {
    const tbody = document.getElementById('items-body');
    const newRow = document.createElement('tr');
    const rowNum = tbody.children.length + 1;

    newRow.innerHTML = `
        <td>${rowNum}</td>
        <td><textarea rows="1" class="autoresize text-left"></textarea></td>
        <td><textarea rows="1" class="autoresize text-left"></textarea></td>
        <td><input type="number" class="quantity text-right" value="" oninput="updateCalculations()"></td>
        <td><input type="text" value="EA"></td>
        <td><input type="text" class="unit-price text-right" value="0" oninput="formatNumberInput(this)"></td>
        <td class="amount text-right">0</td>
        <td><input type="text"></td>
        <td><button class="btn btn-danger" onclick="deleteRow(this)">X</button></td>
    `;
    tbody.appendChild(newRow);
    attachAutoresize();
    updateCalculations();
}

// 숫자 입력 필드 포맷팅
function formatNumberInput(input) {
    let value = input.value.replace(/[^0-9]/g, ''); // 숫자 이외의 문자 제거
    if (value) {
        input.value = parseInt(value, 10).toLocaleString('en-US');
    } else {
        input.value = '0';
    }
    updateCalculations();
}

// 행 삭제
function deleteRow(button) {
    button.closest('tr').remove();
    // No. 재정렬
    const rows = document.querySelectorAll('#items-body tr');
    rows.forEach((row, index) => {
        row.firstElementChild.textContent = index + 1;
    });
    updateCalculations();
}

// Textarea 자동 높이 조절 이벤트 연결
function attachAutoresize() {
    const textareas = document.querySelectorAll('.autoresize');
    textareas.forEach(textarea => {
        textarea.removeEventListener('input', resizeTextarea); // 중복 방지
        textarea.addEventListener('input', resizeTextarea);
        // 초기 로드 시에도 높이 조절
        resizeTextarea.call(textarea);
    });
}

function resizeTextarea() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
}

// 페이지 로드 시 기본 행 1개 추가 및 이벤트 연결
window.onload = function() {
    addRow();
    attachAutoresize(); // footer의 textarea에도 적용
};