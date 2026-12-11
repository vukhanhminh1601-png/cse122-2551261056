# CSE122 — Bài tập Thiết kế Web

## Description

Kho lưu trữ các bài tập thực hành học phần **Thiết kế Web (CSE122)**, sử dụng HTML5 ngữ nghĩa và CSS3 thuần theo chuẩn nộp bài của hệ thống KTZSmartLMS.

| Thư mục | Nội dung |
| :--- | :--- |
| `ex01/` | Bài 01: Trang thơ “Bốn mùa” |
| `ex02/` | Bài 02: Hành trình Trung Hoa |
| `ex03/` | Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới |
| `ex04/` | Bài 04: Đà Nẵng – Thành phố đáng sống |
| `ex05/` | Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái |
| `ex06/` | Bài 06: Bảng danh sách “Các món ngon Hà Nội” |
| `ex07/` | Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich |
| `ex08/` | Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” |

## Project Structure

Mỗi bài tập được tổ chức theo cấu trúc thống nhất (`ex01/` chỉ gồm `index.html` và `css/style.css` do không dùng ảnh ngoài; các bài `ex02/`–`ex08/` có thêm `images/`):

```text
cse122-2551261056/
├── .editorconfig
├── .gitignore
├── package.json
├── README.md
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
└── exNN/ (ex02–ex08)
    ├── index.html
    ├── css/
    │   └── style.css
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

## Author / Contact

- **Author:** Vũ Khánh Minh
- **Student ID (MSSV):** 2551261056
- **GitHub:** https://github.com/vukhanhminh1601-png
- **Repository:** https://github.com/vukhanhminh1601-png/cse122-2551261056
