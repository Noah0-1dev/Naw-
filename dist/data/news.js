// Mỗi cấp gồm đoạn đọc, câu hỏi, đáp án đúng trước | đáp án khác, giải thích Trung, giải thích Việt, dịch đoạn.
const feed27=[
// NEWS27
  {
    "date": "2027-01-01",
    "title": "廚餘怎麼收？小吃店老闆的三十公斤之問",
    "vi": "Ai thu gom thức ăn thừa? Chủ quán hỏi về mốc 30 kg",
    "source": "https://www.cna.com.tw/news/ahel/202701010166.aspx",
    "lessons": [
      // A1
      [
        "「媽，今天家裡的廚餘要拿去哪裡？」「跟以前一樣啊！」「好，我拿去。」",
        "家裡的廚餘要拿去哪裡？",
        "原來的地方|學校|餐廳",
        "媽媽說「跟以前一樣」，所以不用換地方。",
        "Mẹ bảo vẫn như trước, tức là cứ mang ra chỗ cũ.",
        "“Mẹ ơi, hôm nay con mang thức ăn thừa nhà mình ra đâu?” “Vẫn chỗ cũ mà con!” “Vâng, để con mang đi.”"
      ],
      // A2
      [
        "小美在夜市賣麵。她問爸爸：「我們一天有二十公斤的廚餘，以後還有人來收嗎？」爸爸說：「有啊！一天不到三十公斤，清潔隊還是會來收。」",
        "誰會來收小美家的廚餘？",
        "清潔隊|買麵的客人|隔壁的老闆",
        "二十公斤不到三十公斤，清潔隊會照常來收。",
        "Quầy mì chỉ có 20 kg mỗi ngày, dưới mốc 30 kg nên đội vệ sinh vẫn đến thu gom.",
        "Tiểu Mỹ bán mì ở chợ đêm. Cô hỏi bố “Quầy mình mỗi ngày có 20 kg thức ăn thừa, sau này còn ai đến lấy không bố?” Bố bảo “Có chứ! Mỗi ngày chưa đến 30 kg thì đội vệ sinh vẫn đến lấy như thường.”"
      ],
      // B1
      [
        "從二〇二七年元旦起，臺灣全面禁止用廚餘養豬。學校的午餐吃完了，剩下的飯菜怎麼辦？地方政府會協助學校處理。至於一般家庭，原本怎麼回收，現在就怎麼回收。",
        "新規定實施後，哪一項說法正確？",
        "地方政府會幫忙處理學校午餐的廚餘|每個家庭都要買廚餘機|學校還能把剩飯拿去養豬",
        "改變的是廚餘的用途，家庭回收方式不變，學校團膳則有地方政府協助。",
        "Đài Loan cấm dùng thức ăn thừa để nuôi lợn. Các hộ vẫn phân loại và giao rác như cũ, còn trường học được chính quyền địa phương hỗ trợ.",
        "Từ ngày 1/1/2027, Đài Loan cấm hoàn toàn việc dùng thức ăn thừa để nuôi lợn. Vậy cơm canh còn lại sau bữa trưa ở trường thì xử lý thế nào? Chính quyền địa phương sẽ hỗ trợ nhà trường. Các hộ gia đình vẫn giao thức ăn thừa cho bên thu gom như trước."
      ],
      // B2
      [
        "店長要我一月四日去聽環境部的說明，順便問問廚餘機能不能用租的。至於要選哪一款，他說先別急，等一月二十日到二十三日的展覽再去比較。補助的細節預計一月下旬才會公布，四日開會時，業者還能提出意見。",
        "店長希望員工在一月四日做什麼？",
        "了解租用機器的可能性|到展覽現場買機器|領取已經核准的補助",
        "四日是聽說明、提意見的日子，展覽二十日才開始，補助細節也尚未公布。",
        "Ngày 4 là buổi trao đổi để hỏi về phương án thuê máy. Đến ngày 20 triển lãm mới khai mạc, còn chi tiết hỗ trợ dự kiến cuối tháng mới công bố.",
        "Quản lý bảo tôi ngày 4/1 đi dự buổi phổ biến thông tin của Bộ Môi trường, tiện hỏi xem máy xử lý thức ăn thừa có thuê được không. Anh bảo chưa cần vội chọn mẫu nào, cứ đợi triển lãm từ 20 đến 23/1 rồi đến xem và so sánh. Dự kiến cuối tháng 1 mới có hướng dẫn chi tiết về khoản hỗ trợ. Tại buổi họp ngày 4, các cơ sở kinh doanh vẫn có thể góp ý."
      ],
      // C1
      [
        "一家小吃店每天正好產生三十公斤廚餘。老闆讀到「未達三十公斤」仍由清潔隊代收，便把自己也算了進去。會計提醒他，三十公斤已經落在「三十公斤以上」的範圍。若委託民間再利用機構處理，可以進一步了解處理費補貼，卻不能光憑重量就認定一定領得到錢。",
        "會計認為老闆該怎麼理解這兩種說法？",
        "剛好三十公斤符合後者的重量條件，仍須確認其他要求|兩種說法都包括三十公斤|只要滿三十公斤就能直接領錢",
        "「未達」不含三十，「以上」包含三十。符合重量條件不等於補貼已經核准。",
        "“Chưa đến” loại trừ mốc 30 kg, còn “từ 30 kg trở lên” tính cả mốc này. Đạt ngưỡng khối lượng chưa có nghĩa là đã được duyệt hỗ trợ.",
        "Một quán ăn nhỏ mỗi ngày có đúng 30 kg thức ăn thừa. Đọc thấy đội vệ sinh vẫn thu gom cho các quán có “dưới 30 kg”, ông chủ tưởng quán mình cũng thuộc diện này. Kế toán nhắc ông rằng đúng 30 kg đã thuộc nhóm “từ 30 kg trở lên”. Nếu thuê cơ sở tư nhân chuyên tái sử dụng thức ăn thừa xử lý, quán có thể tìm hiểu thêm về khoản hỗ trợ chi phí. Chỉ dựa vào số cân thì chưa thể chắc chắn sẽ nhận được tiền."
      ],
      // C2
      [
        "討論採購預算時，有人主張，中央既然補助購機費用的一半，地方又可加碼，店家不妨先按自付不到一半來編列預算。這番推論把「可」讀成了「必然」。即使中央補助如預期核給，地方是否加碼、加碼多少，仍有待確認。與其把尚未落實的款項當成收入，不如先估算沒有地方補助時得自付多少，再看店裡的資金能否周轉。",
        "作者建議先估算哪一種情況？",
        "中央補助核給、地方未加碼時的自付額|中央和地方都負擔全額的情況|地方補助高於中央補助時的收入",
        "先把未確定的地方加碼排除，才能判斷現有資金是否足夠。這不代表作者斷言地方不會補助。",
        "Tác giả tạm gạt khoản hỗ trợ thêm chưa chắc chắn ra khỏi phép tính để xem quán có xoay xở nổi không. Tác giả không khẳng định địa phương sẽ không hỗ trợ.",
        "Khi bàn dự toán mua máy, có người cho rằng trung ương đã hỗ trợ một nửa tiền máy, địa phương lại có thể hỗ trợ thêm, nên quán cứ dự trù phần tự trả dưới một nửa. Lập luận này đã biến “có thể” thành “chắc chắn”. Ngay cả khi khoản hỗ trợ của trung ương được duyệt như dự kiến, vẫn phải xác nhận xem địa phương có hỗ trợ thêm không và nếu có thì bao nhiêu. Thay vì tính trước một khoản thu còn chưa chắc có, quán nên ước tính số tiền phải tự trả nếu địa phương không hỗ trợ thêm, rồi xem có xoay vốn được không."
      ]
    ]
  },

  {
    "date": "2027-01-01",
    "title": "北捷跨年運量破323萬人次，「人次」怎麼算？",
    "vi": "Metro Đài Bắc vượt 3,23 triệu lượt dịp giao thừa. Một lượt được tính thế nào?",
    "source": "https://www.cna.com.tw/news/aloc/202701010067.aspx",
    "lessons": [
      // A1
      [
        "「你要去哪裡看煙火？」「去淡水。」「怎麼去？」「我跟朋友一起搭捷運去。」",
        "他要怎麼去淡水？",
        "搭捷運|坐公車|開車",
        "他說要跟朋友一起搭捷運。",
        "Bạn ấy nói sẽ đi metro cùng bạn.",
        "“Bạn đi đâu xem pháo hoa thế?” “Ra Đạm Thủy.” “Đi bằng gì?” “Mình đi metro với mấy người bạn.”"
      ],
      // A2
      [
        "「跨年那天，淡水站的人多嗎？」「多啊！從下午四點到晚上十點，進站和出站的人次加起來，是去年同一段時間的兩倍。」",
        "他們在比較哪一段時間？",
        "下午四點到晚上十點|早上四點到十點|晚上十點到早上六點",
        "要看清楚「下午」和「晚上」，兩年比的都是這六個小時。",
        "Cả hai năm đều tính trong sáu tiếng, từ 4 giờ chiều đến 10 giờ tối.",
        "“Hôm giao thừa, ga Đạm Thủy có đông không?” “Đông lắm! Từ 4 giờ chiều đến 10 giờ tối, tổng lượt ra vào ga gấp đôi cùng khung giờ năm trước.”"
      ],
      // B1
      [
        "跨年夜，臺北捷運在幾個人特別多的車站，增派了四百六十多名服務人員。有人在月台上提醒大家注意安全，有人帶路。車站會看現場有多少人，再決定要不要管制出入口。",
        "旅客多的時候，車站怎麼做？",
        "看現場情況決定是否管制|每站都多派四百六十人|只讓旅客出站",
        "四百六十多名是各站合計的人數，出入口是否管制則要看人潮。",
        "Hơn 460 nhân viên là tổng số được tăng cường cho các ga trọng điểm. Việc kiểm soát lối ra vào còn tùy lượng khách tại chỗ.",
        "Đêm giao thừa, metro Đài Bắc tăng cường hơn 460 nhân viên cho một số ga đặc biệt đông khách. Người thì nhắc hành khách giữ an toàn trên sân ga, người thì chỉ đường. Tùy lượng khách thực tế, từng ga sẽ quyết định có cần kiểm soát lối ra vào hay không."
      ],
      // B2
      [
        "有人說：「北捷凌晨兩點就完成跨年疏運，怎麼還把兩點以後的運量算進去？」其實，疏運工作告一段落，並不表示統計也跟著結束。這次是從十二月三十一日上午六點算到元旦上午六點，整整二十四小時，運量超過三百二十三萬六千人次，創下三十年來的新紀錄。",
        "為什麼凌晨三點的搭車紀錄也算在內？",
        "當時還在統計時間內|疏運工作延長到早上六點|三點才開始疏運",
        "凌晨兩點是疏運完成的時間，統計則到上午六點才截止。",
        "Đợt giải tỏa khách kết thúc lúc 2 giờ sáng, còn số lượt đi được tính đến 6 giờ sáng.",
        "Có người thắc mắc “Metro Đài Bắc đã giải tỏa xong lượng khách đón giao thừa lúc 2 giờ sáng, sao còn tính cả những lượt đi sau đó?” Thực ra, kết thúc đợt giải tỏa khách không có nghĩa là ngừng thống kê. Trong đúng 24 giờ, từ 6 giờ sáng 31/12 đến 6 giờ sáng mùng 1 Tết Dương lịch, metro ghi nhận hơn 3.236.000 lượt đi, lập kỷ lục trong 30 năm qua."
      ],
      // C1
      [
        "小林想把標題寫成「超過三百二十三萬六千人搭北捷跨年」。同事看了，請他在「人」後面補個「次」。小林笑說：「只差一個字，有差嗎？」同事問他：「你下午搭捷運去淡水，晚上又搭回家，算幾趟？」小林這才發現，就算每一趟都算得很準，也不能光靠總運量就知道有多少人搭過車。",
        "同事為什麼拿小林的行程當例子？",
        "同一個人可能貢獻不只一趟運量|來回票只能算一次|晚上回家的人不列入統計",
        "一人搭兩趟，就有兩人次。若要知道實際人數，還得排除重複。",
        "Một người đi hai chuyến đã được tính là hai lượt. Muốn biết có bao nhiêu người khác nhau thì phải loại các trường hợp trùng lặp.",
        "Tiểu Lâm định đặt tít “Hơn 3.236.000 người đi metro Đài Bắc đón giao thừa”. Đồng nghiệp đọc xong, bảo anh thêm chữ 次 sau chữ 人 để đổi “người” thành “lượt người”. Tiểu Lâm cười “Có mỗi một chữ thôi mà, khác gì đâu?” Đồng nghiệp hỏi lại “Chiều cậu đi metro ra Đạm Thủy, tối lại đi metro về nhà. Vậy là mấy chuyến?” Lúc ấy anh mới hiểu, dù đếm từng chuyến chính xác đến đâu, chỉ dựa vào tổng số lượt đi thì vẫn chẳng biết có bao nhiêu người đã đi metro."
      ],
      // C2
      [
        "國父紀念館站和市政府站試辦以紅綠燈號顯示票卡感應結果，北捷表示，旅客在閘門前的等候時間平均可縮短約半秒。若將這半秒乘上全線跨年運量，便能算出旅客總共省下多少時間嗎？這筆帳看似好算，卻把只在兩站觀察到的平均值，套用到未必經過試辦閘門的每一趟旅程。要估算整體效益，至少得先弄清楚，究竟有多少人次實際使用了這些閘門。",
        "這種算法最根本的問題在哪裡？",
        "把局部觀察結果套用到範圍更大的群體|把半秒誤當成半分鐘|漏算了所有在兩站刷卡的旅客",
        "平均節省的時間和拿來相乘的人次，必須對應到同一批使用情形，否則乘積缺乏依據。",
        "Thời gian tiết kiệm trung bình và số lượt dùng để nhân phải cùng phản ánh nhóm lượt qua cổng được khảo sát. Lấy tổng lượt đi toàn mạng để nhân sẽ thiếu căn cứ.",
        "Hai ga Nhà tưởng niệm Tôn Trung Sơn và Tòa thị chính Đài Bắc thử dùng đèn đỏ và xanh để báo kết quả quẹt thẻ. Theo metro Đài Bắc, thời gian chờ trước cổng soát vé có thể giảm trung bình khoảng nửa giây. Cứ lấy nửa giây nhân với tổng lượt đi trên toàn mạng dịp giao thừa là biết hành khách tiết kiệm được bao nhiêu thời gian sao? Phép tính tưởng đơn giản ấy lại áp mức trung bình ghi nhận ở hai ga cho mọi chuyến đi, dù hành khách chưa chắc đã qua cổng thử nghiệm. Muốn ước tính hiệu quả chung, ít nhất phải biết có bao nhiêu lượt khách thực sự đi qua những cổng này."
      ]
    ]
  },

  {
    "date": "2026-12-31",
    "title": "元旦開車往南走，幾點出發比較好？",
    "vi": "Ngày đầu năm, lái xe về phía nam lúc nào thì hợp lý?",
    "source": "https://www.cna.com.tw/news/ahel/202612310274.aspx",
    "lessons": [
      // A1
      [
        "「一月一日早上要開車回家嗎？」「早上車多，我們吃完午飯再走吧！」",
        "他們打算什麼時候走？",
        "吃過午飯後|早飯前|前一天晚上",
        "「吃完午飯再走」表示先吃飯，然後出發。",
        "Cả hai định ăn trưa xong mới đi.",
        "“Sáng mùng 1 mình lái xe về nhà à?” “Sáng đông xe lắm, ăn trưa xong hẵng đi nhé!”"
      ],
      // A2
      [
        "元旦那天，小美想走西部國道往南開。爸爸說：「最好早上六點以前出發，或是中午十二點以後再走。」小美早上十點才下班。",
        "小美下班後想照爸爸的建議走，可以選幾點？",
        "下午一點|上午十點半|上午十一點半",
        "她下班時已經過了六點，三個時間中只有下午一點在中午以後。",
        "Lúc tan ca thì đã qua 6 giờ sáng. Trong ba lựa chọn, chỉ 1 giờ chiều là sau 12 giờ trưa.",
        "Ngày đầu năm, Tiểu Mỹ định đi cao tốc phía tây để về miền nam. Bố dặn cô nên đi trước 6 giờ sáng hoặc đợi qua 12 giờ trưa hãy đi. Mãi 10 giờ sáng cô mới tan ca."
      ],
      // B1
      [
        "元旦連假第一天，阿明和姐姐都打算下午兩點開車出門。姐姐走西部國道南下，阿明則走國道五號往宜蘭。高公局建議，前者中午十二點以後就可以出發，後者若沒趕上清晨五點前的時段，最好等到下午五點以後。",
        "要配合建議的時段，誰得改時間？",
        "只有阿明|只有姐姐|兩人都得改|兩人都不用改",
        "下午兩點適合姐姐的路線，卻還沒到國五南下的建議時段。",
        "Hai giờ chiều đã hợp với tuyến của chị. Nếu đi Quốc lộ cao tốc số 5 về phía nam, A Minh nên đợi qua 5 giờ chiều.",
        "Ngày đầu kỳ nghỉ Tết Dương lịch, A Minh và chị gái đều định lái xe đi lúc 2 giờ chiều. Chị đi về phía nam theo cao tốc phía tây, còn A Minh đi cao tốc số 5 về Nghi Lan. Theo Cục Đường cao tốc, chị có thể đi sau 12 giờ trưa. Riêng A Minh, nếu không kịp đi trước 5 giờ sáng thì tốt nhất nên đợi qua 5 giờ chiều."
      ],
      // B2
      [
        "高公局預估，元旦有十個國道路段可能壅塞。有人看了消息就說：「只要不往南開，就不用擔心塞車。」住在高雄的同事卻提醒他，國道十號往東從鼎金系統到燕巢系統、往西從仁武到左營端，都在名單上。",
        "同事為什麼特別提到國道十號？",
        "用不同方向的例子指出原來的說法太絕對|證明往西比往東更容易塞車|提醒大家十個路段都在高雄|說明兩個方向已經禁止通行",
        "東向和西向都有可能塞車的路段，預估也不代表已經發生。",
        "Có đoạn có thể ùn tắc ở cả chiều đông lẫn chiều tây. Chỉ riêng hai ví dụ này đã đủ bác bỏ nhận định ban đầu.",
        "Cục Đường cao tốc dự báo có 10 đoạn cao tốc có thể ùn tắc vào ngày đầu năm. Đọc tin xong, có người bảo “Miễn đừng chạy về phía nam thì lo gì kẹt xe.” Một đồng nghiệp ở Cao Hùng nhắc anh rằng trên cao tốc số 10, cả đoạn từ nút giao Đỉnh Kim đến nút giao Yến Sào theo hướng đông lẫn đoạn từ Nhân Vũ đến cuối tuyến ở Tả Doanh theo hướng tây đều nằm trong danh sách."
      ],
      // C1
      [
        "元旦全國國道交通量預估約為平日年平均的一點二倍，南向則約為平日年平均的一點三倍。有人據此認為，南向的交通量比全國還大。問題在於，前一個倍數是拿全國的交通量跟全國平日的數字比，後一個倍數用的卻是南向平日的數字。",
        "這兩個倍數可以支持哪一項判斷？",
        "南向相對於自身平日水準的增幅較大|南向占全國交通量的三成|南向比全國多出一成的交通量|全國各方向的增幅都相同",
        "比較基準不同，能比較的是各自增加的比例，不能把倍數當成總量。",
        "So với mức thường ngày của từng nhóm, chiều nam tăng khoảng 30%, còn toàn mạng lưới tăng khoảng 20%. Hai tỷ lệ này không cho biết bên nào có tổng lưu lượng lớn hơn.",
        "Ngày đầu năm, lưu lượng trên toàn mạng lưới cao tốc dự kiến gấp khoảng 1,2 lần mức trung bình ngày thường trong năm. Riêng chiều đi về phía nam, con số này là 1,3 lần. Có người từ đó suy ra lưu lượng chiều nam còn lớn hơn cả nước. Họ bỏ qua một điểm quan trọng. Tỷ lệ đầu lấy mức ngày thường của toàn mạng lưới làm mốc, còn tỷ lệ sau chỉ so với mức ngày thường của riêng chiều nam."
      ],
      // C2
      [
        "高公局預估，元旦國道交通量達一億一千一百萬車公里。這個數字看似精確，用它回答「我會多花幾分鐘在路上」卻未必合適。一輛車開一百公里，跟十輛車各開十公里，合計都是一百車公里。即使連車數和行駛距離都相同，車子是分散在一天之內上路，還是集中在同一小時進入同一路段，對駕駛人而言，恐怕比總數更有意義。",
        "作者先舉兩種車公里相同的情形，再假設車數和距離也相同，用意何在？",
        "逐步排除差異，凸顯總量無法反映車流在時間與空間上的分布|把交通量換算成固定的延誤時間|質疑高公局把短程車輛重複計算|主張只要掌握車數就能預測個人車程",
        "先說明同一總量可有不同組合，再固定車數與距離，讓讀者看出車流何時、在哪裡集中仍是關鍵。",
        "Tác giả lần lượt giữ nguyên tổng xe-km, rồi cả số xe và quãng đường. Ngay cả vậy, xe dồn vào đâu và lúc nào vẫn là điều con số tổng không cho biết.",
        "Cục Đường cao tốc dự báo tổng quãng đường các xe đi trên cao tốc ngày đầu năm đạt 111 triệu xe-km. Con số có vẻ chính xác, nhưng chưa chắc giúp bạn biết mình sẽ đi lâu hơn bao nhiêu phút. Một xe chạy 100 km hay 10 xe mỗi xe chạy 10 km đều cho tổng cộng 100 xe-km. Ngay cả khi số xe và quãng đường đều như nhau, điều người lái quan tâm hơn có lẽ là xe ra đường rải rác cả ngày hay cùng đổ vào một đoạn đường trong một giờ."
      ]
    ]
  },

  {
    "date": "2026-12-30",
    "title": "元旦連假加開兩班車，哪一班適合你？",
    "vi": "Tết Dương lịch có thêm hai chuyến tàu, bạn đi chuyến nào?",
    "source": "https://www.cna.com.tw/news/ahel/202612300212.aspx",
    "lessons": [
      // A1
      [
        "「媽，我一月三日從台東坐火車回台北。」「好，我去車站接你。」",
        "媽媽要去哪裡接人？",
        "火車站|學校|機場",
        "孩子坐火車回來，媽媽說要去車站接人。",
        "Con về bằng tàu hỏa nên mẹ sẽ ra ga đón.",
        "“Mẹ ơi, ngày 3/1 con đi tàu từ Đài Đông về Đài Bắc nhé.” “Ừ, mẹ ra ga đón con.”"
      ],
      // A2
      [
        "阿文想搭一月三日加開的火車。他下午一點十五分從台東出發，五點四十分到台北。朋友問：「六點在台北車站見，好嗎？」阿文說：「好啊！」",
        "如果火車準時到，阿文要等多久才到約好的時間？",
        "二十分鐘|四十分鐘|一個小時",
        "下午五點四十分到六點，中間有二十分鐘。",
        "Tàu đến lúc 17 giờ 40, còn 20 phút nữa mới tới giờ hẹn.",
        "Văn định đi chuyến tàu tăng cường ngày 3/1, rời Đài Đông lúc 13 giờ 15 và đến Đài Bắc lúc 17 giờ 40. Bạn cậu hỏi “Sáu giờ tối gặp nhau ở ga Đài Bắc nhé?” Văn đáp “Ừ, được đấy!”"
      ],
      // B1
      [
        "十二月三十日晚上，小安在台鐵官網查到元旦連假加開的兩班新自強號，卻還不能訂票。她打算去超商試試。室友提醒她：「這兩班車要到十二月三十一日凌晨零時才開放訂票。用手機、上網、去超商或打語音電話，都是同一時間開始。」",
        "室友為什麼提醒小安？",
        "改去超商也不能提早訂票|超商只賣當天的車票|這兩班車的票已經賣完了|官網還沒公布這兩班車的時間",
        "查得到班次，不等於已經開賣。各種訂票方式同時開放。",
        "Xem được lịch tàu chưa có nghĩa là đã đặt vé được. Các kênh đều mở cùng lúc nên ra cửa hàng cũng không mua sớm hơn được.",
        "Tối 30/12, An đã thấy lịch hai chuyến Tự Cường đời mới chạy thêm dịp Tết Dương lịch trên trang web của Đường sắt Đài Loan, nhưng vẫn chưa đặt được vé. An định ra cửa hàng tiện lợi thử xem. Bạn cùng phòng nhắc “Phải đến 0 giờ ngày 31/12 mới đặt được vé hai chuyến này đấy. Dùng ứng dụng, lên mạng, ra cửa hàng tiện lợi hay gọi tổng đài tự động thì cũng mở cùng một giờ thôi.”"
      ],
      // B2
      [
        "台鐵在東線加開兩班列車。一月三日的5239次從台東開往樹林，下午五點四十分抵達台北。隔天的5238次則從樹林開往台東，上午九點四十分從台北開出，下午兩點半到台東。小林住在台北，一月四日下午三點要在台東車站附近開會。他看了時刻表，決定搭其中一班，並請同事在台東站接他。",
        "假設列車準點，小林傳給同事的訊息最可能是哪一則？",
        "我搭5238次，到站後離開會還有半小時。|我搭5239次，下午五點四十分到台東。|我四日早上九點四十分在樹林搭5238次。|我三日先搭5239次南下，隔天再開會。",
        "四日往台東的是5238次。九點四十分是台北的開車時間，並非樹林的。兩點半到站，離三點開會還有三十分鐘。",
        "Chuyến 5238 đi Đài Đông ngày 4/1. 9 giờ 40 là giờ tàu rời Đài Bắc, không phải ga Thụ Lâm. Tàu đến lúc 14 giờ 30, còn nửa tiếng trước cuộc họp.",
        "Đường sắt Đài Loan chạy thêm hai chuyến trên tuyến phía đông. Ngày 3/1, chuyến 5239 từ Đài Đông đi Thụ Lâm đến Đài Bắc lúc 17 giờ 40. Hôm sau, chuyến 5238 đi chiều ngược lại, từ Thụ Lâm về Đài Đông. Tàu rời Đài Bắc lúc 9 giờ 40 và đến Đài Đông lúc 14 giờ 30. Lâm sống ở Đài Bắc, chiều 4/1 có cuộc họp lúc 3 giờ gần ga Đài Đông. Xem xong lịch tàu, anh chọn một trong hai chuyến rồi nhờ đồng nghiệp ra ga Đài Đông đón."
      ],
      // C1
      [
        "有人把台鐵加開東線列車的消息轉貼到群組，順手寫了句「來回都有車，當天往返剛剛好」。群組裡一位常搭火車的乘客回了一句：「你說的『當天』，是哪一天？」原來，從台東出發、經台北到樹林的那班車，一月三日才開。從樹林出發、經台北回台東的另一班，則排在一月四日。兩班車雖然同時開放訂票，行駛日期卻相差一天。至於原有的班次，這則加開消息並未逐一列出。",
        "那位乘客用問句回應，主要想指出什麼？",
        "把兩個方向都有加班車誤當成同一天就能搭這兩班車來回。|兩班車雖在同一天行駛，卻分兩天開放訂票。|台鐵既然加開列車，就應取消原有的班次。|兩地之間不論搭哪一班車，都不可能當天往返。",
        "反問凸顯的是兩班加班車分屬不同日期。文中沒有完整班表，不能據此排除搭其他車次當天往返的可能。",
        "Câu hỏi vặn lại nhắm vào hai chuyến tăng cường chạy khác ngày. Đoạn tin không liệt kê hết lịch tàu nên vẫn có thể có cách đi về trong ngày bằng chuyến khác.",
        "Có người chia sẻ tin đường sắt chạy thêm tàu trên tuyến phía đông vào nhóm chat, tiện tay viết “Có cả chiều đi lẫn chiều về, vừa đẹp để đi về trong ngày.” Một người hay đi tàu hỏi lại “Thế ‘trong ngày’ là ngày nào vậy?” Hóa ra chuyến từ Đài Đông qua Đài Bắc đến Thụ Lâm chạy ngày 3/1, còn chuyến từ Thụ Lâm qua Đài Bắc về Đài Đông lại chạy ngày 4/1. Hai chuyến mở bán vé cùng lúc nhưng chạy cách nhau một ngày. Bản tin chỉ nói về tàu tăng cường, không liệt kê hết các chuyến thường lệ."
      ],
      // C2
      [
        "「多開兩班，買票就容易了吧？」這句話聽來順理成章，卻省略了最要緊的幾個字：對誰而言？台鐵為了疏運元旦連假的旅客，在東線增開一月三日由台東開往樹林、四日由樹林開往台東的列車各一班。若把兩天、兩個方向的座位合在一起算，運能確實增加了。然而，對於非得在三日從台北趕回台東的人來說，四日南下的空位再多，也補不了前一天的缺口。反過來說，倘若有人因此把行程延後一天，原先打算搭的那班車，說不定就少了一個人搶票。要判斷誰實際受惠，光看加開幾班還不夠。",
        "假如要檢驗文末所說的間接效果，哪項資料最有用？",
        "四日新增班次的乘客中，有多少人原本打算三日南下，後來因加開而改期。|兩班加開列車的座位總數占全線座位數的比例。|三日北上列車抵達台北時，車上還有多少空位。|四日南下的旅客當中，使用手機訂票的人數是否多於到超商訂票的人數。",
        "間接效果來自原本會在三日競爭座位的旅客改搭四日的車。只有掌握原定日期、方向和改期原因，才能辨認需求是否轉移。",
        "Tác động gián tiếp nằm ở việc người vốn định đi ngày 3/1 chuyển sang ngày 4/1, nhờ đó bớt người tranh vé ngày 3/1. Muốn kiểm tra điều này phải biết cả lịch dự định, chiều đi lẫn lý do đổi ngày.",
        "“Chạy thêm hai chuyến thì chắc dễ mua vé hơn rồi nhỉ?” Nghe có lý, nhưng câu này lại bỏ sót mấy chữ quan trọng nhất. Dễ hơn cho ai? Để phục vụ khách đi lại dịp Tết Dương lịch, Đường sắt Đài Loan bổ sung hai chuyến trên tuyến phía đông, một chuyến từ Đài Đông đi Thụ Lâm ngày 3/1 và một chuyến chiều ngược lại ngày 4/1. Cộng số ghế của cả hai chiều trong hai ngày thì đúng là chở được nhiều khách hơn. Nhưng với người nhất định phải từ Đài Bắc về Đài Đông ngay ngày 3/1, chuyến đi về phía nam hôm sau có trống bao nhiêu chỗ cũng chẳng giúp họ có thêm ghế hôm trước. Mặt khác, nếu nhờ có thêm tàu mà ai đó lùi ngày đi, biết đâu những người đi chuyến cũ lại bớt được một người tranh vé. Muốn biết ai thực sự được lợi thì chỉ đếm số chuyến tăng cường là chưa đủ."
      ]
    ]
  },

  {
    "date": "2026-12-29",
    "title": "徵才廣告上的「五萬元」是什麼意思？",
    "vi": "Mốc 50.000 Đài tệ trong tin tuyển dụng có ý nghĩa gì?",
    "source": "https://www.cna.com.tw/news/ahel/202612290179.aspx",
    "lessons": [
      // A1
      [
        "小美想找工作。她打電話問店長：「請問，在你們店裡上班，一個月可以領多少錢？」",
        "小美想知道什麼？",
        "一個月的薪水|店裡有幾個人|每天幾點上班",
        "小美問每個月能領多少錢，也就是問薪水。",
        "Mỹ hỏi mỗi tháng nhận được bao nhiêu tiền, tức là hỏi lương.",
        "Mỹ đang tìm việc. Cô gọi cho quản lý cửa hàng: “Cho em hỏi làm ở cửa hàng mình thì lương mỗi tháng bao nhiêu ạ?”"
      ],
      // A2
      [
        "阿明看到兩家店都在找人。一家寫「月薪三萬六千元到三萬九千元」，另一家只寫「面議」。阿明說：「我想先去第一家，至少我知道他們大概給多少。」",
        "阿明為什麼先選第一家？",
        "薪水寫得比較清楚|離家比較近|一定能領到三萬九千元",
        "第一家列出薪水範圍，沒有保證一定給最高的金額。",
        "Cửa hàng đầu ghi rõ khoảng lương. Chưa chắc Minh sẽ nhận được mức cao nhất.",
        "Minh thấy hai cửa hàng đang tuyển người. Một bên ghi lương tháng từ 36.000 đến 39.000 Đài tệ, bên kia chỉ ghi “trao đổi trực tiếp”. Minh bảo: “Tớ muốn đến chỗ đầu tiên trước. Ít ra còn biết họ trả khoảng bao nhiêu.”"
      ],
      // B1
      [
        "看到新聞說勞動部打算把薪資揭露門檻從四萬元提高到五萬元，小林開心得以為自己要加薪了。同事提醒他：「這是在談雇主徵人時，哪些工作得把薪水範圍說清楚。你每個月能領多少，還得看公司開的條件。」",
        "小林原先誤會了什麼？",
        "他以為門檻提高，自己的薪水也會跟著漲|他以為公司不再徵人|他以為同事要換工作|他以為求職者得公開自己的收入",
        "調高的是揭露薪資的門檻，並沒有規定每個人都要加薪。",
        "Đề xuất thay đổi ngưỡng phải thông báo khoảng lương khi tuyển người. Điều đó không có nghĩa ai cũng được tăng lương.",
        "Đọc tin Bộ Lao động dự định nâng ngưỡng công khai lương từ 40.000 lên 50.000 Đài tệ, Lâm mừng thầm vì tưởng mình sắp được tăng lương. Đồng nghiệp nhắc: “Họ đang bàn xem khi tuyển người, những vị trí nào phải nói rõ khoảng lương. Còn mỗi tháng cậu nhận được bao nhiêu thì vẫn tùy công ty trả thế nào.”"
      ],
      // B2
      [
        "勞動部十二月二十九日預告修法草案。依當時規定，職缺的經常性薪資未達四萬元，雇主就得公開揭示或告知薪資範圍。假設新制按規劃上路，門檻將提高到五萬元。某公司有三個職缺，經常性月薪分別為三萬八千元、四萬五千元和五萬元。",
        "單就上述門檻來看，哪個職缺會從原本不必告知變成必須揭示或告知？",
        "四萬五千元的職缺|三萬八千元的職缺|五萬元的職缺|三個職缺都會",
        "三萬八千元原本就符合條件。五萬元剛好等於新門檻，並非「未達」。只有四萬五千元落在新增的範圍內。",
        "Mức 38.000 vốn đã thuộc diện phải thông báo. Đúng 50.000 thì không phải là dưới 50.000. Chỉ vị trí trả 45.000 mới thuộc diện bổ sung.",
        "Ngày 29/12, Bộ Lao động công bố dự thảo sửa luật để lấy ý kiến. Theo quy định khi đó, nếu lương thường xuyên dưới 40.000 Đài tệ, bên tuyển dụng phải công khai khoảng lương hoặc thông báo cho ứng viên. Nếu đề xuất được áp dụng như dự kiến, ngưỡng này sẽ tăng lên 50.000 Đài tệ. Một công ty đang tuyển ba vị trí với mức lương thường xuyên mỗi tháng lần lượt là 38.000, 45.000 và 50.000 Đài tệ."
      ],
      // C1
      [
        "五萬元這個數字是怎麼來的？勞動部採用本國籍全時受僱員工全年的總薪資中位數，將六十萬兩千元除以十二，約得五萬零一百六十七元，再依五千元的級距訂出門檻。有人因此推論，往後只要這項指標累計成長超過一成，門檻就會立即上調。這種說法忽略了級距在往後調整時也會發揮作用。",
        "根據規劃，判斷是否調整還缺哪項資訊？",
        "換算後的金額是否符合規定的進位級距|每家公司的平均薪資是否同步成長|是否已滿固定的四年期限|受僱員工人數是否增加一成",
        "累計增幅超過一成，還須符合進位級距。兩項條件缺一不可。",
        "Mức tăng lũy kế phải vượt 10%, đồng thời con số quy đổi phải đạt nấc điều chỉnh theo quy định. Chỉ thỏa điều kiện đầu thì chưa đủ.",
        "Mốc 50.000 Đài tệ từ đâu ra? Bộ Lao động lấy trung vị tổng tiền lương cả năm của người lao động toàn thời gian có quốc tịch Đài Loan là 602.000 Đài tệ, chia cho 12 được khoảng 50.167 Đài tệ mỗi tháng, rồi xác định ngưỡng theo từng nấc 5.000 Đài tệ. Có người suy ra rằng từ nay cứ khi nào chỉ số này tăng lũy kế hơn 10% thì ngưỡng sẽ được nâng ngay. Cách hiểu ấy bỏ qua việc các nấc 5.000 Đài tệ vẫn được dùng cho những lần điều chỉnh sau."
      ],
      // C2
      [
        "一份調查中，約八成受訪者認為，薪資資訊公開有助於縮短求職時間。若據此斷言，揭露門檻一調高，求職者平均花在找工作上的時間就會縮短，論證中便悄悄換了兩次題目。問卷問的是受訪者如何看待資訊公開，結論談的卻是實際耗時。即便另有研究證實公開資訊確實能替求職者省時，原先就看得到薪資的職缺，也不會因門檻上移而多揭露一次。要衡量這一步究竟能省下多少時間，得先弄清楚，哪些人原本得等到面試才問得到待遇，現在看廣告就能決定要不要投履歷。",
        "末句為何特別提及原本得等到面試才能得知待遇的人？",
        "要估計政策新增的效益，須先辨認誰取得資訊的時點會改變|要證明面試是求職過程中最耗時的環節|要指出原本知道薪資的人不應納入任何求職調查|要說明受訪者對薪資公開的支持率足以預測求職天數",
        "作者區分主觀評價與實際效果，也區分資訊公開的一般效益與調高門檻額外帶來的效益。",
        "Tác giả tách ý kiến khảo sát khỏi kết quả đo được. Muốn biết riêng việc nâng ngưỡng giúp tiết kiệm thêm bao nhiêu thời gian, cần xác định ai sẽ biết lương sớm hơn nhờ thay đổi này.",
        "Trong một khảo sát, khoảng 80% người trả lời cho rằng công khai lương giúp tìm việc nhanh hơn. Từ đó mà khẳng định cứ nâng ngưỡng công khai lương là thời gian tìm việc trung bình sẽ giảm thì lập luận đã hai lần đánh tráo câu hỏi. Khảo sát hỏi người tham gia nghĩ gì về việc công khai thông tin, còn kết luận lại nói đến thời gian thực tế. Cứ cho là đã có nghiên cứu khác chứng minh biết trước mức lương quả thực giúp tiết kiệm thời gian, thì với những tin vốn đã ghi lương, nâng ngưỡng cũng chẳng cho ứng viên biết thêm gì. Muốn đo xem riêng thay đổi này giúp tiết kiệm bao nhiêu thời gian, trước hết phải xác định ai trước đây phải đợi đến lúc phỏng vấn mới hỏi được lương, còn nay chỉ cần đọc tin là quyết định được có nên gửi hồ sơ hay không."
      ]
    ]
  },

  {
    "date": "2026-12-29",
    "title": "柳營站出軌事故，哪些事已經確定？",
    "vi": "Vụ tàu trật bánh ở ga Liễu Doanh: Đã xác nhận được những gì?",
    "source": "https://www.cna.com.tw/news/ahel/202612290270.aspx",
    "lessons": [
      // A1
      [
        "小安問：「那台火車在哪裡出事？」媽媽說：「在台南的柳營站。車上的人都平安。」",
        "火車在哪裡出事？",
        "柳營站|台南站|台北站",
        "媽媽說的是柳營站。台南是城市的名字。",
        "Mẹ nói ga Liễu Doanh. Đài Nam là tên thành phố có nhà ga này.",
        "An hỏi mẹ: “Tàu gặp sự cố ở đâu vậy mẹ?” Mẹ đáp: “Ở ga Liễu Doanh, Đài Nam con ạ. Mọi người trên tàu đều bình an.”"
      ],
      // A2
      [
        "十二月二十六日，一列自強號在柳營站出軌了。三天後，交通部長告訴大家，當天的旅客都沒事。至於火車為什麼會出軌，還要再查。",
        "十二月二十九日，大家還不知道什麼？",
        "火車為什麼出軌|火車在哪一站出事|旅客有沒有受傷",
        "「還要再查」表示當時還不清楚出軌的原因。",
        "Cụm 還要再查 cho biết lúc ấy vẫn phải tìm hiểu thêm mới biết vì sao tàu trật bánh.",
        "Ngày 26/12, một đoàn tàu Tự Cường bị trật bánh ở ga Liễu Doanh. Ba ngày sau, Bộ trưởng Giao thông cho biết hành khách hôm đó đều an toàn. Còn vì sao tàu trật bánh thì vẫn phải điều tra thêm."
      ],
      // B1
      [
        "柳營站發生事故後，現場人員先確認旅客是否安全，接著忙著搶修，好讓列車恢復通行。有人問：「既然旅客都平安，為什麼還要開會？」原來，交通部還想了解，萬一再碰到類似的情況，現場人員可以怎麼做，才不會讓旅客受到驚嚇。",
        "交通部想透過會議改善什麼？",
        "遇到事故時照顧旅客的方式|旅客買票的流程|列車停靠的時間|車站廣播的音量",
        "旅客雖然平安，仍可能受到驚嚇，因此要檢討現場的應變方式。",
        "Dù không bị thương, hành khách vẫn có thể hoảng sợ. Vì thế, Bộ muốn xem nhân viên có thể xử lý tình huống tốt hơn ra sao.",
        "Sau sự cố ở ga Liễu Doanh, nhân viên tại chỗ trước tiên kiểm tra xem hành khách có an toàn không, rồi khẩn trương sửa chữa để tàu chạy lại. Có người thắc mắc: “Khách đều bình an cả rồi, sao còn phải họp?” Hóa ra Bộ Giao thông muốn xem nếu lại gặp tình huống tương tự, nhân viên nên xử lý thế nào để hành khách đỡ hoảng."
      ],
      // B2
      [
        "聽說有些新自強號還沒做過大修，有人擔心台鐵漏了該做的保養。不過，交通部長說明，這批列車多數使用不到三年，部分還沒到第一次大修的時間。至於已經到期的，台鐵都按規定辦理。要判斷有沒有延誤，得先看每列車是什麼時候開始使用的。",
        "要查明某列車是否延誤大修，最需要比對哪兩項資料？",
        "應大修的日期和實際辦理的紀錄|出廠地點和行駛路線|同型列車的數量和平均車齡|事故日期和旅客人數",
        "沒做過大修可能是因為尚未到期。先查期限，再核對紀錄，才能判斷是否延誤。",
        "Có tàu chưa đại tu vì chưa đến hạn. Muốn biết có trễ hay không, phải đối chiếu hạn đại tu với hồ sơ thực tế.",
        "Nghe tin một số tàu Tự Cường đời mới chưa từng được đại tu, có người lo ngành đường sắt đã bỏ sót một đợt bảo dưỡng. Bộ trưởng Giao thông giải thích rằng phần lớn số tàu này mới chạy chưa đầy ba năm, một số còn chưa đến kỳ đại tu đầu tiên. Những tàu đã đến hạn đều được đại tu theo quy định. Muốn biết có chậm hay không, trước hết phải xem từng đoàn tàu bắt đầu chạy từ khi nào."
      ],
      // C1
      [
        "事故發生後，調查人員發現車底的廢水箱已經脫落。交通部長提到外力作用的可能性，同時強調原因尚待釐清。假如把這段說明濃縮成「外力撞落水箱，導致列車出軌」，讀者很容易忽略，這短短一句話其實替調查人員回答了兩個仍待查證的問題。即使日後證實水箱曾受外力作用，另一個問題也不會就此迎刃而解。",
        "文末所說的「另一個問題」指的是什麼？",
        "水箱脫落是否造成列車出軌|車底是否裝有廢水箱|部長是否曾提到外力|調查人員是否發現水箱脫落",
        "外力與水箱脫落的關係、水箱脫落與出軌的關係，是兩個必須分別查證的因果問題。",
        "Phải kiểm chứng riêng từng mắt xích. Dù có ngoại lực tác động lên bồn, vẫn cần làm rõ việc bồn rơi có khiến tàu trật bánh hay không.",
        "Sau sự cố, người ta phát hiện bồn nước thải dưới gầm tàu đã rơi ra. Bộ trưởng Giao thông có nhắc đến khả năng bồn chịu tác động từ bên ngoài, đồng thời nhấn mạnh rằng nguyên nhân vẫn chưa rõ. Nếu rút gọn thành “Va chạm từ bên ngoài làm rơi bồn nước, khiến tàu trật bánh”, người đọc dễ bỏ qua một điều: chỉ một câu ngắn đã kết luận thay cho đoàn điều tra về hai vấn đề còn phải xác minh. Kể cả sau này có bằng chứng cho thấy bồn từng chịu tác động từ bên ngoài, câu hỏi còn lại cũng chưa vì thế mà có lời giải."
      ],
      // C2
      [
        "交通部長談到柳營站事故時，提及今年台鐵的事故率較去年下降兩成多，話鋒一轉，又說仍須逐案檢討。乍聽之下，前一句像是在替改革辯護，後一句則像是有所保留。其實，若要判斷某項檢修規範是否足以防範這類事故，光憑整體事故率的消長，恐怕連問題的邊都還沒摸到。試想，倘若減少的恰好都是與該規範無關的事故，整體數字照樣會好看。反過來說，單憑這次出軌，也難以斷言改革全無成效。值得追問的，或許是帳面上少掉的，究竟是哪一類事故。",
        "作者假設「減少的恰好都是與該規範無關的事故」，用意何在？",
        "指出總體趨勢相同，特定風險的變化卻可能不同|證實事故率下降是其他措施的功勞|暗示逐案檢討足以取代長期統計|主張只要同類事故仍發生，改革就算失敗",
        "這是假設的反例，用來界定整體數據能支持的推論範圍，並未認定實際減少的是哪一類事故。",
        "Tác giả đưa ra một giả định để chỉ rõ giới hạn của số liệu tổng hợp. Đoạn văn chưa kết luận loại tai nạn nào thực sự giảm.",
        "Khi nói về vụ việc ở ga Liễu Doanh, Bộ trưởng Giao thông cho biết tỷ lệ tai nạn của Đường sắt Đài Loan năm nay giảm hơn 20% so với năm ngoái. Ngay sau đó, ông lại nhấn mạnh vẫn phải xem xét từng vụ. Thoạt nghe, câu trước có vẻ bênh vực công cuộc cải tổ, còn câu sau lại khá dè dặt. Nhưng nếu muốn biết một quy định kiểm tra, bảo dưỡng có đủ sức ngăn những sự cố như thế này hay không, chỉ nhìn tỷ lệ tai nạn chung tăng hay giảm thì e rằng ta còn chưa chạm đến vấn đề. Thử hình dung, nếu tất cả những vụ giảm đi đều thuộc nhóm chẳng liên quan gì đến quy định ấy, con số chung vẫn đẹp như thường. Ngược lại, chỉ từ lần trật bánh này cũng khó khẳng định việc cải tổ chẳng đem lại kết quả gì. Có lẽ điều đáng hỏi là trong số liệu thống kê, rốt cuộc loại tai nạn nào đã giảm?"
      ]
    ]
  },

  {
    "date": "2026-12-29",
    "title": "咖啡店調整售價",
    "vi": "Quán cà phê điều chỉnh giá",
    "source": "https://www.cna.com.tw/news/ahel/202612290252.aspx",
    "lessons": [
      // A1
      [
        "十二月三十日開始，這家店的飲料和蛋糕都要多付五元。小美常買一杯六十元的茶。",
        "小美三十日買一杯一樣的茶，要付多少錢？",
        "六十五元|五十五元|六十元",
        "多付五元表示原價再加五元。",
        "Giá cũ 60 tệ, cộng 5 tệ thành 65 tệ.",
        "Từ ngày 30/12, mỗi món đồ uống và bánh ngọt ở quán này sẽ đắt thêm 5 Đài tệ. Tiểu Mỹ thường mua một ly trà giá 60 Đài tệ."
      ],
      // A2
      [
        "明天起，店裡的飲料、餐點和甜點每樣都漲五元。小安問店員：「那我買一杯拿鐵和一個三明治呢？」",
        "小安明天買這兩樣東西，一共要多付多少錢？",
        "十元|五元|十五元",
        "每樣都漲五元，兩樣就多十元。",
        "每樣 là mỗi món. Hai món tăng tổng cộng 10 tệ.",
        "Từ mai, mỗi món ăn, thức uống và món tráng miệng ở quán đều tăng 5 Đài tệ. Tiểu An hỏi nhân viên “Thế nếu mình mua một ly latte và một chiếc bánh sandwich thì sao?”"
      ],
      // B1
      [
        "路易莎宣布，十二月三十日起，多數商品將調整售價。飲料、餐點和甜點每樣貴五元，盒裝濾掛咖啡則每盒貴十元。小君常買兩盒濾掛咖啡，原本以為只要多準備十元就夠了。",
        "小君原來的想法有什麼問題？",
        "她把一盒的漲價金額當成兩盒的了。|她以為濾掛咖啡不用調價。|她把調價日期記早了一天。|她以為飲料比咖啡多漲五元。",
        "計價單位是每盒，兩盒共多二十元。",
        "每盒 nghĩa là mỗi hộp. Hai hộp tăng 20 tệ.",
        "Louisa Coffee thông báo từ ngày 30/12, phần lớn các mặt hàng sẽ tăng giá. Đồ uống, món ăn và bánh ngọt tăng 5 Đài tệ mỗi món, còn cà phê túi lọc tăng 10 Đài tệ mỗi hộp. Tiểu Quân thường mua hai hộp, lúc đầu cứ nghĩ mang thêm 10 Đài tệ là đủ."
      ],
      // B2
      [
        "路易莎表示，原物料及人事成本增加，因此自十二月三十日起調整多數品項售價，整體平均漲幅約百分之三。有人看到這個數字，便把平常點的每一樣商品都乘上一點零三來估算開銷。然而，飲品與餐食採取的是每項加五元的方式，另有部分咖啡豆維持原價。",
        "這位顧客的估算方式忽略了什麼？",
        "不同商品的調整方式和幅度並不一致。|平均漲幅只適用於半磅裝的咖啡豆。|每項商品都先加五元再調高百分之三。|原料成本與售價必須以相同比例增加。",
        "整體平均值不能直接套用在單一商品上。",
        "Mức trung bình không cho biết từng món tăng bao nhiêu. Có sản phẩm giữ nguyên giá.",
        "Louisa Coffee cho biết chi phí nguyên liệu và nhân công tăng nên từ ngày 30/12, hãng sẽ điều chỉnh giá phần lớn các mặt hàng, bình quân tăng khoảng 3%. Thấy con số này, có người lấy giá từng món mình hay gọi nhân với 1,03 để ước tính số tiền phải trả. Thực tế, đồ uống và món ăn đều tăng 5 Đài tệ mỗi món, trong khi một số loại cà phê hạt vẫn giữ nguyên giá."
      ],
      // C1
      [
        "連鎖咖啡業者以成本上升為由調整售價。消息傳出後，討論多圍繞著「平均約百分之三」是否合理，較少人追問這個平均數是如何算來的。以飲品為例，若不論原價一律調高五元，對常點低價飲品的人而言，相對漲幅理當高於偏好高價品項者。何況，品項在價目表上各占一行，在消費者的帳單上卻未必占有相同的分量。若要據此估計某一族群每月多支出的金額，恐怕還得先翻翻他們過去的收據。",
        "作者提到「翻翻他們過去的收據」，主要是為了說明什麼？",
        "評估實際負擔時須把購買組合與頻率納入考量。|業者公布的平均值可由單筆交易直接驗證。|只要比較原價，就能推斷各族群每月的支出。|低價商品的消費者必定比其他人多付更多現金。",
        "收據透露買了什麼、各買多少，這些資訊無法從價目表直接得知。",
        "Hóa đơn phản ánh cơ cấu và tần suất mua. Tăng cùng 5 tệ tạo tỷ lệ khác nhau, chưa đủ kết luận ai chi thêm nhiều hơn.",
        "Chuỗi cà phê cho biết họ tăng giá vì chi phí tăng. Khi tin vừa công bố, người ta chủ yếu bàn xem mức tăng trung bình khoảng 3% có hợp lý không. Ít ai hỏi con số ấy được tính thế nào. Chẳng hạn, nếu đồ uống nào cũng tăng 5 Đài tệ thì xét theo tỷ lệ, người thường gọi món rẻ sẽ chịu mức tăng cao hơn người thích món đắt. Vả lại, trên thực đơn món nào cũng chiếm một dòng, nhưng trên hóa đơn của mỗi người, số tiền dành cho từng món lại rất khác nhau. Muốn biết một nhóm khách mỗi tháng phải chi thêm bao nhiêu, có lẽ nên xem lại những hóa đơn trước đây của họ."
      ],
      // C2
      [
        "每逢業者調整售價，輿論往往要求給出一個足以概括全局的數字。以此次咖啡連鎖店調價為例，若各品項等量齊觀，求得的平均漲幅固有其意義；倘以銷量為權數，所回答的已是另一個問題。即便採後者，權數究竟取自調價前抑或調價後，仍大有講究。消費者若因不堪負擔而改點較便宜的飲品，調價後的帳單或許所增無幾。此時若逕以支出變動甚微為由，斷言消費者幾乎未受影響，恰恰把他們為了因應調價而放棄的選擇，當作調價無關痛癢的佐證。作者無意否定平均數的用途，只是認為，在援引它之前，得先交代究竟想衡量什麼。",
        "下列何者最貼近文末所指的推論盲點？",
        "以調整行為後的結果反推原先的衝擊，可能低估了改變選擇的代價。|一旦納入銷量，便無法比較調價前後任何品項的售價。|只要固定採用調價後的權數，就能排除消費偏好改變的影響。|既然消費者有權更換品項，業者就不宜公布任何形式的平均漲幅。",
        "支出變化小，可能正是消費者已被迫改變選擇的結果。",
        "Chi tiêu ít thay đổi có thể chính là hệ quả của việc buộc phải đổi món. Tác giả chất vấn cách suy luận, không bác bỏ số trung bình.",
        "Mỗi lần doanh nghiệp điều chỉnh giá, công chúng thường muốn có một con số tóm gọn cả đợt điều chỉnh. Với chuỗi cà phê lần này, tính mức tăng trung bình bằng cách coi mọi mặt hàng như nhau cũng có cái lý của nó. Nhưng nếu tính theo số lượng bán ra của từng món thì ta đang trả lời một câu hỏi khác. Ngay cả khi ấy, chọn lượng hàng bán ra trước hay sau đợt tăng giá cũng tạo ra khác biệt đáng kể. Có người thấy giá mới quá cao nên đành đổi sang món rẻ hơn. Hóa đơn vì thế có thể chỉ nhích lên đôi chút. Nếu nhìn vào đó rồi kết luận khách hàng hầu như không bị ảnh hưởng, ta đã vô tình lấy chính những lựa chọn họ phải từ bỏ để chứng minh rằng tăng giá chẳng đáng ngại. Điều tác giả muốn nhấn mạnh là trước khi viện dẫn một con số trung bình, ta cần nói rõ mình muốn đo điều gì."
      ]
    ]
  },

  {
    "date": "2026-12-28",
    "title": "高雄跨年怎麼回家？",
    "vi": "Về nhà sau đêm giao thừa ở Cao Hùng",
    "source": "https://www.cna.com.tw/news/aloc/202612280122.aspx",
    "lessons": [
      // A1
      [
        "小陳住在高雄。他想坐捷運去看煙火，晚上再坐公車回家。",
        "小陳想怎麼回家？",
        "坐公車|坐捷運|走路",
        "回家時他要坐公車。",
        "去 là đi, 回家 là về nhà. Lúc về anh ấy đi xe buýt.",
        "Tiểu Trần sống ở Cao Hùng. Cậu định đi tàu điện đến xem pháo hoa, tối thì về nhà bằng xe buýt."
      ],
      // A2
      [
        "跨年那天，車站附近人很多。小林跟朋友說：「別在出口等我，我在車站對面的書店門口等你。」",
        "他們要在哪裡見面？",
        "書店門口|車站出口|書店裡面",
        "「對面」說明書店的位置，「門口」才是見面的地方。",
        "Họ hẹn trước cửa nhà sách đối diện ga.",
        "Đêm giao thừa, quanh nhà ga đông nghịt người. Tiểu Lâm bảo bạn “Đừng đợi mình ở lối ra nhé. Mình chờ bạn trước cửa nhà sách đối diện ga.”"
      ],
      // B1
      [
        "高雄有兩場大型跨年活動，市府鼓勵大家多利用大眾運輸。小方原本打算開車，想到散場後可能很難離開停車場，便改搭捷運，還先查好回程的末班車。",
        "小方為什麼改變交通方式？",
        "他擔心活動結束後開車離開不方便。|他沒查到捷運的末班車。|市府規定參加活動的人不能開車。|他想在停車場等朋友。",
        "鼓勵不等於強制，關鍵在散場後的交通。",
        "鼓勵 là khuyến khích. Anh ấy ngại khó ra khỏi bãi xe sau sự kiện.",
        "Cao Hùng có hai sự kiện đón năm mới quy mô lớn nên thành phố khuyến khích người dân đi phương tiện công cộng. Ban đầu Tiểu Phương định lái xe, nhưng nghĩ đến cảnh khó ra khỏi bãi xe khi tan hội, cô quyết định đi tàu điện và tra trước giờ chuyến cuối về nhà."
      ],
      // B2
      [
        "高雄跨年活動預計吸引大批人潮，市府規劃分區引導，並視現場情況調度大眾運輸工具。有人以往年散場約需一小時為例，推算今年只要在活動結束一小時後到車站，就一定能立即上車。",
        "對這項推算，哪一個評論最恰當？",
        "過往的整體疏散時間不能保證個別旅客的候車時間。|市府已經承諾每位旅客都能在一小時內到家。|只要分區引導，所有車站的候車時間就會相同。|既然能機動調度，旅客就無須留意末班車。",
        "往年的經驗並不是今年對每個人的保證。",
        "Thời gian giải tỏa đám đông năm trước không phải cam kết về thời gian chờ của từng người.",
        "Dự kiến sẽ có rất đông người đổ về Cao Hùng đón năm mới. Thành phố dự định phân luồng theo từng khu vực và điều phối phương tiện công cộng tùy tình hình thực tế. Thấy những năm trước đám đông thường giải tán sau khoảng một tiếng, có người tính rằng năm nay cứ đợi một tiếng sau khi chương trình kết thúc rồi đến ga thì chắc chắn sẽ lên được tàu ngay."
      ],
      // C1
      [
        "大型活動結束後，人潮多快離開會場，常被當成疏運是否順利的指標。然而，若出口一開，散場民眾轉眼間便湧向同一座車站，廣場固然空了，月臺前的隊伍卻可能繞上好幾圈。反之，若刻意讓不同區域的觀眾錯開離場，看似拖慢了清場速度，卻可能使旅客更早搭上車。與其追求會場儘快淨空，不如把觀察的終點往後移。",
        "作者所謂「把觀察的終點往後移」是指什麼？",
        "將轉乘與等候的過程一併列入評估。|把散場安排推遲到末班車開走以後。|將活動出口移到車站月臺的後方。|等廣場完全淨空後才開始計算疏散時間。",
        "場內人少不代表整段行程順暢。",
        "Ý tác giả là theo dõi cả quá trình chờ và chuyển tuyến, vì ùn tắc có thể chỉ đổi địa điểm.",
        "Sau một sự kiện lớn, người ta thường nhìn xem khán giả rời địa điểm tổ chức nhanh đến đâu để đánh giá việc điều phối giao thông. Nhưng nếu vừa mở cổng mà mọi người cùng đổ về một nhà ga thì quảng trường có thể đã vắng tanh trong khi hàng người chờ lên tàu lại dài ngoằn ngoèo. Ngược lại, nếu cho khán giả ở từng khu lần lượt ra về, có vẻ như phải mất thêm thời gian mới giải tỏa được quảng trường, nhưng có khi mọi người lại lên tàu sớm hơn. Thay vì chỉ lo sao cho quảng trường chóng vắng, hãy nhìn thêm xem chuyện gì xảy ra trên đường về."
      ],
      // C2
      [
        "倘若疏運成效僅以最後一名觀眾離開會場的時刻論斷，那麼，讓人潮儘速通過出口無疑最為划算。問題在於，衡量的邊界往往也是責任被切割之處。廣場上消失的隊伍，可能在轉乘站前原封不動地重現；車站為免月臺過度擁擠而實施的管制，反倒在統計表上留下旅客滯留的紀錄。如此一來，越願意替下游預留餘裕的單位，帳面上的表現越可能相形見絀。這倒不是說等待越久越好，而是說，若各單位只須交代眼前那一小段，要求它們主動承擔整體調度的成本，未免一廂情願。",
        "依作者的論證，哪種改革最能回應文中所指出的矛盾？",
        "以跨單位的全程指標考核，並辨別管制所避免的下游壅塞。|對每個單位訂定相同的淨空時限，藉以確保評比形式一致。|只記錄站內人數，把受管制而留在站外者排除在外。|凡是實施人流管制的單位，一律免除疏運成效的考核。",
        "局部指標使承擔協調成本的單位吃虧，須改變評估範圍與誘因。",
        "Đơn vị chủ động điều tiết có thể bị đánh giá kém nếu chỉ đo từng đoạn. Cần đo toàn hành trình và tính đến ùn tắc đã ngăn được.",
        "Nếu chỉ căn cứ vào lúc khán giả cuối cùng rời khỏi địa điểm tổ chức để đánh giá khâu điều phối, đương nhiên cách có lợi nhất là đưa mọi người qua cổng càng nhanh càng tốt. Vấn đề là người ta đo đến đâu thì trách nhiệm thường cũng chỉ dừng lại ở đó. Hàng người vừa biến mất khỏi quảng trường có thể lại xuất hiện nguyên vẹn trước ga trung chuyển. Nhà ga chủ động hạn chế lượng người vào để sân ga khỏi quá tải thì trên báo cáo lại bị ghi nhận là để khách ùn ứ. Thành ra đơn vị càng cố san sẻ áp lực cho chặng tiếp theo, thành tích trên giấy càng dễ thua kém. Nói vậy không có nghĩa là để hành khách chờ càng lâu càng tốt. Chỉ là nếu mỗi đơn vị chỉ phải chịu trách nhiệm về đoạn đường trước mắt, thì mong họ tự nguyện gánh thêm chi phí điều phối cho cả hành trình có lẽ chỉ là mong muốn từ một phía."
      ]
    ]
  }
]
