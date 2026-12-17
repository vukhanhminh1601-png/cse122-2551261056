# CSE122 — Bài tập Thiết kế Web

## Description

Kho lưu trữ các bài tập thực hành học phần **Thiết kế Web (CSE122)**, sử dụng HTML5 ngữ nghĩa và CSS3 thuần theo chuẩn nộp bài của hệ thống KTZSmartLMS.

| Thư mục | Nội dung |
| :--- | :--- |
| `ex01/` | Bài 01: Trang thơ “Bốn mùa” |
| `ex02/` | Bài 02: Quảng cáo tour du lịch “Hành trình Trung Hoa” |
| `ex03/` | Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới |
| `ex04/` | Bài 04: Đà Nẵng – Thành phố đáng sống |
| `ex05/` | Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái |
| `ex06/` | Bài 06: Bảng danh sách “Các món ngon Hà Nội” |
| `ex07/` | Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich |
| `ex08/` | Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” |
| `ex09/` | Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online) |
| `ex10/` | Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) |
| `ex11/` | Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption) |
| `ex12/` | Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm |
| `ex13/` | Bài 13: Đồng hồ số điện tử thời gian thực (setInterval) |
| `ex14/` | Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” |
| `ex15/` | Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator) |

## Project Structure

Mỗi bài tập được tổ chức theo quy chuẩn nộp bài KTZSmartLMS (nộp tại `exNN/index.html` thay cho `baiNN.html` ở thư mục gốc; ví dụ Bài 10 nộp tại `ex10/index.html`): `ex01/`, `ex09/`, `ex10/` chỉ gồm `index.html` và `css/style.css` do không dùng ảnh ngoài; `ex02/`–`ex08/`, `ex11/` có thêm `images/`; `ex12/`–`ex14/` có thêm `js/script.js` và `images/`; `ex15/` gồm `index.html`, `css/style.css` và `js/script.js`:

```text
cse122-2551261056/
├── .editorconfig
├── .gitignore
├── package.json
├── README.md
├── ex01/, ex09/, ex10/
│   ├── index.html
│   └── css/
│       └── style.css
├── exNN/ (ex02–ex08, ex11)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
├── ex12/, ex13/, ex14/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
└── ex15/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Installation

Sao chép repository về máy bằng Git:

```bash
git clone https://github.com/vukhanhminh1601-png/cse122-2551261056.git
cd cse122-2551261056
```

## Usage

- Mở trực tiếp tệp `exNN/index.html` (ví dụ `ex01/index.html`) bằng trình duyệt web bất kỳ.
- Hoặc chạy máy chủ cục bộ bằng lệnh:

```bash
npm run serve
```

- Hoặc mở thư mục dự án trong VS Code và khởi chạy bằng tiện ích **Live Server**.

## Author / Contact

- **Author:** Vũ Khánh Minh
- **Student ID (MSSV):** 2551261056
- **GitHub:** https://github.com/vukhanhminh1601-png
- **Repository:** https://github.com/vukhanhminh1601-png/cse122-2551261056

## Demo & Preview

- **GitHub Pages (khi bật Pages trên nhánh `main`):**
  - Bài 01: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex01/
  - Bài 02: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex02/
  - Bài 03: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex03/
  - Bài 04: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex04/
  - Bài 05: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex05/
  - Bài 06: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex06/
  - Bài 07: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex07/
  - Bài 08: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex08/
  - Bài 09: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex09/
  - Bài 10: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex10/
  - Bài 11: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex11/
  - Bài 12: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex12/
  - Bài 13: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex13/
  - Bài 14: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex14/
  - Bài 15: https://vukhanhminh1601-png.github.io/cse122-2551261056/ex15/

- **Bài 10 (`ex10/index.html`):** Biểu mẫu liên hệ khách hàng HTML5 (bố cục lưới 2 cột `.dong-2-cot`, kiểm tra dữ liệu nhập, đầy đủ thuộc tính ARIA, tương phản cao và hỗ trợ Dark Mode — không sử dụng ảnh ngoài).
- **Bài 11 (`ex11/index.html`):** Thư viện ảnh danh thắng Việt Nam gồm 6 địa danh trình bày bằng `<figure>`/`<figcaption>` trên nền tối `#0f172a`, lưới 3 cột × 2 hàng (`.luoi-anh`), đồng bộ chiều cao ảnh `170px` với `object-fit: cover`.
- **Bài 12 (`ex12/index.html`):** Ứng dụng In lịch tờ theo Ngày – Tháng – Năm mô phỏng tờ lịch bloc truyền thống (`#C62828`, `#1565C0`), kiểm tra ngày hợp lệ, hiển thị thứ bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` và cập nhật lời chào theo giờ tự động.
- **Bài 13 (`ex13/index.html`):** Đồng hồ số điện tử thời gian thực (`hh:mm:ss`) dùng 10 ảnh số LED 7 thanh `00.gif`–`09.gif` và ảnh dấu hai chấm nhấp nháy `haicham.gif` trên nền đen `#000000`, tự cập nhật đúng nhịp giây thực bằng `setInterval` kèm lời chào theo giờ hệ thống (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
- **Bài 14 (`ex14/index.html`):** Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam kết xuất động 6 thẻ `<article class="the">` từ mảng đối tượng JavaScript ES6+ (`WONDERS`), dải tiêu đề `#2E7D32`/`#FFEB3B`, đoạn dẫn nhập `#1b5e20`, lưới 3 cột `.luoi-ky-quan` và ảnh cao `150px` có viền đáy `#2E7D32`.
- **Bài 15 (`ex15/index.html`):** Máy tính bỏ túi đơn giản (Calculator) với vỏ `#111827`, màn hình monospace 2 dòng `#022c22`/`#4ade80`, bàn phím lưới 4×5 (`0` kéo dài 2 cột) và trình phân tích biểu thức toán học an toàn (không `eval`) hỗ trợ bàn phím vật lý — không dùng ảnh ngoài.

### Tính năng Bài 13

- **Hiển thị `hh:mm:ss` thời gian thực:** Tách hàng chục (`Math.floor(value / 10)`) và hàng đơn vị (`value % 10`) sang các tệp ảnh LED 7 thanh `ex13/images/00.gif`–`09.gif` cùng ảnh nhấp nháy `haicham.gif`.
- **Đồng bộ theo giây thực:** Khởi tạo ngay khi DOM sẵn sàng, căn nhịp tới mốc giây kế tiếp bằng `1000 - (Date.now() % 1000)` rồi cập nhật mỗi giây với `setInterval(updateClock, 1000)`.
- **Lời chào theo giờ hệ thống:** Tự động hiển thị `Chào buổi sáng!` (trước 12h), `Chào buổi chiều!` (12h–17h) hoặc `Chào buổi tối!` (từ 18h) với màu đỏ thương hiệu `#C62828` trên nền sáng kể cả trong Dark Mode.
- **Cách chạy:** Mở trực tiếp [ex13/index.html](ex13/index.html) hoặc chạy `npm run serve` và truy cập `/ex13/`.

<p><img src="ex02/images/greatwall.jpg" alt="Vạn Lý Trường Thành — Bài 02" width="420"></p>

<p><img src="ex03/images/vinh-ha-long.jpg" alt="Vịnh Hạ Long — Bài 03" width="420"></p>

<p><img src="ex04/images/da-nang.jpg" alt="Đà Nẵng bên sông Hàn — Bài 04" width="420"></p>

<p><img src="ex05/images/Rose.gif" alt="Hoa tươi Nhân Ái — Bài 05" width="420"></p>

<p><img src="ex06/images/Bat.gif" alt="Các món ngon Hà Nội — Bài 06" width="420"></p>

<p><img src="ex07/images/DoubleRich.jpg" alt="Double Rich — Bài 07" width="420"></p>

<p><img src="ex08/images/traucau.jpg" alt="Cổng thông tin chuyên mục — Bài 08" width="420"></p>

<p><img src="ex11/images/1-vinh-ha-long.jpg" alt="Thư viện ảnh Việt Nam — Bài 11" width="420"></p>
