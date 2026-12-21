---
title: "Bitsocial và Aether"
description: "So sánh các bảng thảo luận ngang hàng của Aether với Bitsocial về bầu điều hành viên, lọc cục bộ, bằng chứng công việc và thời gian lưu bài."
---

# Bitsocial và Aether

[Aether](https://getaether.net/) là ứng dụng thảo luận ngang hàng có các bảng theo chủ đề, hội thoại theo luồng và bình chọn. Giống như [Seedit](/apps/seedit/), ứng dụng này cho phép lập cộng đồng mà không cần xin nhà vận hành nền tảng cấp chỗ lưu trữ.

Quyết định của điều hành viên có tác động khác nhau ở hai hệ thống. Trên Aether, hai người có thể giữ bản sao giống nhau của một luồng nhưng ẩn các câu trả lời khác nhau. Trên Bitsocial, nút cộng đồng quyết định ngay từ đầu câu trả lời nào được đưa vào luồng.

## Cách Aether hoạt động

- **Sao chép.** Các nút Aether cố giữ bản sao văn bản gần đây trên mạng, kể cả bài ở những bảng người đọc chưa từng mở. Chúng trao đổi phần thay đổi khi kết nối. Mỗi ứng dụng khách tự dựng giao diện bảng và luồng từ dữ liệu chung đó. Xem [Tổng quan kỹ thuật Aether](https://getaether.net/docs/tech/).
- **Danh tính và bài rác.** Người dùng ký đóng góp bằng cặp khóa. Mỗi thay đổi, kể cả phiếu bầu, còn kèm bằng chứng công việc dựa trên Hashcash. Bên gửi tốn thời gian tính toán để tạo bằng chứng, các nút kiểm tra trước khi nhận thay đổi.
- **Lưu trữ.** Ứng dụng khách [mặc định giữ 180 ngày](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) lịch sử mạng và lịch sử cục bộ. Khi chạm giới hạn thời gian hoặc dung lượng, nút bắt đầu bỏ nội dung có lần tương tác cuối xa nhất.
- **Điều hành.** Người lập bảng có thể chỉ định điều hành viên. Thao tác của họ được ghi vào nhật ký công khai. Người đọc có thể vô hiệu hóa một điều hành viên trên máy mình. Trong [mô hình điều hành](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) của Aether, lựa chọn của người đọc được ưu tiên hơn mặc định của bảng.

## Điểm khác biệt

### Điều gì xảy ra khi điều hành viên gỡ câu trả lời?

![Aether — Người đọc chọn (A thấy phản hồi, B ẩn phản hồi). Bitsocial — Duyệt yêu cầu xóa (A thấy đã xóa, B thấy đã xóa).](/img/diagrams/aether.svg)

Giả sử một điều hành viên gỡ câu trả lời vì lạc đề. Aether phân phối thao tác điều hành cùng cuộc thảo luận. Câu trả lời bị ẩn với người đọc tin tưởng điều hành viên đó. Người đã vô hiệu hóa họ vẫn thấy câu trả lời trong bản sao của mình. Cả hai vẫn có thể ở cùng bảng.

Trên Bitsocial, nút cộng đồng đối chiếu yêu cầu có chữ ký của điều hành viên với vai trò do chủ cộng đồng giao. Nếu chấp nhận gỡ, cộng đồng công bố thay đổi cho mọi người. Người đã lưu câu trả lời gốc có thể vẫn giữ bản sao. Từng ứng dụng cũng có thể lọc nội dung hiển thị. Xem [Điều hành cục bộ](/local-moderation/).

### Ai chọn điều hành viên?

[Quy tắc bầu cử](https://getaether.net/docs/faq/voting_and_elections/) của Aether mô tả cơ chế bỏ phiếu liên tục. Người đóng góp có thể bầu hoặc bãi nhiệm điều hành viên. Phiếu công khai có hiệu lực sáu tháng, kết quả trở thành mặc định cho người chưa tự chọn. [Thẻ bầu cử trong mã nguồn ứng dụng khách đã công bố](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) vẫn chỉ chứa thông báo tạm. Phần hỏi đáp mô tả quy trình dự kiến nhưng phiên bản thẻ này chưa cho bỏ phiếu.

Trên Bitsocial, chủ cộng đồng chọn điều hành viên của cộng đồng mình. Hai cộng đồng với hai nhóm điều hành khác nhau có thể cạnh tranh cùng chủ đề trong [danh mục](/directories/) của ứng dụng. Nếu cộng đồng khác giành được đường dẫn `/s/funny` trên Seedit, khách mới sẽ đến đó. Cộng đồng cũ vẫn giữ điều hành viên, bài đăng và địa chỉ.

### Chặn bài rác ở đâu?

Aether khiến việc đăng hàng loạt tốn kém vì mỗi thay đổi đòi hỏi tính toán. Khi bài vượt qua kiểm tra của mạng, các nút có thể sao chép dù người đọc ẩn bài. Trên Bitsocial, từng cộng đồng có thể đặt [thử thách](/custom-challenges/) khác nhau trước khi bài vào bảng tin. Nơi này yêu cầu CAPTCHA, nơi khác kiểm tra danh sách cho phép. Bài bị từ chối không xuất hiện trong dữ liệu cộng đồng công bố.

### Người đọc phải lưu gì?

Việc sao chép rộng rãi của Aether giúp người đọc mở bảng khác từ dữ liệu có sẵn trên đĩa. Khi mới cài đặt, ứng dụng cũng phải đồng bộ nhiều hoạt động ngoài phạm vi người đọc đăng ký.

Ứng dụng khách Bitsocial tải các cộng đồng và luồng mà người đọc mở. Nút cộng đồng và các nút chia sẻ lại nội dung cung cấp dữ liệu đó. Mỗi cộng đồng chọn chính sách lưu trữ riêng nên bảng hình ảnh có bài tồn tại ngắn hạn và diễn đàn có lịch sử nhiều năm có thể dùng chung giao thức. Để đăng bài mới cần kết nối được với nút cộng đồng. Xem [Bài đăng được lưu ở đâu và trong bao lâu](/content-persistence/).

## Tình trạng dự án

Mục cuối trong [nhật ký thay đổi bản máy tính](https://getaether.net/docs/changelog/) của Aether là `2.0.0.dev.15` từ tháng 11 năm 2020. Nhánh mặc định của ứng dụng khách gốc có [lần ghi thay đổi cuối](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) vào tháng 7 năm 2021. Chưa rõ còn bao nhiêu nút trao đổi bài.

## So sánh

| Câu hỏi             | Aether                                                                              | Bitsocial                                                                 |
| ------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Phân loại           | Ứng dụng thảo luận ngang hàng                                                       | Mạng cộng đồng ngang hàng                                                 |
| Danh tính           | Cặp khóa người dùng                                                                 | Cặp khóa Ed25519 cho người dùng và cộng đồng                              |
| Dữ liệu mỗi nút giữ | Văn bản gần đây trên các bảng                                                       | Nội dung cộng đồng nút đọc hoặc chia sẻ                                   |
| Đăng bài            | Các nút trao đổi trực tiếp thay đổi có chữ ký                                       | Nút cộng đồng nhận hoặc từ chối từng bài                                  |
| Chống bài rác       | Bằng chứng công việc cho mỗi thay đổi                                               | Thử thách do cộng đồng chọn                                               |
| Điều hành           | Thao tác công khai mà người đọc có thể bỏ qua trên máy mình                         | Chủ cộng đồng giao vai trò, nút cộng đồng thi hành quyết định             |
| Lưu trữ             | Mặc định 180 ngày, tùy giới hạn cục bộ                                              | Từng cộng đồng tự đặt chính sách                                          |
| Trình duyệt         | Ứng dụng máy tính tích hợp nút                                                      | Nút ngang hàng trong thẻ trình duyệt                                      |
| Đánh đổi chính      | Người đọc chọn được điều hành viên, nhưng nút sao chép cả thảo luận không liên quan | Người đọc tải có chọn lọc, nhưng đăng bài mới phụ thuộc vào nút cộng đồng |
