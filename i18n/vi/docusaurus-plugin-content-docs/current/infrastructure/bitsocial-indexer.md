---
title: Bitsocial Indexer
description: "Tạo kho lưu trữ có thể tìm kiếm cho các cộng đồng bạn chọn."
sidebar_position: 6
---

# Bitsocial Indexer

Tạo kho lưu trữ có thể tìm kiếm cho các cộng đồng bạn chọn. Trình lập chỉ mục bắt đầu với danh sách trống. Chọn các cộng đồng cần theo dõi và kết nối trình lập chỉ mục với dịch vụ nền [Bitsocial CLI](/developer-tools/cli/).

## Cách tìm kiếm hoạt động

Trình thu thập lưu bài đăng và phản hồi vào SQLite. Tìm kiếm truy vấn bản sao cục bộ đó qua API, nên kết quả phụ thuộc vào nội dung mà người vận hành đã lập chỉ mục.

![Trình thu thập đưa dữ liệu vào cơ sở dữ liệu SQLite để cung cấp kết quả tìm kiếm qua API.](/img/diagrams/bitsocial-indexer.svg)

Giao diện web tùy chọn hiển thị kết quả. Hai bản triển khai công khai dùng danh sách và giao diện khác nhau.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Chạy trình lập chỉ mục riêng](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Hướng dẫn cài đặt](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Mã nguồn](https://github.com/bitsocialnet/bitsocial-indexer)
