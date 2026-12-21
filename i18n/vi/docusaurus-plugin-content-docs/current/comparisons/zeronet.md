---
title: "Bitsocial và ZeroNet"
description: "So sánh ZeroNet và diễn đàn ZeroTalk với Bitsocial về cách các nút ngang hàng lưu trữ nội dung, quyền đăng bài, chống thư rác và điều xảy ra khi chủ sở hữu ngoại tuyến."
---

# Bitsocial và ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) cho phép khách truy cập trang web tải tệp của trang từ nhau rồi cung cấp lại cho người đến sau. Diễn đàn [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) chạy trên nền tảng này, có chủ đề thảo luận, trả lời và bình chọn ủng hộ tương tự [Seedit](/apps/seedit/).

Ở cả ZeroTalk lẫn Bitsocial, người đọc có thể giúp duy trì quyền truy cập vào cuộc thảo luận. Vậy khi nút của chủ sở hữu ngoại tuyến thì sao? Trên ZeroTalk, người đã có quyền vẫn đăng bài được qua các nút khác. Trên Bitsocial, người đọc vẫn có thể chia sẻ bản sao, nhưng phản hồi mới phải chờ nút cộng đồng hoạt động trở lại.

## Cách ZeroNet hoạt động

- **Trang web.** Địa chỉ trang được tạo từ khóa công khai. Chủ trang ký tệp `content.json` liệt kê các tệp của trang và giá trị băm tương ứng. Các nút kiểm tra chữ ký và giá trị băm trước khi nhận bản cập nhật. ZeroNet dùng định dạng địa chỉ và chữ ký của Bitcoin mà không ghi trang hay bản cập nhật lên chuỗi khối Bitcoin. Xem [Câu hỏi thường gặp về ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Tìm nút ngang hàng.** Ứng dụng ZeroNet trên máy người dùng hỏi các máy chủ theo dõi BitTorrent xem nút nào đang cung cấp trang. Ứng dụng tải tệp từ các nút đó, cung cấp lại cho khách khác và lấy phần thay đổi khi trang cập nhật. Trình duyệt mở giao diện web của ứng dụng cục bộ.
- **Nhiều tác giả.** Chủ trang có thể cho phép các khóa khác ký tệp trong những thư mục cụ thể. [Quy tắc về nội dung người dùng](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) của trang có thể giới hạn tên và kích thước tệp, chỉ định tổ chức cấp chứng chỉ được chấp nhận và chặn từng tác giả.
- **Bài đăng diễn đàn.** Trên [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), mỗi tác giả có một thư mục chứa tệp `data.json`. Khi họ trả lời, ứng dụng của họ [ghi và công bố bản cập nhật](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Các nút có thể tự xác minh chữ ký và chứng chỉ của tác giả theo quy tắc diễn đàn.

## Điểm khác biệt

### Ai chấp nhận câu trả lời?

![ZeroTalk — Tác giả → Tệp đã ký → Các nút xác minh. Bitsocial — Tác giả → Phản hồi đã ký → Nút xác minh.](/img/diagrams/zeronet.svg)

Chủ trang ZeroTalk đặt quy tắc từ trước. Sau khi tác giả có chứng chỉ từ một tổ chức được công nhận, tổ chức đó và chủ trang đều không cần ký từng câu trả lời. Nút có quy tắc của trang có thể nhận trực tiếp tệp mới của tác giả. Chủ trang vẫn quản lý thay đổi của chính trang đó, kể cả việc chọn tổ chức cấp chứng chỉ đáng tin cậy.

Trên Bitsocial, tác giả ký câu trả lời rồi gửi tới nút cộng đồng. Nút kiểm tra nội dung, thực hiện bước xác minh của cộng đồng rồi quyết định có nhận câu trả lời hay không. Các nút khác có thể phát tán kết quả, nhưng việc chia sẻ lại dữ liệu cộng đồng không cho họ quyền thay mặt cộng đồng nhận bài. Xem [Giao thức ngang hàng](/peer-to-peer-protocol/).

### Chống bài rác

[Cấu hình mẫu của ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) chấp nhận chứng chỉ từ `zeroid.bit` và `kxoid.bit`, với hạn mức mặc định 20.000 byte cho mỗi tác giả. Quy tắc có thể cấp thêm dung lượng cho một người hoặc cấm hẳn người đó. Dù có nhiều nút cung cấp diễn đàn, người mới vẫn cần một tổ chức cấp chứng chỉ được trang tin cậy. Trang ZeroNet khác có thể chọn quy tắc khác.

Người dùng Bitsocial có thể tạo cặp khóa trên thiết bị của mình. Mỗi cộng đồng có thể chạy mã riêng trước khi nhận bài. Chẳng hạn, cộng đồng có thể yêu cầu người đăng lần đầu giải CAPTCHA và miễn bước này cho người từng đóng góp. Xem [Tùy chỉnh thử thách chống bài rác](/custom-challenges/).

### Nội dung nào vẫn truy cập được?

Nút ZeroNet giữ bản sao cục bộ của trang, gồm cả mã hiển thị. Khách có thể mở lại các trang đã tải khi ngoại tuyến. Khách mới vẫn cần kết nối được với một nút có tệp.

Ở Bitsocial, cộng đồng và ứng dụng độc lập với nhau. [5chan](/apps/5chan/) và Seedit có thể hiển thị cùng một cộng đồng với bố cục khác nhau. Nếu nút cộng đồng dừng, các nút khác vẫn có thể cung cấp phiên bản cuối đã công bố khi bản ghi có chữ ký còn hiệu lực. Sau khi bản ghi hết hạn, người đọc biết mã định danh nội dung của bài vẫn có thể tải bài nếu có nút giữ bản sao. Xem [Bài đăng được lưu ở đâu và trong bao lâu](/content-persistence/).

### Trình duyệt

Thông thường ZeroNet chạy một ứng dụng khách riêng trên máy người truy cập. Ứng dụng Bitsocial có thể chạy nút ngang hàng ngay trong thẻ trình duyệt. Người dùng ứng dụng máy tính cũng có thể giúp phân phối nội dung của các cộng đồng họ đọc. Xem [Kết nối ngang hàng trong trình duyệt](/browser-p2p/).

## Tình trạng dự án

[Lần ghi thay đổi cuối](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) trên nhánh mặc định của kho mã ZeroNet gốc là ngày 25 tháng 1 năm 2021. Bài này so sánh phiên bản ứng dụng đó và ví dụ ZeroTalk ban đầu. Các nhánh phát triển độc lập như [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) có lịch sử riêng.

## So sánh

| Câu hỏi                    | ZeroNet và ZeroTalk                                                               | Bitsocial                                                        |
| -------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Phân loại                  | Trang web ngang hàng, kể cả diễn đàn                                              | Mạng cộng đồng ngang hàng                                        |
| Danh tính                  | Khóa trang và khóa tác giả có chứng chỉ trên ZeroTalk                             | Cặp khóa Ed25519 cho người dùng và cộng đồng                     |
| Nơi lưu bài                | Tệp tác giả do các nút cung cấp trang sao chép                                    | Nút cộng đồng và các nút chia sẻ lại nội dung                    |
| Ai nhận bài?               | Mỗi nút kiểm tra quy tắc có chữ ký của trang                                      | Nút cộng đồng                                                    |
| Chống bài rác              | Tổ chức cấp chứng chỉ được công nhận, giới hạn tệp và lệnh cấm trên ZeroTalk      | Từng cộng đồng chọn thử thách riêng                              |
| Nút chủ sở hữu ngoại tuyến | Tác giả có chứng chỉ vẫn đăng qua các nút khác                                    | Các nút có thể cung cấp bản sao, bài mới phải chờ                |
| Trình duyệt                | Giao diện web do ứng dụng cục bộ cung cấp                                         | Nút ngang hàng trong thẻ trình duyệt                             |
| Đánh đổi chính             | Chủ trang vắng mặt vẫn đăng được, nhưng người mới phụ thuộc vào bên cấp chứng chỉ | Kiểm tra linh hoạt từng bài, nhưng nút cộng đồng phải trực tuyến |
