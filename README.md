# Đảo Hoa Ngữ Naw · Bản tách tệp

Giải nén toàn bộ ZIP, mở thư mục bằng VS Code. Trang chính là dist/index.html. Khi đưa lên máy chủ tĩnh, tải cả nội dung thư mục dist và giữ đúng đường dẫn. Không chép riêng index.html. Mở bằng máy chủ cục bộ để thử đầy đủ hơn, chẳng hạn chạy lệnh sau ở thư mục chứa README.md rồi vào http://localhost:8080

    python -m http.server 8080 --bind 127.0.0.1 --directory dist

## Chia sẻ và ôn tập

- [Mở Naw và chia sẻ với bạn bè](https://nawtw.pages.dev/) để học trên thiết bị.
- [Mở Naw có đăng nhập và đồng bộ](https://dao-hoa-ngu-v2-naw.adventurouspigeon33.chatgpt.site) để học trực tuyến. Máy chủ tĩnh chỉ phù hợp để thử giao diện và học cục bộ. Đăng nhập và đồng bộ cần Worker cùng liên kết BUCKET trong ACCOUNT.md.
- Trong **Cá nhân → Chia sẻ Naw**, tải TXT để gửi sáu bài đọc A1–C2 từ tin đầu tiên trong bản đang dùng. Mỗi bài có bản dịch, câu hỏi, đáp án và giải thích. Có thể chạm vào khung văn bản để chọn và sao chép. Tệp này không chứa lịch sử tra cứu hay tài khoản.
- Để nhờ AI xem mã, gửi [ZIP nhánh main](https://github.com/Noah0-1dev/Naw-/archive/refs/heads/main.zip) hoặc đính kèm các tệp trong bảng dưới. Giao diện hồ sơ và chia sẻ nằm ở dist/js/hubs.js và dist/css/hubs.css.
- Trong **Cá nhân → Ôn từ đã lưu**, chọn **Tự kiểm tra**. Mỗi lượt lấy ngẫu nhiên tối đa 10 từ. Xem nghĩa rồi tự đánh giá. Lượt ôn lại chỉ gồm từ chưa nhớ trong lượt vừa xong. Đóng cửa sổ sẽ kết thúc lượt, giữ nguyên sổ từ, điểm và lịch ôn.

## Sửa ở đâu?

| Việc muốn làm | Tệp trong dist |
|---|---|
| Thêm tin CNA | data/news.js |
| Bổ sung từ khóa tin, câu ví dụ và phiên âm | data/news-words.js |
| Đổi giao diện trang đọc, cách chấm và đáp án | css/reader.css, js/reader.js |
| Tra từ, xếp kết quả, dịch cả câu | js/dictionary.js, js/search.js, js/translation.js |
| Thẻ khi chạm từ, Pinyin | js/word-popup.js, js/pinyin.js, data/pronunciation.js |
| Kho từ, nghĩa bổ sung, câu mẫu | data/lexicon.js, data/glossary.js, data/examples.js, data/sentences.js |
| Bộ từ cơ bản, bài đọc, bài luyện | data/vocabulary.js, data/readings.js, data/lessons.js |
| Thi thử trên máy | data/mock-exams.js chứa đề, js/exam.js điều khiển thi |
| Đề ngắn | data/exam-bank.js |
| Luyện tập, trò chơi, tiến độ | js/practice.js, js/game.js, js/progress.js |
| Trang chủ, điều hướng, ngôn ngữ | js/home.js, js/navigation.js, js/languages.js |
| Màu sắc, bố cục, ảnh và phông | css/, images/, fonts/ |

## Tránh ghi đè

- Sửa từ bản mới nhất. Khi nhiều người cùng làm, dùng nhánh Git riêng, xem git diff trước khi gộp. Chỉ thay phần cần sửa. Không thay cả thư mục bằng bản sao cũ.
- Các tệp JS dùng chung một số tên và trạng thái để giữ tương thích. Giữ thứ tự các thẻ script defer trong index.html. Đặt hàm phụ mới trong phạm vi riêng, chẳng hạn bên trong hàm của tính năng. CSS mới nên giới hạn trong phần tử cha của tính năng.
- Giữ thứ tự 500 từ gốc và ID câu hỏi vì dữ liệu học trên thiết bị tham chiếu tới chúng. Mở bản tải về trên tên miền khác sẽ dùng vùng lưu riêng.
- Khi thêm tin, chèn một đối tượng vào đầu feed27 ngay dưới // NEWS27. Mỗi tin gồm date, title, vi, source và lessons theo thứ tự A1, A2, B1, B2, C1, C2. Mỗi bài gồm đoạn văn, câu hỏi, chuỗi phương án cách nhau bằng dấu | với đáp án đúng đầu tiên, giải thích Hoa ngữ, giải thích Việt và bản dịch cả đoạn.
- Mỗi dòng newsWords27 gồm chữ Hán, Pinyin, giải nghĩa Hoa ngữ, nghĩa Việt, ví dụ, bản dịch ví dụ và Zhuyin. Thêm phiên âm câu vào fixed25 ngay trong tệp này. Kiểm tra từ trùng trước khi thêm.

## Kiểm tra và xuất bản sao

Dùng Node.js 20 trở lên, không cần cài thêm gói. Chạy từ thư mục chứa README.md.

    node tools/check.cjs
    node tools/standalone.cjs Naw.html

Lệnh đầu kiểm tra cú pháp, đường dẫn, dữ liệu và một số luồng học. Thử thêm trên trình duyệt sau khi đổi giao diện. Lệnh sau tạo HTML độc lập để chia sẻ, ghi lại tệp đích nếu đã có. Sửa trong dist rồi xuất lại mỗi lần. Dịch trực tuyến cần Internet, giọng đọc tùy thiết bị.
