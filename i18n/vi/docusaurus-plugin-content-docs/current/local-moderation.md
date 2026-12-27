---
title: Kiểm duyệt cục bộ, không phải lệnh cấm toàn cầu
description: Bitsocial có nghĩa là gì khi nói rằng việc kiểm duyệt vẫn mang tính cục bộ.
---

# Kiểm duyệt cục bộ, không phải lệnh cấm toàn cầu

Bitsocial không bị kiểm duyệt. Đó là sự kiểm duyệt mà không cần có quản trị viên cấp cao cấp giao thức.

Chủ sở hữu cộng đồng vẫn đặt ra các quy tắc cho không gian riêng của họ. Ứng dụng vẫn quyết định những gì họ lập chỉ mục, xếp hạng hoặc làm nổi bật. Những gì Bitsocial không bao gồm là cơ quan toàn cầu có thể tịch thu một cộng đồng hoặc xóa danh tính khỏi chính mạng đó.

Để có hướng dẫn bằng tiếng Anh rộng hơn về quyền sở hữu, xuất bản, thử thách và chữ ký của người kiểm duyệt, hãy đọc [Giải thích đầy đủ về giao thức Bitsocial](./layman-protocol-explanation.md).

## Cách thức hoạt động của sự kiểm duyệt

- Chủ sở hữu cộng đồng có thể kiểm duyệt cộng đồng đó
- Ứng dụng có thể chọn nội dung nó lập chỉ mục hoặc hiển thị
- Người dùng có thể chuyển sang cộng đồng khác hoặc ứng dụng khác

Nếu một ứng dụng lọc bạn thì ứng dụng khác vẫn có thể chọn hiển thị cho bạn. Nếu một cộng đồng từ chối bạn, cộng đồng khác có thể chấp nhận bạn hoặc bạn có thể tạo cộng đồng của riêng mình.

![Một bài đã đăng — Ứng dụng A → Bài bị lọc, Ứng dụng B → Bài hiển thị](/img/diagrams/local-moderation.svg)

## Vai trò và quyền trong cộng đồng

Các giá trị `owner`, `admin` và `moderator` trong `community.roles` cấp quyền thực tế trong phạm vi một cộng đồng. Trong pkc-js 0.0.101, nút cộng đồng kiểm tra các bản tin có chữ ký nhận qua pubsub như sau.

| Thao tác                                                          | Điều hành viên | Quản trị viên | Chủ sở hữu |
| ----------------------------------------------------------------- | -------------- | ------------- | ---------- |
| Kiểm duyệt nội dung như xóa bài, khóa chủ đề và duyệt bài chờ     | Có             | Có            | Có         |
| Sửa thuộc tính công khai như tiêu đề, mô tả, quy tắc và tính năng | Không          | Có            | Có         |
| Thay đổi `community.roles`                                        | Không          | Không         | Có         |
| Sửa trường cũ `address`                                           | Không          | Không         | Có         |
| Sửa `community.settings` riêng tư, gồm cả cấu hình thử thách      | Không          | Không         | Không      |

Kiểm duyệt dùng `createCommentModeration()`. Chỉnh sửa thông tin công khai của cộng đồng dùng `createCommunityEdit()`. Cả hai đều là bản tin có chữ ký và vẫn phải qua bước bắt tay thử thách của cộng đồng. Vai trò không tự động miễn thử thách. Người vận hành nút có thể cấu hình ngoại lệ cho từng vai trò.

Việc kiểm tra vai trò xác thực người ký bản tin. Mục vai trò có thể dùng địa chỉ tác giả suy ra từ khóa hoặc tên miền. Tên miền phải trùng với tên tác giả khai báo và phân giải ra khóa ký. Chỉ khai báo địa chỉ không cấp quyền của địa chỉ đó.

### Vai trò công khai và quyền kiểm soát máy chủ

Các thiết lập riêng tư `community.settings` được sửa bằng `community.edit()` trên nút lưu trữ, ngay tại nút hoặc qua RPC có đặc quyền đến nút đó. Chúng bao gồm cấu hình thử thách thực tế. Bản ghi công khai `community.challenges` chỉ mô tả các thử thách đã cấu hình. Ngay cả tài khoản có vai trò `owner` cũng không thể công bố thay đổi thiết lập riêng tư qua pubsub.

Mục `owner` không tự cấp khóa riêng của cộng đồng hay quyền truy cập nút lưu trữ. Khởi động, dừng hoặc xóa cộng đồng cũng là thao tác quản lý nút. Quyền sửa cục bộ của người vận hành nút độc lập với mục của tài khoản đã chọn trong `community.roles`. Xem [Danh tính và quyền sở hữu cộng đồng](./identity-and-ownership.md) để hiểu mô hình kiểm soát khóa.

Quy tắc chỉ dành cho chủ sở hữu áp dụng theo từng trường. Không phải mọi chỉnh sửa có thể gây thiệt hại đều thuộc diện này. Trong 0.0.101, bước kiểm tra rõ ràng bao gồm `roles` và `address` cũ, nhưng không bao gồm trường công khai mới hơn `name`. Điều này không đảm bảo mọi thuộc tính liên quan đến danh tính chỉ dành cho chủ sở hữu.

### Triển khai và lịch sử

[Kiểm tra quyền của pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) và [các kiểm thử sửa cộng đồng](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) xác định phạm vi này. Rinse12 đã phân biệt ba vai trò trong [kiểm thử tháng 12 năm 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) và xác nhận trong [vấn đề #39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) rằng tính năng sửa cộng đồng từ xa đã được triển khai.

## Những gì Bitsocial tránh

Bitsocial tránh điểm nghẽn nền tảng quen thuộc nơi một công ty kiểm soát:

- biểu đồ xã hội
- cơ sở dữ liệu kiểm duyệt
- bề mặt khám phá
- không gian tên tài khoản

Điểm trọng tâm đó là yếu tố biến quyết định về chính sách sản phẩm thành lệnh cấm trên toàn mạng.

## Sự đánh đổi thực tế

Kiểm duyệt cục bộ không có nghĩa là mọi ứng dụng sẽ trông giống hệt nhau. Nó có nghĩa là hậu quả của việc kiểm duyệt vẫn còn trong phạm vi:

- quy tắc cộng đồng áp dụng trong cộng đồng đó
- quy tắc ứng dụng áp dụng bên trong ứng dụng đó
- không tự động trở thành luật giao thức

Đó là điều mà “không có lệnh cấm toàn cầu” đang cố gắng duy trì.
