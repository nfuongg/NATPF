export const assignments = [
  {
  id: 1,
  baiTap: "Bài 1",
  title: "Hệ điều hành Windows: Quản lý Tệp tin và Thư mục",
  icon: "📁",
  tags: ["Windows", "File Explorer", "Quản lý dữ liệu"],
  pdfLink: "https://drive.google.com/file/d/1Clw_VyBwKFaOUdvwEfXbPdcwWawv7txW/view?usp=drive_link",
  goal: "Thành thạo các thao tác quản lý tệp tin và thư mục cơ bản trên Windows, tổ chức dữ liệu khoa học và sử dụng phím tắt thành thạo.",
  summary: "Thực hành toàn bộ quy trình làm việc với tệp tin và thư mục trên Windows bao gồm tạo mới, đổi tên, sao chép (Copy), di chuyển (Cut), xóa tạm thời, xóa vĩnh viễn và khôi phục dữ liệu từ Thùng rác.",
  sections: [
    {
      title: "Mục tiêu bài tập",
      content: "Nắm vững các thao tác cơ bản với tệp tin và thư mục trên hệ điều hành Windows. Kỹ năng này giúp sinh viên tổ chức, quản lý tài liệu học tập một cách logic, ngăn nắp và hạn chế tối đa rủi ro thất lạc hoặc mất mát dữ liệu trong quá trình làm việc."
    },
    {
      title: "Các bước thực hiện chi tiết",
      steps: [
        { 
          step: "01", 
          title: "Mở trình quản lý File Explorer", 
          desc: "Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ để bắt đầu." 
        },
        { 
          step: "02", 
          title: "Truy cập ổ đĩa hoặc thư mục", 
          desc: "Ở cột bên trái, nhấp chọn This PC, sau đó nhấp đúp vào ổ đĩa không chứa hệ điều hành (ví dụ: ổ D: hoặc E:). Nếu máy chỉ có ổ C:, hãy truy cập vào thư mục Documents." 
        },
        { 
          step: "03", 
          title: "Tạo thư mục thực hành gốc", 
          desc: "Nhấp chuột phải vào khoảng trống bất kỳ -> chọn New -> Folder. Đặt tên thư mục theo cú pháp 'ThucHanh_hotensinhvien' (ví dụ: ThucHanh_Nguyen VanA) và nhấn Enter." 
        },
        { 
          step: "04", 
          title: "Truy cập vào thư mục vừa tạo", 
          desc: "Nhấp đúp chuột vào thư mục ThucHanh_NguyenVanA để làm việc bên trong thư mục này." 
        },
        { 
          step: "05", 
          title: "Khởi tạo tệp tin văn bản mới", 
          desc: "Nhấp chuột phải vào khoảng trống -> chọn New -> Text Document. Đặt tên cho tệp tin là GhiChu.txt rồi nhấn Enter." 
        },
        { 
          step: "06", 
          title: "Tiến hành đổi tên tệp tin", 
          desc: "Nhấp chuột phải vào tệp GhiChu.txt -> chọn Rename. Đổi tên tệp thành GhiChuQuanTrong.txt và nhấn Enter." 
        },
        { 
          step: "07", 
          title: "Tạo thư mục con bên trong", 
          desc: "Trong thư mục chính, nhấp chuột phải -> chọn New -> Folder. Đặt tên thư mục con này là TaiLieu và nhấn Enter." 
        },
        { 
          step: "08", 
          title: "Thực hành Sao chép tệp (Copy & Paste)", 
          desc: "Nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Copy (hoặc nhấn Ctrl+C). Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải vào khoảng trống -> chọn Paste (hoặc nhấn Ctrl+V) để tạo bản sao." 
        },
        { 
          step: "09", 
          title: "Thực hành Di chuyển tệp (Cut & Paste)", 
          desc: "Quay lại thư mục chính ThucHanh_NguyenVanA. Tạo tệp mới tên DiChuyen.txt, chuột phải chọn Cut (hoặc nhấn Ctrl+X). Vào thư mục TaiLieu, chuột phải -> chọn Paste (hoặc nhấn Ctrl+V) để di chuyển hoàn toàn tệp sang vị trí mới." 
        },
        { 
          step: "10", 
          title: "Xóa tệp tin thông thường", 
          desc: "Bên trong thư mục TaiLieu, nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Delete để đưa tệp vào Thùng rác (Recycle Bin)." 
        },
        { 
          step: "11", 
          title: "Xóa vĩnh viễn không qua thùng rác", 
          desc: "Chọn tệp DiChuyen.txt, nhấn giữ tổ hợp phím Shift + Delete. Khi hộp thoại cảnh báo hiện ra, chọn Yes để xác nhận xóa vĩnh viễn tệp." 
        },
        { 
          step: "12", 
          title: "Khôi phục dữ liệu từ Thùng rác", 
          desc: "Ra màn hình Desktop, nhấp đúp mở biểu tượng Recycle Bin. Tìm tệp GhiChuQuanTrong.txt, nhấp chuột phải chọn Restore để đưa tệp về lại thư mục TaiLieu ban đầu." 
        }
      ]
    },
    {
      title: "Bảng phím tắt sử dụng trong bài tập",
      table: {
        headers: ["Phím tắt", "Thao tác", "Chức năng thực tế trong bài"],
        rows: [
          ["Windows + E", "Mở File Explorer", "Khởi động nhanh trình quản lý tệp tin trên Windows."],
          ["Ctrl + C", "Copy", "Sao chép tệp tin GhiChuQuanTrong.txt vào bộ nhớ đệm."],
          ["Ctrl + X", "Cut", "Cắt (di chuyển) tệp tin DiChuyen.txt khỏi vị trí hiện tại."],
          ["Ctrl + V", "Paste", "Dán dữ liệu đã copy/cut vào thư mục đích TaiLieu."],
          ["Shift + Delete", "Permanent Delete", "Xóa vĩnh viễn tệp tin được chọn mà không đưa vào Thùng rác."]
        ]
      }
    },
    {
      title: "Kết quả đạt được",
      highlights: [
        { emoji: "✅", text: "Thành thạo các thao tác cơ bản quản lý tệp tin và thư mục (tạo mới, đổi tên, sao chép, di chuyển, xóa)." },
        { emoji: "⌨️", text: "Ứng dụng linh hoạt các tổ hợp phím tắt hệ thống giúp tối ưu tốc độ làm việc trên Windows." },
        { emoji: "🗑️", text: "Hiểu rõ sự khác nhau giữa cơ chế xóa tạm thời (đưa vào Recycle Bin) và xóa vĩnh viễn (Shift + Delete)." },
        { emoji: "📂", text: "Biết cách tự tổ chức, phân loại cấu trúc thư mục cha - con một cách khoa học ngay trên máy tính cá nhân." }
      ]
    }
  ]
},
  {
  id: 2,
  baiTap: "Bài 2",
  title: "Xây dựng và đánh giá danh mục tài liệu tham khảo",
  icon: "📚",
  tags: ["Trích dẫn Harvard", "Ngữ dụng học", "Đánh giá tài liệu"],
  pdfLink: "https://drive.google.com/file/d/1jlbvkx4fd7Up7kMaDbU6LVX6Mkqd631J/view?usp=drive_link",
  goal: "Thực hành thiết lập danh mục tài liệu tham khảo theo đúng chuẩn Harvard và tổng hợp, đánh giá độ tin cậy, phương pháp nghiên cứu của các nguồn tài liệu chuyên ngành.",
  summary: "Bài tập thực hành thu thập và trình bày 10 tài liệu tham khảo (tiếng Trung và tiếng Việt) thuộc lĩnh vực Ngữ dụng học, Giao tiếp liên văn hóa. Đi kèm là bảng tổng hợp phân tích phương pháp, ví dụ trích dẫn và xếp hạng độ tin cậy của từng tài liệu.",
  sections: [
    {
      title: "I. Danh mục tài liệu tham khảo (Harvard)",
      content: "Xây dựng danh mục gồm 10 tài liệu uy tín về ngôn ngữ và văn hóa giao tiếp, tuân thủ nghiêm ngặt quy tắc trích dẫn Harvard (Tên tác giả, năm xuất bản, tên sách/bài báo, nơi xuất bản).",
      highlights: [
        { emoji: "🇨🇳", text: "Tài liệu tiếng Trung: Các nghiên cứu nền tảng về nguyên tắc lịch sự và ngữ dụng học của 顾曰国 (Cố Viết Quốc), 陈荣 (Trần Vinh), 何自然 (Hà Tự Nhiên), 胡文仲 (Hồ Văn Trọng), 王力 (Vương Lực), 李明 (Lý Minh)." },
        { emoji: "🇻🇳", text: "Tài liệu tiếng Việt: Các giáo trình, chuyên khảo uy tín của Nguyễn Quang, Đỗ Hữu Châu, Trần Ngọc Thêm, Lê Đông về ngôn ngữ, cơ sở văn hóa và ngữ dụng học." }
      ]
    },
    {
      title: "II. Bảng tổng hợp và Đánh giá tài liệu",
      table: {
        headers: ["Tên tài liệu", "Tác giả", "Phương pháp / Trích dẫn", "Nhận xét & Xếp hạng"],
        rows: [
          ["礼貌原则研究 (Nghiên cứu nguyên tắc lịch sự)", "顾曰国", "Lý thuyết / Trích dẫn (Brown & Levinson, 1987)", "Có trích dẫn lý thuyết quốc tế → rất học thuật. (Hạng: Cao)"],
          ["汉语交际中的恭维语 (Lời khen trong giao tiếp Hán ngữ)", "陈荣", "Kế thừa / Trích dẫn (Gu, 1990)", "Có kế thừa nghiên cứu trước. (Hạng: Cao)"],
          ["现代汉语语用研究 (Nghiên cứu ngữ dụng Hán ngữ HĐ)", "何自然", "Ngữ liệu / Trích dẫn (Leech, 1983)", "Trích dẫn đa nguồn → đáng tin. (Hạng: Cao)"],
          ["跨文化交际学 (Giao tiếp liên văn hóa)", "胡文仲", "Tổng hợp / So sánh (Hall, 1976)", "Có nền tảng liên văn hóa vững chắc. (Hạng: Cao)"],
          ["Ngôn ngữ và văn hóa giao tiếp", "Nguyễn Quang", "Phân tích / (Nguyễn Quang, 2008)", "Tự trích dẫn và dẫn nguồn rõ ràng. (Hạng: Cao)"]
        ]
      }
    },
    {
      title: "Kết luận",
      content: "Quá trình lập bảng tổng hợp cho thấy các tài liệu được chọn lọc đều có tính học thuật và kế thừa rất cao. Các tác giả đều tham chiếu đến những nhà nghiên cứu hàng đầu trên thế giới (Brown & Levinson, Leech, Hall), từ đó tạo nên cơ sở lý luận vững chắc và độ tin cậy (xếp hạng Cao) cho toàn bộ danh mục."
    }
  ]
},
  {
  id: 3,
  baiTap: "Bài 3",
  title: "Kỹ năng viết Prompt hiệu quả môn Ngữ văn",
  icon: "✍️",
  tags: ["Prompt Engineering", "Ngữ văn", "Lão Hạc", "Kỹ năng học tập"],
  pdfLink: "https://drive.google.com/file/d/1DDl-hYhWjpBo2cZi7ojNcd8q1Yxkbtfq/view?usp=drive_link",
  goal: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của AI trong học tập môn Ngữ văn, giúp hiểu được cách đặt câu hỏi rõ ràng, có cấu trúc để AI đưa ra kết quả chính xác.",
  summary: "Báo cáo thực hành kỹ năng thiết kế prompt qua 3 cấp độ (cơ bản, cải tiến, nâng cao) ứng dụng vào tác vụ tóm tắt truyện ngắn Lão Hạc (Nam Cao). Qua đó đánh giá sự khác biệt về chất lượng đầu ra và đúc kết các nguyên tắc tối ưu hóa câu lệnh.",
  sections: [
    {
      title: "Mục tiêu & Bối cảnh",
      content: "Bài tập nhằm phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của AI trong học tập môn Ngữ văn. Qua quá trình thử nghiệm, người học hiểu được cách đặt câu hỏi rõ ràng, có cấu trúc để AI đưa ra kết quả chính xác và hữu ích hơn."
    },
    {
      title: "Thực nghiệm: Tóm tắt tác phẩm văn học",
      steps: [
        { step: "🟢", title: "Cơ bản", desc: "Prompt: 'Hãy tóm tắt truyện Lão Hạc.' → Đầu ra ngắn, chưa nêu rõ diễn biến câu chuyện, thiếu ý nghĩa tác phẩm." },
        { step: "🟡", title: "Cải tiến", desc: "Prompt: Bổ sung đối tượng và độ dài ('...bằng ngôn ngữ dễ hiểu cho học sinh lớp 12, khoảng 200 từ'). → Đầu ra rõ ràng hơn, có bối cảnh cốt truyện." },
        { step: "🔴", title: "Nâng cao", desc: "Prompt: Đóng vai giáo viên Ngữ văn, yêu cầu chia theo cấu trúc (khái niệm, đặc điểm, tác dụng). → Đầu ra chất lượng cao, đầy đủ ý, giúp học sinh luyện tư duy phân tích." }
      ]
    },
    {
      title: "So sánh kết quả thử nghiệm",
      table: {
        headers: ["Loại prompt", "Chất lượng (Đánh giá)"],
        rows: [
          ["Cơ bản", "Ngắn, thiếu ý. Chưa thể hiện được diễn biến và ý nghĩa tác phẩm."],
          ["Cải tiến", "Rõ ràng hơn. Đáp ứng được đối tượng mục tiêu và giới hạn từ ngữ."],
          ["Nâng cao", "Đầy đủ, logic, dễ học. Giúp học sinh luyện tư duy phân tích sâu sắc."]
        ]
      }
    },
    {
      title: "Phân tích hiệu quả",
      content: "Chất lượng câu trả lời của AI phụ thuộc rất lớn vào cách đặt prompt. Prompt có vai trò như 'giáo viên Ngữ văn' giúp định hướng nội dung học thuật. Việc chia nhỏ yêu cầu giúp AI trả lời đầy đủ, logic, từ đó học sinh dễ ghi nhớ và ôn tập hiệu quả hơn."
    },
    {
      title: "Nguyên tắc & Mẹo viết prompt hiệu quả",
      highlights: [
        { emoji: "🎯", text: "Đặt yêu cầu rõ ràng, cụ thể và xác định mục tiêu đầu ra mong muốn" },
        { emoji: "🖼️", text: "Cung cấp ngữ cảnh hoặc ví dụ minh họa khi cần thiết" },
        { emoji: "👣", text: "Sử dụng cấu trúc từng bước để AI suy luận mượt mà hơn" },
        { emoji: "🎭", text: "Giao vai trò cho AI (ví dụ: đóng vai giáo viên Ngữ văn hoặc trợ lý học tập)" },
        { emoji: "🔄", text: "Liên tục kiểm tra và chỉnh sửa prompt sau mỗi lần thử nghiệm để tối ưu hóa" }
      ]
    }
  ]
},
  {
  id: 4,
  baiTap: "Bài 4",
  title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
  icon: "🧰",
  tags: ["Cộng tác trực tuyến", "Trello", "Google Workspace", "Zalo"],
  pdfLink: "https://drive.google.com/file/d/1FL7-fxwM5zL02EIFGBDSQATBOwItaqzd/view?usp=drive_link",
  goal: "Thực hành ứng dụng các công cụ hợp tác trực tuyến để tối ưu hóa quá trình làm việc nhóm, quản lý tiến độ và trao đổi thông tin từ xa.",
  summary: "Báo cáo cá nhân về quá trình phối hợp nhóm sử dụng Trello, Google Docs, Google Drive và Zalo để hoàn thành dự án nghiên cứu 'AI hỗ trợ nhận diện chữ Hán và phân tích bộ thủ' trong học phần Nhập môn CNS và Ứng dụng AI.",
  sections: [
    {
      title: "Bối cảnh dự án",
      content: "Dự án mang chủ đề 'AI hỗ trợ nhận diện chữ Hán và phân tích bộ thủ', tập trung giới thiệu ứng dụng trí tuệ nhân tạo trong việc học tiếng Trung (nhận diện chữ qua hình ảnh và phân tích cấu tạo bộ thủ giúp ghi nhớ từ vựng). Trong môi trường học tập chuyển đổi số, thay vì gặp mặt trực tiếp, nhóm đã quyết định xây dựng hệ thống làm việc hoàn toàn qua các nền tảng trực tuyến để tiết kiệm thời gian và tăng hiệu quả phối hợp."
    },
    {
      title: "Hệ thống công cụ sử dụng",
      steps: [
        { step: "📋", title: "Trello – Quản lý công việc", desc: "Sử dụng để phân chia nhiệm vụ, theo dõi tiến độ của từng thành viên, đảm bảo dự án hoàn thành đúng thời hạn." },
        { step: "📄", title: "Google Docs – Soạn thảo cộng tác", desc: "Nền tảng chính để các thành viên cùng nhau xây dựng nội dung, góp ý và chỉnh sửa tài liệu kịch bản trực tiếp." },
        { step: "💾", title: "Google Drive – Lưu trữ dữ liệu", desc: "Kho lưu trữ tập trung giúp chia sẻ và quản lý toàn bộ tài liệu, minh chứng, tệp tin của dự án một cách khoa học." },
        { step: "💬", title: "Zalo – Giao tiếp nhanh chóng", desc: "Kênh trao đổi trực tuyến thường xuyên, giúp cập nhật thông tin liên tục và thảo luận nhanh mà không cần họp mặt." }
      ]
    },
    {
      title: "Khó khăn & Giải pháp khắc phục",
      table: {
        headers: ["Khó khăn trong quá trình làm việc", "Giải pháp của nhóm"],
        rows: [
          ["Lịch học của các thành viên không giống nhau, rất khó để sắp xếp thời gian họp nhóm đồng loạt.", "Tận dụng nhóm chat Zalo để trao đổi trực tuyến, để lại tin nhắn và cập nhật tiến độ công việc liên tục thay vì phải họp Meet."],
          ["Khó thống nhất nội dung kịch bản do mỗi thành viên đều có những ý tưởng phát triển riêng.", "Sử dụng Google Docs để tất cả cùng góp ý trực tiếp trên một bản tài liệu, cùng nhau chỉnh sửa cho đến khi đạt được sự thống nhất chung."],
          ["Một số thành viên trong nhóm chưa quen với việc sử dụng các công cụ quản lý công việc mới.", "Các thành viên khác chủ động hỗ trợ, hướng dẫn lẫn nhau để nhanh chóng làm quen với thao tác trên Trello và Google Drive."]
        ]
      }
    },
    {
      title: "Kết luận & Bài học kinh nghiệm",
      content: "Nhờ sự phối hợp tích cực và phân bổ công cụ hợp lý (Trello quản lý tiến độ, Docs cộng tác nội dung, Drive lưu trữ, Zalo giao tiếp), các khó khăn đều được giải quyết êm đẹp. Dự án không chỉ hoàn thành tốt mà còn mang lại cơ hội cọ xát thực tế, giúp nâng cao kỹ năng làm việc nhóm, quản lý thời gian và đặc biệt là năng lực sử dụng công nghệ số thiết yếu cho công việc tương lai."
    }
  ]
},
  {
  id: 5,
  baiTap: "Bài 5",
  title: "Ứng dụng AI sáng tạo bài thuyết trình học tiếng Anh",
  icon: "📊",
  tags: ["ChatGPT", "DALL·E", "Canva AI", "Thuyết trình", "Tiếng Anh"],
  pdfLink: "https://drive.google.com/file/d/1oQoFk3MufuehNE8DmGCpFsHWePrqV_sp/view?usp=drive_link",
  goal: "Phối hợp các công cụ AI tạo sinh bao gồm ChatGPT, DALL·E và Canva AI để thiết kế một bài thuyết trình 10 slide hoàn chỉnh, giúp sinh viên đại học tối ưu hóa việc học tiếng Anh.",
  summary: "Báo cáo thực hành xây dựng bài thuyết trình 'AI hỗ trợ học tiếng Anh cho sinh viên đại học' theo quy trình: ChatGPT lên dàn ý và nội dung, DALL·E tạo ảnh minh họa thực tế, Canva AI định hình bố cục slide. Qua đó phân tích sâu vai trò, ưu-nhược điểm của AI và xác định tỷ lệ đóng góp sáng tạo.",
  sections: [
    {
      title: "Mục tiêu dự án",
      content: "Thiết kế một bài thuyết trình chuyên nghiệp gồm 10 slide nhằm giới thiệu các phương pháp ứng dụng công cụ AI giúp sinh viên đại học nâng cao năng lực tiếng Anh toàn diện (mở rộng từ vựng, luyện phát âm, cải thiện kỹ năng viết và giao tiếp hội thoại)."
    },
    {
      title: "Quy trình 3 bước phối hợp AI",
      steps: [
        { step: "🤖", title: "ChatGPT – Xây dựng nội dung", desc: "Sử dụng prompt đóng vai chuyên gia giáo dục để lập dàn ý 10 slide và viết nội dung chi tiết cho từng slide (từ vựng, ngữ pháp, phát âm, viết, kết luận)." },
        { step: "🎨", title: "DALL·E – Tạo hình ảnh minh họa", desc: "Tạo ảnh sinh viên Việt Nam học tiếng Anh qua laptop trong lớp học hiện đại, phong cách chân thực. Sau đó tiến hành tùy biến, chỉnh sửa lại giao diện hiển thị cho phù hợp." },
        { step: "📐", title: "Canva AI – Thiết kế & Tạo bố cục", desc: "Nhập câu lệnh yêu cầu tạo bài thuyết trình chuyên nghiệp 10 slide theo chủ đề. AI hỗ trợ gợi ý template, sắp xếp biểu tượng và định hình tông màu chủ đạo xanh dương - trắng." }
      ]
    },
    {
      title: "So sánh & Đánh giá các công cụ",
      table: {
        headers: ["Công cụ AI", "Ưu điểm cốt lõi", "Hạn chế / Thách thức"],
        rows: [
          ["ChatGPT", "Tạo nội dung cực nhanh, dồi dào ý tưởng, hỗ trợ biên tập và cấu trúc văn bản rất tốt.", "Thông tin đôi khi còn chung chung, đòi hỏi người dùng phải chủ động kiểm chứng lại dữ liệu thực tế."],
          ["DALL·E", "Khả năng tạo hình ảnh giàu tính sáng tạo, tiết kiệm tối đa thời gian tìm kiếm tư liệu ảnh có sẵn.", "Một số chi tiết nhỏ chưa đúng chính xác với mong muốn ban đầu, phải ra lệnh tạo lại nhiều lần."],
          ["Canva AI", "Giao diện thiết kế trực quan, cung cấp nhiều mẫu template slide chuyên nghiệp và hiện đại.", "Một số bố cục gợi ý tự động còn đơn giản, bắt buộc phải chỉnh sửa thủ công để khớp hoàn toàn với nội dung."]
        ]
      }
    },
    {
      title: "Phân bổ đóng góp: Người vs Máy",
      content: "Quy trình tích hợp đầu ra được thực hiện tuần tự qua các công cụ AI và kết thúc bằng bước biên tập thủ công. Tổng tỷ lệ đóng góp được phân chia rõ ràng nhằm đảm bảo tính cá nhân hóa và chiều sâu học thuật:",
      highlights: [
        { emoji: "🤖", text: "Trí tuệ nhân tạo (AI) - Đóng góp 45%: Đảm nhận phần khung sơ khởi bao gồm tìm kiếm ý tưởng, phác thảo dàn bài, sinh ảnh minh họa và gợi ý thiết kế nền." },
        { emoji: "🙋‍♀️", text: "Đóng góp cá nhân - Đóng góp 55%: Giữ vai trò quyết định thông qua việc sàng lọc nội dung phù hợp, chỉnh sửa văn bản, sắp xếp lại bố cục mỹ thuật cuối cùng và đánh giá, kiểm chứng thông tin." }
      ]
    },
    {
      title: "Vai trò trợ lý & Vấn đề đạo đức",
      content: "AI hoạt động như một trợ lý đắc lực giúp thay đổi hoàn toàn quy trình sáng tạo truyền thống, rút ngắn thời gian làm việc để người học tập trung hoàn thiện sản phẩm sâu hơn. Tuy nhiên, do đầu ra của AI dễ thiếu chiều sâu hoặc sai lệch, năng lực tư duy phản biện của con người vẫn là yếu tố cốt lõi. Ngoài ra, khi ứng dụng AI tạo sinh trong giáo dục, người dùng cần đặc biệt lưu ý đến các vấn đề đạo đức như: đảm bảo tính minh bạch khi sử dụng công nghệ, bảo vệ bản quyền, chủ động kiểm chứng thông tin nguồn và tránh rơi vào trạng thái phụ thuộc quá mức."
    }
  ]
},
  {
  id: 6,
  baiTap: "Bài 6",
  title: "Sử dụng AI có trách nhiệm và đạo đức trong học tập",
  icon: "⚖️",
  tags: ["AI có trách nhiệm", "Đạo đức học thuật", "Đại học FPT"],
  pdfLink: "https://drive.google.com/file/d/1cP0QHsCxW_FzXgUGqspbqJItR0-YRFKj/view?usp=drive_link",
  goal: "Nghiên cứu chính sách sử dụng AI trong giáo dục đại học, thực hành áp dụng AI vào bài thuyết trình và xây dựng bộ nguyên tắc cá nhân nhằm đảm bảo tính trung thực và liêm chính học thuật.",
  summary: "Báo cáo phân tích chính sách AI của Trường Đại học FPT, thực hành sử dụng công cụ AI để chuẩn bị tài liệu học tập, đồng thời vạch rõ ranh giới đạo đức (Nên/Không nên làm) và đúc kết 7 nguyên tắc cốt lõi khi ứng dụng trí tuệ nhân tạo.",
  sections: [
    {
      title: "Chính sách AI tại Đại học FPT",
      content: "Theo định hướng đào tạo của Trường Đại học FPT, AI được khuyến khích sử dụng như một công cụ hỗ trợ đắc lực trong học tập và nghiên cứu. Tuy nhiên, sinh viên bắt buộc phải tuân thủ nghiêm ngặt các nguyên tắc đạo đức học thuật, đảm bảo tính minh bạch và tuyệt đối không được lạm dụng công nghệ để gian lận."
    },
    {
      title: "Ranh giới đạo đức: Do's và Don'ts",
      table: {
        headers: ["Sử dụng AI đúng cách (DO'S)", "Những hành vi cần tránh (DON'TS)"],
        rows: [
          ["Tư duy độc lập: Tự suy nghĩ, lên ý tưởng trước khi dùng AI để tránh bị phụ thuộc.", "Thay thế tư duy: Để AI làm thay hoàn toàn các bài tập rèn luyện cơ bản."],
          ["Chỉ làm trợ lý: AI hỗ trợ kiểm tra, gợi ý. Sinh viên tự viết nội dung cốt lõi.", "Lạm dụng công nghệ: Dùng AI quá mức khiến bản thân trở nên lười tư duy."],
          ["Trích dẫn minh bạch: Khai báo rõ ràng công cụ và prompt khi sử dụng.", "Che giấu sử dụng: Dùng AI làm hộ nhưng nộp dưới tên mình (gian lận học thuật)."],
          ["Kiểm chứng thông tin: Đối chiếu số liệu với giáo trình và nguồn chính thống.", "Vi phạm bản quyền: Đạo văn vô thức, không tôn trọng sở hữu trí tuệ của người khác."]
        ]
      }
    },
    {
      title: "7 Nguyên tắc cá nhân sử dụng AI",
      highlights: [
        { emoji: "🧠", text: "1. Tư duy độc lập trước: Tự suy nghĩ, lên ý tưởng trước khi dùng AI để không thui chột sáng tạo." },
        { emoji: "🔍", text: "2. Luôn kiểm tra thông tin: Đối chiếu thông tin do AI cung cấp với các nguồn đáng tin cậy để tránh sai sót." },
        { emoji: "📝", text: "3. Trích dẫn minh bạch: Luôn ghi rõ khi sử dụng AI trong bài viết, thuyết trình hoặc nghiên cứu." },
        { emoji: "🚫", text: "4. Không gian lận học thuật: Tuyệt đối không sao chép nội dung AI và nộp như sản phẩm của riêng mình." },
        { emoji: "©️", text: "5. Tôn trọng sở hữu trí tuệ: Tôn trọng bản quyền, ý tưởng của người khác và trích dẫn đầy đủ." },
        { emoji: "🌱", text: "6. Phát triển tư duy phản biện: AI chỉ hỗ trợ, tư duy phân tích của bản thân mới là yếu tố quan trọng nhất." },
        { emoji: "🎯", text: "7. Sử dụng có trách nhiệm: Dùng AI vì mục tiêu học tập tích cực, mang lại giá trị cho bản thân và cộng đồng." }
      ]
    },
    {
      title: "Kết luận",
      content: "AI đang trở thành công cụ quan trọng trong giáo dục hiện đại. Việc sử dụng AI đúng cách không chỉ giúp nâng cao hiệu suất mà còn phát triển năng lực tự học. Chìa khóa thành công bền vững là: Học thông minh – Học có trách nhiệm."
    }
  ]
}
];