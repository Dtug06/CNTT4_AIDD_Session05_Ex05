# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | [Toàn văn khung lời giao](docs/request-revised.md). | Codex chuyển danh sách sang API, bỏ dữ liệu mẫu và giữ đúng ID phòng khi mở form. | Đối chiếu API, chụp trước/sau, bấm từng thẻ và gửi đặt thử. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Bản giao cũ dùng tên, ảnh, hồ sơ và số lịch mẫu. ID 4 không có trong API.
- Phát hiện bằng cách nào: Bấm Phòng Điều Hành cho thấy form hiển thị Phòng Sen. API chỉ trả ID 1, 2, 3.
- Đã xử lý và kiểm lại ra sao: Sau khi sửa đã đặt thử được cả ba phòng. Lượt sửa thực hiện trong hội thoại Codex hiện tại, chưa chạy lại bằng một hội thoại mới.

## Đối chiếu bản giao cũ

| STT | Điều kiểm | Đang thấy ở bản cũ | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng | Sao Mai, Titan, Sáng Tạo và ba phòng mẫu khác | Sen, Trúc, Mai | [Ảnh trước](evidence/05-truoc.jpg) và `GET /api/rooms` |
| 2 | Sức chứa | Titan 20, Sáng Tạo 12 | Trúc 10, Mai 20 | API trả Sen 6, Trúc 10, Mai 20 |
| 3 | Phạm vi | Ảnh mẫu, số lịch hôm nay, hồ sơ Nguyễn Minh Anh | Danh sách, sức chứa, nút đặt | [Trước](evidence/05-truoc.jpg) và [sau](evidence/05-sau.jpg) |
| 4 | Chọn phòng | Thẻ Điều Hành dùng ID 4 nhưng form hiển thị Sen | Chọn đúng ID trên thẻ thật | Thao tác web và API |

## Kiểm sau khi sửa

- Sen → chọn ID 1 → “Đã đặt phòng”.
- Trúc → chọn ID 2 → “Đã đặt phòng”.
- Mai → chọn ID 3 → “Đã đặt phòng”. [Ảnh form chọn sẵn Phòng Mai](evidence/05-form-phong-mai.jpg).
- Kiểm thử dữ liệu demo, xác nhận lịch và dọn các lịch kiểm thử sau đó.
