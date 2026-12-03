# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B14
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

-Ô nhập dữ liệu (TextInput trong React Native, TextField trong Flutter). Chuỗi có thể rỗng, có khoảng trắng đầu/cuối, hoặc chỉ toàn khoảng trắng.
-Giao diện nhấn nút: Lưu và Xóa (Pressable hoặc ElevatedButton).

### 1.2. Các state và vai trò

inputValue: Lưu nội dung đang gõ, cập nhật mỗi lần nhập. Xóa thì đặt lại.
savedValue: Lưu nội dung đã xác nhận bằng nút Lưu, là dữ liệu vùng kết quả hiển thị.

### 1.3. Luồng nhập / Lưu / Xóa

-Khi nhập
  +Khi gõ vào ô nhập TextInput nhận sự kiện thay đổi và gửi lên.
  +Logic cập nhật inputValue. savedValue không đổi nên vùng kết quả không đổi.
-Khi nhấn Lưu
  +Nút Lưu nhận sự kiện nhấn.
  +Logic lấy trimmed = inputValue.trim(), rồi kiểm tra rỗng (đúng như ví dụ đăng nhập: "logic kiểm tra dữ liệu đầu vào có rỗng hay không").
  +Nếu trimmed rỗng: không làm gì. Nếu có nội dung: savedValue = trimmed.
  +State thay đổi thì giao diện được render lại và hiển thị kết quả mới.
-Khi nhấn Xóa
  +Nút Xóa nhận sự kiện nhấn.
  +Logic đặt inputValue = "" và savedValue = "".
 Giao diện render lại: ô nhập trống, kết quả "Chưa lưu nội dung".

### 1.4. Đầu vào không hợp lệ và cách xử lý

-Tình huống: Người dùng đã lưu abc, sau đó xóa hết chữ trong ô, gõ vài dấu cách (" ") rồi bấm Lưu.
-Cách xử lý: " ".trim() trả về "" nên bị coi là không hợp lệ. Logic dừng lại, không ghi đè savedValue, và vùng kết quả vẫn hiển thị abc. Phải trim() trước khi kiểm tra rỗng, nếu không chuỗi toàn khoảng trắng vẫn lọt qua và bị lưu.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): -link expo snack: https://snack.expo.dev/@kiet06/appjs   -link github: https://github.com/Kiet-06/react-native-pretest/blob/main/App.js

### Ghi chú triển khai

Em làm trên Expo Snack, chạy ở tab Web.
Có 2 state: một cái lưu chữ đang gõ, một cái lưu dòng kết quả.
Bấm Lưu thì bỏ khoảng trắng hai đầu, nếu trống thì không đổi kết quả cũ.
Bấm Xóa thì ô nhập trống và kết quả về "Chưa lưu nội dung".
Em đã thử nhập chữ, nhập toàn dấu cách và bấm Xóa, đều chạy đúng.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

-Dòng 6 có lỗi
-Cần sửa: onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

-Khi chạy thử, ứng dụng báo lỗi
-Nguyên nhân: increase() có () nên hàm bị lỗi ngay lúc giao diện được vẽ, chứ không đợi người dùng bấm nút.

### 3.3. Cách sửa

Cần sửa: onPress={() => increase()}

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Mở ứng dụng, ô nhập trống, kết quả hiện "Chưa lưu nội dung". Nhập Alo.

**Hành động:**

Bấm nút Lưu.

**Kết quả mong đợi:**

Kết quả hiện Nội dung đã lưu: Alo

**Kết quả quan sát:**

Hiển thị đúng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Nhập Alo, sau đó xóa hết chữ trong ô nhập.

**Hành động:**

Bấm nút Lưu.

**Kết quả mong đợi:**

Kết quả vẫn là Nội dung đã lưu: Alo, không bị ghi đè hay xóa.

**Kết quả quan sát:**

Hiển thị đúng

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Nhập dấu cách " " vào ô nhập.

**Hành động:**

Bấm nút Lưu.

**Kết quả mong đợi:**

Không hiển thị.

**Kết quả quan sát:**

Đúng

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Nhập Alo vào ô nhập

**Hành động:**

Bấm nút Xóa.

**Kết quả mong đợi:**

Ô nhập trống, kết quả quay về "Chưa lưu nội dung".

**Kết quả quan sát:**

Hiển thị đúng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/Kiet-06/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
