---
title: Seedit
description: Một diễn đàn kiểu Reddit phi tập trung, không có máy chủ được xây dựng trên giao thức Bitsocial nơi mọi người có thể tạo và sở hữu các cộng đồng.
sidebar_position: 2
---

# Seedit

Seedit là một giải pháp thay thế không cần máy chủ, không cần quản trị viên và được phân quyền hoàn toàn cho Reddit kiểu cũ, được xây dựng trên giao thức Bitsocial. Nó trao cho người dùng toàn quyền sở hữu cộng đồng của mình — bất kỳ ai cũng có thể tạo một cộng đồng, và nhiều cộng đồng có thể cạnh tranh cùng một đường dẫn ngắn, chẳng hạn `/s/funny`.

## Tải xuống

| Nền tảng           | Liên kết                                                                             |
| ------------------ | ------------------------------------------------------------------------------------ |
| Web                | [seedit.app](https://seedit.app)                                                     |
| Web (ENS)          | `seedit.eth` qua [Freedom Browser](https://freedom.baby/), Brave hoặc IPFS Companion |
| Máy tính để bàn    | Có sẵn cho Mac, Windows và Linux                                                     |
| Điện thoại di động | Có sẵn cho Android                                                                   |

## Ảnh chụp màn hình

**Modern** — Bảng tin thu gọn đặt lối tắt đến các cộng đồng ở thanh bên.

[![Bảng tin Seedit Modern với thanh bên cộng đồng](/img/apps/seedit-modern.webp)](pathname:///img/apps/seedit-modern.webp)

**Old** — Cùng bảng tin đó dùng hàng nhỏ hơn, mũi tên bình chọn và thẻ sắp xếp.

[![Bảng tin Seedit Old với mũi tên bình chọn](/img/apps/seedit-old.webp)](pathname:///img/apps/seedit-old.webp)

## Cách cộng đồng hoạt động

Seedit tổ chức nội dung thành các cộng đồng tương tự như subreddits. Mỗi cộng đồng được sở hữu bởi người tạo ra nó và hoạt động mà không cần quản lý tập trung. Nhiều cộng đồng có thể cạnh tranh cùng một đường dẫn [thư mục](/directories/), chẳng hạn `/s/funny`, và đường dẫn này mở bên thắng hiện tại. Lượt đăng ký và liên kết bài đăng luôn trỏ tới đúng cộng đồng cụ thể.

### Tạo một cộng đồng

Có hai cách để tạo cộng đồng mới:

1. **Máy khách để bàn** — Sử dụng GUI tích hợp trong ứng dụng máy tính để bàn để thiết lập và định cấu hình cộng đồng của bạn.
2. **bitsocial-cli** — Chạy công cụ CLI để tạo và quản lý cộng đồng từ dòng lệnh.

[Yêu cầu phần cứng để lưu trữ cộng đồng](/hardware-requirements/)

### Danh sách cộng đồng mặc định

Tài khoản mới được đăng ký vào một danh sách mặc định gồm các cộng đồng cụ thể, được định nghĩa trong `seedit-default-subscriptions.json` thuộc kho mã [bitsocialnet/lists](https://github.com/bitsocialnet/lists). Các ứng viên thư mục được liệt kê trong các tệp `seedit-directories/seedit-<code>-directory.json` trong cùng kho mã đó. Để thêm cộng đồng của bạn vào một trong hai danh sách, hãy gửi một pull request kèm thông tin chi tiết về cộng đồng của bạn.

## Liên kết

- **GitHub**: [github.com/bitsocialnet/seedit](https://github.com/bitsocialnet/seedit)
- **Telegram**: [t.me/seeditreact](https://t.me/seeditreact)
- **Giấy phép**: Chỉ GPL-2.0
