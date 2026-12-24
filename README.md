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
