'use strict';

/**
 * Tách một số nguyên không âm thành cặp [hàng chục, hàng đơn vị].
 * @param {number} value
 * @returns {[number, number]}
 */
function splitDigits(value) {
    return [Math.floor(value / 10), value % 10];
}

/**
 * Trả về đường dẫn tệp ảnh GIF tương ứng với chữ số 0..9.
 * @param {number} digit
 * @returns {string}
 */
function getDigitPath(digit) {
    return 'images/0' + String(digit) + '.gif';
}

/**
 * Xác định lời chào theo giờ hệ thống.
 * @param {number} hours
 * @returns {string}
 */
function getGreeting(hours) {
    if (hours < 12) {
        return 'Chào buổi sáng';
    }
    if (hours < 18) {
        return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
}

document.addEventListener('DOMContentLoaded', function () {
    const clockDisplay = document.getElementById('clock-display');
    const hourTensEl = document.getElementById('hour-tens');
    const hourOnesEl = document.getElementById('hour-ones');
    const minuteTensEl = document.getElementById('minute-tens');
    const minuteOnesEl = document.getElementById('minute-ones');
    const secondTensEl = document.getElementById('second-tens');
    const secondOnesEl = document.getElementById('second-ones');
    const greetingEl = document.getElementById('greeting');

    function setDigitImage(imgEl, digit) {
        const nextSrc = getDigitPath(digit);
        const nextAlt = String(digit);
        if (imgEl.getAttribute('src') !== nextSrc) {
            imgEl.setAttribute('src', nextSrc);
        }
        if (imgEl.getAttribute('alt') !== nextAlt) {
            imgEl.setAttribute('alt', nextAlt);
        }
    }

    function capNhat() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const [h1, h2] = splitDigits(hours);
        const [m1, m2] = splitDigits(minutes);
        const [s1, s2] = splitDigits(seconds);

        setDigitImage(hourTensEl, h1);
        setDigitImage(hourOnesEl, h2);
        setDigitImage(minuteTensEl, m1);
        setDigitImage(minuteOnesEl, m2);
        setDigitImage(secondTensEl, s1);
        setDigitImage(secondOnesEl, s2);

        const timeLabel = `${h1}${h2}:${m1}${m2}:${s1}${s2}`;
        clockDisplay.setAttribute('aria-label', 'Thời gian hiện tại: ' + timeLabel);
        greetingEl.textContent = getGreeting(hours);
    }

    capNhat();
    setInterval(capNhat, 1000);
});
