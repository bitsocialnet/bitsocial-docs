---
title: Thay đổi địa chỉ của cộng đồng
description: Điều gì xảy ra với các bài đăng và người đọc hiện có khi một cộng đồng có tên, đổi tên hoặc bỏ tên.
---

# Thay đổi địa chỉ của cộng đồng

Việc thay đổi địa chỉ của cộng đồng không xóa các bài đăng của cộng đồng đó. Tuy nhiên, khi bạn thay một tên bằng một tên khác, các bài đăng được viết dưới tên cũ sẽ bị ẩn. Vì vậy, cộng đồng có thể trông như trống rỗng dù mọi bài đăng vẫn còn trong cơ sở dữ liệu.

Địa chỉ của cộng đồng là tên của nó, chẳng hạn như `cooking.bso`, hoặc là khóa công khai nếu cộng đồng không có tên. Dù tên là gì, khóa công khai vẫn giữ nguyên. Đổi tên và đổi địa chỉ là cùng một thao tác.

## Điều gì xảy ra với các bài đăng hiện có

| Thay đổi                                               | Các bài đăng có trước khi thay đổi                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Thêm tên lần đầu: từ khóa công khai sang `cooking.bso` | Vẫn hiển thị                                                                              |
| Thay tên: từ `cooking.bso` sang `recipes.bso`          | Các bài đăng gửi đến `cooking.bso` bị ẩn                                                  |
| Quay lại tên cũ: từ `recipes.bso` sang `cooking.bso`   | Các bài đăng gửi đến `cooking.bso` hiện trở lại, các bài đăng gửi đến `recipes.bso` bị ẩn |
| Bỏ tên: từ `cooking.bso` sang khóa công khai           | Vẫn hiển thị                                                                              |

Các bài đăng bị ẩn cũng không còn được tính vào số lượt trả lời và số liệu thống kê của cộng đồng. Các bài đăng có từ trước khi cộng đồng có bất kỳ tên nào vẫn hiển thị trong mọi trường hợp.

## Vì sao tên mới làm ẩn các bài đăng cũ

Mỗi bài đăng đều có chữ ký số của tác giả, và chữ ký đó bao gồm cả tên của cộng đồng mà bài được gửi đến. Khi một bài đăng được ký cho tên này lại xuất hiện trong cộng đồng mang tên khác, ứng dụng sẽ từ chối bài đó. Vì vậy, nút của cộng đồng loại các bài đăng đó ra.

Chủ sở hữu không thể cập nhật các bài đăng cũ, vì chỉ tác giả của chúng mới ký được. Cộng đồng không có tên thì không có tên để so sánh, nên ứng dụng sẽ kiểm tra khóa công khai của cộng đồng.

## Điều gì xảy ra với người đọc

- **Những người mở cộng đồng bằng tên cũ** sẽ không được chuyển theo thay đổi. Ứng dụng của họ từ chối các bản cập nhật mang tên mới, và họ không thể đăng bài lên tên cũ. Họ cần mở cộng đồng bằng tên mới hoặc bằng khóa công khai.
- **Những người mở cộng đồng bằng khóa công khai** sẽ tự động được chuyển theo thay đổi.

## Trước khi bạn thay đổi

1. **Chọn tên sớm.** Thêm tên lần đầu thì lúc nào cũng an toàn. Còn thay tên sẽ ẩn mọi bài đăng được viết dưới tên đó.
2. **Trỏ tên mới đến cộng đồng của bạn trước.** Đặt bản ghi `bitsocial` của tên đó thành khóa công khai của cộng đồng. Khi bản ghi chưa đúng, không ai có thể mở cộng đồng bằng tên mới.
3. **Thông báo địa chỉ mới** khi mọi người vẫn còn đọc được cộng đồng dưới tên cũ.
4. **Tiếp tục sở hữu tên cũ.** Bạn sẽ cần nó nếu muốn đổi lại, và điều này ngăn người khác dùng tên đó cho một cộng đồng khác.

Bạn có thể thực hiện thay đổi trên nút lưu trữ cộng đồng, hoặc bằng một tài khoản có vai trò `owner`. Xem [Vai trò và quyền trong cộng đồng](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Nếu các bài đăng của bạn biến mất

Nếu cộng đồng trông như trống rỗng sau khi dùng tên mới, có hai cách để các bài đăng hiện trở lại:

- **Quay lại tên cũ.** Các bài đăng được viết dưới tên cũ xuất hiện trở lại, còn các bài đăng được viết dưới tên mới hơn bị ẩn.
- **Bỏ tên và dùng khóa công khai.** Các bài đăng được viết dưới mọi tên của cộng đồng được hiển thị cùng nhau. Sau đó, mọi người phải mở cộng đồng bằng khóa công khai.

## Chuyển từ `.eth` sang `.bso`

Đây là thay đổi địa chỉ duy nhất có thể khiến bài đăng bị xóa. `cooking.eth` và `cooking.bso` từng được coi là cùng một tên, nhưng giờ đây chúng là hai tên riêng biệt và có thể thuộc về các chủ sở hữu khác nhau.

Lần đầu tiên một cộng đồng khởi động trên pkc-js 0.0.169 trở lên, một đợt nâng cấp cơ sở dữ liệu chỉ chạy một lần sẽ xóa vĩnh viễn các bài đăng gửi đến bất kỳ tên `.eth` nào không phải là tên hiện tại của cộng đồng, cùng với mọi câu trả lời bên dưới.

Nút sẽ xóa bản sao lưu của chính nó ngay khi nâng cấp thành công. Nếu muốn giữ một bản sao của những bài đăng đó, hãy dừng nút và tự sao chép cơ sở dữ liệu của cộng đồng trước khi nâng cấp.

Bản nâng cấp cũng xóa các chỉnh sửa và hành động kiểm duyệt được thực hiện dưới những tên đó, kể cả lệnh cấm tác giả. Sau đó hãy kiểm tra các lệnh cấm và áp dụng lại nếu cần.

Những lần đổi tên sau đó không chạy lại việc xóa này.

## Tài liệu kỹ thuật

Các quy tắc chính xác, bao gồm mã lỗi và cách kiểm tra bản ghi, có trong tài liệu pkc-js về [tên và địa chỉ](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
