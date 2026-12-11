# Lời giao mới — Phòng họp

- **Màn và tài liệu:** Sửa màn Phòng họp trong `ex05/app`, xem `docs/design/` để tham khảo bố cục thẻ.
- **Phạm vi:** Chỉ hiện danh sách phòng, sức chứa và nút Đặt phòng này. Từ mỗi thẻ, mở form hiện có và chọn sẵn đúng ID phòng. Khi API đang tải, lỗi hoặc rỗng, hiện trạng thái tương ứng.
- **Nguồn dữ liệu:** Dùng `GET /api/rooms` cho ID, tên và sức chứa. Kiểm tra phòng tồn tại trước khi lưu lịch và trả lỗi có thể đọc nếu dữ liệu không hợp lệ.
- **Khi mâu thuẫn:** Yêu cầu nghiệp vụ và dữ liệu API được ưu tiên. Mockup chỉ định hướng bố cục.

Không dựng: phòng, sức chứa, ảnh và số lịch mẫu; hồ sơ người dùng mẫu; thống kê hoặc các chức năng chỉ xuất hiện trong mockup. Giữ màn Lịch của tôi. Chạy build, đối chiếu API và đặt thử từ từng thẻ phòng thật.
