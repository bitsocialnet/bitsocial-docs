---
title: "Yêu cầu phần cứng"
description: "Phần cứng cho nút đầy đủ Bitsocial, từ hồ sơ hoặc vài bảng trên Raspberry Pi đến cộng đồng có một triệu bình luận."
---

# Yêu cầu phần cứng

Nút đầy đủ Bitsocial gồm hai tiến trình, dịch vụ nền [Kubo](https://github.com/ipfs/kubo) (IPFS) và tiến trình Node.js chạy giao thức. Cả [`bitsocial-cli`](/developer-tools/cli/) và ứng dụng máy tính [5chan](/apps/5chan/), [Seedit](/apps/seedit/) đều chạy hai tiến trình này dù lưu trữ một hồ sơ, vài bảng hay một cộng đồng lớn.

Nút này nhẹ hơn nhiều so với nút IPFS thông thường. Nội dung Bitsocial chỉ là văn bản, mỗi nút chỉ lưu các cộng đồng mình vận hành và các nút tìm nhau qua máy theo dõi HTTP thay cho DHT của IPFS.

## Tra cứu nhanh

| Nội dung lưu trữ                                           | RAM   | CPU           | Ổ đĩa                                      | Ví dụ                                         |
| ---------------------------------------------------------- | ----- | ------------- | ------------------------------------------ | --------------------------------------------- |
| [Hồ sơ](#profiles-and-desktop-apps) hoặc vài cộng đồng nhỏ | 2 GB  | 2 nhân 64 bit | 16 GB, ưu tiên SSD                         | Raspberry Pi 4 hoặc 5 (từ 2 GB), VPS nhỏ nhất |
| Hàng chục bảng hoặc cộng đồng có hàng chục nghìn bình luận | 4 GB  | 4 nhân        | SSD 64 GB                                  | Raspberry Pi 5 (4 hoặc 8 GB) có SSD, VPS nhỏ  |
| Cộng đồng có hàng trăm nghìn đến một triệu bình luận       | 16 GB | Từ 4 nhân     | SSD NVMe, khoảng 20 GB mỗi triệu bình luận | Máy tính để bàn, PC mini hoặc VPS cỡ vừa      |

[Ứng dụng máy tính](#profiles-and-desktop-apps) chạy cùng loại nút nên bảng cũng áp dụng cho cộng đồng trên ứng dụng. Đây là khuyến nghị dựa trên số đo bên dưới, có dự phòng cho hệ điều hành và lần xuất bản đầu sau khi khởi động lại, lúc nút chịu tải cao nhất. Các mức này không cố định.

## Vì sao nhẹ hơn nút IPFS thông thường

README của Kubo khuyên dùng tối thiểu 6 GB RAM và 2 nhân CPU. DHT Amino dùng phần lớn tài nguyên để duy trì bảng định tuyến và thông báo lại từng khối đã lưu. Kubo ước tính cần khoảng 1 GiB RAM mỗi 20 triệu mục. Nút Bitsocial hoàn toàn không dùng DHT.

- **Máy theo dõi thay cho DHT.** Bitsocial cấu hình định tuyến riêng cho Kubo để chỉ gửi truy vấn và thông báo nội dung đến máy theo dõi HTTP (`bitsocial-cli` mặc định có sáu máy). Bản ghi cộng đồng đi qua pubsub. Không cần bảng định tuyến DHT hay quét để thông báo lại trên DHT. Máy theo dõi lưu thông báo 24 giờ nên nút thông báo lại nội dung mình cung cấp. Xem [Giao thức ngang hàng](/peer-to-peer-protocol/).
- **Chỉ văn bản.** Bài đăng là văn bản có chữ ký, tối đa 40 KB. Ảnh và video là liên kết ngoài nên nút không lưu hay truyền tệp đa phương tiện.
- **Chỉ cộng đồng của mình.** Nút chỉ lưu các cộng đồng mình vận hành. [Chính sách lưu giữ](/content-persistence/) của từng cộng đồng quyết định thời gian lưu bài cũ.
- **Dọn trang cũ.** Mỗi lần cập nhật đều ghi lại các trang cộng đồng. Mỗi giờ `bitsocial-cli` chạy trình thu gom rác của Kubo để xóa trang cũ.

## Số liệu đo được

Khuyến nghị dựa trên nút chính của nhóm Bitsocial và phép đo bảng lớn trong [pkc-js](https://github.com/pkcprotocol/pkc-js), thư viện giao thức mà mọi nút đều chạy. Raspberry Pi chưa được đo trực tiếp. Cấu hình Pi được suy ra từ số liệu bộ nhớ và ổ đĩa.

| Nút                                                            | Bộ nhớ Node.js                      | Bộ nhớ Kubo   | Ổ đĩa                                                |
| -------------------------------------------------------------- | ----------------------------------- | ------------- | ---------------------------------------------------- |
| Nút chính, 75 cộng đồng, ba ngày sau khi khởi động lại         | Khoảng 630 MB và khoảng 115 MB swap | Khoảng 205 MB | Chưa đo                                              |
| Lần xuất bản đầu, thử với 2.000 chủ đề và 62.298 bình luận     | Đỉnh 1,66 GB                        | Đỉnh 210 MB   | Chưa đo                                              |
| Lần xuất bản đầu, thử với 33.000 chủ đề và 1.020.719 bình luận | Đỉnh 6,4 GB                         | Đỉnh 914 MB   | SQLite 1,9 GB, kho Kubo tối đa 15,5 GB trước khi dọn |

![Bộ nhớ đỉnh khi đăng lần đầu — 62.298 bình luận (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 bình luận (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Phép đo tháng 10 năm 2026 dùng Kubo 0.43.1 và Node.js 22. Với 62.298 bình luận, chu kỳ xuất bản đầu mất 19,7 giây và chu kỳ sau 3,7 giây. Với một triệu bình luận, thời gian lần lượt là 18,9 phút và khoảng 5 phút. Lần đầu sau khi khởi động dùng nhiều bộ nhớ nhất vì nút thêm lại mọi bình luận vào Kubo và dựng lại mọi trang, sau đó mức dùng giảm và ổn định.

## CPU

Hai nhân 64 bit đủ cho nút nhỏ vì Kubo và Node.js chạy song song. CPU nhanh hơn chủ yếu rút ngắn chu kỳ xuất bản, tức thời gian đợi để độc giả thấy bài mới. Với một triệu bình luận, mỗi chu kỳ thử nghiệm mất vài phút. Ở quy mô này nên dùng máy để bàn, PC mini hoặc VPS thay cho Raspberry Pi.

## Ổ đĩa

Dung lượng sử dụng tăng theo số bình luận được giữ lại.

- **SQLite.** Mỗi cộng đồng có cơ sở dữ liệu riêng, khoảng 2 KB mỗi bình luận.
- **Kho Kubo.** Chứa bình luận, các trang hiện tại và các trang cũ đến lần dọn tiếp theo mỗi giờ.

Dự trù khoảng 20 GB mỗi triệu bình luận, kể cả lúc cao điểm. Bảng xóa chủ đề cũ như mặc định 48 giờ của 5chan vẫn nhỏ dù đông người. Hãy dùng SSD. SQLite và Kubo ghi liên tục, trong khi thẻ microSD ghi ngẫu nhiên các khối nhỏ chậm và nhanh mòn. Trên Raspberry Pi, gắn hoặc khởi động từ SSD USB 3. Pi 5 còn dùng được NVMe HAT.

## Mạng và thời gian hoạt động

- **Băng thông.** Chỉ cần kết nối băng rộng liên tục. Lưu lượng là văn bản gồm bài có chữ ký, phiếu bầu và trang liệt kê bài. Tốc độ tải lên quan trọng hơn vì độc giả lấy trang từ nút của bạn. Khi cộng đồng lớn lên, độc giả và [nút chia sẻ](/content-persistence/#who-keeps-posts-online) cùng gánh tải.
- **Thời gian hoạt động.** Nút trả lời thử thách và nhận bài nên cộng đồng chỉ nhận bài mới khi nút trực tuyến. Hãy dùng máy luôn bật.
- **Khả năng kết nối.** Chạy `bitsocial reachability status` (`bitsocial-cli` từ 0.19.123) để xem nút máy tính và trình duyệt có kết nối được không. Dùng `bitsocial reachability setup` để sửa bằng cách chuyển tiếp cổng qua UPnP khi nút nằm sau bộ định tuyến và lấy chứng chỉ trình duyệt tin cậy. Nút chia sẻ cũng giúp trình duyệt tải cộng đồng sau bộ định tuyến gia đình.

## Hệ điều hành

- Linux, macOS hoặc Windows 64 bit. Trên Raspberry Pi, dùng Raspberry Pi OS 64 bit.
- Cài `bitsocial-cli` qua npm với [phiên bản Node.js được hỗ trợ](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Ảnh Docker hỗ trợ `linux/amd64`, `linux/arm64`. Xem [Bitsocial CLI](/developer-tools/cli/).

## Hồ sơ và ứng dụng máy tính {#profiles-and-desktop-apps}

- **Hồ sơ.** Theo dự thảo [BSIP-14](https://bsips.bitsocial.net/bsip-14/), cộng đồng tác giả hay hồ sơ là cộng đồng thông thường mà chỉ tác giả đăng bài. Đây là đơn vị nhỏ nhất nút có thể lưu trữ nên thuộc hàng đầu tiên. Chuyển từ RPC thuê ngoài sang nút hồ sơ riêng trên Raspberry Pi là [lối ra](/flagship-bitsocial-app/#non-custodial-rpc) mà Bitsocial đã tính đến khi thiết kế.
- **Ứng dụng máy tính.** 5chan và Seedit tích hợp Kubo, chạy cùng loại nút và định tuyến qua cùng máy theo dõi trong ứng dụng. Khi chạy, ứng dụng chia sẻ các cộng đồng bạn mở và dùng nhiều bộ nhớ hơn `bitsocial-cli` một chút cho cửa sổ. Cộng đồng chỉ trực tuyến khi ứng dụng mở. Nếu người khác phụ thuộc vào cộng đồng, hãy dùng `bitsocial-cli` trên máy luôn bật.
