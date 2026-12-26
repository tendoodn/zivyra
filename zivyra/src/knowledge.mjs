// Original Vietnamese editorial prompts, not excerpts or translations from Ouranic.
export const source='ZIVYRA · Gợi ý chiêm nghiệm R05 · bản biên soạn thử nghiệm';
const meanings={
  1:'Tử Vi gợi vai trò điều phối. Khi cùng làm một việc, bạn thường nhận phần nào và trao quyền cho ai?',
  2:'Liêm Trinh gợi ý thức về nguyên tắc. Có giới hạn nào bạn cần nói rõ hơn?',
  3:'Thiên Đồng gợi sự thích nghi. Bạn thấy dễ chịu nhất trong hoàn cảnh nào?',
  4:'Vũ Khúc gợi tính thực tế và cách quản lý nguồn lực. Bạn dựa vào đâu để cân nhắc một khoản chi?',
  5:'Thái Dương gợi sự chủ động và chia sẻ. Việc gì bạn sẵn lòng đứng ra đảm nhận?',
  6:'Thiên Cơ gợi khả năng xoay xở. Khi kế hoạch đổi, điều gì giúp bạn chọn hướng mới?',
  7:'Thiên Phủ gợi việc gìn giữ và tích lũy. Điều gì đáng dành công chăm chút lâu dài?',
  8:'Thái Âm gợi khoảng riêng và sự chăm sóc. Bạn dành lúc nào cho mình?',
  9:'Tham Lang gợi sự ham khám phá. Bạn muốn thử điều gì và sẽ đặt giới hạn nào?',
  10:'Cự Môn gợi sức nặng của lời nói. Có điều gì bạn muốn hỏi lại trước khi kết luận?',
  11:'Thiên Tướng gợi sự công bằng. Khi đứng giữa hai ý kiến, bạn lắng nghe mỗi bên thế nào?',
  12:'Thiên Lương gợi sự dìu dắt. Bạn từng nhận được lời chỉ dẫn nào còn hữu ích đến hôm nay?',
  13:'Thất Sát gợi tính quyết đoán. Trước một lựa chọn khó, bạn cần thêm thông tin gì?',
  14:'Phá Quân gợi việc đổi mới. Thói quen nào bạn muốn thử thay đổi từng bước?',
  27:'Lộc Tồn gợi cách giữ gìn những gì đang có.',51:'Đà La gợi những trở ngại cần kiên nhẫn tháo gỡ.',
  52:'Kình Dương gợi sự thẳng thắn và giới hạn khi tranh luận.',53:'Địa Không gợi việc nhìn lại những kỳ vọng.',
  54:'Địa Kiếp gợi sự dè dặt trước rủi ro.',55:'Linh Tinh gợi cảm xúc còn giữ trong lòng.',
  56:'Hỏa Tinh gợi nhịp phản ứng nhanh.',57:'Văn Xương gợi việc học và ghi chép.',58:'Văn Khúc gợi cách diễn đạt và cảm thụ.',
  59:'Thiên Khôi gợi sự nâng đỡ từ người đi trước.',60:'Thiên Việt gợi cơ hội nhận lời chỉ dẫn.',
  61:'Tả Phù gợi sự hỗ trợ trong công việc chung.',62:'Hữu Bật gợi sự tương trợ giữa những người đồng hành.',
  98:'Thiên Mã gợi sự dịch chuyển và thích ứng.'
};
export const meaning=ref=>Object.hasOwn(meanings,ref)?meanings[ref]:null;
export const topics={
 命宫:'Cách bạn nhìn mình và chọn điều ưu tiên',父母:'Những điều học từ cha mẹ hoặc người nuôi dưỡng',
 福德:'Điều giúp bạn thấy an lòng và gắn bó với gia đình',田宅:'Không gian sống và cảm giác thuộc về',
 官禄:'Công việc và trách nhiệm bạn muốn nhận',仆役:'Sự tin cậy giữa bạn bè và cộng sự',
 迁移:'Cách bạn thích nghi khi ra khỏi môi trường quen thuộc',疾厄:'Thói quen nghỉ ngơi và chăm sóc bản thân',
 财帛:'Cách bạn cân đối nguồn lực',子女:'Việc nuôi dưỡng và chia sẻ với thế hệ sau',
 夫妻:'Sự lắng nghe trong quan hệ đôi lứa',兄弟:'Mối liên hệ với anh chị em và người thân cùng thế hệ'
};
export const changes={禄:'điều được bồi đắp',权:'quyền quyết định và trách nhiệm',科:'việc học và sự ghi nhận',忌:'điều còn vướng mắc'};
