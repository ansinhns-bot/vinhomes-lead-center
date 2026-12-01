# Nguyễn Tuấn Sinh – Vinhomes Lead Center

Website tĩnh ưu tiên mobile, gồm trang chủ, 4 landing page dự án, form thu lead, công cụ mô phỏng vốn vay và khu vực CRM quản trị. Frontend chạy trên GitHub Pages; Supabase lưu dữ liệu và xác thực admin; Google Apps Script đồng bộ lead sang Google Sheets.

## 1. Cấu trúc

- `index.html`: trang chủ và form lead.
- `projects/*.html`: 4 trang dự án (Hạ Long Xanh, Hải Vân Bay, King Park, Global Gate).
- `privacy.html`: chính sách quyền riêng tư mẫu, cần rà soát trước khi public.
- `admin.html`: CRM quản trị (đăng nhập Supabase Auth, lọc, cập nhật trạng thái/ghi chú, xuất CSV).
- `assets/js/config.js`: thương hiệu, hotline, Zalo, danh mục dự án và cấu hình Supabase.
- `supabase/schema.sql`: bảng leads, bảng admin và RLS.
- `supabase/functions/lead-intake/`: API nhận lead, lưu Supabase và đồng bộ Google Sheets.
- `google-apps-script/Code.gs`: endpoint ghi dữ liệu vào Google Sheets.

## 2. Thông tin cần thay trước khi public

1. Ảnh chân dung thật: thay `assets/images/profile-placeholder.svg` bằng ảnh đã được bạn chọn, đặt tên `profile.jpg`; sửa `index.html` để trỏ tới `assets/images/profile.jpg`.
2. Ảnh dự án: chỉ dùng ảnh/phối cảnh/tư liệu được phép sử dụng. Điền URL ảnh trong `assets/js/config.js` ở trường `image` từng dự án. Nếu dùng file cục bộ, đặt file trong `assets/images/` và dùng đường dẫn tương đối phù hợp.
3. Kiểm tra lại hotline/Zalo trong `assets/js/config.js`.
4. Điền ngày cập nhật và tài liệu được phép công bố cho mọi giá/chính sách trước khi bổ sung. Bản dựng hiện tại cố ý không hardcode bảng giá cũ vì các mức giá/chính sách trên website trước đây cần được xác nhận lại.
5. Chưa bật quảng cáo/Pixel cho tới khi có chính sách quyền riêng tư và cấu hình đồng ý cookie phù hợp.

## 3. Cấu hình Supabase (CRM + lưu lead)

1. Tạo project tại Supabase.
2. Mở SQL Editor, chạy toàn bộ `supabase/schema.sql`.
3. Trong Authentication > Users, tạo tài khoản email/mật khẩu quản trị.
4. Sao chép UUID tài khoản vừa tạo, hoặc chạy câu lệnh mẫu trong `schema.sql` với email quản trị để thêm user vào `public.app_admins`.
5. Trong Project Settings > API, lấy Project URL và publishable/anon key. Điền vào `assets/js/config.js`:
   - `supabaseUrl`
   - `supabaseAnonKey`
6. Cài Supabase CLI, đăng nhập và liên kết project:

   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase functions deploy lead-intake
   supabase secrets set SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
   ```

   Chỉ đặt `SERVICE_ROLE_KEY` trong secrets của Supabase Edge Function. Tuyệt đối không đưa key này vào `config.js`, GitHub Pages hoặc trình duyệt.
7. Điền URL function vào `leadEndpoint` trong `assets/js/config.js`:

   `https://YOUR_PROJECT.supabase.co/functions/v1/lead-intake`
8. Đăng nhập CRM tại `/admin.html` bằng user đã tạo và được thêm vào `app_admins`.

## 4. Đồng bộ Google Sheets

1. Tạo một Google Sheet trống.
2. Mở Extensions > Apps Script, dán nội dung `google-apps-script/Code.gs`.
3. Deploy > New deployment > Web app.
4. Execute as: Me. Who has access: Anyone (endpoint nhận dữ liệu công khai; chỉ triển khai nếu bạn chấp nhận rủi ro này và đã giới hạn/giám sát endpoint). Với yêu cầu bảo mật cao hơn, dùng Apps Script xác thực bằng secret riêng hoặc chuyển sang Google API service account qua backend.
5. Sao chép Web app URL.
6. Thiết lập secret trong Supabase:

   ```bash
   supabase secrets set GOOGLE_SHEETS_WEBHOOK_URL="YOUR_APPS_SCRIPT_WEB_APP_URL"
   ```

7. Deploy lại function. Lead vẫn được lưu trong Supabase nếu Sheets tạm lỗi; trường `sheetSynced` phản ánh kết quả đồng bộ.

## 5. Đưa lên GitHub Pages

1. Giải nén thư mục này.
2. Tạo repository GitHub mới hoặc thay nội dung repository hiện tại sau khi sao lưu.
3. Đẩy toàn bộ nội dung trong thư mục `vinhomes-lead-center` lên nhánh `main` ở thư mục gốc repository.
4. Vào Settings > Pages, chọn Deploy from a branch > `main` > `/ (root)`.
5. URL dự kiến nếu giữ tên repository cũ: `https://ansinhns-bot.github.io/bang-hang-Vinhomes/`.
6. Kiểm tra trang chủ, 4 trang dự án, form, CRM và các nút gọi/Zalo trên cả desktop và điện thoại.

## 6. Trạng thái CRM

- `new`: Mới
- `contacted`: Đã liên hệ
- `qualified`: Đủ điều kiện
- `appointment`: Đã hẹn
- `won`: Thành công
- `lost`: Không tiếp tục

CRM hỗ trợ tìm kiếm, lọc trạng thái, cập nhật trạng thái/ghi chú và xuất CSV.

## 7. Kiểm thử trước khi chạy quảng cáo

- Gửi một lead thử với số điện thoại của bạn và kiểm tra có xuất hiện trong Supabase.
- Kiểm tra lead có được đồng bộ sang Google Sheets không.
- Đăng nhập admin bằng tài khoản không có trong `app_admins` để chắc chắn không đọc được dữ liệu.
- Kiểm tra form trên điện thoại, số điện thoại sai định dạng, bỏ trống đồng ý và gửi lặp.
- Kiểm tra CTA gọi điện/Zalo, UTM và trang dự án.
- Thêm rate limiting/CAPTCHA (ví dụ Cloudflare Turnstile) trước khi chạy quảng cáo quy mô lớn. Edge Function đã có nhánh xác minh Turnstile nếu đặt secret `TURNSTILE_SECRET`, nhưng giao diện widget/token cần được tích hợp thêm trước khi bật secret.
- Đổi `Access-Control-Allow-Origin: *` trong `supabase/functions/_shared/cors.ts` thành domain chính thức khi triển khai production rồi deploy lại function.

## 8. Lưu ý về nội dung và pháp lý

Đây là website tư vấn cá nhân, không phải website chính thức của Vinhomes. Không sử dụng logo/nhận diện khiến khách hiểu nhầm về quan hệ đại diện. Chỉ dùng cụm từ “độc quyền”, “quỹ ngoại giao”, “giá gốc”, “pháp lý 100%” hoặc cam kết lợi nhuận khi có tài liệu hợp lệ chứng minh. Giá, chính sách, tiến độ, quy hoạch và tình trạng sản phẩm phải có nguồn và ngày cập nhật. Mọi hình ảnh dự án phải được cấp quyền hoặc được phép sử dụng.

## 9. Giới hạn bản bàn giao

Bộ mã nguồn đã có giao diện và luồng tích hợp, nhưng chưa thể nhận lead thật cho tới khi bạn tạo/cấu hình Supabase và Google Apps Script, điền endpoint/keys, thêm tài khoản admin và deploy. Chưa tích hợp Google Analytics, Meta Pixel, Turnstile widget hoặc các tài liệu bảng giá thực tế. Không gửi thông tin đăng nhập hoặc service-role key trong cuộc trò chuyện.
