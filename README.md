# NihongoBoost

Nền tảng học tiếng Nhật trực tuyến: từ vựng, ngữ pháp, Kanji, đọc hiểu, nghe hiểu, thi thử và thư viện sách (PDF/EPUB/AZW3), có hệ thống phân quyền Admin / Giáo viên / Học viên.

## Kiến trúc

```
LTWEB_2/
├── backend/              Spring Boot API (Java 21, MySQL)
│   ├── src/main/java/com/nihongoboost/server/
│   │   ├── controller/   REST API (/api/auth, /api/admin/**, /api/srs)
│   │   ├── entity/       JPA entity (map trực tiếp bảng MySQL)
│   │   ├── repository/   Spring Data JPA repository
│   │   ├── security/     TokenService (HMAC), AuthInterceptor (chặn quyền)
│   │   └── config/       WebMvcConfig (CORS, static /uploads/**, interceptor)
│   └── uploads/          File người dùng upload (ảnh bìa, sách, audio...)
├── frontend/              Ứng dụng React duy nhất (Vite) — học viên + quản trị
│   └── src/
│       ├── components/           Giao diện học viên (UserLearningApp, các Module...)
│       └── components/admin/     Giao diện quản trị (Vocabulary/Grammar/Kanji/...Manager)
├── nihongoboost-admin/    (KHÔNG còn dùng — đã gộp hết vào frontend/, giữ lại làm tham khảo)
└── nihongoboost_db.sql    Bản dump dữ liệu mẫu để import vào MySQL
```

Chỉ có **một cổng chạy web duy nhất**: `frontend/` (cổng 5173). Sau khi đăng nhập, hệ thống tự động điều hướng theo vai trò — không cần chạy `nihongoboost-admin/` nữa.

## Công nghệ

- **Backend**: Spring Boot 4.1, Spring Data JPA, MySQL, Java 21 (chạy được với Java 17 bằng cờ `-Dmaven.compiler.release=17`, xem phần Lưu ý).
- **Frontend**: React 19 + Vite, `epubjs` (đọc EPUB trong trình duyệt), `xlsx` (import Excel hàng loạt).
- **Xác thực**: Token tự ký bằng HMAC-SHA256 (không cần Redis/session server, không mất hiệu lực khi restart backend), hạn dùng 7 ngày.

## Yêu cầu môi trường

- Java 21 (hoặc Java 17 + chạy kèm cờ bên dưới)
- Node.js + npm
- MySQL đang chạy ở `localhost:3306`

## Cài đặt & chạy

### 1. Database

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS nihongoboost_db CHARACTER SET utf8mb4;"
mysql -u root -p nihongoboost_db < nihongoboost_db.sql
```

Mặc định kết nối bằng user `root`, không mật khẩu (chuẩn Laragon/XAMPP mặc định). Nếu MySQL của bạn có đặt mật khẩu, **không sửa trực tiếp vào `application.properties`** (file này được commit lên git) — set biến môi trường trước khi chạy:

```bash
# Windows PowerShell
$env:DB_PASSWORD = "mat_khau_cua_ban"

# macOS/Linux
export DB_PASSWORD=mat_khau_cua_ban
```

(Tương tự có `DB_USERNAME` nếu user MySQL khác `root`.)

Nếu deploy ra ngoài máy dev cá nhân, cũng nên set thêm biến môi trường `TOKEN_SECRET` (chuỗi bí mật ký token đăng nhập) thay vì dùng giá trị mặc định có sẵn trong `application.properties` — giá trị mặc định chỉ để chạy thử local, không an toàn cho production.

### 2. Backend

```bash
cd backend
./mvnw spring-boot:run
```

Nếu máy chỉ có Java 17 (chưa có Java 21):

```bash
./mvnw -Dmaven.compiler.release=17 spring-boot:run
```

Backend chạy ở `http://localhost:8080`. Bảng trong MySQL tự động đồng bộ theo entity (`ddl-auto=update`) — không cần chạy migration tay.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Mở `http://localhost:5173`.

## Vai trò & phân quyền

| Vai trò | RoleID | Quyền |
|---|---|---|
| **Admin** | 1 | Toàn quyền: nội dung học + quản lý User/đổi vai trò |
| **Teacher** | 2 | Quản lý nội dung học (từ vựng, ngữ pháp, Kanji, đọc/nghe hiểu, đề thi, sách) — **không** vào được mục quản lý User |
| **Student** | 3 | Chỉ dùng trang học, không thấy/vào được khu quản trị |

Phân quyền được chặn **thật ở backend** (`AuthInterceptor`), không chỉ ẩn giao diện — gọi thẳng API cũng bị từ chối nếu sai quyền.

- Đăng nhập tại trang chủ (`/`). Admin/Teacher sau khi đăng nhập vào thẳng trang quản trị, có nút **"Xem Giao Diện Học Viên"** để xem thử/dùng luôn trang học mà không cần đăng xuất.
- Học viên đăng ký tài khoản mới qua form Đăng ký (tự động gán vai trò Student).
- Danh sách tài khoản mẫu: xem `accounts.md` (không đưa lên git, chứa mật khẩu thật — dùng lệnh SQL bên dưới nếu cần xem lại).

```sql
SELECT UserID, FullName, email, PasswordHash, RoleID, status FROM users;
```

## Tính năng chính

- **Từ vựng / Ngữ pháp / Kanji / JLPT**: quản lý CRUD theo cấp độ N5–N1, import hàng loạt qua Excel.
- **Đọc hiểu**: bài đọc có gạch chân từ vựng/Kanji/ngữ pháp tương tác (hover xem nghĩa).
- **Nghe hiểu**: upload file `.mp3` trực tiếp từ trang quản trị (nút "Tải lên MP3"), học viên nghe kèm transcript, chỉnh tốc độ phát.
- **Thư viện sách**: upload `.pdf` / `.epub` / `.azw3`.
  - PDF: đọc bằng trình xem PDF có sẵn của trình duyệt.
  - EPUB: đọc ngay trong trang bằng `epub.js`, có nút lật trang.
  - AZW3: định dạng độc quyền Kindle, không đọc được trong trình duyệt — hệ thống cho tải file về để mở bằng ứng dụng Kindle.
- **Spaced Repetition (SRS)**: ôn từ vựng theo thuật toán lặp lại ngắt quãng.
- **Phòng thi thử**: làm đề thi mô phỏng JLPT.

## Lưu ý

- Mật khẩu tài khoản hiện lưu dạng **plain text** trong database (không mã hoá) — chỉ phù hợp môi trường dev/học tập, không dùng cho production.
- `frontend/node_modules` và `nihongoboost-admin/node_modules` đang được commit thẳng vào git (không đúng chuẩn nhưng đang được giữ nguyên theo yêu cầu) — nếu sau này đổi ý bỏ ra khỏi git, mọi người cần chạy lại `npm install` sau khi `git pull`.
- Route API `/api/admin/**` phục vụ **cả** thao tác quản trị (ghi) lẫn lấy dữ liệu học (đọc) cho học viên — vì vậy interceptor chỉ chặn ghi (POST/PUT/DELETE) với Student, còn đọc (GET) thì ai đăng nhập cũng gọi được.
