'use strict';

/**
 * Xác định lời chào theo giờ trong ngày.
 * @param {number} hours
 * @returns {string}
 */
function getGreeting(hours) {
    if (hours < 12) {
        return 'Chào buổi sáng!';
    }
    if (hours < 18) {
        return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
}

/**
 * Tạo đối tượng Date hợp lệ và kiểm tra chống tràn ngày (ví dụ 30/02).
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {Date|null}
 */
function createValidDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
        return null;
    }
    if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
        return null;
    }

    const date = new Date(year, month - 1, day);
    date.setFullYear(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }
    return date;
}

/**
 * Định dạng tên thứ trong tuần theo tiếng Việt.
 * @param {Date} date
 * @returns {string}
 */
function formatWeekday(date) {
    return new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
}

document.addEventListener('DOMContentLoaded', function () {
    const yearEl = document.getElementById('hien-thi-nam');
    const monthEl = document.getElementById('hien-thi-thang');
    const dayEl = document.getElementById('hien-thi-ngay');
    const weekdayEl = document.getElementById('hien-thi-thu');
    const greetingEl = document.getElementById('loi-chao');
    const errorEl = document.getElementById('loi-nhap');

    const form = document.getElementById('form-lich');
    const dayInput = document.getElementById('nhap-ngay');
    const monthInput = document.getElementById('nhap-thang');
    const yearInput = document.getElementById('nhap-nam');

    function updateGreeting() {
        greetingEl.textContent = getGreeting(new Date().getHours());
    }

    function renderCalendar(date) {
        yearEl.textContent = String(date.getFullYear());
        monthEl.textContent = 'Tháng ' + String(date.getMonth() + 1);
        dayEl.textContent = String(date.getDate());
        weekdayEl.textContent = formatWeekday(date);
        updateGreeting();
    }

    const today = new Date();
    dayInput.value = String(today.getDate());
    monthInput.value = String(today.getMonth() + 1);
    yearInput.value = String(today.getFullYear());
    renderCalendar(today);
    setInterval(updateGreeting, 60000);

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const day = Number(dayInput.value.trim());
        const month = Number(monthInput.value.trim());
        const year = Number(yearInput.value.trim());
        const targetDate = createValidDate(day, month, year);

        if (!targetDate) {
            errorEl.textContent = 'Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.';
            return;
        }

        errorEl.textContent = '';
        renderCalendar(targetDate);
    });
});
