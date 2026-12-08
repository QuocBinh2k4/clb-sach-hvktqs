# Website CLB Sách & Hành Động — Học viện Kỹ thuật Quân sự (BAM HVKTQS)

Hệ thống website toàn diện dành cho **CLB Sách & Hành Động — Học viện Kỹ thuật Quân sự (BAM)**, hỗ trợ quản lý đầu sách, đăng ký mượn & trả sách trực tuyến, đăng tải quảng bá sự kiện hoạt động CLB, và cửa hàng móc khóa & bao lì xì gây quỹ kèm mã VietQR.

- **Fanpage CLB:** https://www.facebook.com/sachvahanhdongHVKTQS
- **Phòng CLB:** Phòng 412, Tầng 4, Tòa S9 mới — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)
- **Thời gian hoạt động:** Thứ 7 & Chủ Nhật (Cuối tuần)
- **Khẩu hiệu:** *Đọc sách — Tư duy để Hành động*

## Hướng dẫn Deploy miễn phí lên Vercel + Neon PostgreSQL

Dự án đã được cấu hình sẵn **Prisma PostgreSQL** và tệp `vercel.json` tự động tạo bảng + nạp dữ liệu mẫu ngay lần deploy đầu tiên!

### Bước 1: Tạo Database miễn phí trên Neon
1. Truy cập https://neon.tech và đăng nhập bằng GitHub.
2. Tạo Project mới (chọn Region: **Asia Pacific (Singapore)** cho tốc độ nhanh nhất ở Việt Nam).
3. Bấm **Connect** → copy chuỗi kết nối **Connection string** (`postgresql://...sslmode=require`).

### Bước 2: Deploy lên Vercel
1. Truy cập https://vercel.com → đăng nhập bằng GitHub → chọn **Add New… → Project**.
2. Chọn repository **`clb-sach-hvktqs`** → bấm **Import**.
3. Mở mục **Environment Variables** và thêm các biến sau:
   - `DATABASE_URL` = *(dán chuỗi PostgreSQL vừa copy từ Neon)*
   - `SESSION_SECRET` = *(nhập một chuỗi bí mật bất kỳ dài >= 24 ký tự)*
   - `NEXT_PUBLIC_VIETQR_BANK` = `MB` *(hoặc ngân hàng CLB)*
   - `NEXT_PUBLIC_VIETQR_ACCOUNT` = `0862711223` *(STK nhận quỹ CLB)*
   - `NEXT_PUBLIC_VIETQR_ACCOUNT_NAME` = `CLB SACH VA HANH DONG HVKTQS`
4. Bấm **Deploy** và chờ ~2 phút — website sẽ tự khởi tạo toàn bộ bảng, nạp 12 đầu sách, 7 sự kiện thật của BAM, 6 sản phẩm cửa hàng và tài khoản quản trị!

### Bước 3: Gắn Tên miền riêng (Custom Domain)
- Trong Vercel → **Settings → Domains** → nhập tên miền của CLB (vd: `bamhvktqs.id.vn`) và thêm 2 bản ghi DNS theo hướng dẫn (`A` → `76.76.21.21`, `CNAME www` → `cname.vercel-dns.com`).

## Tài khoản dùng thử mặc định (đổi mật khẩu/tạo Admin riêng sau khi deploy)

- **Admin (Ban Chủ nhiệm CLB):** `admin@bnamta.edu.vn` / `Admin@123`
- **Thành viên mẫu:** `hv.nguyenminh@mta.edu.vn` / `Member@123`
