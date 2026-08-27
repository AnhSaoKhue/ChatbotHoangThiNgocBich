import { AdvisoryCategory, LegalDocument, AdministrativeTemplate, PrincipalProfile } from '../types';

export const PRINCIPAL_INFO: PrincipalProfile = {
  name: "Hoàng Thị Ngọc Bích",
  title: "Hiệu trưởng",
  school: "Trường Tiểu học Tân Dĩnh",
  location: "Xã Tân Dĩnh, Huyện Lạng Giang / Tỉnh Bắc Ninh",
  hotline: "(+84) 984331898",
  experience: "Hơn 30 năm kinh nghiệm trong ngành Giáo dục Tiểu học",
  avatarUrl: "https://i.ibb.co/HD7KpwJ4/nh2.png",
  backupPassword: "Hoang@Bich1",
  marqueeText: "Xin chào các bạn đến với Trợ lý ảo tư vấn giáo viên – Admin: Hoàng Thị Ngọc Bích – Hiệu trưởng – Trường Tiểu học Tân Dĩnh – xã Tân Dĩnh - Tỉnh Bắc Ninh. Hotline: (+84) 984331898."
};

export const ADVISORY_CATEGORIES: AdvisoryCategory[] = [
  {
    id: "tam_ly",
    title: "1. Tư vấn Tâm lý & Áp lực Giáo viên",
    shortTitle: "Tâm lý Giáo viên",
    icon: "HeartHandshake",
    description: "Giải tỏa áp lực hồ sơ sổ sách, stress giảng dạy, kiệt sức nghề nghiệp (burnout), cân bằng công việc - gia đình.",
    suggestedQuestions: [
      "Tôi bị áp lực hồ sơ sổ sách và các cuộc thi đua, Hiệu trưởng có lời khuyên gì?",
      "Làm sao để giữ bình tĩnh và kiên nhẫn khi học sinh trong lớp liên tục quậy phá, mất tập trung?",
      "Tôi là giáo viên mới ra trường, cảm thấy lo lắng, tự ti khi đứng trước hội đồng sư phạm?",
      "Cách nhận biết và phòng ngừa hội chứng kiệt sức nghề nghiệp (burnout) ở giáo viên tiểu học?"
    ]
  },
  {
    id: "phuong_phap",
    title: "2. Tư vấn Phương pháp Dạy học GDPT 2018 & AI",
    shortTitle: "Phương pháp Dạy học",
    icon: "GraduationCap",
    description: "Đổi mới phương pháp dạy học tích cực, bài học STEM/STEAM, tích hợp giáo dục AI (QĐ 2422), mô hình 4C & Kể chuyện.",
    suggestedQuestions: [
      "Hướng dẫn thiết kế một bài học STEM Tiểu học 35 phút hiệu quả, dễ triển khai?",
      "Làm thế nào để tích hợp giáo dục Trí tuệ nhân tạo (AI) cho học sinh theo Quyết định 2422/QĐ-BGDĐT?",
      "Cách ứng dụng mô hình 4C (Context - Challenge - Concept - Conclusion) và Storytelling vào môn Tiếng Việt?",
      "Phương pháp phân hóa học sinh tiếp thu chậm và học sinh năng khiếu trong cùng một tiết dạy?"
    ]
  },
  {
    id: "kiem_tra_danh_gia",
    title: "3. Tư vấn Phương pháp Kiểm tra & Đánh giá",
    shortTitle: "Kiểm tra & Đánh giá",
    icon: "ClipboardCheck",
    description: "Đánh giá học sinh tiểu học theo Thông tư 27/2020/TT-BGDĐT, khống chế bệnh thành tích (Chỉ thị 12), nhận xét vì sự tiến bộ.",
    suggestedQuestions: [
      "Cách viết lời nhận xét thường xuyên chân thành, khích lệ học sinh tiến bộ theo Thông tư 27?",
      "Khung thời gian và cách thức tổ chức kiểm tra định kỳ không gây áp lực điểm số cho học sinh?",
      "Làm thế nào để quản lý hồ sơ đánh giá học sinh tiểu học đúng quy định mà không bị quá tải?",
      "Cách thực hiện nghiêm Chỉ thị 12/CT-UBND tỉnh Bắc Ninh về chống bệnh thành tích trong đánh giá học sinh?"
    ]
  },
  {
    id: "ung_xu_phu_huynh",
    title: "4. Tư vấn Ứng xử với Cha mẹ Học sinh & Thu chi",
    shortTitle: "Ứng xử Phụ huynh",
    icon: "Users",
    description: "Kỹ năng thấu cảm, \"Khen công khai, góp ý riêng\", khung giờ giao tiếp 07h-19h, quy trình 5 bước thu chi QĐ 51/2026.",
    suggestedQuestions: [
      "Phụ huynh bức xúc nhắn tin gay gắt trên nhóm Zalo lớp vào ban đêm, tôi nên xử lý thế nào?",
      "Quy trình 5 bước thu các khoản dịch vụ hỗ trợ giáo dục theo Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh?",
      "Cách trao đổi tinh tế với phụ huynh khi học sinh có dấu hiệu đặc biệt hoặc học lực chưa đạt?",
      "Làm sao tổ chức buổi họp cha mẹ học sinh đầu năm học tương tác, tạo sự tin tưởng tuyệt đối?"
    ]
  },
  {
    id: "thao_go_mau_thuan",
    title: "5. Tư vấn Tháo gỡ Mâu thuẫn Đồng nghiệp",
    shortTitle: "Mâu thuẫn Đồng nghiệp",
    icon: "ShieldAlert",
    description: "Chuẩn nghề nghiệp giáo viên theo Điều lệ (Thông tư 15/2026/TT-BGDĐT), sinh hoạt chuyên môn nghiên cứu bài học, chia sẻ công việc.",
    suggestedQuestions: [
      "Đồng nghiệp trong khối không hài lòng khi chia thời khóa biểu và phân công công việc, giải quyết ra sao?",
      "Làm thế nào xây dựng sự gắn kết, học hỏi giữa giáo viên cốt cán lâu năm và giáo viên trẻ mới vào nghề?",
      "Khi bị đồng nghiệp hiểu lầm hoặc có dư luận không hay trong trường, Hiệu trưởng khuyên ứng xử thế nào?",
      "Cách điều hành buổi sinh hoạt chuyên môn theo nghiên cứu bài học dân chủ, không khí cởi mở?"
    ]
  }
];

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "doc_qd51",
    number: "51/2026/QĐ-UBND",
    issuingAuthority: "UBND tỉnh Bắc Ninh",
    date: "03/07/2026",
    title: "Quy định thu dịch vụ phục vụ, hỗ trợ hoạt động giáo dục trong cơ sở giáo dục công lập",
    summary: "Quy định nguyên tắc thu đúng, đủ, chi đúng mục đích, công khai dân chủ và trình tự 5 bước thỏa thuận dịch vụ giáo dục.",
    keyPoints: [
      "Trình tự 5 bước: (1) Lập dự toán thu chi; (2) Hoàn thiện hồ sơ; (3) Thỏa thuận cha mẹ học sinh (Mẫu 01, Mẫu 02); (4) Ban Giám hiệu phê duyệt (Mẫu 03); (5) Thống nhất và duyệt trước 25/9.",
      "Mức trần: Tiền ăn bán trú tối đa 30.000 - 35.000đ/ngày; phục vụ/quản trưa 150.000đ/tháng; nước uống 10.000đ/tháng; vệ sinh 15.000đ/tháng.",
      "Cơ chế chi: Trả trực tiếp cho người lao động trực tiếp phục vụ tối thiểu 80-85%."
    ]
  },
  {
    id: "doc_tt27",
    number: "27/2020/TT-BGDĐT",
    issuingAuthority: "Bộ Giáo dục và Đào tạo",
    date: "04/09/2020",
    title: "Quy định đánh giá học sinh tiểu học",
    summary: "Đánh giá sự tiến bộ và vì sự tiến bộ của học sinh; coi trọng động viên, khuyến khích; không so sánh học sinh này với học sinh khác.",
    keyPoints: [
      "Đánh giá thường xuyên bằng nhận xét chân thành, cụ thể, không dùng điểm số.",
      "Đánh giá định kỳ bằng điểm số kết hợp nhận xét cuối học kỳ I và cuối năm học.",
      "Đánh giá sự hình thành phẩm chất (Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm) và năng lực cốt lõi."
    ]
  },
  {
    id: "doc_tt15",
    number: "15/2026/TT-BGDĐT",
    issuingAuthority: "Bộ Giáo dục và Đào tạo",
    date: "24/03/2026",
    title: "Ban hành Điều lệ Trường Tiểu học",
    summary: "Quy định cơ cấu tổ chức, nhiệm vụ và quyền hạn của Hiệu trưởng, giáo viên, chuẩn mực đạo đức sư phạm và mối quan hệ Nhà trường - Gia đình - Xã hội.",
    keyPoints: [
      "Xây dựng môi trường giáo dục an toàn, thân thiện, không bạo lực học đường.",
      "Quyền tự chủ chuyên môn của giáo viên trong đổi mới phương pháp giảng dạy.",
      "Chuẩn mực ứng xử văn hóa học đường giữa thầy và trò, giữa đồng nghiệp trong nhà trường."
    ]
  },
  {
    id: "doc_qd2422",
    number: "2422/QĐ-BGDĐT",
    issuingAuthority: "Bộ Giáo dục và Đào tạo",
    date: "18/08/2026",
    title: "Khung nội dung giáo dục Trí tuệ nhân tạo (AI) cho học sinh phổ thông",
    summary: "Quy định tích hợp giáo dục AI vào chương trình giáo dục phổ thông theo 4 mạch kiến thức cốt lõi.",
    keyPoints: [
      "4 mạch kiến thức: (1) Tư duy AI lấy con người làm trung tâm; (2) Đạo đức & An toàn AI; (3) Kỹ thuật & Ứng dụng AI; (4) Thiết kế hệ thống AI đơn giản.",
      "Cấp Tiểu học: Tập trung vào trải nghiệm AI trực quan qua tranh ảnh, kể chuyện, nhận biết AI trong cuộc sống, không gây áp lực quá tải."
    ]
  },
  {
    id: "doc_tt18",
    number: "18/2026/TT-BGDĐT",
    issuingAuthority: "Bộ Giáo dục và Đào tạo",
    date: "27/03/2026",
    title: "Khung năng lực số cho nhà giáo và cán bộ quản lý giáo dục",
    summary: "Quy định 6 miền năng lực số của giáo viên, chuẩn hóa kỹ năng ứng dụng công nghệ và AI an toàn trong sư phạm.",
    keyPoints: [
      "6 miền năng lực số: Môi trường số, Học liệu số, Dạy học số, Kiểm tra đánh giá số, Trao quyền cho người học, Phát triển nghề nghiệp liên tục.",
      "Miền AI: Nguyên tắc Con người giữ vai trò trung tâm (HITL - Human-In-The-Loop) và bảo mật dữ liệu học sinh."
    ]
  },
  {
    id: "doc_ct12",
    number: "12/CT-UBND",
    issuingAuthority: "UBND tỉnh Bắc Ninh",
    date: "15/08/2026",
    title: "Chỉ thị về nhiệm vụ trọng tâm năm học 2026-2027",
    summary: "Chủ đề: \"Tư duy - Chuyển biến mạnh mẽ - Kết quả thực chất\"; kiên quyết khống chế bệnh thành tích trong thi đua giáo dục.",
    keyPoints: [
      "Tuyệt đối không giao chỉ tiêu điểm số, thành tích làm áp lực lên giáo viên và phụ huynh.",
      "Tăng cường chuyển đổi số, xây dựng mô hình trường học số, trường học hạnh phúc."
    ]
  },
  {
    id: "doc_nd30",
    number: "30/2020/NĐ-CP",
    issuingAuthority: "Chính phủ",
    date: "05/03/2020",
    title: "Về công tác văn thư và thể thức văn bản hành chính",
    summary: "Quy định chi tiết về thể thức, kỹ thuật trình bày văn bản hành chính nhà nước (Quốc hiệu, Tiêu ngữ, Tên cơ quan, Số ký hiệu, Trích yếu, Chữ ký, Nơi nhận).",
    keyPoints: [
      "Font chữ bắt buộc: Times New Roman; cỡ chữ 13-14pt; khoảng cách dòng 1.5.",
      "Bố cục văn bản chuẩn chỉ theo quy định nhà nước."
    ]
  }
];

export const ADMINISTRATIVE_TEMPLATES: AdministrativeTemplate[] = [
  {
    id: "tpl_cong_van",
    name: "Công văn đôn đốc thực hiện nhiệm vụ chuyên môn",
    type: "cong_van",
    standard: "Nghị định 30/2020/NĐ-CP",
    description: "Mẫu công văn chỉ đạo của Hiệu trưởng gửi Tổ chuyên môn và Giáo viên trong trường.",
    sampleContent: `UBND HUYỆN LẠNG GIANG
TRƯỜNG TIỂU HỌC TÂN DĨNH
Số: .../TH-TD
V/v đôn đốc thực hiện nhiệm vụ chuyên môn tháng ...

CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
Tân Dĩnh, ngày ... tháng ... năm 2026

Kính gửi: Các Tổ chuyên môn, Giáo viên chủ nhiệm Trường Tiểu học Tân Dĩnh.

Thực hiện Chỉ thị số 12/CT-UBND ngày 15/8/2026 của UBND tỉnh Bắc Ninh về nhiệm vụ trọng tâm năm học 2026-2027 và Kế hoạch giáo dục nhà trường; Hiệu trưởng Trường Tiểu học Tân Dĩnh yêu cầu các Tổ chuyên môn và Giáo viên triển khai thực hiện nghiêm túc các nội dung sau:

1. Rà soát tiến độ kế hoạch bài dạy, tích hợp hiệu quả giáo dục STEM/STEAM và Trí tuệ nhân tạo (AI) theo Quyết định số 2422/QĐ-BGDĐT.
2. Hoàn thành ghi nhận xét thường xuyên cho học sinh trên hệ thống quản lý trước 17h00 ngày 25 hàng tháng theo đúng Thông tư số 27/2020/TT-BGDĐT.
3. Duy trì nghiêm túc Khung giờ giao tiếp với phụ huynh học sinh (07h00 - 19h00), thực hiện nguyên tắc "Khen ngợi công khai, góp ý riêng tư".
4. Ban Giám hiệu sẽ tiến hành kiểm tra chuyên đề và hỗ trợ sư phạm định kỳ theo kế hoạch.

Nơi nhận:
- Như trên;
- BGH (để b/c);
- Lưu: VT, CM.

HIỆU TRƯỜNG
(Ký, đóng dấu, ghi rõ họ tên)

Hoàng Thị Ngọc Bích`
  },
  {
    id: "tpl_thong_bao",
    name: "Thông báo kết luận cuộc họp giao ban chuyên môn",
    type: "thong_bao",
    standard: "Nghị định 30/2020/NĐ-CP",
    description: "Mẫu thông báo kết luận chỉ đạo của Hiệu trưởng tại phiên họp giao ban toàn trường.",
    sampleContent: `TRƯỜNG TIỂU HỌC TÂN DĨNH
Số: .../TB-TH-TD

CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
Tân Dĩnh, ngày ... tháng ... năm 2026

THÔNG BÁO
Kết luận của Hiệu trưởng tại cuộc họp giao ban chuyên môn

Ngày ... tháng ... năm 2026, tại Phòng Hội đồng sư phạm Trường Tiểu học Tân Dĩnh, đồng chí Hoàng Thị Ngọc Bích - Hiệu trưởng đã chủ trì cuộc họp giao ban chuyên môn toàn trường.

Sau khi lắng nghe báo cáo của các Tổ trưởng chuyên môn và ý kiến phát biểu của các đồng chí giáo viên, Hiệu trưởng kết luận như sau:

I. ĐÁNH GIÁ CHUNG:
- Toàn thể cán bộ, giáo viên đã thực hiện nghiêm túc quy chế chuyên môn, giữ vững nề nếp dạy học và bán trú.
- Đã bước đầu triển khai hiệu quả bài học STEM và ứng dụng công nghệ số vào giờ dạy.

II. CHỈ ĐẠO TRỌNG TÂM THỜI GIAN TỚI:
1. Về chuyên môn: Thực hiện đổi mới sinh hoạt chuyên môn theo nghiên cứu bài học, tạo bầu không khí cởi mở, lắng nghe và chia sẻ giữa các thế hệ giáo viên.
2. Về đánh giá học sinh: Đánh giá thực chất vì sự tiến bộ của học sinh, kiên quyết chống bệnh thành tích theo đúng tinh thần Chỉ thị 12 của UBND tỉnh.
3. Về thu chi dịch vụ: Thực hiện nghiêm túc quy trình 5 bước theo Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh, đảm bảo công khai, minh bạch 100%.

Nơi nhận:
- Toàn thể CB, GV, NV;
- Lưu: VT, CM.

HIỆU TRƯỜNG
(Ký, đóng dấu)

Hoàng Thị Ngọc Bích`
  },
  {
    id: "tpl_bien_ban_thu_chi",
    name: "Biên bản họp phụ huynh thống nhất khoản thu dịch vụ (Mẫu 02 - QĐ 51)",
    type: "bien_ban",
    standard: "Quyết định 51/2026/QĐ-UBND & NĐ 30",
    description: "Mẫu biên bản họp cha mẹ học sinh thỏa thuận các khoản thu phục vụ, hỗ trợ hoạt động giáo dục.",
    sampleContent: `TRƯỜNG TIỂU HỌC TÂN DĨNH
LỚP: ...

CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
Tân Dĩnh, ngày ... tháng ... năm 2026

BIÊN BẢN HỌP CHA MẸ HỌC SINH
Thống nhất các khoản thu dịch vụ phục vụ, hỗ trợ hoạt động giáo dục
Năm học 2026 - 2027

Hôm nay, vào hồi ... giờ ... ngày ... tháng ... năm 2026, tại phòng học Lớp ..., Trường Tiểu học Tân Dĩnh tiến hành cuộc họp cha mẹ học sinh.
Chủ tọa: Đồng chí ... - Giáo viên chủ nhiệm.
Thư ký: Ông/Bà ... - Đại diện cha mẹ học sinh.
Thành phần tham dự: ... / ... phụ huynh học sinh của lớp.

NỘI DUNG CUỘC HỌP:
1. Giáo viên chủ nhiệm phổ biến Quyết định số 51/2026/QĐ-UBND ngày 03/7/2026 của UBND tỉnh Bắc Ninh và Dự toán các khoản thu dịch vụ của nhà trường.
2. Thảo luận và lấy ý kiến biểu quyết từng khoản thu (Tiền ăn bán trú, tiền phục vụ bán trú/quản trưa, tiền nước uống, tiền vệ sinh trường học).
3. Kết quả biểu quyết:
- Tiền ăn bán trú: ... phụ huynh đồng ý (Đạt ...%).
- Tiền phục vụ/quản trưa: ... phụ huynh đồng ý (Đạt ...%).
- Tiền nước uống & vệ sinh: ... phụ huynh đồng ý (Đạt ...%).

Cuộc họp kết thúc vào hồi ... giờ cùng ngày. Biên bản được lập thành 02 bản có giá trị như nhau.

ĐẠI DIỆN CMHS                THƯ KÝ                CHỦ TỌA (GVCN)
(Ký, ghi rõ họ tên)         (Ký, ghi rõ họ tên)      (Ký, ghi rõ họ tên)`
  }
];

export const EDUCATIONAL_KNOWLEDGE_BASE = {
  stemRubric: "Mô hình bài học STEM 5 bước: (1) Xác định vấn đề; (2) Nghiên cứu kiến thức nền; (3) Đề xuất giải pháp và thiết kế; (4) Chế tạo mẫu và thử nghiệm; (5) Chia sẻ, thảo luận và điều chỉnh.",
  aiFramework: "Theo Quyết định 2422/QĐ-BGDĐT: Giáo dục AI tiểu học chú trọng trải nghiệm trực quan, nhận diện AI trong đời sống, rèn luyện tư duy phản biện và đạo đức số an toàn.",
  parentingRule: "Quy tắc 3T trong giao tiếp phụ huynh: Thấu cảm - Tôn trọng - Trung thực. Luôn lắng nghe trước khi giải thích, giữ bình tĩnh và ghi nhận thiện chí của cha mẹ học sinh."
};
