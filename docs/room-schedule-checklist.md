# Lịch theo phòng - audit checklist

| Yêu cầu trong `AGENTS.md` | Kết quả | Thao tác kiểm tra |
|---|---|---|
| Tuân theo cấu trúc màn React hiện có và dùng style trong `src/styles.css`. | PASS | Mở màn trong ứng dụng đang chạy; xác nhận trang dùng layout hiện có, thẻ lịch và trạng thái rỗng cùng style trong `src/styles.css`. |
| Lấy danh sách phòng từ `/api/rooms`, không tự mã hóa dữ liệu phòng. | PASS | Tải màn Lịch theo phòng; danh sách chọn hiển thị Phòng Sen, Phòng Trúc, Phòng Mai từ API `GET /api/rooms`. |
| Lấy lịch từ `/api/bookings`, không tự tạo dữ liệu lịch trên giao diện. | PASS | Chọn lần lượt các phòng; màn gọi `GET /api/bookings?roomId=...` và hiển thị các lịch trả về từ API. |
| Kiểm tra `response.ok`; hiển thị trạng thái tải và lỗi khi gọi API. | PASS | Kiểm tra hai luồng tải trong mã màn mới có kiểm tra `response.ok`, trạng thái tải và thông báo lỗi; mở màn với các API khả dụng để xác nhận dữ liệu tải thành công. |
| Chỉ hiển thị lịch chưa hủy; API danh sách đã loại lịch có `cancelled_at`. | PASS | Xác nhận truy vấn danh sách lọc `cancelled_at IS NULL`; tạm hủy lịch Phòng Trúc qua API, thấy trạng thái rỗng trên UI, sau đó tạo lại lịch tương đương và xác nhận nó xuất hiện lại. |
| Giữ thứ tự lịch theo ngày rồi giờ bắt đầu như dữ liệu API. | PASS | So sánh kết quả `GET /api/bookings` với thứ tự sắp xếp ngày và giờ bắt đầu; endpoint vẫn trả thứ tự này sau khi thêm bộ lọc phòng. |
| Hiển thị ngày theo `Thứ..., dd/mm` và giờ theo `HH:mm` như màn Lịch của tôi. | PASS | Kiểm tra thẻ lịch trên UI: ví dụ `Thứ Hai, 14/12 · 09:00–10:00`; kiểm tra cả giờ kết thúc. |
| Khi danh sách rỗng, hiển thị thông báo trạng thái rỗng rõ ràng. | PASS | Tạm hủy lịch duy nhất của Phòng Trúc rồi chọn phòng đó; UI hiển thị “Phòng này chưa có lịch đặt phòng.”; sau đó khôi phục lịch. |
| Màn chỉ xem không có thao tác tạo, hủy hoặc đổi lịch. | PASS | Kiểm tra UI Lịch theo phòng với lịch có dữ liệu: chỉ có bộ chọn phòng và nội dung lịch, không có nút tạo, hủy hoặc đổi lịch. |
| Không làm thay đổi hành vi ba màn Phòng họp, Đặt phòng và Lịch của tôi. | PASS | Mở Phòng họp và xác nhận danh sách; tạo lịch thử ở Đặt phòng và thấy thông báo thành công; thấy lịch trong Lịch của tôi rồi hủy lịch thử qua luồng xác nhận. |
