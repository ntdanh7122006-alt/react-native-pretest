# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18A07
- Mã lớp: CDCNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Đầu vào là nội dung người dùng nhập. Giao diện hiển thị ô nhập, nút Lưu, nút Xóa và kết quả sau khi lưu.

### 1.2. Các state và vai trò

inputText: Lưu nội dung đang nhập.
 savedText: Lưu nội dung sau khi nhấn nút Lưu.

### 1.3. Luồng nhập / Lưu / Xóa

Nhập nội dung vào ô văn bản, nhấn Lưu để hiển thị kết quả. Nhấn Xóa để xóa nội dung và kết quả đã lưu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Người dùng để trống nội dung hoặc chỉ nhập khoảng trắng. Ứng dụng thông báo yêu cầu nhập nội dung hợp lệ và không lưu dữ liệu.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@ntdanh/baikt

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() được gọi ngay khi ứng dụng hiển thị, khiến count tự tăng mà không cần nhấn nút. Nguyên nhân là gọi hàm trực tiếp trong onPress thay vì truyền hàm.

### 3.3. Cách sửa

onPress={increase}.

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống

**Hành động:**

Nhập "Xin chào Danh" nhấn Lưu

**Kết quả mong đợi:**

Hiện "Nội dung đã lưu: Xin chào Danh"

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống

**Hành động:**

Nhấn Lưu

**Kết quả mong đợi:**

Chưa lưu nội dung

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có dấu cách

**Hành động:**

Nhấn Lưu

**Kết quả mong đợi:**

Không lưu nội dung khoảng trắng

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung "Xin chào Danh".

**Hành động:**

Nhấn Xóa

**Kết quả mong đợi:**

Ô nhập trống, hiện "Chưa lưu nội dung

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/ntdanh7122006-alt/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
