---
title: "Bitsocial và Usenet"
description: "So sánh nhóm tin Usenet với cộng đồng Bitsocial về cách lập nhóm, kiểm duyệt phản hồi và duy trì thảo luận khi máy chủ ngừng hoạt động."
---

# Bitsocial và Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) là một mạng thảo luận công khai được chia theo chủ đề thành các nhóm gọi là nhóm tin. Hai người có thể đọc cùng một luồng thảo luận và trả lời nhau qua hai máy chủ tin khác nhau. Trong ứng dụng Bitsocial như [Seedit](/apps/seedit/), người đọc cũng có thể lấy bản sao của cùng một luồng thảo luận từ các nút ngang hàng khác nhau.

Sự khác biệt thể hiện khi có người trả lời. Trong một nhóm tin không cần kiểm duyệt trước, nhiều máy chủ có thể tiếp nhận bài mới một cách độc lập. Trên Bitsocial, mọi phản hồi đều được gửi đến nút riêng của cộng đồng để xét duyệt.

## Cách Usenet hoạt động

- **Nhóm tin.** Người đọc kết nối với một máy chủ tin và thấy các nhóm mà máy chủ đó cung cấp. Phần mềm đọc tin và máy chủ dùng giao thức [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) để trao đổi các bài đăng, gọi là bài tin.
- **Luồng thảo luận.** Mỗi bài tin có một `Message-ID` duy nhất. Phản hồi liệt kê mã định danh của các bài tin trước đó trong [trường tiêu đề `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) để phần mềm đọc tin có thể dựng lại mạch hội thoại.
- **Phân phối.** Máy chủ [chuyển tiếp bài tin](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) đến các máy chủ khác muốn nhận tin từ những nhóm đó. Một máy chủ có thể nhận cùng một bài tin qua nhiều đường khác nhau và dùng mã định danh của bài để loại bỏ các bản trùng lặp.
- **Kiểm duyệt.** Trong nhóm có kiểm duyệt, bài gửi đến cần được [kiểm duyệt viên](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) phê duyệt trước khi phân phối. Máy chủ cũng có thể tự lọc bài tin, kể cả trong nhóm không cần kiểm duyệt trước.

## Điểm khác biệt

### Lập nhóm

Giả sử bạn muốn lập một nhóm về sửa chữa máy thu thanh đời cũ. Bạn có thể thêm nhóm vào máy chủ tin của mình. [Thông điệp điều khiển `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) đề nghị các máy chủ khác cùng tạo nhóm đó. Mỗi bên vận hành máy chủ [tự quyết định có chấp nhận đề nghị hay không](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Nếu máy chủ đang dùng không cung cấp nhóm này, người đọc phải tìm cách khác để truy cập.

Trên Bitsocial, bạn tạo một [cặp khóa cộng đồng](/identity-and-ownership/), chạy nút của cộng đồng và chia sẻ địa chỉ. Người đọc có thể mở cộng đồng trực tiếp ngay cả khi chưa ứng dụng nào đưa cộng đồng vào [danh mục](/directories/).

### Ai có thể chặn thư rác

![Nhóm không kiểm duyệt — A hiện quảng cáo, B ẩn quảng cáo. Bitsocial — Nút chặn quảng cáo, A không thấy QC, B không thấy QC.](/img/diagrams/usenet.svg)

Nếu một máy chủ Usenet lọc bỏ quảng cáo của cửa hàng bán máy thu thanh, người đọc trên máy chủ khác vẫn có thể thấy quảng cáo đó. Trong nhóm có kiểm duyệt, kiểm duyệt viên có thể từ chối quảng cáo trước khi nó được phát tán.

Cộng đồng Bitsocial có thể áp dụng [thử thách](/custom-challenges/) cho từng phản hồi, chẳng hạn yêu cầu người đăng bài lần đầu giải mã captcha. Nếu nút từ chối một phản hồi thì phản hồi đó không bao giờ xuất hiện trong luồng thảo luận của cộng đồng. [Kiểm duyệt viên](/local-moderation/) cũng có thể gỡ bài sau khi đăng.

### Khi một máy chủ ngừng hoạt động

Nếu nhà cung cấp dịch vụ Usenet của bạn ngừng hoạt động, bạn có thể tiếp tục đăng bài qua một máy chủ khác có nhóm đó và cho phép đăng bài. Một số luồng thảo luận cũ có thể bị thiếu bài. Mỗi máy chủ có thể đặt [thời gian lưu trữ](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) khác nhau cho cùng một nhóm.

Nếu nút của cộng đồng Bitsocial ngoại tuyến, toàn bộ cộng đồng chuyển sang chế độ chỉ đọc. Các nút ngang hàng có thể [tiếp tục cung cấp phiên bản mới nhất](/content-persistence/) khi bản ghi đã ký còn hiệu lực. Chủ sở hữu có thể dùng cùng khóa và dữ liệu để khởi động lại nút trên một máy khác.

## So sánh

| Câu hỏi               | Usenet                                                                     | Bitsocial                                                                |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Loại hình             | Các nhóm tin công khai trên các máy chủ tin liên kết với nhau              | Mạng cộng đồng ngang hàng                                                |
| Định danh nhóm        | Tên dùng chung trên nhiều máy chủ                                          | Cặp khóa của cộng đồng                                                   |
| Cách tìm nhóm         | Các nhóm có trên máy chủ người đọc sử dụng                                 | Địa chỉ trực tiếp và danh mục của ứng dụng                               |
| Nơi lưu bài đăng      | Bản sao trên các máy chủ tham gia                                          | Nút cộng đồng và các nút ngang hàng chia sẻ nội dung của cộng đồng       |
| Ai tiếp nhận phản hồi | Máy chủ nhận bài đăng, cần phê duyệt nếu nhóm có kiểm duyệt                | Nút của cộng đồng                                                        |
| Chống thư rác         | Bộ lọc của máy chủ và tùy chọn kiểm duyệt theo nhóm                        | Mỗi cộng đồng tự chọn thử thách                                          |
| Gián đoạn dịch vụ     | Người đọc có thể chuyển sang máy chủ khác cung cấp nhóm đó                 | Bài mới phải chờ nút cộng đồng hoạt động trở lại                         |
| Đánh đổi chính        | Có nhiều cách đăng bài nhưng mỗi máy chủ có thể hiển thị lịch sử khác nhau | Một bộ quy tắc đăng bài chung nhưng phải kết nối được với một nút cụ thể |
