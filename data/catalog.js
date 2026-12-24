// Danh mục toàn bộ học viện. Thêm môn hoặc bài mới: chỉ cần sửa file này
// (xem README.md). "status: soon" = môn chưa có bài, hiện thẻ "Sắp có".
window.CATALOG = {
  title: "Hồng Phúc Academy",
  tagline: "Học viện trực tuyến với các chuyên đề chuyên sâu và luyện thi học sinh giỏi. Mỗi chuyên đề có lý thuyết, bài tập và theo dõi tiến độ.",
  logo: "assets/icons/academy-logo.webp",
  mark: "assets/icons/academy-mark.png",
  owner: { name: "Hồng Phúc Software", url: "https://hongphucsoftware.com" },
  domains: [
    {
      id: "tin-hoc",
      logo: "assets/icons/tin-hoc.webp",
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
      logo: "assets/icons/hoa-hoc.webp",
      name: "Hóa học",
      icon: "⚗️",
      color: "#059669",
      description: "Chuyên đề và đề thi học sinh giỏi Quốc gia.",
      lessons: [
        {
          id: "hsg-qg-2025-2026-ngay-1",
          group: "Đề thi HSG Quốc gia",
          title: "Đề thi HSG Quốc gia 2025–2026 · Ngày 1",
          summary: "Đề chính thức ngày 25/12/2025: 6 câu, 180 phút. Kèm hình vẽ và file đề gốc.",
          level: "HSG Quốc gia",
          tags: ["Đề thi", "2025–2026"]
        },
        {
          id: "can-bang-phuong-trinh",
          group: "Nhập môn",
          title: "Cân bằng phương trình hóa học",
          summary: "Quy tắc bảo toàn nguyên tử, thứ tự cân bằng, và ô tự kiểm tra hệ số.",
          level: "Cơ bản",
          tags: ["Phản ứng"]
        }
      ]
    },
    { id: "vat-ly", logo: "assets/icons/vat-ly.webp",  name: "Vật lý",  icon: "🧲", color: "#7c3aed", description: "Cơ, điện, quang, nhiệt.", status: "soon", lessons: [] },
    { id: "toan", logo: "assets/icons/toan.webp",    name: "Toán",    icon: "📐", color: "#d97706", description: "Đại số, hình học, giải tích, xác suất.", status: "soon", lessons: [] },
    { id: "kinh-te", logo: "assets/icons/kinh-te.webp", name: "Kinh tế", icon: "📈", color: "#dc2626", description: "Vi mô, vĩ mô, tài chính cơ bản.", status: "soon", lessons: [] },
    { id: "vu-tru",  logo: "assets/icons/vu-tru.webp", name: "Vũ trụ học", icon: "🔭", color: "#4338ca", description: "Thiên văn, các hành tinh, thiên hà, nguồn gốc vũ trụ.", status: "soon", lessons: [] }
  ]
};
