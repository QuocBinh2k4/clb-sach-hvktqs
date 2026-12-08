# Website CLB Sách và Hành động — Học viện Kỹ thuật Quân sự (HVKTQS)

Hệ thống website toàn diện dành cho **CLB Sách và Hành động — Học viện Kỹ thuật Quân sự (MTA)**, hỗ trợ quản lý đầu sách, đăng ký mượn & trả sách trực tuyến, đăng tải quảng bá sự kiện hoạt động CLB, và cửa hàng móc khóa & bao lì xì gây quỹ kèm mã VietQR.

Fanpage CLB: https://www.facebook.com/sachvahanhdongHVKTQS

## Tính năng chính

1. **Thư viện Sách & Mượn/Trả trực tuyến (`/books`, `/books/[id]`, `/account`)**
   - Tra cứu sách theo tên, tác giả, mã sách, thể loại và lọc sách đang còn sẵn.
   - Thành viên đăng ký/đăng nhập tài khoản (Họ tên, Mã HV/SV, Lớp/Đơn vị, SĐT) để gửi phiếu mượn sách (7 / 14 / 21 ngày).
   - Theo dõi hạn trả, gửi lịch hẹn trả sách trực tuyến và hủy yêu cầu đang chờ duyệt ngay trên trang tài khoản.

2. **Sự kiện & Hoạt động Quảng bá CLB (`/events`, `/events/[slug]`)**
   - Đăng tải và phân loại sự kiện sắp diễn ra / đã diễn ra (Hội sách, Tọa đàm, Sinh hoạt CLB, Gây quỹ...).
   - Form đăng ký tham gia sự kiện (RSVP) trực tiếp trên web, kết nối Fanpage Facebook CLB.

3. **Cửa hàng Gây quỹ — Móc khóa & Bao Lì Xì (`/shop`, `/checkout`)**
   - Trưng bày móc khóa CLB, bộ bao lì xì Tết, combo tiết kiệm kèm tồn kho.
   - Giỏ hàng trượt (Cart Drawer) tiện lợi, đặt hàng trực tuyến (nhận tại Phòng 412, Tầng 4, Tòa S9 mới vào Thứ 7 & Chủ Nhật, hoặc giao hàng).
   - Tự động sinh mã **VietQR** đúng số tiền và nội dung chuyển khoản theo mã đơn hàng.

4. **Trang Quản trị Ban Chủ nhiệm (`/admin`)**
   - Dashboard thống kê tổng quan: đầu sách, bản in, phiếu chờ duyệt/hẹn trả/quá hạn, doanh thu gây quỹ.
   - Duyệt & bàn giao sách, xác nhận trả sách, gia hạn +7 ngày, từ chối phiếu mượn.
   - Thêm / sửa / xóa đầu sách, sự kiện, sản phẩm móc khóa & lì xì (hỗ trợ tải ảnh trực tiếp từ máy).
   - Xem danh sách người đăng ký từng sự kiện và quản lý trạng thái thanh toán / giao nhận đơn hàng.

## Hướng dẫn chạy cục bộ

```bash
# 1. Cài đặt thư viện
npm install

# 2. Khởi tạo cơ sở dữ liệu SQLite và nạp dữ liệu mẫu
npm run db:setup

# 3. Chạy máy chủ phát triển
npm run dev
```

Mở trình duyệt tại: `http://localhost:3000`

## Tài khoản dùng thử (dữ liệu mẫu)

- **Admin (Ban Chủ nhiệm CLB):** `admin@bnamta.edu.vn` / `Admin@123`
- **Thành viên mẫu:** `hv.nguyenminh@mta.edu.vn` / `Member@123`

## Cấu hình tài khoản nhận VietQR

Chỉnh sửa các biến môi trường trong file `.env`:

```env
NEXT_PUBLIC_VIETQR_BANK="MB"
NEXT_PUBLIC_VIETQR_ACCOUNT="0368236236"
NEXT_PUBLIC_VIETQR_ACCOUNT_NAME="CLB SACH VA HANH DONG HVKTQS"
NEXT_PUBLIC_FACEBOOK_URL="https://www.facebook.com/sachvahanhdongHVKTQS"
```
