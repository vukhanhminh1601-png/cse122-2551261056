# CSE122 — Bài tập Thiết kế Web

## Description

Kho lưu trữ bài tập thực hành **Thiết kế Web (CSE122)** theo chuẩn nộp bài KTZSmartLMS (`exNN/index.html`).

| Thư mục | Nội dung | Demo |
| :--- | :--- | :--- |
| `ex01/` | Bài 01: Trang thơ “Bốn mùa” | [ex01](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex01/) |
| `ex02/` | Bài 02: Tour du lịch “Hành trình Trung Hoa” | [ex02](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex02/) |
| `ex03/` | Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên | [ex03](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex03/) |
| `ex04/` | Bài 04: Đà Nẵng – Thành phố đáng sống | [ex04](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex04/) |
| `ex05/` | Bài 05: Công ty Hoa tươi Nhân Ái | [ex05](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex05/) |
| `ex06/` | Bài 06: Danh sách “Các món ngon Hà Nội” | [ex06](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex06/) |
| `ex07/` | Bài 07: Khuyến mãi dầu gội Double Rich | [ex07](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex07/) |
| `ex08/` | Bài 08: Cổng thông tin “Ai? Cái gì? Ở đâu?” | [ex08](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex08/) |
| `ex09/` | Bài 09: Hồ sơ cá nhân trực tuyến (CV Online) | [ex09](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex09/) |
| `ex10/` | Bài 10: Biểu mẫu liên hệ khách hàng (HTML5 Form) | [ex10](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex10/) |
| `ex11/` | Bài 11: Thư viện ảnh Việt Nam (`figure`/`figcaption`) | [ex11](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex11/) |
| `ex12/` | Bài 12: Ứng dụng In lịch tờ (Ngày – Tháng – Năm) | [ex12](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex12/) |
| `ex13/` | Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`) | [ex13](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex13/) |
| `ex14/` | Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | [ex14](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex14/) |
| `ex15/` | Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | [ex15](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex15/) |
| `ex16/` | Bài 16: Quản lý danh sách việc cần làm (To-do List) | [ex16](https://vukhanhminh1601-png.github.io/cse122-2551261056/ex16/) |

## Project Structure

```text
cse122-2551261056/
├── README.md, package.json, .editorconfig, .gitignore
├── ex01/, ex09/, ex10/   # index.html + css/style.css
├── ex02/–ex08/, ex11/    # index.html + css/style.css + images/
├── ex12/–ex14/           # index.html + css/style.css + js/script.js + images/
└── ex15/, ex16/          # index.html + css/style.css + js/script.js
```

## Installation & Usage

```bash
git clone https://github.com/vukhanhminh1601-png/cse122-2551261056.git
cd cse122-2551261056
npm run serve
```

Mở `exNN/index.html`, chạy `npm run serve`, hoặc xem bản HTTPS trên GitHub Pages ở bảng trên.

## Author / Contact

- **Author:** Vũ Khánh Minh — **MSSV:** `2551261056`
- **GitHub:** https://github.com/vukhanhminh1601-png
- **Repository:** https://github.com/vukhanhminh1601-png/cse122-2551261056

## Demo & Preview

- **Bài 10 (`ex10/index.html`):** Form liên hệ `.dong-2-cot`, ARIA, Dark Mode.
- **Bài 11 (`ex11/index.html`):** Thư viện 6 ảnh `<figure>`/`<figcaption>`, nền `#0f172a`, lưới 3×2.
- **Bài 12 (`ex12/index.html`):** Lịch bloc (`#C62828`/`#1565C0`), kiểm tra ngày, tự đổi lời chào.
- **Bài 13 (`ex13/index.html`):** Đồng hồ LED `hh:mm:ss` (`00.gif`–`09.gif`, `haicham.gif`), `setInterval`, lời chào `!`.
- **Bài 14 (`ex14/index.html`):** 6 Kỳ quan render động `<article class="the">` (`WONDERS`), `#2E7D32`/`#FFEB3B`, `.luoi-ky-quan`, preload hero.
- **Bài 15 (`ex15/index.html`):** Máy tính `#111827`, `#022c22`/`#4ade80`, lưới 4×5, parser an toàn, chống tràn (`MAX_EXPRESSION_LENGTH = 60`). **Phím tắt:** `0–9 . + - * / % ( )`, `Enter`/`=` tính, `Backspace` xóa, `Esc`/`Delete`/`C` xóa sạch.
- **Bài 16 (`ex16/index.html`):** To-do List chủ đề tím `#6d28d9`, thêm/đánh dấu `.done`/xoá bằng JS ES6+ an toàn (không `innerHTML`), tự đếm việc chưa xong và lưu `localStorage`.

<p>
  <img src="ex02/images/greatwall.jpg" alt="Bài 02" width="240">
  <img src="ex03/images/vinh-ha-long.jpg" alt="Bài 03" width="240">
  <img src="ex04/images/da-nang.jpg" alt="Bài 04" width="240">
  <img src="ex05/images/Rose.gif" alt="Bài 05" width="240">
  <img src="ex06/images/Bat.gif" alt="Bài 06" width="240">
  <img src="ex07/images/DoubleRich.jpg" alt="Bài 07" width="240">
  <img src="ex08/images/traucau.jpg" alt="Bài 08" width="240">
  <img src="ex11/images/1-vinh-ha-long.jpg" alt="Bài 11" width="240">
  <img src="ex14/images/1-vinh-ha-long.jpg" alt="Bài 14" width="240">
  <img src="assets/ex15-preview.png" alt="Bài 15" width="240">
  <img src="assets/ex16-preview.png" alt="Bài 16" width="240">
</p>
