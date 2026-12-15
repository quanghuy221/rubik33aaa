// =========================================================================
// FILE app.js — CHỨA TOÀN BỘ NHẬT KÝ CẬP NHẬT (CHANGELOG) CHO CUBEMASTER 3D
// Thêm phiên bản mới lên ĐẦU mảng CHANGELOG_LIST bên dưới.
// =========================================================================

var CHANGELOG_LIST = [
  {
    version: "v2.2",
    date: "15/12/2026",
    tag: "Fix hệ màu & Tối ưu 60fps",
    title: "Chuẩn Hóa Hệ Màu Rubik WCA, Sửa Lỗi F2L & Tối Ưu Mượt Mọi Máy",
    items: [
      "-- Sửa chuẩn 100% hệ màu Rubik WCA khi lật Vàng lên trên (Trước Xanh lá, Phải Cam, Trái Đỏ, Đáy Trắng) đồng bộ cả 2D SVG và 3D.",
      "-- Nút chuyển góc nhìn trên khối 3D tự động nhận diện đúng màu Trên / Đáy / Sau cho cả Timer và Studio 3D.",
      "-- Sửa lỗi đảo nhóm F2L 25-30 (Góc ở khe) và F2L 31-36 (Cạnh ở khe), tinh gọn thuật toán Cơ Bản b1, b7, b8, b9.",
      "-- Khắc phục lỗi click nhanh Tiến/Lùi 3D gây lệch bước và đồng bộ highlight khi bật Đảo U (AUF).",
      "-- Tối ưu lớp nền GPU & animation 3D đồng bộ VSync, nạp 100% Changelog từ app.js, mượt trên cả máy yếu và điện thoại."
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
