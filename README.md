# Ghi nhớ nhanh

Ứng dụng React Native nhỏ: nhập nội dung, bấm **Lưu** để hiển thị, bấm **Xóa** để làm lại.

## Chức năng

- Có tiêu đề, ô nhập, nút **Lưu**, nút **Xóa** và dòng hiển thị kết quả.
- **Lưu:** bỏ khoảng trắng đầu/cuối rồi hiển thị `Nội dung đã lưu: <giá trị>`. Nếu rỗng hoặc chỉ có khoảng trắng thì giữ nguyên kết quả cũ.
- **Xóa:** làm trống ô nhập, kết quả về `Chưa lưu nội dung`.
- Không dùng API, đăng nhập hay cơ sở dữ liệu.

## Cách chạy

**Cách 1: dùng Expo Snack**
1. Mở link Snack: *(điền link Snack)*
2. Xem ứng dụng ở khung xem trước (tab Web) hoặc quét mã QR bằng Expo Go.

**Cách 2: chạy cục bộ bằng Expo**
1. Cài Node.js, sau đó chạy `npx create-expo-app@latest`.
2. Đặt file `App.js` của repository này vào thư mục project vừa tạo.
3. Chạy `npx expo start`, rồi mở bằng Expo Go hoặc trình duyệt.

## Các thành phần chính

- `useState` với 2 state: `input` (chữ đang gõ) và `result` (dòng kết quả).
- Hàm `luu` và hàm `xoa` gắn vào hai nút.

## Cấu trúc

```
react-native-pretest/
├── App.js          # Mã nguồn ứng dụng
├── TRA_LOI.md      # Bài trả lời lý thuyết
├── README.md       # Cách chạy ứng dụng
└── evidence/       # Ảnh chạy thử
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```
