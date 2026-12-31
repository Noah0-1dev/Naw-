// Traditional Chinese examples with reviewed sentence readings, independent of segmentation.
const localExamples = new Map()
const studyLines = `期中考|期中考從下週一開始。|Qízhōngkǎo cóng xià zhōuyī kāishǐ.|Thứ Hai tuần sau bắt đầu thi giữa kỳ.|學期中間舉行的考試。
銀行卡|我的銀行卡不見了。|Wǒ de yínhángkǎ bú jiàn le.|Mình làm mất thẻ ngân hàng rồi.|銀行發行的卡片。臺灣常把在提款機使用的卡叫作金融卡。
軟體|這套軟體可以免費下載。|Zhè tào ruǎntǐ kěyǐ miǎnfèi xiàzài.|Bạn có thể tải miễn phí phần mềm này.|讓電腦或手機執行工作的程式。
角色|你最喜歡哪個角色？|Nǐ zuì xǐhuān nǎ ge juésè?|Bạn thích nhân vật nào nhất?|故事裡的人物，也指一個人在團體中的身分與作用。
簽到|上課前記得簽到。|Shàngkè qián jìde qiāndào.|Nhớ điểm danh trước giờ học nhé.|用簽名或其他方式表示自己已經到場。
網購|我網購的鞋子到了。|Wǒ wǎnggòu de xiézi dào le.|Đôi giày mình đặt trên mạng về rồi.|在網路上買東西。
免運|買滿五百元就免運。|Mǎi mǎn wǔbǎi yuán jiù miǎnyùn.|Mua từ 500 Đài tệ là được miễn phí giao hàng.|不用另外付運費。
腳踏車|我騎腳踏車去上課。|Wǒ qí jiǎotàchē qù shàngkè.|Mình đạp xe đi học.|用腳踩踏板前進的自行車。
供應|早餐供應到十點。|Zǎocān gōngyìng dào shí diǎn.|Bữa sáng được phục vụ đến 10 giờ.|提供需要的物品或服務。
音樂|你平常聽什麼音樂？|Nǐ píngcháng tīng shénme yīnyuè?|Bạn thường nghe nhạc gì?|用節奏、旋律等表達感情的藝術。
行走|請靠右行走。|Qǐng kào yòu xíngzǒu.|Vui lòng đi sát bên phải.|走路，多見於標示或書面語。
垃圾車|垃圾車快到了，快下樓！|Lèsèchē kuài dào le, kuài xià lóu!|Xe rác sắp đến rồi, xuống mau đi!|到各地收運垃圾的車輛。
裡面|鑰匙在包包裡面。|Yàoshi zài bāobāo lǐmiàn.|Chìa khóa ở trong túi ấy.|某個空間或物品的內部。
最後一天|今天是報名的最後一天。|Jīntiān shì bàomíng de zuìhòu yì tiān.|Hôm nay là ngày cuối cùng để đăng ký.|一段期間結束的那一天。
圖書館員|我請圖書館員幫忙找書。|Wǒ qǐng túshūguǎnyuán bāngmáng zhǎo shū.|Mình nhờ nhân viên thư viện tìm sách giúp.|在圖書館管理館藏、協助讀者的人。
還款|我每個月都按時還款。|Wǒ měi ge yuè dōu ànshí huánkuǎn.|Tháng nào mình cũng trả nợ đúng hạn.|把借來的錢還給對方。
期限前|請在期限前補交資料。|Qǐng zài qīxiàn qián bǔjiāo zīliào.|Vui lòng bổ sung hồ sơ trước hạn.|在規定時間結束以前。
期中|期中要交一份報告。|Qízhōng yào jiāo yí fèn bàogào.|Giữa kỳ phải nộp một bài báo cáo.|這裡指學期的中間階段。
期末考試|期末考試結束後，我打算回家。|Qímò kǎoshì jiéshù hòu, wǒ dǎsuàn huí jiā.|Thi cuối kỳ xong mình định về nhà.|學期結束前舉行的考試。
車間|這個車間主要負責組裝。|Zhè ge chējiān zhǔyào fùzé zǔzhuāng.|Phân xưởng này chủ yếu phụ trách lắp ráp.|工廠內從事生產的單位，臺灣也常說工場或生產現場。
預報|氣象署預報明天會下雨。|Qìxiàngshǔ yùbào míngtiān huì xià yǔ.|Cơ quan khí tượng dự báo ngày mai trời sẽ mưa.|依據資料推測未來的情況並告訴大家。
預報|出門前先看看天氣預報吧。|Chūmén qián xiān kànkan tiānqì yùbào ba.|Trước khi ra ngoài nhớ xem dự báo thời tiết nhé.|
預報|颱風路徑預報又更新了。|Táifēng lùjìng yùbào yòu gēngxīn le.|Dự báo đường đi của bão vừa được cập nhật lần nữa.|
預告|勞動部預告修法草案。|Láodòngbù yùgào xiūfǎ cǎoàn.|Bộ Lao động công bố dự thảo sửa luật để lấy ý kiến.|事情發生或實施以前先告訴大家。
預告|店家提前預告了漲價的消息。|Diànjiā tíqián yùgào le zhǎngjià de xiāoxí.|Cửa hàng đã báo trước về việc tăng giá.|
預告|我只看了下集預告。|Wǒ zhǐ kàn le xià jí yùgào.|Mình mới xem phần giới thiệu tập sau thôi.|
期末|期末大家都忙著趕報告。|Qímò dàjiā dōu mángzhe gǎn bàogào.|Cuối kỳ ai cũng bận chạy báo cáo.|學期快結束的時候。
性|這份工作需要穩定性。|Zhè fèn gōngzuò xūyào wěndìngxìng.|Công việc này đòi hỏi tính ổn định.|接在詞語後面時，常用來表示某種性質。
值班|今晚換我值班。|Jīnwǎn huàn wǒ zhíbān.|Tối nay đến lượt mình trực.|按安排在指定的時段負責工作。
同意|主管已經同意我換班了。|Zhǔguǎn yǐjīng tóngyì wǒ huànbān le.|Quản lý đã đồng ý cho mình đổi ca rồi.|贊成某個看法或答應某項要求。`
const dailyUsage=`請假|我明天想請假。|Wǒ míngtiān xiǎng qǐngjià.|Mai mình muốn xin nghỉ.|向主管或老師提出暫時不到班或不到課的請求。
休假|我星期五休假。|Wǒ xīngqíwǔ xiūjià.|Thứ Sáu mình được nghỉ.|按安排休息，不必上班。
加班|今天不用加班。|Jīntiān bú yòng jiābān.|Hôm nay không cần tăng ca.|在正常工作時間以外繼續工作。
補班|這個星期六要補班嗎？|Zhège xīngqíliù yào bǔbān ma?|Thứ Bảy này có phải đi làm bù không?|補回原本應該上班的時間。
報名|我已經報名了，還沒繳費。|Wǒ yǐjīng bàomíng le, hái méi jiǎofèi.|Mình đăng ký rồi nhưng chưa đóng phí.|登記參加活動或考試。
申請|請先上網申請。|Qǐng xiān shàngwǎng shēnqǐng.|Vui lòng nộp đơn trực tuyến trước.|提出請求，等候審核或核准。
錄取|我收到錄取通知了！|Wǒ shōudào lùqǔ tōngzhī le!|Mình nhận được thông báo trúng tuyển rồi!|經過甄選後獲得名額。
錄用|公司決定錄用他。|Gōngsī juédìng lùyòng tā.|Công ty quyết định nhận anh ấy vào làm.|決定聘用某人。
轉車|我要在哪裡轉車？|Wǒ yào zài nǎlǐ zhuǎnchē?|Mình phải đổi xe ở đâu vậy?|途中改搭另一班車。
轉乘|這裡可以轉乘捷運嗎？|Zhèlǐ kěyǐ zhuǎnchéng jiéyùn ma?|Ở đây chuyển sang tàu điện được không?|換搭其他班次或交通工具。
退票|我可以在車站退票嗎？|Wǒ kěyǐ zài chēzhàn tuìpiào ma?|Mình trả vé ở ga được không?|把買好的票退掉。
退款|我還沒收到退款。|Wǒ hái méi shōudào tuìkuǎn.|Mình vẫn chưa nhận được tiền hoàn lại.|退回已付的款項，也指退回的錢。
發票|發票可以存載具嗎？|Fāpiào kěyǐ cún zàijù ma?|Mình lưu hóa đơn vào mã điện tử được không?|在臺灣購物時常見的統一發票。
收據|請幫我開收據。|Qǐng bāng wǒ kāi shōujù.|Phiền bạn viết giúp mình biên lai.|用來證明已收款的憑據。
遲到|公車還沒來，我快遲到了。|Gōngchē hái méi lái, wǒ kuài chídào le.|Xe buýt vẫn chưa tới, mình sắp muộn rồi.|比約定時間晚到。
誤點|火車誤點了十分鐘。|Huǒchē wùdiǎn le shí fēnzhōng.|Tàu trễ mười phút.|交通工具比時刻表預定的時間晚。`
const dailyTerms=[
 ['請假','qǐng jià','ㄑㄧㄥˇ ㄐㄧㄚˋ','Xin nghỉ'],['休假','xiū jià','ㄒㄧㄡ ㄐㄧㄚˋ','Nghỉ phép, nghỉ theo lịch'],
 ['加班','jiā bān','ㄐㄧㄚ ㄅㄢ','Tăng ca'],['補班','bǔ bān','ㄅㄨˇ ㄅㄢ','Đi làm bù'],
 ['報名','bào míng','ㄅㄠˋ ㄇㄧㄥˊ','Đăng ký tham gia'],['申請','shēn qǐng','ㄕㄣ ㄑㄧㄥˇ','Nộp đơn, đề nghị xét duyệt'],
 ['錄取','lù qǔ','ㄌㄨˋ ㄑㄩˇ','Chọn, nhận sau khi xét tuyển'],['錄用','lù yòng','ㄌㄨˋ ㄩㄥˋ','Tuyển vào làm'],
 ['轉車','zhuǎn chē','ㄓㄨㄢˇ ㄔㄜ','Đổi xe, chuyển chuyến'],['轉乘','zhuǎn chéng','ㄓㄨㄢˇ ㄔㄥˊ','Chuyển tuyến, chuyển phương tiện'],
 ['退票','tuì piào','ㄊㄨㄟˋ ㄆㄧㄠˋ','Trả vé'],['退款','tuì kuǎn','ㄊㄨㄟˋ ㄎㄨㄢˇ','Hoàn tiền, khoản tiền hoàn lại'],
 ['發票','fā piào','ㄈㄚ ㄆㄧㄠˋ','Hóa đơn bán hàng'],['收據','shōu jù','ㄕㄡ ㄐㄩˋ','Biên lai, giấy nhận tiền'],
 ['遲到','chí dào','ㄔˊ ㄉㄠˋ','Đến muộn'],['誤點','wù diǎn','ㄨˋ ㄉㄧㄢˇ','Trễ giờ so với lịch trình']
]
for(const [z,p,b,v] of dailyTerms)if(!quickVI.has(z))quickVI.set(z,{z,p,b,v})
for(const line of (studyLines+'\n'+dailyUsage).split('\n')){
 const [z,a,p,v,g]=line.split('|')
 if(!localExamples.has(z))localExamples.set(z,[])
 localExamples.get(z).push([a,v])
 fixed25.set(a,p)
 if(g)gloss27[z]=g
}
quickVI.set('預報',{z:'預報',p:'yù bào',b:'ㄩˋ ㄅㄠˋ',v:'Dự báo dựa trên dữ liệu'})
for(const [z,examples] of localExamples){
 const r=quickVI.get(z)
 if(r&&!r.ex)[r.ex,r.tr]=examples[0]
}
if(quickVI.has('預告'))quickVI.get('預告').v='Báo trước, thông báo trước. Trong phim còn có nghĩa là đoạn giới thiệu.'
if(quickVI.has('性'))quickVI.get('性').v='Tính chất, đặc điểm. Khi đứng cuối từ thường mang nghĩa “tính…”.'
context28.unshift(['預告修法',{預告:'công bố dự thảo sửa luật để lấy ý kiến'}],['經常性薪資',{性:'chỉ tính thường xuyên của khoản lương',經常性薪資:'tiền lương thường xuyên'}])
const contrastNotes={
 '請假 休假':['請假 là xin phép nghỉ. 休假 nói đến thời gian được nghỉ, chẳng hạn ngày nghỉ theo lịch.','請假強調提出請求，休假指實際休息的安排。'],
 '加班 補班':['加班 là làm ngoài giờ. 補班 là đi làm bù cho buổi đã nghỉ.','加班是額外工作，補班是補回調整過的工作時間。'],
 '報名 申請':['Dự thi thì 報名. Xin trợ cấp cần xét duyệt thì 申請.','報名是登記參加，申請則是提出請求。'],
 '錄取 錄用':['錄取 dùng được cả khi trúng tuyển vào trường lẫn công ty. 錄用 nhấn mạnh việc nhận người vào làm.','錄取可用於招生或徵才，錄用側重聘用。'],
 '轉車 轉乘':['轉車 thường dùng khi nói chuyện. Biển chỉ dẫn đổi tuyến thường dùng 轉乘.','口語常說轉車，交通指標常用轉乘。'],
 '退票 退款':['退票 là trả vé. 退款 nói đến tiền được hoàn. Trả vé xong có thể vẫn phải chờ nhận tiền.','退票是取消車票等票券，退款是退回款項。'],
 '發票 收據':['Ở Đài Loan, cửa hàng thường xuất 發票 khi bán hàng. 收據 là giấy xác nhận đã nhận tiền.','發票常指統一發票，收據則是收款證明。'],
 '遲到 誤點':['Nói người đến trễ dùng 遲到. Tàu xe trễ lịch dùng 誤點.','人晚到常說遲到，班車晚到常說誤點。'],
 '預告 預報 通知':['預告 báo trước một việc đã dự kiến. 預報 dự đoán dựa trên dữ liệu. 通知 là báo tin cho người cần biết.','預告是事先告知，預報是根據資料預測，通知則重在把消息傳給對方。'],
 '代班 換班 值班':['值班 là trực theo lịch. 代班 là làm thay người khác. 換班 là đổi ca với nhau.','值班是按班表工作，代班是替別人上班，換班是互相交換班次。'],
 '螢幕 畫面 一幕':['螢幕 là màn hình thiết bị. 畫面 là hình ảnh bạn nhìn thấy. 一幕 dùng để nói về một cảnh.','螢幕是設備，畫面是看到的內容，一幕指一個場景。'],
 '助學金 獎學金 獎助學金':['助學金 hỗ trợ chi phí học tập. 獎學金 thường nhằm khuyến khích thành tích. 獎助學金 có thể bao gồm cả hai, tùy quy định từng chương trình.','助學金重在資助，獎學金常用來獎勵表現。獎助學金可統稱兩者，條件依各方案而定。'],
 '報到 簽到':['報到 là đến trình diện hoặc làm thủ tục. 簽到 là ghi nhận có mặt, chẳng hạn ký tên hoặc quét mã.','報到是到場辦理手續，簽到著重留下出席紀錄。'],
 '截止 補交 期限前':['截止 là hết hạn nhận. 補交 là nộp bổ sung. Được bổ sung giấy tờ không có nghĩa là được nộp đơn mới sau hạn.','截止是停止受理，補交是補上缺件。能補件不等於能逾期提出新申請。']
}
function contrastGuide(z){
 const group=Object.keys(contrastNotes).find(g=>g.split(' ').includes(z))
 if(!group)return ''
 const [vi,zh]=contrastNotes[group]
 return '<details class="study-guide"><summary>'+group.split(' ').join(' · ')+'</summary><p lang="zh-TW">'+zh+'</p><p lang="vi">'+vi+'</p></details>'
}

const grammarGuides=[
 [/如果[^。！？]*就/,'如果…就…','前面提出條件，後面說明結果。','Nếu… thì… Vế đầu nêu điều kiện, vế sau nêu kết quả.','如果明天下雨，我就搭捷運。','Nếu ngày mai trời mưa, mình sẽ đi tàu điện.','Rúguǒ míngtiān xià yǔ, wǒ jiù dā jiéyùn.'],
 [/只有[^。！？]*才/,'只有…才…','必要條件。沒有前面的條件，後面的事情就無法成立。','Chỉ khi… thì mới… Điều kiện phía trước là bắt buộc.','只有先訂票，才能選位。','Chỉ khi đặt vé trước bạn mới được chọn chỗ.','Zhǐyǒu xiān dìngpiào, cái néng xuǎn wèi.'],
 [/只要[^。！？]*就/,'只要…就…','前面的條件成立，後面的結果就會出現。','Chỉ cần… là… Điều kiện phía trước đã đủ để có kết quả sau.','只要出示學生證，就能打折。','Chỉ cần xuất trình thẻ sinh viên là được giảm giá.','Zhǐyào chūshì xuéshēngzhèng, jiù néng dǎzhé.'],
 [/即使[^。！？]*也/,'即使…也…','假設情況改變，結果仍然一樣。','Dù… vẫn… Kết quả không đổi ngay cả trong tình huống giả định.','即使下雨，我也會去。','Dù trời mưa mình vẫn sẽ đi.','Jíshǐ xià yǔ, wǒ yě huì qù.'],
 [/雖然[^。！？]*但/,'雖然…但…','先承認一件事，再說出不同於預期的結果。','Tuy… nhưng… Vế sau trái với điều người đọc có thể dự đoán.','雖然很累，但我睡不著。','Mệt thế mà mình vẫn không ngủ được.','Suīrán hěn lèi, dàn wǒ shuì bù zháo.'],
 [/與其[^。！？]*不如/,'與其…不如…','比較兩個做法，說話的人更傾向後者。','Thay vì… thì thà… Phương án được ưu tiên nằm sau 不如.','與其等公車，不如走路。','Thà đi bộ còn hơn đứng đợi xe buýt.','Yǔqí děng gōngchē, bùrú zǒulù.'],
 [/不但[^。！？]*(而且|還)/,'不但…還…','後面再補充一點。','Không chỉ… mà còn… Hai ý bổ sung cho nhau.','他不但會說中文，還會寫漢字。','Anh ấy không chỉ nói được tiếng Trung mà còn viết được chữ Hán.','Tā búdàn huì shuō Zhōngwén, hái huì xiě Hànzì.'],
 [/不是[^。！？]*而是/,'不是…而是…','先否定一種說法，再指出真正的情況。','Không phải… mà là… Chú ý vế đầu đã bị bác bỏ.','我不是不想去，而是沒時間。','Mình cũng muốn đi chứ, chỉ là không có thời gian.','Wǒ bú shì bù xiǎng qù, ér shì méi shíjiān.'],
 [/除非[^。！？]*否則/,'除非…否則…','除了前面的例外，其他情況都照後面說的做。','Trừ khi… nếu không thì… Hãy tách ngoại lệ ra khỏi quy tắc chung.','除非停班，否則我得上班。','Trừ khi có thông báo nghỉ làm, mình vẫn phải đi làm.','Chúfēi tíngbān, fǒuzé wǒ děi shàngbān.'],
 [/自從[^。！？]*(以後|就)/,'自從…','指出變化開始的時間。','Kể từ khi… Vế đầu đánh dấu thời điểm bắt đầu thay đổi.','自從搬家以後，我就走路上班。','Từ ngày chuyển nhà, mình đi bộ đi làm.','Zìcóng bānjiā yǐhòu, wǒ jiù zǒulù shàngbān.'],
 [/因為[^。！？]*所以/,'因為…所以…','先說原因，再說結果。','Vì… nên… Nguyên nhân đứng trước kết quả.','因為下雨，所以我搭捷運。','Trời mưa nên mình đi tàu điện.','Yīnwèi xià yǔ, suǒyǐ wǒ dā jiéyùn.'],
 [/要到[^。！？]*才/,'要到…才…','在指定時間之前還不能做。','Phải đến… mới… Trước mốc này thì chưa được.','要到明天才能訂票。','Phải đến ngày mai mới đặt vé được.','Yào dào míngtiān cái néng dìngpiào.'],
 [/不等於/,'不等於','前者並不代表後者。','Không đồng nghĩa với… Đừng suy ra vế sau chỉ từ vế trước.','能查到班次不等於能訂票。','Xem được lịch tàu chưa chắc đã đặt được vé.','Néng chá dào bāncì bù děngyú néng dìngpiào.'],
 [/還沒/,'還沒…','到了現在，事情還沒有發生或完成。','Vẫn chưa… Sự việc chưa xảy ra hoặc chưa xong tính đến hiện tại.','我還沒收到通知。','Mình vẫn chưa nhận được thông báo.','Wǒ hái méi shōu dào tōngzhī.'],
 [/非得/,'非得…','表示一定要，這裡「得」讀 děi。','Nhất định phải… 得 ở đây đọc là děi.','你非得今天走嗎？','Bạn nhất thiết phải đi hôm nay sao?','Nǐ fēiděi jīntiān zǒu ma?'],
 [/以[^。！？]*為準/,'以…為準','把中間的資料當作判定標準。','Lấy… làm căn cứ. Đọc kỹ phần nằm giữa 以 và 為準.','以系統收到的時間為準。','Thời điểm hệ thống nhận được sẽ được dùng làm căn cứ.','Yǐ xìtǒng shōu dào de shíjiān wéi zhǔn.'],
 [/先[^。！？]*再/,'先…再…','按前後順序做兩件事。','Làm việc thứ nhất trước rồi mới làm việc thứ hai.','先問主管，再換班。','Hỏi quản lý trước rồi hãy đổi ca.','Xiān wèn zhǔguǎn, zài huànbān.']
]
for(const [,,,,a,,p] of grammarGuides)fixed25.set(a,p)
function grammarView(source){
 const hits=grammarGuides.filter(([pattern])=>pattern.test(source.replace(/\s/g,'')))
 if(!hits.length)return ''
 return '<details class="study-guide"><summary>'+text30('Ngữ pháp trong câu','Grammar','Tata bahasa','文法','句型解析')+' · '+hits.map(x=>x[1]).join(' / ')+'</summary>'+
 hits.map(([,name,zh,vi,a,v,p])=>'<p><b>'+name+'</b> '+zh+'</p><p>'+vi+'</p><p lang="zh-TW">'+a+'</p>'+(show?'<small>'+p+'</small>':'')+'<p>'+v+'</p>').join('<hr>')+'</details>'
}
// Constrain local translations to recognized clauses. Never splice a partial match into a translation.
function translateClause(s){
 const m=s.match(/^(我|你|他|她|我們|他們)?(今天|明天|今晚|明晚|昨天)?(還沒|已經|不用|想|不想|要|可以|不能|不必|正在|得|會|不會)?(上班|下班|值班|加班|上課|換班|請假|回家|訂票|買票|交作業|補交資料|收到通知|收到成績單|申請助學金|申請獎學金|去學校|去圖書館|搭捷運|出門|去|來|走|下雨|有空|沒空|有時間|沒時間|睡覺|吃飯|去上班|考試)(了)?$/u)
 if(!m||m[5]&&m[3]&&m[3]!=='已經')return ''
 const v={我:'mình',你:'bạn',他:'anh ấy',她:'cô ấy',我們:'bọn mình',他們:'họ',今天:'hôm nay',明天:'ngày mai',今晚:'tối nay',明晚:'tối mai',昨天:'hôm qua',還沒:'vẫn chưa',已經:'đã',不用:'không cần',想:'muốn',不想:'không muốn',要:'phải',可以:'có thể',不能:'không thể',不必:'không cần',正在:'đang',得:'phải',會:'sẽ',不會:'sẽ không',上班:'đi làm',下班:'tan làm',去上班:'đi làm',值班:'trực',加班:'tăng ca',上課:'đi học',換班:'đổi ca',請假:'xin nghỉ',回家:'về nhà',訂票:'đặt vé',買票:'mua vé',交作業:'nộp bài',補交資料:'bổ sung hồ sơ',收到通知:'nhận được thông báo',收到成績單:'nhận được bảng điểm',申請助學金:'xin trợ cấp học tập',申請獎學金:'xin học bổng',去學校:'đến trường',去圖書館:'đến thư viện',搭捷運:'đi tàu điện',出門:'ra ngoài',去:'đi',來:'đến',走:'đi',下雨:'trời mưa',有空:'rảnh',沒空:'bận',有時間:'có thời gian',沒時間:'không có thời gian',睡覺:'ngủ',吃飯:'ăn cơm',考試:'thi',了:'rồi'}
 if(m[4]==='下雨'&&(m[1]||m[3]))return ''
 return [2,1,3,4,5].map(n=>v[m[n]]).filter(Boolean).join(' ')
}
function translateStatement(x){
 if(/[？?]$/.test(x))return ''
 const text=translateClause(key32(x))
 return text?text[0].toUpperCase()+text.slice(1)+'.':''
}
function linkedTranslation(s){
 const normalized=/[，,]/.test(s)?s:s.replace(/^(如果|即使|只要|只有|雖然|因為|與其)(.+?)((?:我們|他們|你|我|她|他)?(?:就|也|才|但是|但|所以|不如))/, '$1$2，$3')
 const pair=normalized.match(/^(因為|雖然|即使|如果|只要|只有|與其)([^，,。！？]+)[，,](所以|但是|但|也|就|才|不如)?(.+)$/u)
 if(!pair)return ''
 let [,a,left,b,right]=pair
 const form={因為:['所以','Vì','nên'],雖然:['但是','Tuy','nhưng'],即使:['也','Dù','vẫn'],如果:['就','Nếu','thì'],只要:['就','Chỉ cần','là'],只有:['才','Chỉ khi','thì mới'],與其:['不如','Thay vì','thì thà']}[a]
 if(b==='但')b='但是'
 const connector=right.match(/^(我們|他們|我|他|她|你)(才|就|也)(.+)$/)
 let subject=''
 if(!b&&connector){subject=connector[1];b=connector[2];right=connector[3]}
 if(form[0]!==b)return ''
 const x=translateClause(left),y=translateClause(right)
 if(!x||!y)return ''
 const p={我們:'bọn mình',他們:'họ',我:'mình',他:'anh ấy',她:'cô ấy',你:'bạn'}[subject]
 const tail=p&&a==='如果'?[p,'sẽ',y.replace(/^sẽ /,'')]:p&&a==='只有'?['thì',p,'mới',y]:[p,form[2],y]
 return [form[1],x+(a==='因為'?'':','),...tail].filter(Boolean).join(' ')+'.'
}
