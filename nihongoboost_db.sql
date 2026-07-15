-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: nihongoboost_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ai_chat_histories`
--

DROP TABLE IF EXISTS `ai_chat_histories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ai_chat_histories` (
  `chat_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `question` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `answer` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`chat_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `ai_chat_histories_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`UserID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ai_chat_histories`
--

/*!40000 ALTER TABLE `ai_chat_histories` DISABLE KEYS */;
INSERT INTO `ai_chat_histories` (`chat_id`, `user_id`, `question`, `answer`, `created_at`) VALUES (1,1,'「食べる」と「飲む」の違いは？','「食べる」は thức ăn, 「飲む」は đồ uống.','2026-07-10 14:57:49'),(2,1,'Giải thích ngữ pháp ～ながら','～ながら dùng để diễn tả hai hành động xảy ra đồng thời.','2026-07-10 14:57:49'),(3,2,'Kanji 「学」 nghĩa là gì?','「学」 có nghĩa là học tập.','2026-07-10 14:57:49');
/*!40000 ALTER TABLE `ai_chat_histories` ENABLE KEYS */;

--
-- Table structure for table `books`
--

DROP TABLE IF EXISTS `books`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `books` (
  `BookID` bigint NOT NULL AUTO_INCREMENT,
  `CoverUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `Description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `FileUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `JLPTLevelID` int NOT NULL,
  `Title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`BookID`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `books`
--

/*!40000 ALTER TABLE `books` DISABLE KEYS */;
INSERT INTO `books` (`BookID`, `CoverUrl`, `Description`, `FileUrl`, `JLPTLevelID`, `Title`) VALUES (1,'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80','Giáo trình tiếng Nhật sơ cấp bản tiếng Việt dành cho người mới bắt đầu học JLPT N5.','http://localhost:8080/uploads/1784096809630_CVTHU_050_160626_20261706_20262507_THU_HOI_SNACKING_KOKOMI_TAI_KHO_NPP.pdf',5,'Minna no Nihongo I - Sách sơ cấp'),(2,'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80','Giáo trình luyện thi JLPT N3 chuyên sâu về phần Đọc hiểu (Dokkai) cực kỳ chi tiết.','https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',3,'Shinkanzen Master N3 - Đọc hiểu'),(3,'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80','Giáo trình ôn thi JLPT N2 ngữ pháp trong vòng 8 tuần, thích hợp cho việc tự học.','https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',2,'Soumatome N2 - Ngữ pháp'),(11,'','test','http://localhost:8080/uploads/1784102449178____.epub',5,'Hiếu');
/*!40000 ALTER TABLE `books` ENABLE KEYS */;

--
-- Table structure for table `exam_results`
--

DROP TABLE IF EXISTS `exam_results`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_results` (
  `result_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `exam_id` bigint NOT NULL,
  `score` int NOT NULL,
  `submit_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`result_id`),
  KEY `user_id` (`user_id`),
  KEY `exam_id` (`exam_id`),
  CONSTRAINT `exam_results_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  CONSTRAINT `exam_results_ibfk_2` FOREIGN KEY (`exam_id`) REFERENCES `mock_exams` (`exam_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_results`
--

/*!40000 ALTER TABLE `exam_results` DISABLE KEYS */;
INSERT INTO `exam_results` (`result_id`, `user_id`, `exam_id`, `score`, `submit_date`) VALUES (1,1,1,95,'2026-07-10 14:57:36'),(2,1,2,88,'2026-07-10 14:57:36'),(3,2,1,75,'2026-07-10 14:57:36'),(4,2,3,81,'2026-07-10 14:57:36');
/*!40000 ALTER TABLE `exam_results` ENABLE KEYS */;

--
-- Table structure for table `grammars`
--

DROP TABLE IF EXISTS `grammars`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `grammars` (
  `GrammarID` bigint NOT NULL AUTO_INCREMENT,
  `Pattern` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Meaning` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Explanation` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Example` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `JLPTLevelID` int NOT NULL,
  PRIMARY KEY (`GrammarID`),
  KEY `JLPTLevelID` (`JLPTLevelID`),
  CONSTRAINT `grammars_ibfk_1` FOREIGN KEY (`JLPTLevelID`) REFERENCES `jlptlevels` (`LevelID`)
) ENGINE=InnoDB AUTO_INCREMENT=104 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `grammars`
--

/*!40000 ALTER TABLE `grammars` DISABLE KEYS */;
INSERT INTO `grammars` (`GrammarID`, `Pattern`, `Meaning`, `Explanation`, `Example`, `JLPTLevelID`) VALUES (1,'～から','Vì... nên...','Dùng để biểu thị nguyên nhân, lý do. Vế sau から là kết quả hoặc hành động được đưa ra dựa trên nguyên nhân đó.','日本語が好きですから、毎日勉強します。(Vì thích tiếng Nhật nên tôi học mỗi ngày.)',1),(2,'～たことがある','Đã từng làm gì...','Dùng để nói về một kinh nghiệm, trải nghiệm trong quá khứ diễn ra ít nhất một lần.','日本へ行ったことがあります。(Tôi đã từng đi đến Nhật Bản.)',2),(3,'～うちに','Trong lúc đang... / Tranh thủ lúc...','Diễn tả hành động nên thực hiện trong khi trạng thái nào đó chưa thay đổi. Nếu để trạng thái đó qua đi thì sau đó sẽ khó thực hiện được.','若いうちに, いろいろな国へ旅行したいです。(Tranh thủ lúc còn trẻ, tôi muốn đi du lịch thật nhiều nước.)\n忘れないうちに, メモしておきます。(Trong lúc chưa quên, tôi sẽ ghi chú lại.)',3),(4,'～です','Là','Dùng để khẳng định một sự vật, sự việc hoặc danh từ.','私は学生です。\nTôi là sinh viên.',1),(5,'～ではありません','Không phải','Mẫu phủ định lịch sự của ～です.','私は先生ではありません。\nTôi không phải giáo viên.',1),(6,'～があります','Có (đồ vật)','Diễn tả sự tồn tại của đồ vật.','机の上に本があります。\nTrên bàn có quyển sách.',1),(7,'～がいます','Có (người, động vật)','Diễn tả sự tồn tại của người hoặc động vật.','教室に先生がいます。\nTrong lớp có giáo viên.',1),(8,'～をください','Làm ơn cho tôi...','Dùng khi yêu cầu hoặc mua đồ.','水をください。\nCho tôi một cốc nước.',1),(9,'～ましょう','Chúng ta hãy...','Rủ ai đó cùng làm việc gì.','一緒に帰りましょう。\nChúng ta cùng về nhé.',1),(10,'～ませんか','Bạn có...không?','Mời hoặc rủ người khác.','映画を見ませんか。\nBạn có muốn xem phim không?',1),(11,'～たいです','Muốn...','Diễn tả mong muốn của người nói.','日本へ行きたいです。\nTôi muốn đến Nhật.',1),(12,'～てもいいです','Được phép...','Xin phép hoặc cho phép làm việc gì.','ここで写真を撮ってもいいです。\nĐược phép chụp ảnh ở đây.',1),(13,'～てはいけません','Không được...','Cấm thực hiện hành động.','ここでタバコを吸ってはいけません。\nKhông được hút thuốc ở đây.',1),(14,'～から','Bởi vì','Diễn tả nguyên nhân.','雨ですから、出かけません。\nVì trời mưa nên tôi không đi.',1),(15,'～まで','Đến','Chỉ thời điểm hoặc địa điểm kết thúc.','五時まで勉強します。\nTôi học đến 5 giờ.',1),(16,'～から～まで','Từ...đến...','Diễn tả khoảng thời gian hoặc địa điểm.','九時から五時まで働きます。\nTôi làm việc từ 9 giờ đến 5 giờ.',1),(17,'～のほうが','...hơn','So sánh hai đối tượng.','犬のほうが好きです。\nTôi thích chó hơn.',1),(18,'～より','So với','Đối tượng dùng để so sánh.','日本語は英語より難しいです。\nTiếng Nhật khó hơn tiếng Anh.',1),(19,'～ことができます','Có thể...','Diễn tả khả năng.','私は日本語を話すことができます。\nTôi có thể nói tiếng Nhật.',1),(20,'～たり～たりする','Nào là...nào là...','Liệt kê các hành động tiêu biểu.','休みに映画を見たり、本を読んだりします。\nNgày nghỉ tôi xem phim rồi đọc sách.',1),(21,'～ないでください','Xin đừng...','Yêu cầu người khác không làm gì.','ここで遊ばないでください。\nXin đừng chơi ở đây.',1),(22,'～てから','Sau khi...','Diễn tả hành động xảy ra sau.','ご飯を食べてから勉強します。\nSau khi ăn cơm tôi học.',1),(23,'～つもりです','Dự định...','Diễn tả kế hoạch hoặc ý định.','来年日本へ行くつもりです。\nTôi dự định sang Nhật năm sau.',1),(24,'～と思います','Tôi nghĩ rằng','Diễn tả suy nghĩ hoặc ý kiến của người nói.','日本語は面白いと思います。\nTôi nghĩ tiếng Nhật rất thú vị.',2),(25,'～と言います','Nói rằng','Dùng để trích dẫn lời nói.','先生は宿題があると言いました。\nThầy giáo nói rằng có bài tập.',2),(26,'～ながら','Vừa...vừa...','Hai hành động diễn ra đồng thời.','音楽を聞きながら勉強します。\nTôi vừa nghe nhạc vừa học.',2),(27,'～前に','Trước khi...','Diễn tả hành động xảy ra trước.','寝る前に歯を磨きます。\nTôi đánh răng trước khi ngủ.',2),(28,'～後で','Sau khi...','Diễn tả hành động xảy ra sau.','ご飯を食べた後で勉強します。\nTôi học sau khi ăn cơm.',2),(29,'～たことがあります','Đã từng...','Diễn tả kinh nghiệm.','日本へ行ったことがあります。\nTôi đã từng đến Nhật.',2),(30,'～ようになります','Trở nên...','Diễn tả sự thay đổi năng lực hoặc thói quen.','日本語が話せるようになりました。\nTôi đã có thể nói tiếng Nhật.',2),(31,'～なくてもいいです','Không cần...','Không bắt buộc phải làm.','今日は来なくてもいいです。\nHôm nay bạn không cần đến.',2),(32,'～ので','Bởi vì...','Diễn tả nguyên nhân lịch sự hơn ～から.','時間がないので急ぎます。\nVì không có thời gian nên tôi vội.',2),(33,'～しか～ない','Chỉ...','Nhấn mạnh số lượng ít.','百円しかありません。\nTôi chỉ có 100 yên.',2),(34,'～ように','Để...','Diễn tả mục đích hoặc mong muốn.','忘れないようにメモします。\nTôi ghi chú để không quên.',2),(35,'～なければなりません','Phải...','Diễn tả nghĩa vụ hoặc bắt buộc.','毎日勉強しなければなりません。\nMỗi ngày phải học.',2),(36,'～なくてもかまいません','Không làm cũng được','Không bắt buộc thực hiện.','明日は来なくてもかまいません。\nNgày mai không đến cũng được.',2),(37,'～そうです','Có vẻ...','Diễn tả cảm nhận hoặc nghe nói.','このケーキはおいしそうです。\nChiếc bánh này có vẻ ngon.',2),(38,'～かもしれません','Có lẽ...','Diễn tả khả năng xảy ra.','明日は雨が降るかもしれません。\nCó lẽ ngày mai trời sẽ mưa.',2),(39,'～てしまいました','Lỡ.../Hoàn thành mất rồi','Diễn tả tiếc nuối hoặc hoàn thành.','財布をなくしてしまいました。\nTôi lỡ làm mất ví rồi.',2),(40,'～始めます','Bắt đầu...','Diễn tả bắt đầu hành động.','雨が降り始めました。\nTrời bắt đầu mưa.',2),(41,'～終わります','Kết thúc...','Diễn tả hoàn thành hành động.','宿題を終わりました。\nTôi đã làm xong bài tập.',2),(42,'～続けます','Tiếp tục...','Diễn tả hành động tiếp diễn.','日本語を勉強し続けます。\nTôi sẽ tiếp tục học tiếng Nhật.',2),(43,'～予定です','Dự định...','Diễn tả kế hoạch đã được sắp xếp.','来月日本へ行く予定です。\nTháng sau tôi dự định sang Nhật.',2),(44,'～ようにする','Cố gắng...','Diễn tả việc hình thành thói quen hoặc cố gắng thực hiện.','毎日日本語を勉強するようにしています。\nTôi cố gắng học tiếng Nhật mỗi ngày.',3),(45,'～ことになる','Được quyết định...','Diễn tả quyết định do bên ngoài đưa ra.','来月大阪へ転勤することになりました。\nTôi được quyết định chuyển công tác đến Osaka vào tháng sau.',3),(46,'～ことにする','Quyết định...','Diễn tả quyết định của bản thân.','今年は日本へ留学することにしました。\nNăm nay tôi quyết định đi du học Nhật.',3),(47,'～ばかり','Toàn...','Diễn tả việc lặp đi lặp lại hoặc chỉ làm một việc.','ゲームばかりしています。\nSuốt ngày chỉ chơi game.',3),(48,'～ばかりでなく','Không những...mà còn...','Diễn tả bổ sung ý.','彼は日本語ばかりでなく英語も話せます。\nAnh ấy không chỉ nói tiếng Nhật mà còn nói tiếng Anh.',3),(49,'～たびに','Mỗi khi...','Diễn tả sự việc xảy ra mỗi lần.','日本へ行くたびに写真を撮ります。\nMỗi lần sang Nhật tôi đều chụp ảnh.',3),(50,'～ようだ','Dường như...','Diễn tả suy đoán dựa trên quan sát.','雨が降るようです。\nCó vẻ trời sắp mưa.',3),(51,'～らしい','Có vẻ...','Suy đoán dựa trên thông tin nghe được.','彼は病気らしいです。\nNghe nói anh ấy bị bệnh.',3),(52,'～そうにない','Có vẻ không...','Phán đoán khả năng thấp.','今日は雨が降りそうにありません。\nHôm nay có vẻ sẽ không mưa.',3),(53,'～おかげで','Nhờ...','Diễn tả kết quả tốt.','先生のおかげで合格しました。\nNhờ thầy giáo mà tôi đã đậu.',3),(54,'～せいで','Tại...','Diễn tả nguyên nhân mang kết quả xấu.','雨のせいで試合が中止になりました。\nVì mưa nên trận đấu bị hủy.',3),(55,'～ために','Để...','Diễn tả mục đích hoặc nguyên nhân.','日本で働くために日本語を勉強しています。\nTôi học tiếng Nhật để làm việc tại Nhật.',3),(56,'～によると','Theo...','Đưa nguồn thông tin.','天気予報によると明日は晴れです。\nTheo dự báo thời tiết thì ngày mai trời nắng.',3),(57,'～について','Về...','Diễn tả chủ đề.','日本文化について勉強しています。\nTôi đang học về văn hóa Nhật.',3),(58,'～に対して','Đối với...','Chỉ đối tượng hướng đến.','先生は学生に対して親切です。\nGiáo viên rất tốt với học sinh.',3),(59,'～わけではない','Không hẳn là...','Phủ định một phần.','嫌いなわけではありません。\nKhông hẳn là tôi ghét.',3),(60,'～ということだ','Có nghĩa là...','Diễn đạt kết luận hoặc truyền đạt thông tin.','明日は休みだということです。\nCó nghĩa là ngày mai được nghỉ.',3),(61,'～ようになる','Trở nên...','Diễn tả sự thay đổi trạng thái.','漢字が読めるようになりました。\nTôi đã có thể đọc Kanji.',3),(62,'～ことがある','Đôi khi...','Diễn tả sự việc thỉnh thoảng xảy ra.','朝ご飯を食べないことがあります。\nĐôi khi tôi không ăn sáng.',3),(63,'～うちに','Trong lúc...','Diễn tả hành động xảy ra trong khoảng thời gian trước khi có sự thay đổi.','若いうちにたくさん旅行したいです。\nTôi muốn đi du lịch nhiều khi còn trẻ.',3),(64,'～に違いない','Chắc chắn là...','Diễn tả sự khẳng định mạnh mẽ dựa trên căn cứ.','彼は犯人に違いない。\nAnh ta chắc chắn là thủ phạm.',4),(65,'～わけにはいかない','Không thể...','Không thể làm vì lý do đạo đức hoặc hoàn cảnh.','約束したので、行かないわけにはいきません。\nĐã hứa rồi nên không thể không đi.',4),(66,'～ものの','Mặc dù...','Diễn tả sự đối lập giữa hai vế.','日本語を勉強したものの、まだ話せません。\nMặc dù đã học tiếng Nhật nhưng vẫn chưa nói được.',4),(67,'～反面','Mặt khác...','Nêu hai mặt trái ngược của cùng một sự việc.','便利な反面、危険もあります。\nTiện lợi nhưng mặt khác cũng có nguy hiểm.',4),(68,'～一方で','Mặt khác...','Diễn tả hai khía cạnh đối lập.','都会は便利な一方で、生活費が高いです。\nThành phố tiện lợi nhưng chi phí sinh hoạt cao.',4),(69,'～つつ','Vừa...vừa...','Hai hành động diễn ra đồng thời hoặc tiếp diễn.','音楽を聞きつつ勉強します。\nTôi vừa nghe nhạc vừa học.',4),(70,'～限り','Chỉ cần...','Trong phạm vi hoặc điều kiện còn tồn tại.','私が知っている限り、彼は元気です。\nTheo những gì tôi biết thì anh ấy khỏe.',4),(71,'～かねる','Khó có thể...','Lịch sự từ chối hoặc không thể thực hiện.','その質問には答えかねます。\nTôi khó có thể trả lời câu hỏi đó.',4),(72,'～のみならず','Không những...mà còn...','Diễn tả ý bổ sung mạnh.','彼は英語のみならず、中国語も話せます。\nAnh ấy không chỉ nói tiếng Anh mà còn nói tiếng Trung.',4),(73,'～ことなく','Không...','Không thực hiện hành động trước.','一度も休むことなく働きました。\nTôi làm việc mà không nghỉ một lần nào.',4),(74,'～ようでは','Nếu cứ...thì...','Phê bình hoặc cảnh báo.','そんな態度では成功できません。\nNếu cứ thái độ như vậy thì không thể thành công.',4),(75,'～ことだから','Vì...nên chắc...','Suy đoán dựa trên tính cách hoặc thói quen.','彼のことだから時間どおり来るでしょう。\nVới tính cách của anh ấy chắc sẽ đến đúng giờ.',4),(76,'～たとたん','Ngay sau khi...','Sự việc xảy ra ngay lập tức sau hành động trước.','家を出たとたん雨が降りました。\nVừa bước ra khỏi nhà thì trời mưa.',4),(77,'～たびに','Mỗi lần...','Sự việc luôn xảy ra mỗi khi.','旅行するたびに写真を撮ります。\nMỗi lần du lịch tôi đều chụp ảnh.',4),(78,'～末に','Sau khi...','Kết quả sau quá trình dài.','長い間考えた末に決めました。\nSau khi suy nghĩ rất lâu tôi đã quyết định.',4),(79,'～あまり','Quá...đến mức...','Nguyên nhân do mức độ quá lớn.','うれしさのあまり泣いてしまいました。\nQuá vui nên tôi đã khóc.',4),(80,'～以上','Một khi đã...thì...','Diễn tả trách nhiệm hoặc nghĩa vụ.','約束した以上、守るべきです。\nMột khi đã hứa thì nên giữ lời.',4),(81,'～恐れがある','Có nguy cơ...','Diễn tả khả năng xảy ra điều xấu.','台風で洪水の恐れがあります。\nCó nguy cơ lũ lụt do bão.',4),(82,'～ことはない','Không cần...','Không nhất thiết phải làm.','そんなに心配することはありません。\nKhông cần lo lắng đến vậy.',4),(83,'～ずに','Không...mà...','Thực hiện hành động sau mà không làm hành động trước.','朝ご飯を食べずに学校へ行きました。\nTôi đến trường mà không ăn sáng.',4),(84,'～に至るまで','Cho đến tận...','Diễn tả phạm vi rất rộng hoặc kéo dài đến mức cuối cùng.','住所から家族構成に至るまで詳しく調べられた。\nNgay cả địa chỉ đến thành phần gia đình cũng bị điều tra kỹ.',5),(85,'～ならでは','Chỉ có...mới...','Diễn tả nét đặc trưng riêng.','京都ならではの景色を楽しみました。\nTôi đã thưởng thức phong cảnh chỉ Kyoto mới có.',5),(86,'～ずにはすまない','Không thể không...','Không thể tránh khỏi việc làm gì.','迷惑をかけた以上、謝らずにはすまない。\nĐã gây phiền phức thì không thể không xin lỗi.',5),(87,'～にかたくない','Không khó để...','Diễn tả việc dễ dàng tưởng tượng hoặc hiểu.','彼の気持ちは想像にかたくない。\nKhông khó để tưởng tượng cảm xúc của anh ấy.',5),(88,'～を皮切りに','Bắt đầu từ...','Đánh dấu điểm khởi đầu của chuỗi sự việc.','東京公演を皮切りに全国ツアーが始まる。\nTour diễn toàn quốc bắt đầu từ buổi biểu diễn ở Tokyo.',5),(89,'～極まりない','Vô cùng...','Nhấn mạnh mức độ cực kỳ.','失礼極まりない態度だ。\nĐó là thái độ vô cùng vô lễ.',5),(90,'～まみれ','Đầy...','Bao phủ bởi một chất gì đó.','泥まみれになって遊んだ。\nĐã chơi đến mức đầy bùn đất.',5),(91,'～そばから','Vừa...đã...','Ngay sau khi làm xong lại xảy ra điều khác.','掃除したそばから子どもが散らかす。\nVừa dọn xong thì bọn trẻ lại bày bừa.',5),(92,'～が早いか','Ngay khi...','Một hành động xảy ra ngay lập tức sau hành động khác.','ベルが鳴るが早いか学生は教室を飛び出した。\nChuông vừa reo thì học sinh lao ra khỏi lớp.',5),(93,'～にもまして','Hơn cả...','Mức độ vượt hơn đối tượng so sánh.','去年にもまして忙しい一年だった。\nNăm nay còn bận hơn cả năm ngoái.',5),(94,'～べく','Để...','Diễn tả mục đích trang trọng.','夢を実現すべく努力しています。\nTôi đang nỗ lực để thực hiện ước mơ.',5),(95,'～んがために','Chỉ vì muốn...','Diễn tả mục đích với văn phong cổ.','成功せんがために努力した。\nTôi đã nỗ lực chỉ để thành công.',5),(96,'～とあって','Vì...nên...','Nguyên nhân được mọi người biết rõ.','休日とあって店は混んでいる。\nVì là ngày nghỉ nên cửa hàng rất đông.',5),(97,'～にもかかわらず','Mặc dù...','Diễn tả sự trái ngược mạnh.','雨にもかかわらず、多くの人が集まった。\nMặc dù trời mưa nhưng rất nhiều người đã tập trung.',5),(98,'～たるもの','Đã là...thì...','Diễn tả tư cách hoặc trách nhiệm.','教師たるもの、学生の手本になるべきだ。\nĐã là giáo viên thì phải làm gương cho học sinh.',5),(99,'～ともなると','Khi đã đến...','Đến mức hoặc giai đoạn nào đó thì.','年末ともなると忙しくなる。\nĐến cuối năm thì trở nên bận rộn.',5),(100,'～といえども','Dù là...','Ngay cả đối tượng đặc biệt cũng không ngoại lệ.','子どもといえども約束は守るべきだ。\nDù là trẻ em cũng phải giữ lời hứa.',5),(101,'～にひきかえ','Trái ngược với...','So sánh hai đối tượng đối lập.','兄が真面目なのにひきかえ、弟は遊んでばかりいる。\nTrái với anh trai chăm chỉ, em trai chỉ toàn chơi.',5),(102,'～ようが～まいが','Dù...hay không...','Kết quả không thay đổi dù điều kiện thế nào.','彼が来ようが来まいが、会議は始めます。\nDù anh ấy có đến hay không thì cuộc họp vẫn bắt đầu.',5),(103,'～に足る','Đáng để...','Có đủ giá trị hoặc tư cách.','信頼に足る人物です。\nĐó là người đáng để tin tưởng.',5);
/*!40000 ALTER TABLE `grammars` ENABLE KEYS */;

--
-- Table structure for table `jlptlevels`
--

DROP TABLE IF EXISTS `jlptlevels`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jlptlevels` (
  `LevelID` int NOT NULL AUTO_INCREMENT,
  `LevelName` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `level_name` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`LevelID`),
  UNIQUE KEY `LevelName` (`LevelName`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jlptlevels`
--

/*!40000 ALTER TABLE `jlptlevels` DISABLE KEYS */;
INSERT INTO `jlptlevels` (`LevelID`, `LevelName`, `level_name`) VALUES (1,'N5',''),(2,'N4',''),(3,'N3',''),(4,'N2',''),(5,'N1','');
/*!40000 ALTER TABLE `jlptlevels` ENABLE KEYS */;

--
-- Table structure for table `kanjis`
--

DROP TABLE IF EXISTS `kanjis`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kanjis` (
  `KanjiID` bigint NOT NULL AUTO_INCREMENT,
  `Character` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Meaning` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Onyomi` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `Kunyomi` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `StrokeCount` int NOT NULL,
  `Radical` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `JLPTLevelID` int NOT NULL,
  `stroke_count` int NOT NULL,
  PRIMARY KEY (`KanjiID`),
  UNIQUE KEY `Character` (`Character`),
  KEY `JLPTLevelID` (`JLPTLevelID`),
  CONSTRAINT `kanjis_ibfk_1` FOREIGN KEY (`JLPTLevelID`) REFERENCES `jlptlevels` (`LevelID`)
) ENGINE=InnoDB AUTO_INCREMENT=386 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kanjis`
--

/*!40000 ALTER TABLE `kanjis` DISABLE KEYS */;
INSERT INTO `kanjis` (`KanjiID`, `Character`, `Meaning`, `Onyomi`, `Kunyomi`, `StrokeCount`, `Radical`, `JLPTLevelID`, `stroke_count`) VALUES (1,'学','HỌC - Học tập, ngôi trường','ガク','まな.ぶ',8,'子',1,0),(2,'日','NHẬT - Ngày, mặt trời','ニチ, ジツ','ひ, -び, か',4,'日',1,0),(3,'本','BẢN - Sách, gốc rễ, nguồn cội','ホン','モト',5,'木',1,0),(4,'犬','KHUYỂN - Con chó','ケン','いぬ',4,'犬',2,0),(5,'試','THÍ - Thử nghiệm, kỳ thi','シ','こころ.みる, ため.す',13,'言',2,0),(6,'漢','HÁN - Hán tự, người Trung Quốc','カン','おとこ',13,'水',3,0),(7,'願','NGUYỆN - Cầu nguyện, nhờ vả','ガン','ねが.う',19,'頁',3,0),(8,'月','Tháng, mặt trăng','ゲツ・ガツ','つき',4,'月',1,4),(9,'火','Lửa','カ','ひ',4,'火',1,4),(10,'水','Nước','スイ','みず',4,'水',1,4),(11,'木','Cây','モク・ボク','き・こ',4,'木',1,4),(12,'金','Vàng, tiền','キン・コン','かね・かな',8,'金',1,8),(13,'土','Đất','ド・ト','つち',3,'土',1,3),(14,'山','Núi','サン','やま',3,'山',1,3),(15,'川','Sông','セン','かわ',3,'川',1,3),(16,'田','Ruộng','デン','た',5,'田',1,5),(17,'人','Người','ジン・ニン','ひと',2,'人',1,2),(18,'口','Miệng','コウ・ク','くち',3,'口',1,3),(19,'目','Mắt','モク','め',5,'目',1,5),(20,'耳','Tai','ジ','みみ',6,'耳',1,6),(21,'手','Tay','シュ','て',4,'手',1,4),(22,'足','Chân','ソク','あし・た',7,'足',1,7),(23,'力','Sức mạnh','リョク・リキ','ちから',2,'力',1,2),(24,'女','Phụ nữ','ジョ・ニョ','おんな',3,'女',1,3),(25,'男','Đàn ông','ダン・ナン','おとこ',7,'田',1,7),(26,'子','Đứa trẻ','シ・ス','こ',3,'子',1,3),(57,'会','Gặp gỡ','カイ','あ・う',6,'人',2,6),(58,'社','Công ty','シャ','やしろ',7,'示',2,7),(59,'校','Trường học','コウ','',10,'木',2,10),(60,'先','Trước, trước tiên','セン','さき',6,'儿',2,6),(61,'生','Sinh, sống','セイ・ショウ','い・きる・う',5,'生',2,5),(62,'時','Thời gian','ジ','とき',10,'日',2,10),(63,'間','Khoảng, giữa','カン・ケン','あいだ・ま',12,'門',2,12),(64,'毎','Mỗi','マイ','',6,'母',2,6),(65,'週','Tuần','シュウ','',11,'辵',2,11),(66,'年','Năm','ネン','とし',6,'干',2,6),(67,'今','Hiện tại','コン・キン','いま',4,'人',2,4),(68,'来','Đến','ライ','く・る',7,'木',2,7),(69,'帰','Trở về','キ','かえ・る',10,'止',2,10),(70,'電','Điện','デン','',13,'雨',2,13),(71,'車','Xe','シャ','くるま',7,'車',2,7),(72,'駅','Nhà ga','エキ','',14,'馬',2,14),(73,'道','Con đường','ドウ・トウ','みち',12,'辵',2,12),(74,'店','Cửa hàng','テン','みせ',8,'广',2,8),(75,'買','Mua','バイ','か・う',12,'貝',2,12),(76,'売','Bán','バイ','う・る',7,'士',2,7),(77,'食','Ăn','ショク','た・べる',9,'食',2,9),(78,'飲','Uống','イン','の・む',12,'食',2,12),(79,'話','Nói chuyện','ワ','はな・す',13,'言',2,13),(80,'読','Đọc','ドク','よ・む',14,'言',2,14),(81,'書','Viết','ショ','か・く',10,'曰',2,10),(82,'聞','Nghe','ブン・モン','き・く',14,'耳',2,14),(83,'見','Nhìn','ケン','み・る',7,'見',2,7),(84,'働','Làm việc','ドウ','はたら・く',13,'人',2,13),(85,'休','Nghỉ','キュウ','やす・む',6,'人',2,6),(201,'味','Mùi vị, ý nghĩa','ミ','あじ',8,'口',3,8),(202,'理','Lý lẽ','リ','',11,'玉',3,11),(203,'由','Lý do','ユ・ユウ','よし',5,'田',3,5),(204,'変','Thay đổi','ヘン','か・わる',9,'夂',3,9),(205,'化','Biến hóa','カ・ケ','ば・ける',4,'匕',3,4),(206,'決','Quyết định','ケツ','き・める',7,'水',3,7),(207,'定','Quyết định, ổn định','テイ・ジョウ','さだ・める',8,'宀',3,8),(208,'計','Kế hoạch','ケイ','はか・る',9,'言',3,9),(209,'画','Kế hoạch, bức tranh','ガ・カク','',8,'田',3,8),(210,'説','Giải thích','セツ','と・く',14,'言',3,14),(211,'調','Điều tra, điều chỉnh','チョウ','しら・べる',15,'言',3,15),(212,'査','Kiểm tra','サ','',9,'木',3,9),(213,'験','Kiểm tra','ケン','',18,'馬',3,18),(214,'結','Kết nối','ケツ','むす・ぶ',12,'糸',3,12),(215,'続','Tiếp tục','ゾク','つづ・く',13,'糸',3,13),(216,'終','Kết thúc','シュウ','お・わる',11,'糸',3,11),(217,'始','Bắt đầu','シ','はじ・める',8,'女',3,8),(218,'開','Mở','カイ','ひら・く',12,'門',3,12),(219,'閉','Đóng','ヘイ','し・める',11,'門',3,11),(220,'進','Tiến lên','シン','すす・む',11,'辶',3,11),(221,'歩','Đi bộ','ホ・ブ','ある・く',8,'止',3,8),(222,'走','Chạy','ソウ','はし・る',7,'走',3,7),(223,'運','Vận chuyển','ウン','はこ・ぶ',12,'辶',3,12),(224,'転','Quay, chuyển','テン','ころ・ぶ',11,'車',3,11),(225,'乗','Lên xe','ジョウ','の・る',9,'丿',3,9),(226,'降','Xuống','コウ','お・りる',10,'阜',3,10),(227,'配','Phân phối','ハイ','くば・る',10,'酉',3,10),(228,'送','Gửi','ソウ','おく・る',9,'辶',3,9),(229,'受','Nhận','ジュ','う・ける',8,'又',3,8),(230,'取','Lấy','シュ','と・る',8,'又',3,8),(231,'返','Trả lại','ヘン','かえ・す',7,'辶',3,7),(232,'貸','Cho mượn','タイ','か・す',12,'貝',3,12),(233,'借','Mượn','シャク','か・りる',10,'人',3,10),(234,'選','Lựa chọn','セン','えら・ぶ',15,'辶',3,15),(235,'残','Còn lại','ザン','のこ・る',10,'歹',3,10),(236,'消','Biến mất, tắt','ショウ','き・える',10,'水',3,10),(288,'演','Biểu diễn','エン','',14,'水',4,14),(289,'講','Giảng','コウ','',17,'言',4,17),(290,'授','Trao, giảng dạy','ジュ','さず・ける',11,'手',4,11),(291,'資','Tài nguyên, vốn','シ','',13,'貝',4,13),(292,'源','Nguồn gốc','ゲン','みなもと',13,'水',4,13),(293,'経','Kinh, trải qua','ケイ・キョウ','へ・る',11,'糸',4,11),(294,'済','Hoàn thành, kinh tế','サイ','す・む',11,'水',4,11),(295,'営','Điều hành','エイ','いとな・む',12,'火',4,12),(296,'業','Nghề nghiệp','ギョウ・ゴウ','わざ',13,'木',4,13),(297,'企','Kế hoạch','キ','くわだ・てる',6,'人',4,6),(298,'販','Buôn bán','ハン','',11,'貝',4,11),(299,'製','Chế tạo','セイ','',14,'衣',4,14),(300,'輸','Vận chuyển','ユ','',16,'車',4,16),(301,'航','Hàng hải','コウ','',10,'舟',4,10),(302,'際','Dịp, khi','サイ','きわ',14,'阜',4,14),(303,'況','Tình hình','キョウ','',8,'水',4,8),(304,'状','Trạng thái','ジョウ','',7,'犬',4,7),(305,'態','Trạng thái, thái độ','タイ','',14,'心',4,14),(306,'勢','Thế lực','セイ','いきお・い',13,'力',4,13),(307,'豊','Phong phú','ホウ','ゆた・か',13,'豆',4,13),(308,'富','Giàu có','フ','と・む',12,'宀',4,12),(309,'貧','Nghèo','ヒン','まず・しい',11,'貝',4,11),(310,'約','Lời hứa, khoảng','ヤク','',9,'糸',4,9),(311,'束','Bó, ràng buộc','ソク','たば',7,'木',4,7),(312,'限','Giới hạn','ゲン','かぎ・る',9,'阜',4,9),(313,'超','Vượt qua','チョウ','こ・える',12,'走',4,12),(314,'増','Tăng','ゾウ','ふ・える',14,'土',4,14),(315,'減','Giảm','ゲン','へ・る',12,'水',4,12),(316,'達','Đạt đến','タツ','',12,'辶',4,12),(317,'導','Hướng dẫn','ドウ','みちび・く',15,'寸',4,15),(318,'率','Tỷ lệ','リツ','',11,'玄',4,11),(319,'績','Thành tích','セキ','',17,'糸',4,17),(320,'害','Thiệt hại','ガイ','',10,'宀',4,10),(321,'防','Phòng chống','ボウ','ふせ・ぐ',7,'阜',4,7),(322,'危','Nguy hiểm','キ','あぶ・ない',6,'卩',4,6),(323,'険','Nguy hiểm','ケン','',11,'阜',4,11),(324,'災','Thiên tai','サイ','わざわ・い',7,'火',4,7),(325,'環','Vòng, môi trường','カン','',17,'玉',4,17),(326,'境','Biên giới, môi trường','キョウ','さかい',14,'土',4,14),(327,'保','Bảo vệ','ホ','たも・つ',9,'人',4,9),(328,'衛','Phòng vệ','エイ','',16,'行',4,16),(329,'守','Bảo vệ','シュ','まも・る',6,'宀',4,6),(330,'罪','Tội lỗi','ザイ','つみ',13,'网',4,13),(331,'責','Trách nhiệm','セキ','せ・める',11,'貝',4,11),(332,'認','Công nhận','ニン','みと・める',14,'言',4,14),(333,'証','Chứng minh','ショウ','あかし',12,'言',4,12),(334,'判','Phán đoán','ハン','',7,'刀',4,7),(335,'裁','Phán quyết','サイ','た・つ',12,'衣',4,12),(336,'曖','Mơ hồ','アイ','',17,'日',5,17),(337,'握','Nắm, cầm','アク','にぎ・る',12,'手',5,12),(338,'扱','Xử lý','ソウ','あつか・う',6,'手',5,6),(339,'慰','An ủi','イ','なぐさ・める',15,'心',5,15),(340,'維','Duy trì','イ','',14,'糸',5,14),(341,'違','Khác biệt','イ','ちが・う',13,'辶',5,13),(342,'隠','Ẩn giấu','イン','かく・す',14,'阜',5,14),(343,'宇','Vũ trụ','ウ','',6,'宀',5,6),(344,'影','Bóng, ảnh hưởng','エイ','かげ',15,'彡',5,15),(345,'鋭','Sắc bén','エイ','するど・い',15,'金',5,15),(346,'援','Hỗ trợ','エン','',12,'手',5,12),(347,'奥','Bên trong','オウ','おく',12,'大',5,12),(348,'憶','Ký ức','オク','',16,'心',5,16),(349,'穏','Ôn hòa','オン','おだ・やか',16,'禾',5,16),(350,'華','Hoa lệ','カ・ケ','はな',10,'艸',5,10),(351,'灰','Tro','カイ','はい',6,'火',5,6),(352,'拡','Mở rộng','カク','',8,'手',5,8),(353,'閣','Lầu các','カク','',14,'門',5,14),(354,'割','Chia cắt','カツ','わ・る',12,'刀',5,12),(355,'株','Cổ phiếu','シュ','かぶ',10,'木',5,10),(356,'乾','Khô','カン','かわ・く',11,'乙',5,11),(357,'勧','Khuyên','カン','すす・める',13,'力',5,13),(358,'歓','Vui mừng','カン','',15,'欠',5,15),(359,'監','Giám sát','カン','',15,'皿',5,15),(360,'緩','Chậm, nới lỏng','カン','ゆる・い',15,'糸',5,15),(361,'儀','Nghi lễ','ギ','',15,'人',5,15),(362,'犠','Hy sinh','ギ','',17,'牛',5,17),(363,'菊','Hoa cúc','キク','',11,'艸',5,11),(364,'詰','Nhồi, chất vấn','キツ','つ・める',13,'言',5,13),(365,'却','Loại bỏ','キャク','',7,'卩',5,7),(366,'及','Đạt tới','キュウ','およ・ぶ',3,'又',5,3),(367,'丘','Đồi','キュウ','おか',5,'一',5,5),(368,'巨','To lớn','キョ','',5,'工',5,5),(369,'拒','Từ chối','キョ','こば・む',8,'手',5,8),(370,'距','Khoảng cách','キョ','',12,'足',5,12),(371,'響','Tiếng vang','キョウ','ひび・く',20,'音',5,20),(372,'驚','Kinh ngạc','キョウ','おどろ・く',22,'馬',5,22),(373,'仰','Ngước nhìn','ギョウ','あお・ぐ',6,'人',5,6),(374,'偶','Ngẫu nhiên','グウ','',11,'人',5,11),(375,'遇','Gặp gỡ','グウ','',12,'辶',5,12),(376,'隅','Góc','グウ','すみ',12,'阜',5,12),(377,'屈','Khuất phục','クツ','',8,'尸',5,8),(378,'掲','Đăng, treo','ケイ','かか・げる',11,'手',5,11),(379,'契','Khế ước','ケイ','ちぎ・る',9,'大',5,9),(380,'傾','Nghiêng','ケイ','かたむ・く',13,'人',5,13),(381,'憩','Nghỉ ngơi','ケイ','いこ・う',16,'心',5,16),(382,'携','Mang theo','ケイ','たずさ・える',13,'手',5,13),(383,'継','Kế thừa','ケイ','つ・ぐ',13,'糸',5,13),(384,'慶','Khánh, vui mừng','ケイ','',15,'心',5,15),(385,'劇','Kịch','ゲキ','',15,'刀',5,15);
/*!40000 ALTER TABLE `kanjis` ENABLE KEYS */;

--
-- Table structure for table `learning_progress`
--

DROP TABLE IF EXISTS `learning_progress`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `learning_progress` (
  `progress_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `vocabulary_learned` int NOT NULL DEFAULT '0',
  `kanji_learned` int NOT NULL DEFAULT '0',
  `grammar_completed` int NOT NULL DEFAULT '0',
  `total_study_time` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`progress_id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `learning_progress_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`UserID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `learning_progress`
--

/*!40000 ALTER TABLE `learning_progress` DISABLE KEYS */;
INSERT INTO `learning_progress` (`progress_id`, `user_id`, `vocabulary_learned`, `kanji_learned`, `grammar_completed`, `total_study_time`) VALUES (1,1,320,150,80,5400),(2,2,180,90,40,2800);
/*!40000 ALTER TABLE `learning_progress` ENABLE KEYS */;

--
-- Table structure for table `listening_lessons`
--

DROP TABLE IF EXISTS `listening_lessons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `listening_lessons` (
  `listening_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `audio_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `transcript` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `level_id` int NOT NULL,
  PRIMARY KEY (`listening_id`),
  KEY `level_id` (`level_id`),
  CONSTRAINT `listening_lessons_ibfk_1` FOREIGN KEY (`level_id`) REFERENCES `jlptlevels` (`LevelID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `listening_lessons`
--

/*!40000 ALTER TABLE `listening_lessons` DISABLE KEYS */;
INSERT INTO `listening_lessons` (`listening_id`, `title`, `audio_url`, `transcript`, `level_id`) VALUES (1,'第1課 - 聴解タスク25','/server/nihongoboost-admin/public/audio/CD1/01CDA01.mp3','第1課\n1. 名前はaですか、bですか。\n例) A: 初めまして、益田です。 B: 松田さんですね。 A:いいえ、益田です。\n1) A: 初めまして、佐野です。 B: さろさんですか。 A:いいえ、佐野です。\n2) A: こんにちは、鈴木です。 B:ああ、鈴木さんですね。 A:ええ。\n3) A: 失礼ですが、お名前は? B:工藤です。 A: ぐとうさんですか。 B: いいえ、工藤です。',5),(2,'第2課 - 聴解タスク25','/audio/CD1/02 CD A - 02.mp3','第2課\n1. 「これ」は何ですか。「それ」は何ですか。「あれ」は何ですか。\n例) A: これは何ですか。名刺ですか。 B: いいえ、かぎです。 A:へえ。\n1) A: あれは日本語ですか。 B: いいえ、あれは韓国語です。 A:ふーん。韓国語ですか。\n2) A: あれはカメラですか。 B: はい、そうです。カメラです。 A:ふーん。\n3) A:これ、何ですか。 B: チョコレートです。どうぞ。 A:あ、どうもありがとう。',5),(5,'Hiếu','http://localhost:8080/uploads/1784104623371_01_CD_A_-_01.mp3','',5);
/*!40000 ALTER TABLE `listening_lessons` ENABLE KEYS */;

--
-- Table structure for table `listening_questions`
--

DROP TABLE IF EXISTS `listening_questions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `listening_questions` (
  `question_id` bigint NOT NULL AUTO_INCREMENT,
  `listening_id` bigint NOT NULL,
  `question_text` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `correct_answer` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`question_id`),
  KEY `listening_id` (`listening_id`),
  CONSTRAINT `listening_questions_ibfk_1` FOREIGN KEY (`listening_id`) REFERENCES `listening_lessons` (`listening_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `listening_questions`
--

/*!40000 ALTER TABLE `listening_questions` DISABLE KEYS */;
/*!40000 ALTER TABLE `listening_questions` ENABLE KEYS */;

--
-- Table structure for table `mock_exams`
--

DROP TABLE IF EXISTS `mock_exams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `mock_exams` (
  `exam_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `level_id` int NOT NULL,
  `duration` int NOT NULL,
  PRIMARY KEY (`exam_id`),
  KEY `level_id` (`level_id`),
  CONSTRAINT `mock_exams_ibfk_1` FOREIGN KEY (`level_id`) REFERENCES `jlptlevels` (`LevelID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `mock_exams`
--

/*!40000 ALTER TABLE `mock_exams` DISABLE KEYS */;
INSERT INTO `mock_exams` (`exam_id`, `name`, `level_id`, `duration`) VALUES (1,'JLPT N5 Mini Test',1,20),(2,'JLPT N4 Practice Test',4,30),(3,'JLPT N3 Mock Exam',3,45),(4,'Từ Vựng N2 Chương 1',2,30),(5,'Tổng hợp N5',5,30),(6,'JLPT  T7/2010',5,120);
/*!40000 ALTER TABLE `mock_exams` ENABLE KEYS */;

--
-- Table structure for table `questions`
--

DROP TABLE IF EXISTS `questions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `questions` (
  `question_id` bigint NOT NULL AUTO_INCREMENT,
  `exam_id` bigint NOT NULL,
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `option_a` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `option_b` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `option_c` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `option_d` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `correct_answer` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`question_id`),
  KEY `exam_id` (`exam_id`),
  CONSTRAINT `questions_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `mock_exams` (`exam_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `questions`
--

/*!40000 ALTER TABLE `questions` DISABLE KEYS */;
INSERT INTO `questions` (`question_id`, `exam_id`, `content`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`) VALUES (1,1,'「犬」の読み方は？','いぬ','ねこ','とり','うま','A'),(2,1,'「学校」 nghĩa là gì?','Bệnh viện','Trường học','Công viên','Nhà ga','B'),(3,2,'「昨日」の意味は？','Ngày mai','Hôm nay','Hôm qua','Tuần sau','C'),(4,2,'「食べます」の否定形は？','食べません','食べないです','食べました','食べよう','A'),(5,3,'環境を守るために何が必要ですか。','努力','宿題','ゲーム','旅行','A');
/*!40000 ALTER TABLE `questions` ENABLE KEYS */;

--
-- Table structure for table `reading_lessons`
--

DROP TABLE IF EXISTS `reading_lessons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reading_lessons` (
  `reading_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `level_id` int NOT NULL,
  PRIMARY KEY (`reading_id`),
  KEY `level_id` (`level_id`),
  CONSTRAINT `reading_lessons_ibfk_1` FOREIGN KEY (`level_id`) REFERENCES `jlptlevels` (`LevelID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=132 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reading_lessons`
--

/*!40000 ALTER TABLE `reading_lessons` DISABLE KEYS */;
INSERT INTO `reading_lessons` (`reading_id`, `title`, `content`, `level_id`) VALUES (1,'自己紹介','私はキエウです。ベトナムから来ました。日本語を勉強しています。',1),(2,'日本の四季','日本には春、夏、秋、冬の四つの季節があります。',2),(3,'環境問題','近年、環境保護は世界中で重要な課題となっています。',3),(4,'タイトル：図書館で勉強する習慣','大学生の田中さんは、日本語をもっと上手になりたいと思っています。そのため、毎週月曜日から金曜日まで、授業が終わったあとに図書館へ行きます。図書館は静かなので、とても集中して勉強することができます。\n\n田中さんは毎日二時間ぐらい日本語を勉強します。最初に単語を覚えて、それから文法を復習します。時間があれば、新聞の記事や小説も読みます。わからない言葉が出てきたときは、辞書で意味を調べてノートに書きます。そして、家に帰る前にもう一度ノートを見直します。\n\n最近では、友達と一緒に勉強することもあります。お互いに質問したり、日本語で会話したりすることで、新しい表現を学ぶことができます。間違えたところは先生に質問し、正しい使い方を確認しています。\n\n田中さんは「毎日少しずつ勉強を続けることが一番大切です。短い時間でも続ければ、必ず力がつきます。」と言っています。これからも目標であるJLPT N2合格に向けて、一生懸命勉強を続けるつもりです。',5),(5,'私の家族 (Gia đình của tôi)','私の家族は４人です。父と母と姉と私です。父は会社員で、毎日忙しいです。母は主婦で、料理がとても上手です。姉は大学生で、英語を勉強しています。私たちは日曜日によく一緒に公園へ行きます。',5),(6,'私の部屋 (Phòng của tôi)','これは私の部屋です。あまり大きくないですが、きれいです。窓の近くに机と椅子があります。机の上に本や時計があります。ベッドの下に小さな箱があります。箱の中に大切な写真が入っています。',5),(7,'日本の天気 (Thời tiết Nhật Bản)','日本には春、夏、秋、冬があります。春は４月から５月までで、桜の花がとてもきれいです。夏は暑くて、雨がたくさん降ります。秋は涼しくて、果物が美味しいです。冬は寒くて、山に雪が降ります。',5),(8,'毎日の生活 (Cuộc sống hàng ngày)','私は毎朝６時に起きます。朝ご飯を食べたあとで、学校へ行きます。学校は８時半から４時までです。日本語の勉強は難しいですが、とても楽しいです。夜は１１時ごろに寝ます。',5),(9,'買い物 (Đi mua sắm)','昨日、私は友達とデパートへ買い物に行きました。私は新しい青いシャツを買いました。友達は美味しいケーキを買いました。そのあと、二人で喫茶店へ行って、コーヒーを飲みながら話しました。楽しい一日でした。',5),(10,'学校生活 (Cuộc sống ở trường)','私は高校生です。学校は家から自転車で１５分です。毎日８時に授業が始まります。私は日本語と数学が好きです。昼休みに友達と一緒にお弁当を食べます。放課後は図書館で本を読みます。',5),(11,'朝ご飯 (Bữa sáng)','私は毎朝７時に起きます。母はパンと卵と牛乳を用意します。私は朝ご飯を食べながらニュースを見ます。朝ご飯を食べると元気になります。',5),(12,'犬が好きです (Tôi thích chó)','私の家には白い犬がいます。名前はポチです。ポチはとても元気でかわいいです。毎朝一緒に散歩します。ボールで遊ぶことが大好きです。',5),(13,'私の友達 (Bạn của tôi)','私の友達はリンさんです。リンさんはベトナム人です。日本語がとても上手です。休みの日に映画を見たり、一緒に勉強したりします。',5),(14,'図書館 (Thư viện)','学校の近くに大きい図書館があります。私は毎週土曜日に行きます。本を借りたり、静かに勉強したりします。図書館はとても便利です。',5),(15,'私の趣味 (Sở thích của tôi)','私の趣味は音楽を聞くことです。毎日学校から帰ったあとで好きな歌を聞きます。時々友達とカラオケへ行きます。音楽は楽しいです。',5),(16,'日曜日 (Chủ nhật)','今日は日曜日です。朝はゆっくり起きました。家族と一緒にスーパーへ行きました。果物や野菜を買いました。午後は家でテレビを見ました。',5),(17,'私の町 (Thị trấn của tôi)','私の町は静かです。駅の近くにスーパーや病院や銀行があります。公園もあります。子どもたちは毎日公園で遊んでいます。',5),(18,'電車で学校へ (Đi học bằng tàu)','私は毎日電車で学校へ行きます。朝は電車がとても混んでいます。でも、学校まで３０分だけです。私は電車の中で本を読みます。',5),(19,'好きな食べ物 (Món ăn yêu thích)','私はラーメンが大好きです。特にしょうゆラーメンが好きです。友達とよくラーメン屋へ行きます。食べたあとでアイスクリームも食べます。',5),(20,'誕生日 (Sinh nhật)','昨日は私の誕生日でした。家族がケーキを買ってくれました。友達からプレゼントももらいました。みんなで歌を歌って、とても楽しかったです。',5),(21,'スーパー (Siêu thị)','家の近くにスーパーがあります。毎週母と一緒に買い物へ行きます。牛乳やパンや野菜を買います。スーパーはいつも人がたくさんいます。',5),(22,'雨の日 (Ngày mưa)','今日は朝から雨です。私は傘を持って学校へ行きました。午後には雨がやみました。帰るとき、空に虹が見えました。',5),(23,'先生 (Thầy giáo)','私の日本語の先生はとても親切です。わからない言葉があると、いつもやさしく教えてくれます。私は毎日日本語を勉強しています。',5),(24,'旅行 (Chuyến du lịch)','去年、家族と京都へ旅行しました。お寺を見たり、おいしい料理を食べたりしました。写真もたくさん撮りました。また行きたいです。',5),(25,'私の一日 (Một ngày của tôi)','朝６時半に起きて、顔を洗います。それから朝ご飯を食べます。学校が終わったあとで家へ帰ります。夜は宿題をしてから寝ます。',5),(26,'季節 (Các mùa)','私は春が一番好きです。天気が暖かくて、花がたくさん咲きます。友達と公園で散歩したり、写真を撮ったりします。',5),(27,'コンビニ (Cửa hàng tiện lợi)','家の近くにコンビニがあります。飲み物やおにぎりや雑誌を買うことができます。２４時間開いているので、とても便利です。',5),(28,'日本語の勉強 (Học tiếng Nhật)','私は毎日１時間日本語を勉強します。漢字は少し難しいですが、読むことが好きです。将来、日本で働きたいです。',5),(29,'家族旅行 (Du lịch gia đình)','夏休みに家族と海へ行きました。海で泳いだり、写真を撮ったりしました。夜はホテルでおいしい料理を食べました。とてもいい思い出になりました。',5),(30,'初めての日本旅行 (Chuyến du lịch Nhật Bản đầu tiên)','先月、私は初めて日本へ旅行に行きました。東京や京都に行きました。東京は人が多くて賑やかな街でしたが、京都は古いお寺がたくさんあって静かな所でした。日本の着物を着て写真を撮ったことが一番の思い出です。',4),(31,'私の趣味 (Sở thích của tôi)','私の趣味は写真を撮ることです。休みの日にカメラを持って、一人でいろいろな場所へ出かけます。先週は近くの山に登って、きれいな鳥の写真を撮りました。将来は世界中を旅して、たくさんの写真を本にしたいです。',4),(32,'健康のために (Vì sức khỏe)','最近、体の健康のために毎日走ることにしています。毎朝、仕事が始まる前に近くの公園を３０分ほどジョギングします。最初はとても大変でしたが、今は体が軽くなって、毎日気持ちよく仕事を始めることができます。',4),(33,'日本のスーパー (Siêu thị ở Nhật)','日本のスーパーはとても便利です。夜遅くまで開いている店が多いし、お弁当やお惣菜もたくさん売っています。夕方になると、値段が安くなるので、多くの学生や会社員が買いに来ます。私もよく利用しています。',4),(34,'友達からの手紙 (Bức thư từ người bạn)','前のアパートに住んでいた時、よく一緒にご飯を食べたベトナム人の友達から手紙が届きました。今は帰国して、ハノイのIT会社で働いているそうです。来年、私がベトナムへ遊びに行く約束をしました。今から楽しみです。',4),(35,'新しいアルバイト (Công việc làm thêm mới)','大学に入ってから、私は駅前のコンビニでアルバイトを始めました。最初は商品の場所がわからなくて困ることが多かったですが、毎日働いているうちに少しずつ仕事に慣れてきました。お客さんに「ありがとう」と言われると、とてもうれしい気持ちになります。',4),(36,'日本の電車 (Tàu điện ở Nhật)','日本へ行った時、一番驚いたことは電車がいつも時間どおりに来ることでした。朝は人がとても多いですが、みんな静かに乗っています。私も日本に住むようになったら、毎日電車を利用したいと思っています。',4),(37,'家族との時間 (Thời gian cùng gia đình)','父は毎日仕事で忙しいですが、日曜日になると家族みんなで食事をします。食事をしながら学校や仕事の話をしたり、テレビを見たりします。その時間が家族にとって一番大切だと思います。',4),(38,'忘れ物 (Để quên đồ)','昨日、学校へ行く途中で財布を家に忘れたことに気が付きました。家へ戻る時間がなかったので、友達に昼ご飯のお金を借りました。次からは忘れないように、前の日にかばんの中を確認することにしました。',4),(39,'日本語の勉強方法 (Cách học tiếng Nhật)','私は毎日日本語のニュースを聞いたり、本を読んだりしています。知らない言葉が出てきたら、すぐ辞書で調べます。毎日少しずつ勉強するようになってから、日本語が前よりわかるようになりました。',4),(40,'春の旅行 (Chuyến du lịch mùa xuân)','去年の春休みに友達と奈良へ旅行しました。鹿にえさをあげたり、有名なお寺を見学したりしました。天気もよかったので、公園でお弁当を食べながら桜を楽しみました。',4),(41,'スマートフォン (Điện thoại thông minh)','今ではスマートフォンがあれば、買い物や銀行の手続きまでできます。しかし、便利だからといって、一日中使うのは体によくありません。時間を決めて使うことが大切です。',4),(42,'私の夢 (Ước mơ của tôi)','私の夢は日本でエンジニアとして働くことです。そのために、毎日日本語だけではなく、プログラミングも勉強しています。夢をかなえるためには、努力を続けることが必要だと思います。',4),(43,'雨の日 (Ngày mưa)','今日は朝から雨が降っていました。電車が少し遅れたので、学校に着くのが遅くなってしまいました。でも、先生は理由を聞いて、「大丈夫ですよ」と言ってくれました。',4),(44,'料理を作る (Nấu ăn)','最近、一人暮らしを始めたので、自分で料理を作るようになりました。最初は失敗することもありましたが、今では簡単な日本料理なら作れるようになりました。',4),(45,'図書館で勉強する (Học ở thư viện)','試験が近づいてきたので、毎日図書館へ行って勉強しています。図書館はとても静かなので、家で勉強するより集中できます。疲れた時は少し休んでから、また勉強を続けます。',4),(46,'私の町 (Thành phố của tôi)','私の町はあまり大きくありませんが、とても住みやすいです。駅の近くにはスーパーや病院、市役所などがあるので、とても便利です。休日には家族と公園へ散歩に行くこともあります。',4),(47,'初めての料理 (Lần đầu nấu ăn)','高校生の時、初めてカレーライスを作りました。野菜を切るのは少し難しかったですが、家族がおいしいと言ってくれたので、とてもうれしかったです。それから料理が好きになりました。',4),(48,'夏祭り (Lễ hội mùa hè)','夏休みに近所のお祭りへ行きました。浴衣を着た人がたくさんいて、とてもにぎやかでした。友達と一緒にたこ焼きを食べたり、花火を見たりして、楽しい時間を過ごしました。',4),(49,'外国の友達 (Bạn nước ngoài)','大学で韓国から来た留学生と友達になりました。お互いに日本語で話しているので、日本語の練習にもなります。文化の違いについて話すことも楽しいです。',4),(50,'山登り (Leo núi)','先週の日曜日に友達と山へ登りました。途中で少し疲れましたが、山の上から見た景色は本当にきれいでした。また秋になったら、もう一度登りたいと思っています。',4),(51,'買い物の失敗 (Sai lầm khi mua sắm)','昨日、新しい靴を買いました。しかし、家へ帰ってから履いてみると、少し小さいことがわかりました。レシートを持っていたので、今日お店で大きいサイズに交換してもらいました。',4),(52,'ペットとの生活 (Cuộc sống cùng thú cưng)','私の家では猫を二匹飼っています。仕事から帰ると、いつも玄関まで迎えに来てくれます。猫と遊んでいると、一日の疲れを忘れることができます。',4),(53,'便利なインターネット (Internet tiện lợi)','インターネットのおかげで、世界中の人と簡単に連絡が取れるようになりました。日本語を勉強する時も、動画を見たり、辞書を使ったりできるので、とても便利です。',4),(54,'将来の目標 (Mục tiêu tương lai)','私は卒業したら、日本の会社で働きたいと思っています。そのために、日本語能力試験N2に合格することを目標にしています。毎日少しずつ勉強を続ければ、きっと夢をかなえられると思います。',4),(55,'ゴミの分別について (Về việc phân loại rác)','我が街では、来月からゴミの分別ルールが変更になります。これまでは燃えるゴミと燃えないゴミの２種類でしたが、今後はプラスチック製品を細かく分けて回収することになりました。環境保護のため、住民一人ひとりの協力が必要です。',3),(56,'言葉の不思議 (Sự kỳ diệu của ngôn ngữ)','言葉は時代とともに変化していくものです。最近の若者が使う言葉には、年配の人が理解できないものが多くあります。しかし、それは言語が生きている証拠であり、新しい文化が生まれているということでもあると言えるでしょう。',3),(57,'読書の効果 (Hiệu quả của việc đọc sách)','インターネットで簡単に情報を得られる現代ですが、本を読むことの大切さは変わりません。読書は、著者の深い考えに触れ、自分の思考力を育てるために最適な方法です。忙しい日々の中でも、読書の時間を作りたいものです。',3),(58,'ペットを飼うこと (Việc nuôi thú cưng)','近年、一人暮らしでペットを飼う人が増えています。犬や猫は孤独を癒やしてくれる大切なパートナーですが、一方で最後まで責任を持って飼えないという問題も発生しています。命を預かるという強い覚悟が必要です。',3),(59,'日本のビジネスマナー (Văn hóa ứng xử trong công việc ở Nhật)','日本の会社で働く際、最も重要視されるのが時間厳守です。会議や約束の時間の５分前には到着しているのが当然とされています。また、挨拶や名刺交換の仕方など、相手に不快感を与えないための細かいマナーが求められます。',3),(60,'働き方の変化 (Sự thay đổi trong cách làm việc)','近年、インターネットの発達によって、自宅で仕事をする人が増えています。会社へ通勤する必要がなくなったため、自由な時間を作りやすくなりました。しかし、その一方で仕事と生活の区別が難しくなるという問題もあります。自分に合った働き方を見つけることが大切です。',3),(61,'健康的な生活 (Lối sống lành mạnh)','健康を保つためには、運動だけでなく、食事や睡眠にも気をつける必要があります。毎日少しずつ体を動かす習慣を続けることで、病気を予防できると言われています。忙しい人ほど健康管理を意識するべきでしょう。',3),(62,'日本の四季 (Bốn mùa của Nhật Bản)','日本には四季があり、それぞれ違った魅力があります。春は桜、夏は花火、秋は紅葉、冬は雪景色が有名です。季節によって楽しみ方が変わるため、多くの観光客が一年中日本を訪れます。',3),(63,'失敗から学ぶこと (Học từ thất bại)','誰でも失敗することがあります。しかし、失敗を恐れて何もしないよりも、その経験から学ぶことのほうが重要です。同じ失敗を繰り返さないように努力すれば、人は少しずつ成長できるでしょう。',3),(64,'時間の使い方 (Cách sử dụng thời gian)','一日は誰にとっても二十四時間しかありません。その限られた時間をどのように使うかによって、結果が大きく変わります。優先順位を決めて行動することが効率のよい生活につながります。',3),(65,'外国語を学ぶ理由 (Lý do học ngoại ngữ)','外国語を学ぶことで、新しい文化や考え方に触れることができます。また、海外旅行や仕事の機会が増えるだけでなく、世界中の人と交流できるようになります。語学の勉強は人生を豊かにしてくれるでしょう。',3),(66,'便利なキャッシュレス社会 (Xã hội thanh toán không tiền mặt)','最近では、現金を使わずに買い物をする人が増えています。スマートフォン一台あれば支払いができるため、とても便利です。しかし、使いすぎてしまう危険もあるので、計画的に利用する必要があります。',3),(67,'電車でのマナー (Văn hóa khi đi tàu điện)','日本では公共交通機関で静かに過ごすことが求められます。電話で話す人はほとんどいませんし、大きな声で会話することも避けられています。多くの人が快適に利用できるよう、お互いに気を配っています。',3),(68,'インターネットの情報 (Thông tin trên Internet)','インターネットには多くの情報がありますが、すべてが正しいわけではありません。情報をそのまま信じるのではなく、複数の資料を比較して確認することが重要です。',3),(69,'ボランティア活動 (Hoạt động tình nguyện)','地域ではさまざまなボランティア活動が行われています。ゴミ拾いや高齢者の支援など、自分にできることから始める人が増えています。人の役に立つ経験は、自分自身の成長にもつながります。',3),(70,'旅行で学べること (Những điều học được từ du lịch)','旅行は景色を楽しむだけではありません。その土地の文化や歴史、人々の生活を知ることができます。実際に現地を訪れることで、本やインターネットだけではわからない発見があります。',3),(71,'環境問題について (Về vấn đề môi trường)','地球温暖化や海洋汚染など、環境問題は世界中で深刻になっています。一人の力は小さいかもしれませんが、ごみを減らしたり、節電したりすることで社会に貢献できます。',3),(72,'将来の夢 (Ước mơ trong tương lai)','夢を実現するためには、努力を続けることが欠かせません。途中で失敗したり、不安になったりすることもありますが、目標を忘れずに挑戦し続けることが成功への第一歩です。',3),(73,'スマートフォンとの付き合い方 (Cách sử dụng điện thoại thông minh)','スマートフォンは生活に欠かせない存在になりました。しかし、長時間使い続けると目や体に負担がかかります。便利さだけでなく、健康への影響も考えながら利用することが大切です。',3),(74,'日本の食文化 (Văn hóa ẩm thực Nhật Bản)','日本料理は世界中で人気があります。寿司やラーメンだけでなく、地域ごとに特色ある料理が存在します。旅行をするたびに新しい料理を味わえるのも日本の魅力の一つです。',3),(75,'図書館の役割 (Vai trò của thư viện)','図書館は本を借りるだけの場所ではありません。静かな学習環境が整っており、地域の人々が交流する場としても利用されています。子ども向けの読み聞かせイベントが開かれることもあります。',3),(76,'失われつつある伝統文化 (Văn hóa truyền thống đang mai một)','時代の変化とともに、昔から続いてきた伝統文化を知らない若者が増えています。そのため、多くの地域では伝統行事を守る活動が続けられています。文化を次の世代へ伝えることは大切な使命です。',3),(77,'働くことの意味 (Ý nghĩa của việc làm)','仕事はお金を得るためだけではありません。新しい知識や経験を身につけたり、多くの人と協力したりすることで、自分自身を成長させることができます。',3),(78,'スポーツの力 (Sức mạnh của thể thao)','スポーツは健康によいだけでなく、人と人との交流を深める力があります。試合を通して協力することや努力することの大切さを学ぶことができます。',3),(79,'未来の技術 (Công nghệ của tương lai)','AIやロボット技術の発展によって、私たちの生活はますます便利になっています。一方で、人間にしかできない仕事について考える必要も出てきました。技術を正しく活用することがこれからの社会では重要になるでしょう。',3),(80,'高齢化社会と労働環境 (Xã hội già hóa và môi trường lao động)','日本における少子高齢化の進展は、労働力不足という深刻な問題を引き起こしている。この事態を打開するため、政府や企業は定年延長や高齢者の再雇用を進めているが、単に働く期間を延ばすだけでなく、彼らの体力に応じた柔軟な労働環境の整備が急務である。',2),(81,'人工知能の発展と未来 (Sự phát triển của AI và tương lai)','AIの急速な進化は、我々の生活を劇的に変えつつある。自動運転や医療診断など、多大な恩恵をもたらす一方で、多くの既存の職業が失われるという懸念も根強い。技術に振り回されるのではなく、人間がどう活用するかが問われている。',2),(82,'異文化理解の本質 (Bản chất của việc thấu hiểu dị biệt văn hóa)','異文化を理解するとは、単に他国の言語や習慣の知識を得ることではない。自分の基準が絶対ではないと気づき、他者の視点を受け入れる柔軟性を持つことである。グローバル化が進む現代において、この姿勢はかつてないほど重要性を増している。',2),(83,'環境問題と消費者の意識 (Vấn đề môi trường và ý thức người tiêu dùng)','プラスチックゴミによる海洋汚染が世界的な課題となる中、エコバッグの普及など消費者の行動にも変化が見られる。しかし、企業の環境対策を監視し、真に持続可能な商品を選ぶというレベルにまでは至っていない。より高い意識改革が求められる。',2),(84,'コミュニケーションの変化 (Sự thay đổi trong giao tiếp)','SNSの普及により、私たちは時間と場所を選ばずに誰とでも繋がれるようになった。しかし、その一方で文字だけのやり取りによる誤解や、対面での深い対話が減少しているという側面も否定できない。利便性と引き換えに失ったものを再確認すべきだ。',2),(85,'AI時代の働き方 (Cách làm việc trong thời đại AI)','近年、AI技術の発展によって、多くの仕事の進め方が変化しています。単純な作業は機械が担当するようになった一方で、人間には創造力や判断力がこれまで以上に求められるようになりました。便利になった反面、新しい技術を学び続けなければ仕事を続けることが難しくなるおそれもあります。これからは変化を恐れることなく、新しい知識を身につける姿勢が必要でしょう。',2),(86,'読書の価値 (Giá trị của việc đọc sách)','スマートフォンが普及した現在では、短い文章を読む機会は増えたものの、一冊の本を最後まで読む人は減っていると言われています。しかし、本を読むことによって筆者の考え方や価値観を深く理解することができます。知識を得るだけでなく、自分自身を見つめ直すきっかけにもなるに違いありません。',2),(87,'日本の少子高齢化 (Già hóa dân số ở Nhật)','日本では少子高齢化が急速に進んでいます。その結果、働く人が減る一方で、高齢者を支えるための社会保障費は増え続けています。この問題を解決するためには、外国人労働者の受け入れやAIの活用など、さまざまな対策が必要だと考えられています。',2),(88,'環境問題への取り組み (Nỗ lực bảo vệ môi trường)','地球温暖化や海洋汚染などの問題は、一国だけで解決できるものではありません。企業だけでなく、一人ひとりが節電やリサイクルを心掛けることによって、大きな成果につながる可能性があります。小さな努力を積み重ねることこそ重要なのです。',2),(89,'外国語を学ぶ意味 (Ý nghĩa của việc học ngoại ngữ)','外国語を学ぶ目的は会話ができるようになることだけではありません。その国の文化や歴史を理解し、異なる価値観を受け入れる力を育てることにもつながります。努力を続けた末に得られる経験は、人生をより豊かなものにしてくれるでしょう。',2),(90,'時間管理の重要性 (Tầm quan trọng của quản lý thời gian)','忙しい現代社会では、限られた時間をどのように使うかが成果を左右します。計画を立てずに行動すると、重要な仕事が後回しになってしまうことがあります。毎日の予定を整理する習慣を身につけることが成功への近道です。',2),(91,'旅行から学ぶこと (Những điều học được từ du lịch)','旅行は単なる娯楽ではなく、新しい文化や考え方を知る貴重な機会でもあります。実際に現地を訪れて人々と交流することで、本やインターネットでは得られない経験ができます。その積み重ねが広い視野を育てるでしょう。',2),(92,'インターネット社会 (Xã hội Internet)','インターネットのおかげで世界中の情報を簡単に入手できるようになりました。しかし、その情報がすべて正しいとは限りません。情報を鵜呑みにすることなく、自分で判断する力が求められています。',2),(93,'健康を維持するために (Để duy trì sức khỏe)','健康は一日で手に入るものではありません。毎日の食事や睡眠、運動を継続することによって初めて健康な体が作られます。忙しいからといって生活習慣を乱してしまえば、病気になるおそれがあります。',2),(94,'働く理由 (Lý do làm việc)','仕事は収入を得るためだけにするものではありません。責任を果たしたり、人との信頼関係を築いたりする中で、自分自身も成長していきます。困難に直面することがあっても、それを乗り越える経験には大きな価値があります。',2),(95,'日本の伝統文化 (Văn hóa truyền thống Nhật Bản)','日本には長い歴史の中で受け継がれてきた伝統文化があります。茶道や華道はもちろん、地域ごとの祭りも人々の生活に深く関わっています。時代が変わっても、その価値が失われることはないでしょう。',2),(96,'災害への備え (Chuẩn bị trước thiên tai)','日本は地震や台風が多い国として知られています。そのため、多くの家庭では非常食や飲料水を準備しています。災害はいつ起こるかわからないだけに、日頃から備えておくことが重要です。',2),(97,'チームワークの大切さ (Tầm quan trọng của làm việc nhóm)','どんなに優秀な人でも、一人だけですべての仕事を完成させることは難しいでしょう。お互いの意見を尊重しながら協力することで、より良い結果を生み出すことができます。',2),(98,'失敗を恐れない (Đừng sợ thất bại)','失敗した経験があるからこそ、人は成長できます。何もしなければ失敗もしませんが、新しいことを学ぶ機会も失われてしまいます。挑戦する勇気を持つことが成功への第一歩です。',2),(99,'教育の役割 (Vai trò của giáo dục)','教育は知識を身につけるだけではなく、人としての考え方や判断力を育てる役割も果たしています。社会の変化に対応できる人材を育成することが、これからの教育には求められています。',2),(100,'科学技術の発展 (Sự phát triển của khoa học kỹ thuật)','科学技術は私たちの生活を便利にした反面、新しい課題も生み出しています。技術を正しく利用するためには、高い倫理観と責任感が欠かせません。',2),(101,'人生の選択 (Lựa chọn trong cuộc sống)','人生には数多くの選択があります。どの道を選ぶかによって未来は大きく変わります。しかし、どんな選択をしたとしても、その結果に責任を持ち、自分らしく生きることが大切です。',2),(102,'企業に求められること (Điều doanh nghiệp cần có)','企業は利益を追求するだけでなく、社会全体に貢献する責任があります。環境問題や働きやすい職場づくりなど、多くの課題に取り組む姿勢が評価される時代になっています。',2),(103,'コミュニケーション能力 (Kỹ năng giao tiếp)','仕事でも学校でも、人と協力するためにはコミュニケーション能力が欠かせません。自分の考えを伝えるだけではなく、相手の意見を理解しようとする姿勢も同じくらい重要です。',2),(104,'未来の社会 (Xã hội tương lai)','これからの社会では、AIやロボットがさらに発展し、多くの仕事を支えるようになるでしょう。しかし、人間にしかできない創造的な仕事や思いやりのある行動は、これからも社会に必要とされ続けるに違いありません。',2),(105,'科学技術の進歩と倫理的葛藤 (Tiến bộ khoa học kỹ thuật và xung đột đạo đức)','遺伝子操作やクローン技術の飛躍的発展は、医療の可能性を無限に広げる一方で、生命の本質に対する根源的な問いを我々に突きつけている。科学の暴走を防ぐための法規制は不可欠だが、それ以上に人類が普遍的に持つべき倫理観の再構築が今、厳密に問われている。',1),(106,'近代的自己の変容と孤独 (Sự biến đổi của cái tôi hiện đại và sự cô lập)','現代社会における過度な個人主義の台頭は、既存の共同体的な紐帯を解体し、個人の自由を極限まで拡大させた。しかし、その帰結として、自己の存在価値を他者に承認される機会を失った現代人は、底知れぬ実存的な孤独感と向き合うことを余儀なくされているのである。',1),(107,'経済のグローバル化と格差の固定化 (Toàn cầu hóa kinh tế và sự phân hóa giàu nghèo)','市場の自由化を掲げた経済のグローバル化は、地球規模での富の創出に寄与したとされるが、その内実を精査すれば、資本を持つ強者への富の集中と、弱者の固定化という構造的欠陥を露呈している。これを単なる市場原理の必然として看過することは許されない。',1),(108,'伝統文化の継承と創造的破壊 (Kế thừa văn hóa truyền thống và sự phá hủy mang tính sáng tạo)','文化を保存するという営みは、単に過去の遺物を無批判に現状維持することではない。時代精神に即した変革を受け入れ、時には「創造的破壊」を伴いながらも、新たな息吹を吹き込むことで初めて、伝統は形骸化を免れ、現代に生きる価値として継承される。',1),(109,'情報過多時代における知のあり方 (Cách tiếp cận tri thức trong thời đại bùng nổ thông tin)','インターネットの普及により、膨大な情報への閲覧が瞬時に可能となった現代において、我々が直面しているのは情報の欠乏ではなく、その過剰による思考の硬直化である。溢れる情報の中から真実を見極め、それを有機的な知へと昇華させるための批判的考察力が不可欠だ。',1),(110,'AIと人間の創造性 (AI và khả năng sáng tạo của con người)','人工知能は膨大な情報を瞬時に分析し、芸術作品や文章までも生成できる時代となった。しかし、それらは既存の知識を組み合わせた結果にすぎず、人間が持つ独創性や感情を完全に再現しているとは言い難い。技術の進歩を歓迎する一方で、人間にしか生み出せない価値とは何かを問い直す必要がある。',1),(111,'少子高齢化社会の課題 (Những vấn đề của xã hội già hóa)','少子高齢化は日本だけに限った現象ではなく、多くの先進国が直面している課題である。労働人口の減少は経済成長を鈍化させるだけでなく、社会保障制度そのものの持続可能性にも深刻な影響を及ぼす。今後は制度改革のみならず、人々の価値観そのものを見直すことが求められる。',1),(112,'教育の本質とは何か (Bản chất của giáo dục)','教育とは単に知識を伝達する営みにとどまらない。未知の問題に直面した際、自ら考え、判断し、行動する力を養うことこそ教育の本質にほかならない。変化の激しい現代社会において、その重要性はますます高まっている。',1),(113,'持続可能な社会への挑戦 (Thách thức hướng đến xã hội bền vững)','経済発展を追求するあまり、自然環境への負荷が増大してきたことは否定できない。持続可能な社会を実現するためには、企業だけでなく消費者一人ひとりが環境への責任を自覚し、日常生活を見直す姿勢が求められている。',1),(114,'デジタル社会とプライバシー (Xã hội số và quyền riêng tư)','デジタル技術の発展によって生活は飛躍的に便利になった反面、個人情報の流出という新たな危険も生じている。利便性を享受するだけでなく、自らの情報を適切に管理する能力がこれまで以上に重要視される時代となった。',1),(115,'異文化理解の重要性 (Tầm quan trọng của việc hiểu văn hóa khác)','国際化が進展するにつれ、異文化との接触は日常的なものとなった。しかし、自国の価値観だけを基準に他者を判断すれば、誤解や対立を招きかねない。真の国際交流は、多様性を受け入れる姿勢によって初めて実現される。',1),(116,'時間という資源 (Thời gian như một nguồn tài nguyên)','時間は誰にも平等に与えられている資源であるにもかかわらず、その価値を十分に認識している人は決して多くない。限られた時間をどのように活用するかが、人生そのものを左右すると言っても過言ではない。',1),(117,'幸福とは何か (Hạnh phúc là gì)','物質的に豊かな生活を送っているにもかかわらず、幸福を実感できない人は少なくない。幸福とは外的条件によって決まるものではなく、自らの価値観や人間関係の中で形成される極めて主観的な概念なのである。',1),(118,'働く意味の再考 (Suy ngẫm lại ý nghĩa của công việc)','仕事は収入を得るための手段という側面を持つ一方で、社会とのつながりや自己実現を果たす場でもある。働き方が多様化する現代だからこそ、「働く意味」を改めて問い直す必要がある。',1),(119,'災害と共生する社会 (Xã hội cùng tồn tại với thiên tai)','自然災害を完全に防ぐことは不可能である。しかし、過去の経験から学び、防災意識を高めることによって被害を最小限に抑えることはできる。日頃から備えを怠らない姿勢こそが重要である。',1),(120,'芸術の社会的役割 (Vai trò xã hội của nghệ thuật)','芸術は娯楽として消費されるだけの存在ではない。社会問題を提起し、人々に新たな視点を与えるという重要な役割を担っている。芸術作品は時代を映す鏡であると言えるだろう。',1),(121,'技術革新と雇用 (Đổi mới công nghệ và việc làm)','技術革新は生産性を飛躍的に向上させた反面、一部の職業を消滅へと追いやった。しかし、新たな産業が誕生することで別の雇用も創出されるため、社会全体として柔軟な適応力が不可欠となる。',1),(122,'民主主義の課題 (Thách thức của nền dân chủ)','民主主義は多数決によって意思決定を行う制度である。しかし、多数派の意見が常に正しいとは限らず、少数派の権利をどのように保護するかが民主主義の成熟度を測る指標となる。',1),(123,'環境保護と経済発展 (Bảo vệ môi trường và phát triển kinh tế)','環境保護を優先すれば経済成長が犠牲になるという考え方は必ずしも正しくない。長期的な視点に立てば、環境への配慮こそ企業の競争力を高める要因となり得る。',1),(124,'読書文化の未来 (Tương lai của văn hóa đọc)','電子書籍の普及によって読書の形態は変化したものの、深く思考するための手段として本が持つ価値は揺らいでいない。媒体が変わっても、知識を吸収し思索する営みは今後も続いていくだろう。',1),(125,'グローバル社会の人材 (Nguồn nhân lực trong xã hội toàn cầu)','語学力だけで国際社会で活躍できる時代は終わった。異文化理解や柔軟な思考力、問題解決能力を兼ね備えた人材こそが、これからの社会で高く評価されるのである。',1),(126,'人口減少時代の地方都市 (Đô thị địa phương trong thời kỳ suy giảm dân số)','人口減少が進む地方都市では、公共交通機関や医療機関の維持が難しくなっている。地域社会を存続させるためには、行政だけに依存するのではなく、住民同士が支え合う仕組みを構築する必要がある。',1),(127,'科学と倫理 (Khoa học và đạo đức)','科学技術の進歩は人類に多大な恩恵をもたらしてきた。しかし、それをどのように利用するかは科学そのものではなく、人間の倫理観に委ねられている。技術の発展と倫理教育は切り離して論じることはできない。',1),(128,'情報社会の責任 (Trách nhiệm trong xã hội thông tin)','SNSでは誰もが自由に情報を発信できるようになった。その反面、誤った情報が瞬く間に拡散される危険性も高まっている。一人ひとりが情報発信者として責任を持つ姿勢が不可欠である。',1),(129,'未来を切り開く力 (Sức mạnh mở ra tương lai)','未来は偶然によって決まるものではない。日々の努力や挑戦の積み重ねこそが未来を形作るのである。困難に直面したとしても、それを成長の機会と捉え、前向きに行動し続ける姿勢が求められる。',1);
/*!40000 ALTER TABLE `reading_lessons` ENABLE KEYS */;

--
-- Table structure for table `reading_questions`
--

DROP TABLE IF EXISTS `reading_questions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reading_questions` (
  `question_id` bigint NOT NULL AUTO_INCREMENT,
  `reading_id` bigint NOT NULL,
  `question_text` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `correct_answer` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`question_id`),
  KEY `reading_id` (`reading_id`),
  CONSTRAINT `reading_questions_ibfk_1` FOREIGN KEY (`reading_id`) REFERENCES `reading_lessons` (`reading_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reading_questions`
--

/*!40000 ALTER TABLE `reading_questions` DISABLE KEYS */;
INSERT INTO `reading_questions` (`question_id`, `reading_id`, `question_text`, `correct_answer`) VALUES (1,1,'主人公はどこの国から来ましたか？','A'),(2,1,'主人公は何を勉強していますか？','B'),(3,2,'日本には何つの季節がありますか？','C'),(4,2,'春の次は何ですか？','B'),(5,3,'環境保護は重要ですか？','A'),(6,1,'私の家族は何人ですか。\n1. ３人\n2. ４人\n3. ５人\n4. ６人','2'),(7,2,'机の上に何がありますか。\n1. 箱と写真\n2. 時計と本\n3. 椅子とベッド\n4. シャツとカメラ','2'),(8,3,'桜の花はいつきれいですか。\n1. 春\n2. 夏\n3. 秋\n4. 冬','1'),(9,4,'この人は毎日何時に起きますか。\n1. ４時\n2. ６時\n3. ８時\n4. １１時','2'),(10,5,'私はデパートで何を買いましたか。\n1. ケーキ\n2. コーヒー\n3. 青いシャツ\n4. 美味しい果物','3'),(11,6,'京都はどんな所でしたか。\n1. 人が多くて賑やかな街\n2. 古いお寺があって静かな所\n3. 着物がたくさん売っている店\n4. 海が近くてきれいな場所','2'),(12,7,'この人の将来の夢は何ですか。\n1. 山に登ること\n2. 鳥の写真を撮ること\n3. 世界中を旅して写真の本にすること\n4. 新しいカメラを買うこと','3'),(13,8,'ジョギングを始めてから、どうなりましたか。\n1. 体が軽くなって、気持ちよく仕事ができるようになった\n2. 毎日とても大変で疲れるようになった\n3. 朝早く起きられなくなった\n4. 仕事の時間が短くなった','1'),(14,9,'夕方になると、スーパーはどうなりますか。\n1. 店が閉まる\n2. 人がいなくなる\n3. 値段が安くなる\n4. お弁当が売り切れる','3'),(15,10,'ベトナム人の友達は今何をしていますか。\n1. 前のアパートに住んでいる\n2. ハノイのIT会社で働いている\n3. 日本へ旅行に来ている\n4. 一緒に晩ご飯を食べている','2'),(16,11,'来月からのゴミの分別ルールについて、正しいものはどれですか。\n1. 燃えるゴミと燃えないゴミを出してはいけなくなる\n2. プラスチック製品を細かく分けて回収するようになる\n3. ゴミの回収自体が中止される\n4. 住民は分別に協力しなくてもよくなる','2'),(17,12,'筆者は若者の言葉の変化についてどう考えていますか。\n1. 年配の人が理解できないので禁止すべきだ\n2. 言語が生きている証拠であり、新しい文化の誕生でもある\n3. 昔の正しい言葉が失われていくので悲しい\n4. 時代が変わっても言葉は変化していない','2'),(18,13,'筆者が読書を「最適な方法」とする理由は何ですか。\n1. インターネットよりも早く情報を得られるから\n2. 著者の深い考えに触れ、自分の思考力を育てられるから\n3. 忙しい日々の中で時間を潰すことができるから\n4. 本を買う方がインターネットより安いから','2'),(19,14,'ペットを飼うことに関して、現在どのような問題が発生していますか。\n1. ペットの値段が高くなりすぎていること\n2. 一人暮らしでペットを飼う人が減っていること\n3. 最後まで責任を持って飼えない人がいること\n4. 犬や猫の寿命が短くなっていること','3'),(20,15,'日本の会社で働く上で、最も重要視されていることは何ですか。\n1. 名刺の美しいデザイン\n2. 自分の意見をはっきり主張すること\n3. 予定の時間の５分前には到着するような時間厳守\n4. 会議でたくさん発言すること','3'),(21,16,'労働力不足の打開策として、今後急務とされることは何か。\n1. 高齢者の働く期間を単に一律で延長すること\n2. 高齢者の体力に応じた柔軟な労働環境を整備すること\n3. 少子化問題を数年以内に完全に解決すること\n4. 企業の定年制度そのものを廃止すること','2'),(22,17,'AIの進化に伴い、現在どのような懸念があると述べられているか。\n1. 自動運転の技術が退化してしまうこと\n2. 多くの既存の職業が失われてしまうこと\n3. 人間が技術を全く活用できなくなること\n4. 医療診断の精度が下がること','2'),(23,18,'筆者が考える「異文化理解の本質」とは何か。\n1. 他国の言語や習慣に関する知識を単に多く得る記述\n2. 自分の基準が絶対ではないと気づき、他者の視点を受け入れること\n3. グローバル化の波に逆らって自国の文化だけを守ること\n4. 相手の文化に自分を完全に合わせること','2'),(24,19,'消費者の環境に対する意識について、筆者は何が足りないと指摘しているか。\n2. エコバッグを普及させる行動力\n2. プラスチックゴミの海洋汚染に関する知識\n3. 企業の対策を監視し、真に持続可能な商品を選ぶレベルの意識\n4. ゴミをポイ捨てしないという基本的なマナー','3'),(25,20,'SNSの普及による負の側面として、本文で挙げられているものはどれか。\n1. 時間や場所の制限が多くなり、不便になったこと\n2. 文字だけのやり取りによる誤解や、対面の深い対話の減少\n3. 誰とも繋がることができなくなる孤独感\n4. 利便性が全く向上しなかったこと','2'),(26,21,'科学の暴走を防ぐために、法規制以上に今何が厳密に問われているか。\n1. クローン技術のさらなる飛躍的発展\n2. 医療の可能性を完全に排除すること\n3. 人類が普遍的に持つべき倫理観の再構築\n4. 遺伝子操作の実験を全て中止すること','3'),(27,22,'現代人が「底知れぬ実存的な孤独感」に向き合うことになった主たる要因は何か。\n1. 共同体的な紐帯が解体され、他者からの存在承認の機会を失ったこと\n2. 個人の自由が極限まで制限され、行動できなくなったこと\n3. 自己主義を捨てて他者のために生きるようになったこと\n4. 現代社会の利便性が著しく低下したこと','1'),(28,23,'経済のグローバル化の内実について、筆者はどのように批判しているか。\n1. 地球規模での富の創出が全く行われなかったこと\n2. 資本を持つ強者への富の集中と、弱者の格差の固定化を露呈している点\n3. 市場の自由化が十分に掲げられなかったこと\n4. 市場原理が完全に機能しなくなったこと\n','2'),(29,24,'伝統文化が「形骸化を免れる」ために必要な営みとはどのようなものか。\n1. 過去の遺物を一切変更せずに無批判に現状維持すること\n2. 時代精神に即した変革を受け入れ、新たな息吹を吹き込むこと\n3. 伝統そのものをすべて破壊して新しい文化を創ること\n4. 現代に生きる価値を一切考慮しないこと','2'),(30,25,'情報が溢れる現代において、有機的な知へと昇華させるために不可欠な能力は何か。\n1. 膨大な情報をさらに大量に集める能力\n2. 溢れる情報から真実を見極める批判的考察力\n3. インternetの閲覧履歴をすべて消去する能力\n4. 情報の過剰を単に無視して古い知識だけを頼る力','2');
/*!40000 ALTER TABLE `reading_questions` ENABLE KEYS */;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `RoleID` int NOT NULL AUTO_INCREMENT,
  `RoleName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`RoleID`),
  UNIQUE KEY `RoleName` (`RoleName`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` (`RoleID`, `RoleName`) VALUES (1,'ADMIN'),(3,'STUDENT'),(2,'TEACHER');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;

--
-- Table structure for table `spacedrepetitions`
--

DROP TABLE IF EXISTS `spacedrepetitions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `spacedrepetitions` (
  `SrsID` bigint NOT NULL AUTO_INCREMENT,
  `EaseFactor` double NOT NULL,
  `IntervalDays` int NOT NULL,
  `ItemID` bigint NOT NULL,
  `ItemType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `LastReviewed` datetime(6) DEFAULT NULL,
  `NextReviewDate` datetime(6) NOT NULL,
  `Repetitions` int NOT NULL,
  `UserID` bigint NOT NULL,
  PRIMARY KEY (`SrsID`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spacedrepetitions`
--

/*!40000 ALTER TABLE `spacedrepetitions` DISABLE KEYS */;
INSERT INTO `spacedrepetitions` (`SrsID`, `EaseFactor`, `IntervalDays`, `ItemID`, `ItemType`, `LastReviewed`, `NextReviewDate`, `Repetitions`, `UserID`) VALUES (1,2.7,6,5,'VOCABULARY','2026-07-13 11:38:12.491229','2026-07-19 11:38:12.491229',2,2),(2,2.46,6,6,'VOCABULARY','2026-07-15 03:28:14.070441','2026-07-21 03:28:14.070441',2,2),(3,2.7,6,8,'VOCABULARY','2026-07-15 03:34:11.263268','2026-07-21 03:34:11.263268',2,2),(4,2.5,1,14,'VOCABULARY','2026-07-13 11:36:46.677141','2026-07-14 11:36:46.677141',1,2),(5,2.36,1,86,'GRAMMAR','2026-07-13 11:37:25.788457','2026-07-14 11:37:25.788457',1,2),(6,2.2199999999999998,6,342,'KANJI','2026-07-15 04:12:12.644538','2026-07-21 04:12:12.644538',2,2),(7,2.36,1,48,'VOCABULARY','2026-07-13 11:44:20.647578','2026-07-14 11:44:20.647578',1,2),(8,2.36,6,46,'VOCABULARY','2026-07-13 11:50:24.289916','2026-07-19 11:50:24.289916',2,2),(9,2.5,0,9,'VOCABULARY',NULL,'2026-07-15 03:29:31.111200',0,2),(10,2.5,0,87,'GRAMMAR',NULL,'2026-07-15 03:33:29.158053',0,2),(11,2.5,0,10,'VOCABULARY',NULL,'2026-07-15 03:33:37.360346',0,2),(12,2.5,0,11,'VOCABULARY',NULL,'2026-07-15 03:33:39.077173',0,2),(13,2.5,0,341,'KANJI',NULL,'2026-07-15 04:15:44.112861',0,2),(14,2.5,0,5,'VOCABULARY',NULL,'2026-07-15 08:39:09.308826',0,5);
/*!40000 ALTER TABLE `spacedrepetitions` ENABLE KEYS */;

--
-- Table structure for table `srs_cards`
--

DROP TABLE IF EXISTS `srs_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `srs_cards` (
  `srs_card_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `vocabulary_id` bigint NOT NULL,
  `ease_factor` double NOT NULL DEFAULT '2.5',
  `interval` int NOT NULL DEFAULT '0',
  `next_review_date` timestamp NOT NULL,
  `last_review_date` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`srs_card_id`),
  KEY `user_id` (`user_id`),
  KEY `vocabulary_id` (`vocabulary_id`),
  CONSTRAINT `srs_cards_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  CONSTRAINT `srs_cards_ibfk_2` FOREIGN KEY (`vocabulary_id`) REFERENCES `vocabularies` (`VocabularyID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `srs_cards`
--

/*!40000 ALTER TABLE `srs_cards` DISABLE KEYS */;
/*!40000 ALTER TABLE `srs_cards` ENABLE KEYS */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `UserID` bigint NOT NULL AUTO_INCREMENT,
  `FullName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `PasswordHash` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Avatar` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `RoleID` int NOT NULL,
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`UserID`),
  UNIQUE KEY `Email` (`email`),
  KEY `RoleID` (`RoleID`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`RoleID`) REFERENCES `roles` (`RoleID`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`UserID`, `FullName`, `email`, `PasswordHash`, `Avatar`, `RoleID`, `status`, `CreatedAt`) VALUES (1,'Thái Mộng Kiều','mongkieu@gmail.com','changeme123',NULL,3,'ACTIVE','2026-06-24 12:08:39'),(2,'Test','test12@gmail.com','changeme123','https://cellphones.com.vn/sforum/wp-content/uploads/2023/09/hinh-nen-anime-nam-36.jpg',3,'PENDING','2026-07-05 09:12:19'),(3,'kieu','kieu123@gmail.com','changeme123',NULL,3,'ACTIVE','2026-07-13 04:44:54'),(5,'Test Admin','testadmin@nihongoboost.com','changeme123',NULL,1,'ACTIVE','2026-07-15 06:53:06'),(6,'Giáo viên Test','teacher@nihongoboost.com','changeme123',NULL,2,'ACTIVE','2026-07-15 07:33:28');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;

--
-- Table structure for table `vocabularies`
--

DROP TABLE IF EXISTS `vocabularies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vocabularies` (
  `VocabularyID` bigint NOT NULL AUTO_INCREMENT,
  `word` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reading` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Meaning` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `Example` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `JLPTLevelID` int NOT NULL,
  `TopicID` int DEFAULT NULL,
  PRIMARY KEY (`VocabularyID`),
  KEY `JLPTLevelID` (`JLPTLevelID`),
  KEY `TopicID` (`TopicID`),
  CONSTRAINT `vocabularies_ibfk_1` FOREIGN KEY (`JLPTLevelID`) REFERENCES `jlptlevels` (`LevelID`),
  CONSTRAINT `vocabularies_ibfk_2` FOREIGN KEY (`TopicID`) REFERENCES `vocabularytopics` (`TopicID`)
) ENGINE=InnoDB AUTO_INCREMENT=364 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vocabularies`
--

/*!40000 ALTER TABLE `vocabularies` DISABLE KEYS */;
INSERT INTO `vocabularies` (`VocabularyID`, `word`, `reading`, `Meaning`, `Example`, `JLPTLevelID`, `TopicID`) VALUES (3,'食べる','たべる','Ăn','ご飯を食べます。',1,1),(4,'本','ほん','Sách','本 を 読みます。',5,3),(5,'水','みず','Nước','水 を 飲みたいです。',5,1),(6,'犬','いぬ','Con chó','私 は 犬 が 好きです。',5,1),(7,'猫','ねこ','Con mèo','猫 が 椅子 の 上 に います。',5,1),(8,'車','くるま','Xe hơi','新しい 車 を 買いました。',5,1),(9,'学校','がっこう','Trường học','明日 学校 へ 行きます。',5,1),(10,'先生','せんせい','Giáo viên','日本語 の 先生 は 優しいです。',5,1),(11,'学生','がくせい','Học sinh, sinh viên','彼 は 大学生 です。',5,3),(12,'友達','ともだち','Bạn bè','友達 と 映画 を 見ます。',5,1),(13,'家','いえ','Nhà','今から 家 に 帰ります。',5,1),(14,'時計','とけい','Đồng hồ','机 の 上 に 時計 が あります。',5,1),(15,'電話','でんわ','Điện thoại','友達 に 電話 を かけます。',5,1),(16,'今日','きょう','Hôm nay','今日 は いい 天気 です。',5,1),(17,'明日','あした','Ngày mai','明日 は 休み です。',5,1),(18,'昨日','きのう','Hôm qua','昨日 は 雨 が 降りました。',5,1),(19,'聞く','きく','Nghe','音楽 を 聞きます。',5,1),(20,'書く','かく','Viết','手紙 を 書きます。',5,1),(21,'話す','はなす','Nói chuyện','日本語 で 話します。',5,1),(22,'買う','かう','Mua','スーパー で リンゴ を 買います。',5,1),(23,'大きい','おおきい','To, lớn','この 部屋 は 大きい です。',5,1),(24,'試験','しけん','Kỳ thi','来週 、 日本語 の 試験 が あります。',4,1),(25,'病院','びょういん','Bệnh viện','体調 が 悪い ので 病院 へ 行きます。',4,1),(26,'空港','くうこう','Sân bay','友達 を 送り に 空港 へ 行きました。',4,1),(27,'地図','ちず','Bản đồ','スマホ で 地図 を 見ます。',4,1),(28,'映画館','えいがかん','Rạp chiếu phim','映画館 で デート を します。',4,1),(29,'料理','りょうり','Món ăn, nấu ăn','彼女 の 料理 は 美味しい です。',4,1),(30,'家族','かぞく','Gia đình','家族 は ベトナム に います。',4,1),(31,'兄弟','きょうだい','Anh em','私 には 兄弟 が 二人 います。',4,1),(32,'自転車','じてんしゃ','Xe đạp','毎日 自転車 で 通勤 しています。',4,1),(33,'辞書','じしょ','Từ điển','わからない 言葉 を 辞書 で 調べます。',4,1),(34,'始まる','はじまる','Bắt đầu','授業 は 9時 に 始まります。',4,1),(35,'終わる','おわる','Kết thúc','仕事 が 終わったら 飲み に 行こう。',4,1),(36,'集める','あつめる','Thu thập, sưu tầm','趣味 は 切手 を 集める ことです。',4,1),(37,'考える','かんがえる','Suy nghĩ','将来 の ことについて 考えます。',4,1),(38,'調べる','しらべる','Tìm hiểu, điều tra','インターネット で 情報を 調べます。',4,1),(39,'忘れる','わすれる','Quên','宿題 を 家 に 忘れました。',4,1),(40,'便利','べんり','Tiện lợi','コンビニ は とても 便利 です。',4,1),(41,'不便','ふべん','Bất tiện','バス が 少ない ので 不便 です。',4,1),(42,'危ない','あぶない','Nguy hiểm','ここ は 危ない ので 入らないで ください。',4,1),(43,'暗い','くらい','Tối','部屋 が 暗い ので 電気を つけます。',4,1),(44,'準備','じゅんび','Chuẩn bị','旅行 の 準備 は もう できました。',3,2),(45,'経験','けいけん','Kinh nghiệm','アルバイト の 経験 が あります。',3,1),(46,'興味','きょうみ','Hứng thú','日本の文化 に 興味 が あります。',3,1),(47,'経済','けいざい','Kinh tế','最近 の 世界 経済 は 不安定 です。',3,1),(48,'環境','かんきょう','Môi trường','自然 環境 を 守る ことが 大切 です。',3,1),(49,'法律','ほうりつ','Pháp luật','法律 を 守らなければ なりません。',3,1),(50,'技術','ぎじゅつ','Kỹ thuật, công nghệ','最新 の IT 技術 を 学びます。',3,1),(51,'会議','かいぎ','Cuộc họp','午後 から 重要な 会議 が あります。',3,1),(52,'連絡','れんらく','Liên lạc','遅れる ときは 連絡 してください。',3,1),(53,'相談','そうだん','Thảo luận, bàn bạc','先生 に 進路 を 相談 しました。',3,1),(54,'注意','ちゅうい','Chú ý','車の運転 には 注意 してください。',3,1),(55,'反対','はんたい','Phản đối','彼 の 意見 に 反対 します。',3,1),(56,'賛成','さんせい','Tán thành','その 提案 に 賛成 します。',3,1),(57,'複雑','ふくざつ','Phức tạp','この 計算 は 複雑 で 難しい です。',3,1),(58,'簡単','かんたん','Đơn giản','この テスト は 簡単 でした。',3,1),(59,'絶対','ぜったい','Tuyệt đối','約束 は 絶対 に 守ります。',3,1),(60,'必ず','かならず','Nhất định','明日 は 必ず 来てください。',3,1),(61,'確かめる','たしかめる','Xác nhận','もう一度 日程 を 確かめます。',3,1),(62,'手伝う','てつだう','Giúp đỡ','母 の 家事 を 手伝います。',3,1),(63,'役に立つ','やくにたつ','Có ích','この 本 は とても 役に立ちます。',3,1),(64,'影響','えいきょう','Ảnh hưởng','環境問題 は 人類 に 影響 を 与える。',2,1),(65,'結果','けっか','Kết quả','努力 が 実り 、 良い 結果 が 出た。',2,1),(66,'効果','こうか','Hiệu quả','この 薬 は すぐに 効果 が 現れます。',2,1),(67,'感謝','かんしゃ','Cảm ơn, biết ơn','両親 の 支え に 感謝 しています。',2,1),(68,'緊張','きんちょう','Căng thẳng, hồi hộp','面接 の 前 は とても 緊張 しました。',2,1),(69,'確認','かくにん','Xác nhận, kiểm tra','メール を 送る 前 に 内容 を 確認 する。',2,1),(70,'解決','かいけつ','Giải quyết','問題 が 無事に 解決 しました。',2,1),(71,'改善','かいぜん','Cải thiện','業務 効率 を 改善 する 必要 が ある。',2,1),(72,'変更','へんこう','Thay đổi','飛行機 の 予約 を 変更 しました。',2,1),(73,'判断','はんだん','Phán đoán, đánh giá','状況 を 見て 自分で 判断 してください。',2,1),(74,'当然','とうぜん','Đương nhiên','遅刻 したら 怒られる のは 当然 だ。',2,1),(75,'突然','とつぜん','Đột nhiên','突然 雨 が 降り出した。',2,1),(76,'必死','ひっし','Quyết tâm, liều mạng','合格 の ために 必死 に 勉強 する。',2,1),(77,'盛ん','さかん','Phổ biến, thịnh hành','この 町 は サッカー が 盛ん です。',2,1),(78,'豊富','ほうふ','Phong phú','彼 は 経験 が 豊富 な エンジニア です。',2,1),(79,'貴重','きちょう','Quý giá','先輩 から 貴重 な 意見 を もらった。',2,1),(80,'深刻','しんこく','Nghiêm trọng','少子化 は 深刻 な 問題 です。',2,1),(81,'努める','つとめる','Nỗ lực, cố gắng','問題解決 に 努めて まいります。',2,1),(82,'認める','みとめる','Thừa nhận, công nhận','自分の ミス を 素直 に 認める。',2,1),(83,'優れた','すぐれた','Xuất sắc, ưu tú','彼女 は 優れた 才能 を 持っている。',2,1),(84,'画期的','かっきてき','Mang tính bước ngoặt','これは 画期的な 発明 です。',1,1),(85,'圧倒적','あっとうてき','Áp đảo, vượt trội','彼 は 圧倒的な 実力 で 優勝 した。',1,1),(86,'核心','かくしん','Cốt lõi, trọng tâm','議論 の 核心 に 迫る。',1,1),(87,'矛盾','むじゅん','Mâu thuẫn','彼 の 話 は 前後 で 矛盾 している。',1,1),(88,'配慮','はいりょ','Quan tâm, cân nhắc','周囲 への 配慮 を 忘れないで ください。',1,1),(89,'把握','はおく','Nắm bắt (tình hình)','現状 を 正確 に 把握 する。',1,1),(90,'懸念','けねん','Lo ngại, lo lắng','経済の低迷 が 懸念 されている。',1,1),(91,'崩壊','ほうかい','Sụp đổ','バブル 経済 が 崩壊 した。',1,1),(92,'獲得','かくとく','Giành được, thu được','政権 を 獲得 する。',1,1),(93,'促進','そくしん','Thúc đẩy','地域の 経済 発展 を 促進 する。',1,1),(94,'柔軟','じゅうなん','Linh hoạt','状況 に 応じて 柔軟 に 対応 する。',1,1),(95,'迅速','じんそく','Nhanh chóng','トラブル に 迅速に 対処 する。',1,1),(96,'巧妙','こうみょう','Khéo léo, tinh vi','巧妙な 手口 に 騙されて しまった。',1,1),(97,'膨大','ぼうだい','Khổng lồ, khổng lồ','膨大な データの 処理 に 時間 が かかる。',1,1),(98,'露骨','ろこつ','Thẳng thắn, lộ liễu','彼 は 露骨に 嫌な 顔 を した。',1,1),(99,'模索','もさく','Tìm kiếm, mò mẫm','解決策 を 模索 している。',1,1),(100,'克服','こくふく','Khắc phục, vượt qua','弱点 を 克服 して 勝利 した。',1,1),(101,'促す','うながす','Thúc giục, khuyến khích','注意 を 促す サイン。',1,1),(102,'損なう','そこなう','Làm tổn hại','健康 を 損なう 恐れ が あります。',1,1),(103,'極めて','きわめて','Cực kỳ','その 計画 の 成功率 は 極めて 低い。',1,1),(104,'肉','にく','Thịt','牛肉を買いました。',5,NULL),(105,'卵','たまご','Trứng','毎朝、卵を食べます。',5,NULL),(106,'野菜','やさい','Rau','野菜をたくさん食べましょう。',5,NULL),(107,'果物','くだもの','Trái cây','好きな果物は何ですか？',5,NULL),(108,'学校','がっこう','Trường học','学校へ行きます。',5,NULL),(109,'学生','がくせい','Học sinh, sinh viên','私は大学生です。',5,NULL),(110,'先生','せんせい','Giáo viên','日本語の先生は優しいです。',5,NULL),(111,'友達','ともだち','Bạn bè','友達と遊びました。',5,NULL),(112,'家族','かぞく','Gia đình','家族は４人です。',5,NULL),(113,'家','いえ','Nhà','ここは私の家です。',5,NULL),(114,'部屋','へや','Phòng','部屋を掃除しました。',5,NULL),(115,'時計','とけい','Đồng hồ','新しい時計を買いました。',5,NULL),(116,'電話','でんわ','Điện thoại','友達に電話をかけます。',5,NULL),(117,'机','つくえ','Cái bàn','机の上に本があります。',5,NULL),(118,'椅子','いす','Cái ghế','椅子に座ってください。',5,NULL),(119,'昨日','きのう','Hôm qua','昨日は雨でした。',5,NULL),(120,'今日','きょう','Hôm nay','今日はいい天気ですね。',5,NULL),(121,'明日','あした','Ngày mai','明日、買い物に行きます。',5,NULL),(122,'朝','あさ','Buổi sáng','朝６時に起きます。',5,NULL),(123,'昼','ひる','Buổi trưa','昼ご飯を食べました。',5,NULL),(124,'夜','よる','Buổi tối','夜は早く寝ます。',5,NULL),(125,'山','やま','Núi','富士山は高い山です。',5,NULL),(126,'川','かわ','Sông','川で泳ぎます。',5,NULL),(127,'海','うみ','Biển','夏休みに海へ行きたい。',5,NULL),(128,'天気を','てんき','Thời tiết','今日の天気はどうですか？',5,NULL),(129,'雨','あめ','Mưa','外は雨が降っています。',5,NULL),(130,'雪','ゆき','Tuyết','冬には雪が降ります。',5,NULL),(131,'大きい','おおきい','To, lớn','大きい家ですね。',5,NULL),(132,'小さい','ちいさい','Nhỏ, bé','小さい猫がいます。',5,NULL),(133,'新しい','あたらしい','Mới','新しい靴を買いました。',5,NULL),(134,'古い','ふるい','Cũ','古い本を売りました。',5,NULL),(135,'熱い','あつい','Nóng (đồ vật)','熱いお茶をどうぞ。',5,NULL),(136,'冷たい','つめたい','Lạnh (đồ vật)','冷たい水が飲みたい。',5,NULL),(137,'遠い','とおい','Xa','駅から家まで遠いです。',5,NULL),(138,'近い','ちかい','Gần','学校は家から近いです。',5,NULL),(139,'集める','あつめる','Thu thập, gom lại','趣味は切手を集めることです。',4,NULL),(140,'始める','はじめる','Bắt đầu','日本語の勉強を始めました。',4,NULL),(141,'終わる','おわる','Kết thúc','授業が終わりました。',4,NULL),(142,'考える','かんがえる','Suy nghĩ','将来のことを考えます。',4,NULL),(143,'覚える','おぼえる','Ghi nhớ','漢字をたくさん覚えました。',4,NULL),(144,'忘れる','わすれる','Quên','宿題を忘れました。',4,NULL),(145,'調べる','しらべる','Tra cứu, điều tra','辞書で言葉の意味を調べます。',4,NULL),(146,'決める','きめる','Quyết định','旅行の計画を決めました。',4,NULL),(147,'送る','おくる','Gửi','荷物を実家に送ります。',4,NULL),(148,'作る','つくる','Làm, chế biến','晩ご飯を作ります。',4,NULL),(149,'呼ぶ','よぶ','Gọi','タクシーを呼んでください。',4,NULL),(150,'手伝う','てつだう','Giúp đỡ','母の仕事を手伝います。',4,NULL),(151,'役に立つ','やくにたつ','Có ích','この本はとても役に立ちます。',4,NULL),(152,'考える','かんがえる','Suy nghĩ','どうするか真剣に考える。',4,NULL),(153,'運転する','うんてんする','Lái xe','車を運転することができます。',4,NULL),(154,'準備する','じゅんびする','Chuẩn bị','旅行の準備をします。',4,NULL),(155,'連絡する','れんらくする','Liên lạc','明日、また連絡します。',4,NULL),(156,'相談する','そうだんする','Thảo luận, bàn bạc','先生に進路を相談します。',4,NULL),(157,'注意する','ちゅういする','Chú ý','車に注意してください。',4,NULL),(158,'紹介する','しょうかいする','Giới thiệu','友達を両親に紹介します。',4,NULL),(159,'空港','くうこう','Sân bay','飛行機で空港に着きました。',4,NULL),(160,'試験','しけん','Kỳ thi','来週、日本語の試験があります。',4,NULL),(161,'授業','じゅぎょう','Tiết học','今日の授業は楽しかったです。',4,NULL),(162,'宿題','しゅくだい','Bài tập về nhà','宿題がまだ終わっていません。',4,NULL),(163,'辞書','じしょ','Từ điển','電子辞書を使っています。',4,NULL),(164,'意味','いみ','Ý nghĩa','この言葉の意味がわかりません。',4,NULL),(165,'火事','かじ','Hỏa hoạn','近くで火事がありました。',4,NULL),(166,'地震','じしん','Động đất','昨日、大きな地震がありました。',4,NULL),(167,'台風','たいふう','Bão','台風が近づいています。',4,NULL),(168,'世界','せかい','Thế giới','世界旅行をするのが夢です。',4,NULL),(169,'社長','しゃちょう','Giám đốc','社長に書類を渡しました。',4,NULL),(170,'安全','あんぜん','An toàn','ここは治安が良く安全な街です。',4,NULL),(171,'危険','きけん','Nguy hiểm','この川で泳ぐのは危険です。',4,NULL),(172,'便利','べんり','Tiện lợi','駅の近くは便利です。',4,NULL),(173,'不便','ふべん','Bất tiện','バスがなくて不便です。',4,NULL),(174,'親切','しんせつ','Thân thiện, tử tế','日本の人々はとても親切です。',4,NULL),(175,'有名','ゆうめい','Nổi tiếng','ここは有名な観光地です。',4,NULL),(176,'特別','とくべつ','Đặc biệt','今日は特別な日です。',4,NULL),(177,'丁寧','ていねい','Lịch sự, cẩn thận','丁寧な言葉を使いましょう。',4,NULL),(178,'複雑','ふくざつ','Phức tạp','この機械の使い方は複雑です。',4,NULL),(179,'簡単','かんたん','Đơn giản','この問題は簡単です。',4,NULL),(180,'質問','しつもん','Câu hỏi','質問がありますか？',4,NULL),(181,'答え','こたえ','Câu trả lời','正しい答えを選んでください。',4,NULL),(182,'理由','りゆう','Lý do','遅刻した理由を教えてください。',4,NULL),(183,'経験','けいけん','Kinh nghiệm','アルバイトの経験があります。',4,NULL),(184,'技術','ぎじゅつ','Kỹ thuật, công nghệ','日本の科学技術は進んでいます。',4,NULL),(185,'日記','にっき','Nhật ký','毎日日記を書いています。',4,NULL),(186,'習慣','しゅうかん','Thói quen','早寝早起きは良い習慣です。',4,NULL),(187,'最近','さいきん','Gần đây','最近、とても忙しいです。',4,NULL),(188,'将来','しょうらい','Tương lai','将来、日本で働きたいです。',4,NULL),(189,'興味','きょうみ','Hứng thú','日本の文化に興味があります。',3,NULL),(190,'必ず','かならず','Chắc chắn, nhất định','約束は必ず守ります。',3,NULL),(191,'偶然','ぐうぜん','Tình cờ, ngẫu nhiên','駅で偶然旧友に会った。',3,NULL),(192,'複雑','ふくざつ','Phức tạp','人間関係は複雑ですね。',3,NULL),(193,'簡単','かんたん','Đơn giản','この料理は簡単に作れます。',3,NULL),(194,'必要','ひつよう','Cần thiết','パスポートのコピーが必要です。',3,NULL),(195,'注意','ちゅうい','Chú ý','車の運転には注意してください。',3,NULL),(196,'準備','じゅんび','Chuẩn bị','試験の準備は終わりましたか？',3,NULL),(197,'連絡','れんらく','Liên lạc','詳細は後ほど連絡します。',3,NULL),(198,'変更','へんこう','Thay đổi','予定が変更になりました。',3,NULL),(199,'希望','きぼう','Hy vọng','日本への留学を希望しています。',3,NULL),(200,'感謝','かんしゃ','Cảm ơn, biết ơn','皆様のご協力に感謝します。',3,NULL),(201,'心配','しんぱい','Lo lắng','両親に心配をかけたくない。',3,NULL),(202,'応援','おうえん','Ủng hộ, cổ vũ','地元のチームを応援する。',3,NULL),(203,'解決','かいけつ','Giải quyết','この問題はすぐに解決した。',3,NULL),(204,'確認','かくにん','Xác nhận','予約の内容を確認します。',3,NULL),(205,'活動','かつどう','Hoạt động','ボランティア活動に参加する。',3,NULL),(206,'観光','かんこう','Tham quan, du lịch','京都へ観光に行きました。',3,NULL),(207,'管理','かんり','Quản lý','健康管理はとても大切です。',3,NULL),(208,'経営','けいえい','Kinh doanh','彼は会社を経営している。',3,NULL),(209,'計画','けいかく','Kế hoạch','週末の計画を立てる。',3,NULL),(210,'広告','こうこく','Quảng cáo','新商品の広告を見る。',3,NULL),(211,'国際','こくさい','Quốc tế','国際交流のイベントがある。',3,NULL),(212,'賛成','さんせい','Tán thành','その提案に賛成します。',3,NULL),(213,'反対','はんたい','Phản đối','彼の意見には反対だ。',3,NULL),(214,'産業','さんぎょう','Công nghiệp','この地域は自動車産業が盛んだ。',3,NULL),(215,'市場','しじょう','Thị trường','海外の市場を開拓する。',3,NULL),(216,'集中','しゅうちゅう','Tập trung','勉強に集中できない。',3,NULL),(217,'状態','じょうたい','Trạng thái, tình trạng','車の状態をチェックする。',3,NULL),(218,'製品','せいひん','Sản phẩm','日本の製品は質が良い。',3,NULL),(219,'責任','せきにん','Trách nhiệm','リーダーとしての責任を果たす。',3,NULL),(220,'想像','そうぞう','Tưởng tượng','未来の生活を想像する。',3,NULL),(221,'対象','たいしょう','Đối tượng','この本は子供を対象としている。',3,NULL),(222,'地球','ちきゅう','Trái đất','地球の環境を守ろう。',3,NULL),(223,'直接','ちょくせつ','Trực tiếp','本人に直接聞いてください。',3,NULL),(224,'適切','てきせつ','Thích hợp','適切なアドバイスをくれた。',3,NULL),(225,'努力','どりょく','Nỗ lực','毎日努力を続ける。',3,NULL),(226,'発展','はってん','Phát triển','経済が急速に発展する。',3,NULL),(227,'比較','ひかく','So sánh','二つの商品を比較する。',3,NULL),(228,'判断','はんだん','Phán đoán, đánh giá','状況を見て判断します。',3,NULL),(229,'批判','ひはん','Phê phán, chỉ trích','他人の意見を批判する。',3,NULL),(230,'表現','ひょうげん','Biểu hiện, diễn đạt','気持ちを言葉で表現する。',3,NULL),(231,'普通','ふつう','Bình thường','これは普通の携帯電話です。',3,NULL),(232,'法律','ほうりつ','Pháp luật','法律を守ることは義務だ。',3,NULL),(233,'目標','もくひょう','Mục tiêu','今年の目標を設定する。',3,NULL),(234,'流行','りゅうこう','Thịnh hành, xu hướng','今年はこれが流行している。',3,NULL),(235,'利用','りよう','Sử dụng','図書館をよく利用します。',3,NULL),(236,'歴史','れきし','Lịch sử','日本の歴史を勉強する。',3,NULL),(237,'連続','れんぞく','Liên tục','三日連続で雨が降った。',3,NULL),(238,'割合','わりあい','Tỷ lệ','合格者の割合は３０％だ。',3,NULL),(239,'維持','いじ','Duy trì','現状を維持するのは難しい。',2,NULL),(240,'意識','いしき','Ý thức','意識を取り戻しました。',2,NULL),(241,'異常','いじょう','Bất thường','機械に異常が発生した。',2,NULL),(242,'印刷','いんさつ','In ấn','資料を３０部印刷してください。',2,NULL),(243,'影響','えいきょう','Ảnh hưởng','環境が子供に影響を与える。',2,NULL),(244,'延期','えんき','Trì hoãn','雨のため試合は延期された。',2,NULL),(245,'応援','おうえん','Cổ vũ','スタジアムでチームを応援する。',2,NULL),(246,'開発','かいはつ','Phát triển (hệ thống, sp)','新しいシステムを開発する。',2,NULL),(247,'快適','かいてき','Thoải mái, dễ chịu','新居はとても快適です。',2,NULL),(248,'回復','かいふく','Hồi phục','景気が回復しつつある。',2,NULL),(249,'確率','かくりつ','Xác suất','成功する確率は高い。',2,NULL),(250,'獲得','かくとく','Giành được, thu được','金メダルを獲得した。',2,NULL),(251,'歓迎','かんげい','Hoan nghênh, chào đón','新入生を歓迎するパーティー。',2,NULL),(252,'観察','かんさつ','Quan sát','植物の成長を観察する。',2,NULL),(253,'関連','かんれん','Liên quan','事件に関連する書類。',2,NULL),(254,'議員','ぎいん','Nghị viên','国会議員に当選した。',2,NULL),(255,'記憶','きおく','Ký ức, trí nhớ','子供の頃の記憶が曖昧だ。',2,NULL),(256,'危機','きき','Nguy cơ, khủng hoảng','経済危機を乗り越える。',2,NULL),(257,'企業','きぎょう','Xí nghiệp, doanh nghiệp','一流企業に就職したい。',2,NULL),(258,'基準','きじゅん','Tiêu chuẩn','審査の基準が厳しい。',2,NULL),(259,'期待','きたい','Kỳ vọng, mong đợi','親の期待に応えたい。',2,NULL),(260,'貴重','きちょう','Quý giá','貴重な体験をさせてもらった。',2,NULL),(261,'義務','ぎむ','Nghĩa vụ','納税は国民の義務です。',2,NULL),(262,'逆','ぎゃく','Ngược lại','意見が逆になる。',2,NULL),(263,'共通','きょうつう','Điểm chung','二人の共通の趣味。',2,NULL),(264,'強調','きょうちょう','Nhấn mạnh','重要性を強調する。',2,NULL),(265,'許可','きょか','Cho phép, cấp phép','外出の許可をもらう。',2,NULL),(266,'拒否','きょひ','Từ chối, bác bỏ','要求を拒否された。',2,NULL),(267,'緊張','きんちょう','Căng thẳng, hồi hộp','面接でとても緊張した。',2,NULL),(268,'苦情','くじょう','Than phiền, khiếu nại','近所から苦情が来た。',2,NULL),(269,'具体的な','ぐたいてきな','Cụ thể','具体的な案を出してください。',2,NULL),(270,'傾向','けいこう','Khuynh hướng','最近の若者の傾向。',2,NULL),(271,'警告','けいこく','Cảnh báo','スピード違反で警告を受けた。',2,NULL),(272,'結果','けっか','Kết quả','努力の結果が出た。',2,NULL),(273,'欠陥','けっかん','Khuyết tật, lỗi','製品に欠陥が見つかった。',2,NULL),(274,'結局','けっきょく','Kết cục, rốt cuộc','結局、彼は来なかった。',2,NULL),(275,'貢献','こうけん','Cống hiến','社会に貢献する仕事。',2,NULL),(276,'構成','こうせい','Cấu thành, cấu trúc','文章の構成を考える。',2,NULL),(277,'構造','こうぞう','Cấu trúc','建物の構造を調べる。',2,NULL),(278,'効果','こうか','Hiệu quả','この薬は効果がある。',2,NULL),(279,'幸福','こうふく','Hạnh phúc','末永い幸福を祈ります。',2,NULL),(280,'公平','こうへい','Công bằng','公平にジャッジする。',2,NULL),(281,'候補','こうほ','Ứng cử viên','大統領の候補者。',2,NULL),(282,'考慮','こうりょ','Cân nhắc, xem xét','安全性を考慮に入れる。',2,NULL),(283,'誇り','ほこり','Tự hào','自分の仕事に誇りを持つ。',2,NULL),(284,'誤解','ごかい','Hiểu lầm','彼に誤解されてしまった。',2,NULL),(285,'国際','こくさい','Quốc tế','国際社会に貢献する。',2,NULL),(286,'克服','こくふく','Khắc phục, vượt qua','困難を克服した。',2,NULL),(287,'混雑','こんざつ','Đông đúc, hỗn loạn','駅が大変混雑している。',2,NULL),(288,'混乱','こんらん','Hỗn loạn','頭の中が混乱している。',2,NULL),(289,'圧倒的','あっとうてき','Áp đảo, vượt trội','圧倒的な実力の差がある。',1,NULL),(290,'隠蔽','いんぺい','Che giấu, bưng bít','不祥事を隠蔽する。',1,NULL),(291,'閲覧','えつらん','Duyệt, xem tin tức','ウェブサイトの閲覧履歴。',1,NULL),(292,'横領','おうりょう','Tham ô, biển thủ','公金を横領した容疑。',1,NULL),(293,'過疎','かそ','Giảm sút dân số','過疎化が進む村。',1,NULL),(294,'該当','がいとう','Tương ứng, phù hợp','該当する箇所にチェック。',1,NULL),(295,'概要','がいよう','Khái quát, tóm tắt','プロジェクトの概要を説明する。',1,NULL),(296,'画期的','かっきてき','Tính bước ngoặt, đột phá','画期的な新薬が開発された。',1,NULL),(297,'完璧','かんぺき','Hoàn hảo','彼の英語は完璧だ。',1,NULL),(298,'緩和','かんわ','Nới lỏng, làm dịu','規制を緩和する。',1,NULL),(299,'機嫌','きげん','Tâm trạng, sắc mặt','上司の機嫌を伺う。',1,NULL),(300,'危惧','きぐ','Lo âu, e sợ','絶滅が危惧されている。',1,NULL),(301,'軌道','きどう','Quỹ đạo','計画が軌道に乗る。',1,NULL),(302,'起念','きねん','Ý niệm, tâm niệm','新事業への起念を語る。',1,NULL),(303,'脚脚','きゃくきゃく','Rõ ràng, rành mạch','事実を脚脚と説明する。',1,NULL),(304,'究明','きゅうめい','Điều tra làm rõ','事故の原因を究明する。',1,NULL),(305,'驚異','きょうい','Kinh ngạc, phi thường','驚異的な回復力。',1,NULL),(306,'拒絶','きょぜつ','Cự tuyệt, khước từ','要求を拒絶する。',1,NULL),(307,'寄与','きよ','Đóng góp, góp phần','会社に大きく寄与する。',1,NULL),(308,'享受','きょうじゅ','Hưởng thụ, nhận lấy','自由を享受する。',1,NULL),(309,'駆使','くし','Tận dụng, sử dụng thành thạo','最新技術を駆使する。',1,NULL),(310,'群衆','ぐんしゅう','Đám đông','群衆が駅前に集まった。',1,NULL),(311,'啓発','けいはつ','Sự mở mang, giáo dục','自己啓発の本を読む。',1,NULL),(312,'軽蔑','けいべつ','Khinh miệt, coi thường','嘘つきを軽蔑する。',1,NULL),(313,'劇的','げきてき','Kịch tính, đột ngột','劇的な変化を遂げる。',1,NULL),(314,'懸念','けねん','Lo ngại, quan ngại','治安悪化が懸念される。',1,NULL),(315,'見解','けんかい','Quan điểm, cách nhìn','政府の見解を発表する。',1,NULL),(316,'厳密','げんみつ','Nghiêm ngặt, chặt chẽ','厳密に審査する。',1,NULL),(317,'考察','こうさつ','Khảo sát, suy xét','論文のデータを考察する。',1,NULL),(318,'拘束','こうそく','Ràng buộc, bắt giữ','身柄を拘束される。',1,NULL),(319,'更新','こうしん','Cập nhật, làm mới','世界記録を更新した。',1,NULL),(320,'合法','ごうほう','Hợp pháp','これは合法的な手続きだ。',1,NULL),(321,'克明','こくめい','Chi tiết, rõ ràng','事件を克明に記録する。',1,NULL),(322,'巧妙','こうみょう','Khéo léo, tinh vi','巧妙な手口の詐欺。',1,NULL),(323,'孤立','こりつ','Cô lập','国際社会から孤立する。',1,NULL),(324,'栽培','さいばい','Trồng trọt','トマトを栽培している。',1,NULL),(325,'錯誤','さくご','Sai lầm, ngộ nhận','試行錯誤を繰り返す。',1,NULL),(326,'錯覚','さっかく','Ảo giác, nhầm tưởng','目の錯覚を利用する。',1,NULL),(327,'削減','さくげん','Cắt giảm','コストを削減する。',1,NULL),(328,'暫定','ざんてい','Tạm thời','暫定的な予算を決める。',1,NULL),(329,'示唆','しさ','Ám chỉ, gợi ý','解決への道を指し示す。',1,NULL),(330,'至近','しきん','Rất gần','至近距離からの撮影。',1,NULL),(331,'執着','しゅうちゃく','Lưu luyến, cố chấp','過去の栄光に執着する。',1,NULL),(332,'収束','しゅうそく','Dẹp yên, lắng xuống','事態が収束に向かう。',1,NULL),(333,'順応','じゅんのう','Thích nghi','新しい環境に順応する。',1,NULL),(334,'真摯','しんし','Chân thành, nghiêm túc','真摯な態度で臨む。',1,NULL),(335,'推測','すいそく','Suy đoán','理由を推測する。',1,NULL),(336,'是正','ぜせい','Sửa đổi, điều chỉnh','格差を是正する。',1,NULL),(337,'打開','だかい','Mở đường, giải quyết','膠着状態を打開する。',1,NULL),(338,'妥協','だきょう','Thỏa hiệp','品質については妥協しない。',1,NULL),(341,'水','みず','nước','水はしんせつです',5,1),(342,'親戚','しんせき','họ hàng','家の親戚は皆近くに住んでいる。',5,1),(343,'夫婦','ふうふ','vợ chồng','二人は結婚っして夫になった。',5,1),(344,'長男','ちょうなん','trưởng nam','日本では、長男は大事にされる傾向があった。',5,1),(345,'主人','しゅじん','ông chủ, chủ nhân, chồng','犬は主人に忠実だと言われる。',5,1),(346,'双子','ふたご','sinh đôi','私には双子の弟がいます。',5,1),(347,'迷子','まいご','trẻ lạc','迷子のお知らせをいたします',5,1),(348,'ヲ受験ヲスル','ちい','vị trí, chức vụ địa vị','地位が上がるとともにストレスも増える。',2,4),(349,'ヲ専攻スル','じゅけん','dự thi','東京の大学を受験した。',2,4),(350,'ガ支度ヲスル','せんこう','chuyên môn','私は大学で経済学を専攻した。',2,4),(351,'全身','したく','chuẩn bị','もう支度出来た。',2,4),(352,'しわ','ぜんしん','toàn thân','玄関に全身を映す大きな鏡が置いてある。',2,4),(353,'礼','ふくそう','quần áo,trang phục','面接のはきちんとした服装で行きなさい。',2,4),(354,'お世辞','れい','cảm ơn chào hỏi, lễ nghi','親切にしてもらった礼を述べる。',2,4),(355,'ガ言い訳ヲスル','せじ','khen, nịnh','「いいネクタイですね」とお世辞を言った。。',2,4),(356,'話題','いいわけ','biện bạch,, lý do','田中さんはいつも言い訳ばかり言って、自分の失敗を認めようとしない。',2,4),(357,'秘密','わだい','đề tài, ,chủ đề','初対面の人とは、共通の話題を探すのに苦労する。',2,4),(358,'ヲ尊敬スル','ひみつ','bí mật','あなたを信用して私の秘密を打ち明けます。',2,4),(359,'ガ謙遜スル','そんけい','kính trọng','マザー・テレサは世界中の人々に尊敬されている。',2,4),(360,'ヲ期待スル','けんそん','khiêm tốn','ほめられたとき、謙遜して「そんあんことはありません」と言う人も多い。',2,4),(361,'ガ苦労スル','きたい','hy vọng, kỳ vọng','期待されるのはうれしいが、期待は大きすぎるとプレッシャーを感じる。',2,4),(362,'意思・意志','くろう','vất vả, khó khăn','母には本当に苦労をかけた。',2,4),(363,'感情','いし','ý chí','賛成・反対の意思表示ははっきりした方がいい。',2,4);
/*!40000 ALTER TABLE `vocabularies` ENABLE KEYS */;

--
-- Table structure for table `vocabularytopics`
--

DROP TABLE IF EXISTS `vocabularytopics`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vocabularytopics` (
  `TopicID` int NOT NULL AUTO_INCREMENT,
  `TopicName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `JLPTLevelID` int DEFAULT NULL,
  PRIMARY KEY (`TopicID`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vocabularytopics`
--

/*!40000 ALTER TABLE `vocabularytopics` DISABLE KEYS */;
INSERT INTO `vocabularytopics` (`TopicID`, `TopicName`, `JLPTLevelID`) VALUES (1,'Đồ ăn',NULL),(2,'Bài 1',3),(3,'Bài 2',5),(4,'bài 1',2);
/*!40000 ALTER TABLE `vocabularytopics` ENABLE KEYS */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-15 15:56:49
