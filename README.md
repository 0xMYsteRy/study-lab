# Hồng Phúc Academy

Một sản phẩm của [Hồng Phúc Software](https://hongphucsoftware.com). Repo: `study-lab`.

Học viện trực tuyến: chuyên đề chuyên sâu và luyện thi học sinh giỏi các môn Tin học, Hóa học, Vật lý, Toán, Kinh tế, Vũ trụ học.
Trang tĩnh HTML/CSS/JS, không cần build, chạy thẳng trên GitHub Pages.

## Cấu trúc

```
index.html              Trang chủ: tự liệt kê các môn từ data/catalog.js
data/catalog.js         Danh mục môn và bài, nguồn duy nhất cho menu
assets/style.css        Giao diện chung
assets/app.js           Thanh điều hướng, checklist, tiến độ, bài trước/sau
templates/lesson.html   Mẫu để tạo bài mới
tin-hoc/                Môn Tin học: index.html + mỗi bài một file
hoa-hoc/                Môn Hóa học
```

## Thêm bài mới

1. Copy `templates/lesson.html` vào thư mục môn, đặt tên `<id-bai>.html`.
2. Trên thẻ `<body>`, sửa `data-domain` và `data-lesson` cho đúng.
3. Thêm bài vào mảng `lessons` của môn đó trong `data/catalog.js`.

Tiêu đề, mô tả, thanh tiến độ và nút bài trước/sau được tạo tự động.
Mỗi checkbox có `data-track="..."` (không trùng trong cùng bài) sẽ được lưu tiến độ trên trình duyệt.

## Thêm môn mới (ví dụ Vật lý)

1. Trong `data/catalog.js`, tìm môn `vat-ly`, xóa dòng `status: "soon"`.
2. Tạo thư mục `vat-ly/`, copy `tin-hoc/index.html` vào đó và đổi `data-domain="vat-ly"`.
3. Thêm bài như trên.

Môn hoàn toàn mới: thêm một mục vào `domains` với `id`, `name`, `icon`, `color`, `description`, `lessons`.

## Chạy thử trên máy

```
python3 -m http.server 8000
```
rồi mở http://localhost:8000.

## Viết bài bằng Markdown (khuyên dùng)

Copy `templates/lesson-md.html` và `templates/lesson.md` vào thư mục môn, đổi tên theo id bài,
sửa `data-md` trên thẻ `<body>`, rồi viết nội dung trong file `.md`.
Mỗi tiêu đề `## ...` tự có ô "Đã làm". Ảnh `![chú thích](img/...)` tự có chú thích bên dưới.
Ví dụ: `hoa-hoc/hsg-qg-2025-2026-ngay-1.md`.

Công thức toán: viết `$...$` trong câu hoặc `$$...$$` trên một dòng riêng (cú pháp LaTeX, hiển thị bằng KaTeX).
Lời giải ẩn/hiện: bọc trong `<details class="solution"><summary>Xem hướng dẫn giải</summary>` … `</details>`
(để một dòng trống sau `</summary>` và trước `</details>`).

Sau khi sửa `assets/style.css`, `assets/app.js` hay `data/catalog.js`, đổi số `?v=...` trong các file `.html` để trình duyệt tải bản mới.
Phương trình hoá học có điều kiện trên mũi tên: dùng `\ce{...}` (mhchem), ví dụ `$$\ce{Fe2O3 + 4K2O + 1/2O2 ->[450\,^{\circ}C] 2K4FeO4}\tag{5.1}$$`.
