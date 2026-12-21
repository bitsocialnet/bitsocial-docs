---
title: Bitsocial Seeder
description: "Giữ các trang cộng đồng luôn truy cập được khi có ít người đọc trực tuyến trên máy tính."
sidebar_position: 5
---

# Bitsocial Seeder

Các ứng dụng máy tính đã chia sẻ những cộng đồng mà chúng tải. Một nút chia sẻ chuyên dụng trên máy chủ công cộng có thể cung cấp bản sao suốt ngày đêm.

## Phía sau bộ định tuyến gia đình

Trình duyệt có thể không kết nối trực tiếp được với nút của chủ sở hữu. Cả hai đều có thể kết nối với nút chia sẻ công cộng để nhận trang và chuyển tiếp thử thách đăng bài.

![Nút cộng đồng và trình duyệt kết nối với nút chia sẻ công cộng.](/img/diagrams/bitsocial-seeder.svg)

Nút của chủ sở hữu vẫn quyết định chấp nhận bài đăng nào. Khi nút này ngoại tuyến, người đọc có thể tải các bản sao được chia sẻ nhưng bài đăng mới phải chờ.

## Chạy nút chia sẻ

Nút chia sẻ dùng lại dịch vụ nền Bitsocial cục bộ hoặc khởi động dịch vụ đi kèm. Nên dùng Docker Compose cho máy chủ chuyên dụng.

[Hướng dẫn cài đặt](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Mã nguồn](https://github.com/bitsocialnet/bitsocial-seeder)
