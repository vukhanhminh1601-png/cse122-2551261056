'use strict';

const WONDERS = [
    {
        id: 1,
        title: 'Vịnh Hạ Long',
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        image: 'images/1-vinh-ha-long.jpg',
        alt: 'Vịnh Hạ Long với hàng nghìn đảo đá vôi tại Quảng Ninh',
    },
    {
        id: 2,
        title: 'Hang Sơn Đoòng',
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        image: 'images/2-son-doong.jpg',
        alt: 'Hang Sơn Đoòng tại Quảng Bình',
    },
    {
        id: 3,
        title: 'Thác Bản Giốc',
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        image: 'images/3-thac-ban-gioc.jpg',
        alt: 'Thác Bản Giốc hùng vĩ ở Cao Bằng',
    },
    {
        id: 4,
        title: 'Fansipan',
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        image: 'images/4-fansipan.jpg',
        alt: 'Đỉnh Fansipan trên dãy Hoàng Liên Sơn ở Lào Cai',
    },
    {
        id: 5,
        title: 'Đồng bằng sông Cửu Long',
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        image: 'images/5-mekong.jpg',
        alt: 'Cảnh sông nước miệt vườn Đồng bằng sông Cửu Long',
    },
    {
        id: 6,
        title: 'Động Phong Nha',
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        image: 'images/6-phong-nha.jpg',
        alt: 'Thạch nhũ kỳ vĩ bên trong Động Phong Nha',
    },
];

/**
 * Tạo phần tử thẻ <article class="the"> cho một kỳ quan.
 * @param {{id: number, title: string, description: string, image: string, alt: string}} wonder
 * @param {number} index
 * @returns {HTMLElement}
 */
const createWonderCard = (wonder, index) => {
    const card = document.createElement('article');
    card.className = 'the';

    const img = document.createElement('img');
    img.setAttribute('src', wonder.image);
    img.setAttribute('alt', wonder.alt);
    img.setAttribute('width', '300');
    img.setAttribute('height', '150');
    img.setAttribute('decoding', 'async');
    if (index >= 3) {
        img.setAttribute('loading', 'lazy');
    }

    const body = document.createElement('div');
    body.className = 'card-body';

    const heading = document.createElement('h2');
    heading.className = 'card-title';
    heading.textContent = `${wonder.id}. ${wonder.title}`;

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = wonder.description;

    body.appendChild(heading);
    body.appendChild(desc);
    card.appendChild(img);
    card.appendChild(body);
    return card;
};

/**
 * Kết xuất mảng kỳ quan vào phần tử lưới trong DOM.
 * @param {HTMLElement} container
 * @param {Array} wonders
 */
const renderWonders = (container, wonders) => {
    const fragment = document.createDocumentFragment();
    wonders.forEach((wonder, index) => {
        fragment.appendChild(createWonderCard(wonder, index));
    });
    container.appendChild(fragment);
};

const initPage = () => {
    const gridEl = document.getElementById('wonders-grid');
    if (!gridEl) {
        return;
    }

    try {
        renderWonders(gridEl, WONDERS);
    } catch (_err) {
        const errorEl = document.createElement('p');
        errorEl.className = 'error-note';
        errorEl.setAttribute('role', 'alert');
        errorEl.textContent = 'Không thể hiển thị danh sách kỳ quan. Vui lòng tải lại trang.';
        gridEl.appendChild(errorEl);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}
