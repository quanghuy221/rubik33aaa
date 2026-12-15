// =========================================================================
// FILE app.js — CHỨA TOÀN BỘ NHẬT KÝ CẬP NHẬT (CHANGELOG) CHO CUBEMASTER 3D
// Thêm phiên bản mới lên ĐẦU mảng CHANGELOG_LIST bên dưới.
// =========================================================================

var CHANGELOG_LIST = [
  {
    version: "v2.3",
    date: "15/12/2026",
    tag: "Siêu mượt 100%",
    title: "Bộ Chỉnh Tốc Độ 3D (- / +) & Tối Ưu Toàn Diện Cho Mọi Thiết Bị",
    items: [
      "-- Nâng cấp bộ chỉnh tốc độ 3D (- / + từ 0.3x đến 2.5x): bấm hoặc nhấn giữ để tăng/giảm từ từ kèm số ms/bước hiển thị và tự lưu cấu hình.",
      "-- Giảm tốc độ giải 3D mặc định xuống chậm, rõ từng bước xoay (1.0x • 440ms/bước) để dễ quan sát và học theo.",
      "-- Loại bỏ việc vẽ lại DOM công thức trong lúc chạy 3D, giúp chuyển động khối Rubik 3D mượt tuyệt đối không giật.",
      "-- Bỏ blur toàn màn hình nặng GPU ở các hộp thoại và chuyển sang render chia lô theo khung hình (Chunked Render).",
      "-- Fix lỗi phím Space bấm/nhả khi nút đang focus, dọn sạch timer 15s khi chuyển tab và chống chồng animation khi bấm nhanh."
    ]
  },
  {
    version: "v2.2",
    date: "15/12/2026",
    tag: "Fix hệ màu & Chuẩn WCA",
    title: "Chuẩn Hóa Hệ Màu Rubik WCA, Sửa Lỗi F2L & Đồng Bộ 2D/3D",
    items: [
      "-- Sửa chuẩn 100% hệ màu Rubik WCA khi lật Vàng lên trên (Trước Xanh lá, Phải Cam, Trái Đỏ, Đáy Trắng) đồng bộ cả 2D SVG và 3D.",
      "-- Nút chuyển góc nhìn trên khối 3D tự động nhận diện đúng màu Trên / Đáy / Sau cho cả Timer và Studio 3D.",
      "-- Sửa lỗi đảo nhóm F2L 25-30 (Góc ở khe) và F2L 31-36 (Cạnh ở khe), tinh gọn thuật toán Cơ Bản b1, b7, b8, b9.",
      "-- Khắc phục lỗi click nhanh Tiến/Lùi 3D gây lệch bước và đồng bộ highlight khi bật Đảo U (AUF)."
    ]
  },
  {
    version: "v2.1",
    date: "10/12/2026",
    tag: "Giao diện mới",
    title: "Nâng cấp Fluent Glass UI & Trang Đăng Nhập",
    items: [
      "-- Thêm màn hình Đăng nhập đầu trang (Họ tên, Lớp, Trường) tự viết hoa chuẩn và lọc hồ sơ đã lưu.",
      "-- Nâng cấp giao diện kính mờ trong suốt tối ưu trên cả máy tính và điện thoại."
    ]
  }
];
