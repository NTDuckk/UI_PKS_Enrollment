# UI_PKS_Enrollment

Chạy `API_Enrollment` trên cổng 5000 và chạy `npm run dev` trong thư mục này. Sau khi đăng nhập, chọn [Đăng ký khóa học](http://localhost:3040/upcoming-courses) trên sidebar.

Danh sách hiển thị khóa đang mở và khóa sẽ mở đăng ký trong 72 giờ tới theo giờ Việt Nam. Đăng ký thành công tạo một lượt `confirmed`. API kiểm tra chỗ còn lại và lưu lượt trong cùng transaction, rồi cập nhật số lượng. Các lượt `pending` còn lưu từ trước vẫn được tính vào sĩ số theo quy tắc của trang Admin.
