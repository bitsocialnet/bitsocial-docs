---
title: Thử thách chống thư rác tùy chỉnh
description: "Cách các cộng đồng Bitsocial liên tục cải tiến biện pháp chống spam và giảm bớt thao tác cho người đăng bài."
---

# Thử thách chống thư rác tùy chỉnh

Bạn nhấn **Đăng** và phản hồi được gửi đi. Có thể bạn vừa vượt qua bước kiểm tra spam mà chẳng hề thấy CAPTCHA.

**Thử thách** là bước kiểm tra của cộng đồng trước khi chấp nhận bài đăng, phản hồi hoặc lượt bình chọn. **Mỗi cộng đồng có thể thực hiện mọi phép kiểm tra mà họ có thể lập trình.** Nút của cộng đồng có thể kiểm tra tuổi tài khoản, uy tín, địa chỉ IP hoặc danh sách cho phép. Nút có thể yêu cầu mã mời, xác minh qua SMS, một khoản phí nhỏ hoặc bằng chứng sở hữu token. Cộng đồng cũng có thể kết hợp nhiều cách kiểm tra.

## Cách SpamBlocker giúp bạn bớt một bước

Giả sử bạn đăng nhập để gửi phản hồi đầu tiên trong một cộng đồng dùng [SpamBlocker](./anti-spam/spamblocker.md). Vài phút sau bạn lại phản hồi. SpamBlocker kiểm tra phản hồi mới và có thể dùng lại kết quả đăng nhập trước đó. Nếu như vậy là đủ, bạn có thể tiếp tục trò chuyện mà không phải làm gì thêm.

![SpamBlocker kiểm tra cả hai phản hồi. Bạn đăng nhập khi gửi phản hồi đầu tiên, còn phản hồi tiếp theo được chấp nhận mà không cần thao tác thêm.](/img/diagrams/spamblocker-replies.svg)

Cộng đồng quyết định khi nào cần xác minh. Bài đăng có rủi ro thấp có thể được tự động chấp nhận. Người liên tục đăng cùng một liên kết trong thời gian ngắn có thể phải giải CAPTCHA hoặc đăng nhập. Cộng đồng có thể từ chối ngay bài đăng có khả năng cao là spam. Quy định về kết nối cũng có thể yêu cầu đăng nhập ngay cả khi điểm rủi ro thấp.

## Ai có thể phản hồi bài đăng của bạn?

Theo dự thảo [BSIP-14](https://bsips.bitsocial.net/bsip-14/), hồ sơ của bạn là một cộng đồng mà chỉ bạn mới có thể mở cuộc thảo luận mới. Theo mặc định, người khác không thể phản hồi ở đó. Nếu bật tính năng phản hồi, **bạn được chọn cách hồ sơ của mình kiểm tra các phản hồi**.

Hiện tại, Seedit tạo hồ sơ mà chỉ chủ sở hữu mới có quyền đăng nội dung. Hãy hình dung hai người cùng dùng một ứng dụng hỗ trợ phản hồi trên hồ sơ. Maya dùng SpamBlocker để những người thường xuyên tham gia có thể phản hồi mà không cần đăng nhập lại. Leo chỉ nhận phản hồi từ những người trong danh sách cho phép của mình. Mỗi người có thể thay đổi quy tắc riêng mà không ảnh hưởng đến người kia.

Những quy tắc này áp dụng cho cuộc thảo luận trên hồ sơ của bạn. Nếu bạn chia sẻ bản sao một bài đăng từ diễn đàn lên hồ sơ, cuộc thảo luận gốc vẫn tuân theo quy tắc của diễn đàn.

## Vì sao nút của cộng đồng phải trực tuyến

Các nút có thể chia sẻ bản sao của những bài đã được chấp nhận. Chỉ nút của cộng đồng mới có thể chấp nhận bài mới. Khi nút này ngoại tuyến, **việc đăng bài tạm ngưng**. Nút giữ bản sao cuộc thảo luận không có quyền bỏ qua bước kiểm tra hay thay bằng cách kiểm tra riêng.

Nhờ vậy, người vận hành có thể dùng thông tin riêng, chẳng hạn như lịch sử các lần thử đăng bài gần đây, mà không phải chia sẻ với mọi nút. Mỗi cộng đồng tự quyết định dịch vụ nào đáng tin và cần yêu cầu gì ở người đăng.

![Cùng tác giả — Cộng đồng A → Giải captcha, Cộng đồng B → Nhập mã](/img/diagrams/custom-challenges.svg)

## Theo kịp Web2

Khi người phát tán spam thay đổi chiến thuật, một trang Web2 có thể đổi cách phát hiện họ. Cộng đồng Bitsocial cũng có quyền tự do đó. Cộng đồng có thể bắt đầu phát hiện các liên kết lặp lại và chỉ yêu cầu tác giả của những bài đáng ngờ giải CAPTCHA. Người tham gia thường xuyên có thể tiếp tục trò chuyện ngay.

[Giao thức](./layman-protocol-explanation.md) quy định cách ứng dụng và cộng đồng trao đổi thử thách và câu trả lời. Ứng dụng quyết định cách hiển thị thử thách. Người vận hành có thể tiếp tục cải tiến mã quyết định **khi nào cần xác minh** mà không phải chờ nâng cấp giao thức hay yêu cầu các cộng đồng khác áp dụng cùng quy tắc.
