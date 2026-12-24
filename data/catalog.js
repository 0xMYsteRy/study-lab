// Danh mục toàn bộ site. Thêm môn hoặc bài mới: chỉ cần sửa file này
// (xem README.md). "status: soon" = môn chưa có bài, hiện thẻ "Sắp có".
window.CATALOG = {
  title: "Hồng Phúc Academy",
  tagline: "Góc tự học nhiều môn — mỗi bài ngắn, dễ hiểu, có checklist để theo dõi tiến độ.",
  owner: { name: "Hồng Phúc Software", url: "https://hongphucsoftware.com" },
  domains: [
    {
      id: "tin-hoc",
      name: "Tin học",
      icon: "💻",
      color: "#2563eb",
      description: "Thuật toán, cấu trúc dữ liệu, system design.",
      lessons: [
        {
          id: "leetcode-patterns",
          title: "12 pattern LeetCode",
          summary: "Giải thích bằng hình ảnh đời thường, kèm 17 bài luyện theo từng pattern.",
          level: "Cơ bản → Trung bình",
          tags: ["Thuật toán", "Phỏng vấn"]
        },
        {
          id: "system-design",
          title: "System design trong 1 ngày",
          summary: "Khung trả lời, 4 khái niệm nền và 4 đề kinh điển, có link đọc.",
          level: "Trung bình",
          tags: ["System design", "Phỏng vấn"]
        }
      ],
      links: [
        { title: "System Design Lab (bài tương tác)", url: "https://0xmystery.github.io/system-design-lab/" }
      ]
    },
    {
      id: "hoa-hoc",
      name: "Hóa học",
      icon: "⚗️",
      color: "#059669",
      description: "Phản ứng, phương trình, bảng tuần hoàn.",
      lessons: [
        {
          id: "can-bang-phuong-trinh",
          title: "Cân bằng phương trình hóa học",
          summary: "Quy tắc bảo toàn nguyên tử, thứ tự cân bằng, và ô tự kiểm tra hệ số.",
          level: "Cơ bản",
          tags: ["Phản ứng"]
        }
      ]
    },
    { id: "vat-ly",  name: "Vật lý",  icon: "🧲", color: "#7c3aed", description: "Cơ, điện, quang, nhiệt.", status: "soon", lessons: [] },
    { id: "toan",    name: "Toán",    icon: "📐", color: "#d97706", description: "Đại số, hình học, giải tích, xác suất.", status: "soon", lessons: [] },
    { id: "kinh-te", name: "Kinh tế", icon: "📈", color: "#dc2626", description: "Vi mô, vĩ mô, tài chính cơ bản.", status: "soon", lessons: [] }
  ]
};
