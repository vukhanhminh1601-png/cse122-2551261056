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

## Project Structure

Mỗi bài tập được tổ chức theo cấu trúc thống nhất (`ex01/`, `ex09/`, `ex10/` chỉ gồm `index.html` và `css/style.css` do không dùng ảnh ngoài; `ex02/`–`ex08/`, `ex11/` có thêm `images/`; các bài JavaScript từ `ex12/` có thêm `js/script.js`):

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
└── ex12/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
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

![Vạn Lý Trường Thành — Bài 02](ex02/images/greatwall.jpg)

![Vịnh Hạ Long — Bài 03](ex03/images/vinh-ha-long.jpg)

![Đà Nẵng bên sông Hàn — Bài 04](ex04/images/da-nang.jpg)

![Hoa tươi Nhân Ái — Bài 05](ex05/images/Rose.gif)

![Các món ngon Hà Nội — Bài 06](ex06/images/Bat.gif)

![Double Rich — Bài 07](ex07/images/DoubleRich.jpg)

![Cổng thông tin chuyên mục — Bài 08](ex08/images/traucau.jpg)

![Thư viện ảnh Việt Nam — Bài 11](ex11/images/1-vinh-ha-long.jpg)

## Author / Contact

- **Author:** Vũ Khánh Minh
- **Student ID (MSSV):** 2551261056
- **GitHub:** https://github.com/vukhanhminh1601-png
- **Repository:** https://github.com/vukhanhminh1601-png/cse122-2551261056
