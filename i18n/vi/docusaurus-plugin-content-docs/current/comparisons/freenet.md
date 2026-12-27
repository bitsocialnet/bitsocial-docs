---
title: "Bitsocial và Freenet"
description: "So sánh Freenet và ứng dụng trò chuyện River với Bitsocial về lưu trữ, điều hành, quyền riêng tư và bên có thể nhận tin nhắn khi người tạo phòng ngoại tuyến."
---

# Bitsocial và Freenet

[Freenet](https://freenet.org/) là mạng ngang hàng để chạy ứng dụng. Trong ứng dụng trò chuyện nhóm [River](https://github.com/freenet/river), mỗi phòng có chủ sở hữu, thành viên và quy tắc riêng. Các nút Freenet lưu phòng và kiểm tra tin nhắn mới nên thành viên vẫn trò chuyện được khi người tạo phòng ngoại tuyến. Nhiều nút cũng có thể cung cấp bài đăng của một cộng đồng Bitsocial, nhưng chỉ nút của chính cộng đồng đó được nhận bài mới. **Bitsocial chọn cách này để mỗi cộng đồng có thể dùng bất kỳ biện pháp kiểm tra spam nào mà họ có thể lập trình.**

![Trong River, các nút kiểm tra tin nhắn khi chủ phòng ngoại tuyến. Trong Bitsocial, nút của cộng đồng thực hiện các kiểm tra riêng. Khi nút này dừng, việc đăng bài tạm ngưng nhưng các nút khác vẫn có thể cung cấp bản sao.](/img/diagrams/freenet.svg)

Hai dự án từng dùng tên Freenet. Trang này nói về mạng ban đầu có tên Locutus, đổi thành Freenet vào năm 2023. Mạng xuất bản ẩn danh trước đó tiếp tục hoạt động với tên [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Cách Freenet hoạt động

- **Hợp đồng.** Ứng dụng định nghĩa dữ liệu và quy tắc thay đổi dữ liệu trong một chương trình WebAssembly nhỏ gọi là hợp đồng. Các nút giữ bản sao chạy cùng mã để kiểm tra và hợp nhất cập nhật. Freenet không có chuỗi khối. Thay đổi một phòng không đòi hỏi phần còn lại của mạng đồng thuận. Xem [Cách River hoạt động](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Phòng.** Mỗi phòng River có hợp đồng riêng chứa cài đặt có chữ ký của chủ phòng, danh sách thành viên, lệnh cấm và một số tin nhắn gần đây có giới hạn. [Quy trình kiểm tra tin nhắn](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) xác minh từng tin bằng khóa của tác giả. Người dùng có danh tính riêng trong từng phòng.
- **Tham gia.** Thành viên có thể mời người khác. Chủ phòng công khai còn có thể bật [chế độ tham gia mở](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Khi đó, người mới có thể nộp bằng chứng công việc để tham gia tạm thời. Phòng giới hạn số tác giả tạm thời và số tin nhắn của họ được lưu.
- **Điều hành.** Các lời mời tạo thành cây với chủ phòng ở trên cùng. Nếu một thành viên mời bạn và người bạn này mời thêm hai người, thành viên đầu tiên có thể cấm bất cứ ai trong ba người đó. River gọi đây là [điều hành theo cây lời mời](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Điểm khác biệt

### Khi máy chủ phòng ngoại tuyến

Giả sử người tạo phòng tắt máy tính xách tay vào cuối tuần. Thành viên River hiện có vẫn gửi được tin nhắn. Miễn là các nút còn giữ phòng, chúng tự kiểm tra được chữ ký của thành viên và áp dụng quy tắc phòng. Thay đổi cài đặt dành riêng cho chủ phòng vẫn cần chữ ký của họ.

Ở Bitsocial, chủ cộng đồng cũng có thể tắt máy nếu chạy nút cộng đồng ở nơi khác. Nếu chính nút đó dừng, cộng đồng chuyển sang chế độ chỉ đọc. Các nút khác có thể tiếp tục cung cấp phiên bản cuối đã công bố khi bản ghi có chữ ký còn hiệu lực. Chúng không thể gia hạn bản ghi hay nhận câu trả lời. Xem [Bài đăng được lưu ở đâu và trong bao lâu](/content-persistence/).

### Ai có thể thay đổi quy tắc đăng bài?

Chủ phòng River có thể sửa cài đặt do hợp đồng cung cấp, chẳng hạn số tin nhắn gần đây cần giữ. Thêm cách mới để nhận thành viên là thay đổi lớn hơn. Mọi nút xác thực phòng đều phải kiểm tra được cùng một bằng chứng nên hợp đồng cần quy định cách xác minh.

Người vận hành Bitsocial có thể thay đổi [thử thách](/custom-challenges/) trên nút của cộng đồng. Chẳng hạn, [SpamBlocker](../anti-spam/spamblocker.md) có thể cho phép một phản hồi mà không làm gián đoạn cuộc trò chuyện, đồng thời yêu cầu người đăng đi đăng lại cùng một liên kết giải CAPTCHA. Dịch vụ có thể thay đổi cách phát hiện spam mà không cần từng nút biết cách tính điểm rủi ro.

**Vì sao phải tạm ngưng đăng bài khi nút ngoại tuyến?** Một nút khác có thể xác minh chữ ký trên bài đăng hôm qua. Nút đó không thể biết phản hồi hôm nay có vượt qua bước kiểm tra spam nội bộ hay không. Một ứng dụng trên Freenet có thể yêu cầu dịch vụ cấp phép bằng chữ ký, nhưng khi đó dịch vụ cũng phải trực tuyến mỗi lần cấp phép mới.

Nhờ vậy, các cộng đồng Bitsocial có thể theo kịp Web2 ngay cả khi người phát tán spam thay đổi chiến thuật. Mỗi người vận hành đều có thể cải tiến cách kiểm tra và giảm bớt thao tác cho người đăng chân chính mà không cần nâng cấp giao thức.

### Ai quyết định những phản hồi nào xuất hiện trên hồ sơ của bạn?

Trong River, các nút có thể kiểm tra xem tin nhắn của thành viên có tuân thủ quy tắc của phòng hay không. Trên Bitsocial, ngay cả hồ sơ của một cá nhân cũng có thể là một cộng đồng. Theo dự thảo [BSIP-14](https://bsips.bitsocial.net/bsip-14/), nếu bật tính năng phản hồi trên hồ sơ, bạn được chọn cách kiểm tra phản hồi. Khi bạn tắt điện thoại, nút lưu trữ hồ sơ vẫn có thể nhận phản hồi. Nếu nút đó ngoại tuyến, không ai có thể thêm phản hồi.

### Tư cách thành viên và quyền riêng tư

Ai có địa chỉ phòng River công khai đều đọc được nội dung. Muốn viết phải được nhận vào phòng. Trong phòng riêng tư, River mã hóa tin nhắn, tên phòng và biệt danh thành viên. Các nút lưu phòng vẫn thấy số thành viên, ai mời ai và thời gian gửi tin gần đúng. Xem [Mô hình quyền riêng tư của River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Cộng đồng Bitsocial là công khai. Người đọc có thể đăng ký theo dõi trong ứng dụng mà không cần vào danh sách thành viên. Tác giả có thể thử đăng ngay. Dù chỉ cho tác giả trong danh sách cho phép đăng bài, cộng đồng vẫn công bố bài đã nhận cho mọi người đọc. Chủ cộng đồng phân [vai trò điều hành](/local-moderation/) độc lập với việc ai giới thiệu ai vào cộng đồng.

### Trình duyệt

Giao diện web River có thể kết nối với [nút Freenet cục bộ](https://freenet.org/quickstart/). [Bản dùng thử được lưu trữ sẵn](https://freenet.org/try/) sử dụng nút do nhóm Freenet vận hành nên không cần cài đặt. Khi đó bên vận hành cũng lưu phiên làm việc của người dùng.

Ứng dụng Bitsocial có thể chạy nút ngay trong thẻ trình duyệt thông thường, lấy bài từ các nút khác và đăng trực tiếp vào cộng đồng qua pubsub. Xem [Kết nối ngang hàng trong trình duyệt](/browser-p2p/).

## So sánh

| Câu hỏi               | Freenet và River                                                             | Bitsocial                                                       |
| --------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Phân loại             | Nền tảng ứng dụng ngang hàng có ứng dụng trò chuyện nhóm                     | Mạng cộng đồng ngang hàng                                       |
| Danh tính             | Khóa thành viên riêng cho mỗi phòng River                                    | Cặp khóa người dùng dùng được ở nhiều cộng đồng                 |
| Nơi lưu bài           | Tin gần đây trong dữ liệu phòng do các nút Freenet sao chép                  | Nút cộng đồng và các nút chia sẻ lại nội dung                   |
| Ai nhận cập nhật?     | Các nút chạy hợp đồng phòng                                                  | Nút cộng đồng                                                   |
| Người tạo ngoại tuyến | Thành viên trò chuyện được khi còn nút lưu phòng                             | Đăng được nếu nút cộng đồng còn trực tuyến                      |
| Chống bài rác         | Lời mời hoặc bằng chứng công việc và giới hạn cho thành viên tạm thời        | Từng cộng đồng chọn thử thách riêng                             |
| Điều hành             | Thành viên có thể cấm bất kỳ ai dưới nhánh lời mời của mình                  | Chủ cộng đồng phân vai trò điều hành                            |
| Quyền riêng tư        | Phòng công khai và phòng riêng tư mã hóa                                     | Cộng đồng công khai                                             |
| Trình duyệt           | Giao diện web kết nối với nút cục bộ hoặc do nhà cung cấp vận hành           | Nút ngang hàng trong thẻ trình duyệt                            |
| Đánh đổi chính        | Không cần máy riêng cho phòng, nhưng các nút phải kiểm tra được cùng quy tắc | Kiểm tra riêng từng bài, nhưng nút cộng đồng phải truy cập được |
