# Võ Tấn Quý · A Dreaming Realist

Portfolio 3.3 · Vite, GSAP và Web Audio. Dùng Node 22.12 trở lên.

- Cài thư viện bằng `npm ci`, sau đó chạy `npm run dev`.
- Dùng `npm run build` để tạo thư mục dist cho hosting. Website dùng đường dẫn tương đối. Workflow .github/workflows/deploy.yml có thể triển khai khi push nhánh main nếu Pages đã bật GitHub Actions.
- Dùng `npm run offline` để tạo bản xem trực tiếp bằng cách mở dist/index.html trong Chrome. Giữ nguyên toàn bộ nội dung thư mục dist cạnh index.html.
- Sửa nội dung giới thiệu, học tập, liên hệ ở index.html. Dữ liệu dự án, sự kiện và hành vi tương tác ở src/main.js và src/journey.js. Các link planning nằm trong src/links.js. Gallery nằm trong src/media-manifest.js.
- Mini Quý sử dụng ảnh WebP nền trong, gồm 13 pose render mới và các biểu cảm bổ sung từ bộ ảnh gốc. Nhạc arcade nguyên bản được tổng hợp trong src/audio.js, mặc định tắt. Bấm Sound off để bật.
- Thử kéo dấu sắc trên chữ Ý, chạm mascot nhiều lần, kéo thanh Dreaming / Realist, chọn ba điểm dừng trong Toolkit hoặc gõ QUY và DEADLINE. Dùng phím mũi tên, vuốt hoặc bấm nút trong trình xem slide. Esc để đóng.
- Trên màn hình rộng đủ cao, cuộn dọc để chuyển từ laptop sang bốn dự án. Màn hình nhỏ và chế độ giảm chuyển động hiển thị danh sách dọc.
- Các link Facebook, email và Google Sheets trỏ về địa chỉ của portfolio gốc. Quyền xem Google Sheets phụ thuộc cài đặt chia sẻ hiện tại.

## Bản 3.3 · CV trực quan

- Trong cv.html, phần giới thiệu BigCamp và Margroup dùng lớp org-description. Khối Education trình bày như sổ tay UEH. Skills minh họa ba bước lập kế hoạch. Awards tách thứ hạng khỏi chứng chỉ.
- Activities giữ các hoạt động trong CV. Album bên cạnh dùng ảnh Margroup năm 2025 và 2026, ghi năm riêng cho từng ảnh. Bấm các nút, dùng phím trái/phải khi đang chọn nút hoặc vuốt ảnh để chuyển.
- Các logo và ảnh của CV nằm trong public/cv. Các biểu tượng Toolkit trên portfolio dùng bản WebP trong public/assets/tools. Giữ file PDF gốc trong public/CV-Vo-Tan-Quy.pdf.

## Bản 3.3 · Đường xem nhanh cho nhà tuyển dụng

- Show me the work và Menu → Project index mở danh mục, gồm bốn dự án, BigCamp và Margroup. Trong mỗi dự án, dùng All projects để quay lại danh mục. Dùng Tab từ thư mục laptop để chọn một dự án bằng bàn phím.
- Copy case link tạo đường dẫn tới dự án trên tên miền đang mở. Khi xem offline, đường dẫn file chỉ dùng được trên máy có cùng vị trí thư mục. Cần deploy trước khi gửi link cho nhà tuyển dụng.
- My thinking và ba ảnh minh chứng của từng dự án dùng chung src/caseNotes.js. Số trang bắt đầu từ 1, theo thứ tự hiện tại trong src/media-manifest.js. Khi đổi ảnh trong public/assets, cập nhật cả ảnh WebP nhỏ tương ứng trong public/thumbs (cùng đường dẫn con, rộng tối đa 264 px).
- Bộ slide dùng cho tuyển dụng gồm Koko 28 trang, Huda 13, SCENTIE 24 và BABÉ 18. Bản này đã lược một số trang so với bản gốc. Giữ riêng các tài liệu nội bộ và đối chiếu những bảng số liệu chưa khớp trước khi dùng lại.
- Expand mở ảnh ngay trong trang. Dùng +, − và Fit để chỉnh tỷ lệ, kéo để đọc. Esc lần lượt thoát chế độ đọc và trở về My thinking nếu đi từ đó. Nút đóng thoát cả hộp. Trình xem nhớ trang cuối của từng bộ ảnh tới khi tải lại website.
- Nút CV cạnh Menu và mục Digital CV mở cv.html. Trang CV dùng src/cv.css và src/cv.js, có thanh mục lục, timeline và liên kết về các dự án trong portfolio. Có thể gửi riêng đường dẫn /cv.html sau khi triển khai.
- Menu, Contact và hai nút tải trên trang CV dùng chung public/CV-Vo-Tan-Quy.pdf. Khi cập nhật, thay tệp PDF, sửa nội dung tương ứng trong cv.html và build lại. Bốn liên kết Canva giữ nguyên theo PDF và cần quyền xem do chủ tài liệu thiết lập.
- Ảnh bìa BigCamp dùng ảnh gốc 1920 × 1080. Chỉ dùng ảnh thu nhỏ 264 px cho dải chọn ảnh trong trình xem.
- src/review.css bổ sung bố cục cho máy tính bảng, điện thoại xoay ngang và trình xem phóng lớn. Đối chiếu trên Chrome với cả hai chế độ chuyển động.

## Inside Andy’s Head · Bản 3.2

- Nhấn Get into my head để đi qua đường hầm hoặc cuộn bằng tay. Nút Show me the work mở thẳng bốn case.
- Mở Menu → Unsupervised Quý để chơi với sticker. Kéo thẻ UEH để thử quán tính hoặc bấm để lật. Chọn Try a brief trong Research.
- Laptop mở khi cuộn. Bấm vào thư mục hoặc từng món đồ để chọn case. Trên màn hình từ 1040 × 710 và tỉ lệ không vượt 2:1, khung trình chiếu cố định có bốn nút chọn case. Trên màn hình nhỏ, mỗi case hiện thành một mục dọc. Chế độ giảm chuyển động bỏ intro và cảnh cuộn cố định.
- Mỗi ảnh nhỏ dưới case mở đến một trang trong deck. Ngân sách là đề xuất. Hội thoại agency là tình huống minh họa. Các chấm trên thẻ sự kiện biểu diễn số thành viên từng đội. Màu chấm dùng để đếm theo nhóm năm.
- Điều chỉnh nhịp, hình học và tương tác mới trong src/director.js và src/director.css. Máy tính và dây thẻ sử dụng CSS phối cảnh với GSAP. Đạo cụ dùng WebP render sẵn, mascot đổi pose. Không cần WebGL hay plugin tải ngoài.
- Khi cập nhật source trên GitHub, kiểm tra workflow có sẵn trong .github/workflows trước khi push vì nhánh main có thể tự deploy.


## Bản 3.1

- Logo ở đầu trang và favicon dùng ảnh avatar-mascot.png của Quý. Hai kích thước 192 px và 64 px nằm trong public/mini. Tên tab là TanQuy's Portfolio.
- Project Index dùng ảnh bìa thật của từng dự án. Di chuột hoặc dùng Tab để xem trước. Bấm vào tên hoặc ảnh để tới dự án. My thinking được ưu tiên trước nút xem slide.
- Khóa kéo ở Unpack my brain dùng ảnh PNG trong suốt render từ Blender. Chuyển động theo vị trí cuộn do GSAP điều khiển. Balo vẫn nằm ở phần Research.
- Kiểu hiển thị của danh mục, ảnh bìa, album sự kiện và các nút nằm trong src/finish.css. Ảnh bìa dùng tỉ lệ gốc, các ảnh sự kiện mở bản đầy đủ trong gallery.
- Rà soát giao diện theo [Unslop](https://heydamir.design/unslop) của Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Giữ bảng màu, mascot và nhịp chuyển cảnh của bản 3.0.

## Bản 3.2

- Dòng Unpack my brain cùng đầu kéo di chuyển dọc theo một đường khóa. Tên thương hiệu và tên sản phẩm ở hai dòng. Màu chữ Margroup là `#CC0000`.
- qOS dùng hai mặt phẳng 3D chung bản lề. Hàm openLaptop trong src/director.js điều khiển góc nhìn và góc mở nắp ở hai chế độ cuộn. Dòng thông tin vai trò của bốn dự án được thu nhỏ và giảm độ đậm.
- Menu mở từ góc trên bên phải. Trình xem ở src/viewer.js và src/panel.css dùng màu của từng dự án. Bấm ảnh nhỏ, vuốt ngang hoặc dùng phím trái và phải để chuyển ảnh. Expand mở chế độ đọc ngay trong trang. Dùng Esc, nút đóng hoặc bấm ra ngoài để thoát.
- Thời gian mở là 290 ms, đóng là 175 ms và chuyển ảnh là 200 ms. Bật tùy chọn giảm chuyển động của hệ thống rồi tải lại trang để bỏ các hiệu ứng này.
