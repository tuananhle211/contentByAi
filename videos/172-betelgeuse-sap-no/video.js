// Hạt Bụi Xanh · tập 11 — Sao Betelgeuse Sắp Nổ? Điều Gì Sẽ Xảy Ra Với Trái Đất (bảng nguồn: kich-ban.md, 26/11/2026)
// Hook theo skill hook-20-giay: khung 0 = ảnh thật ngôi sao + câu hỏi chữ to; 20 giây đầu không tên/năm/địa danh; móc thứ hai ở giây 20–35.
// Chế độ song song (skill lam-video §5): file này giữ LỜI + thứ tự cảnh; hình ở hinh-1.js (s01–s09b), hinh-2.js (s10–s20), hinh-3.js (s21–s31).
// Fact check (nguồn chính):
// - Betelgeuse: sao siêu khổng lồ đỏ, vai chòm Lạp Hộ (Orion). Joyce et al. 2020 (ApJ): bán kính ~764 R☉ (~3,5 AU → quá quỹ đạo Sao Hoả
//   và vành đai tiểu hành tinh, chưa tới Sao Mộc 5,2 AU), khối lượng hiện ~16,5–19 M☉, khoảng cách ~548 năm ánh sáng (các ước tính khác ~650–720);
//   đang đốt heli ở lõi → còn ~100.000 năm trước khi nổ. Quả bóng bàn 4 cm × 764 ≈ 30 m.
// - Đợt mờ lớn (Great Dimming) cuối 2019 – tháng 2/2020: độ sáng biểu kiến xuống ~1,6 (còn ~⅓ bình thường).
//   Montargès et al. 2021 (Nature, VLT/SPHERE): nửa nam tối gấp 10 lần; sao phụt ra một bong bóng khí, khí nguội thành màn bụi che (ESO eso2109).
//   Dupree et al. 2022 (Hubble): khối khí bề mặt bị phụt ra nặng gấp nhiều lần Mặt Trăng.
// - Saio et al. 2023: giả thuyết sao đã ở giai đoạn đốt các-bon, có thể nổ trong vài chục–vài trăm năm (nhiều nhà khoa học phản đối).
// - Sao nổ khi lõi sắt sụp (< 1 giây). Neutrino tới trước ánh sáng vài giờ (SN 1987A: Kamiokande, IMB, Baksan bắt được khoảng 25 hạt
//   từ 168.000 năm ánh sáng). Siêu tân tinh Betelgeuse: sáng cỡ Mặt Trăng bán nguyệt vài tháng, thấy cả ban ngày, mờ dần trong khoảng một năm.
//   Nguy hiểm cho tầng ô-dôn chỉ khi trong vài chục năm ánh sáng (~50) → Betelgeuse an toàn.
// - 1054: sử Trung Hoa ghi "sao khách" thấy được ban ngày 23 ngày → tinh vân Con Cua (NASA/ESA Hubble), ~6.500 năm ánh sáng, có sao xung ở tâm.
// - Ngôi sao đồng hành: chu kỳ sáng thứ cấp ~2.100 ngày (~6 năm) gợi ý có bạn đồng hành (Goldberg et al. 2024; MacLeod et al. 2024).
//   Howell et al. 2025 (ApJL, Gemini North 8,1 m, Hawaii): ảnh "có thể" chụp được (độ tin cậy còn thấp), ~1,5 M☉, quỹ đạo ~6 năm,
//   tên đề xuất Siwarha ("chiếc vòng tay của nàng"); dự đoán bị Betelgeuse nuốt trong khoảng 10.000 năm; lần tách xa nhất kế tiếp: tháng 11/2027.
// - Sắt trong máu người được tạo ra chủ yếu trong các vụ nổ sao (siêu tân tinh).
import { ghep } from '/engine/song-song.js';
import { P } from '/channel/hat-bui-xanh.js';
import * as thumbs from '/videos/172-betelgeuse-sap-no/thumbs.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Sao Betelgeuse Sắp Nổ? Điều Gì Sẽ Xảy Ra Với Trái Đất',
    description: 'Có một ngôi sao bạn nhìn thấy bằng mắt thường tối nay, to đến mức nếu đặt vào chỗ Mặt Trời, nó sẽ nuốt cả Sao Hỏa. Một mùa đông, nó bỗng mờ đi gần hai phần ba. Sao Betelgeuse sắp nổ thật không?\n\nVì sao Betelgeuse mờ đi, bao giờ nó nổ, khi nổ nó sẽ sáng đến mức nào trên bầu trời Việt Nam, Trái Đất có nguy hiểm không, và ngôi sao nhỏ giấu mặt vừa được tìm thấy quanh nó. Mọi con số đều có nguồn bên dưới.',
    footer: '📚 Nguồn tham khảo\n• Joyce et al. (2020), The Astrophysical Journal – kích thước, khoảng cách, tuổi của Betelgeuse\n• Montargès et al. (2021), Nature; ESO – đợt mờ lớn 2019–2020\n• Dupree et al. (2022) / NASA Hubble – khối khí bề mặt bị phụt ra\n• Saio et al. (2023) – giả thuyết giai đoạn đốt các-bon\n• Howell et al. (2025), ApJ Letters / NASA – ngôi sao đồng hành (Gemini North)\n• Goldberg et al. (2024); MacLeod et al. (2024) – chu kỳ 6 năm\n• NASA, ESA, ESO, NOIRLab\n\n🌍 Hạt Bụi Xanh — khoa học về những thứ khổng lồ, cổ xưa và đáng sợ trên hạt bụi xanh của chúng ta. Video mới mỗi ngày.',
    links: [['▶ Tập trước: Khi Mặt Trời Chết, Trái Đất Sẽ Ra Sao?', '154-khi-mat-troi-chet'], ['▶ Kính James Webb Vừa Thấy Thứ Không Thể Tồn Tại', '139-kinh-james-webb-thu-khong-the-ton-tai']],
    tags: ['sao betelgeuse', 'betelgeuse sắp nổ', 'betelgeuse', 'siêu tân tinh', 'chòm sao lạp hộ', 'sao siêu khổng lồ đỏ', 'vũ trụ', 'thiên văn học', 'khoa học', 'hạt bụi xanh'],
    hashtags: ['betelgeuse', 'vutru', 'khoahoc', 'hatbuixanh'],
    categoryId: '28', lang: 'vi',
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.35, tail: 0.8, pause: 0.35, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
  },
  thumbnail: thumbs.a,
  scenes: [
    // ================= HOOK (20 giây đầu: không tên, không năm, không địa danh) =================
    canh('s01', {
      chapter: 'Mở đầu: ngôi sao đang hấp hối', lead: 0.15,
      say: '{a}Các vì sao trên trời đêm trông như đứng yên mãi mãi. {b}Nhưng có một ngôi sao, tối nay bạn nhìn thấy được bằng mắt thường, đang ở chặng cuối cuộc đời. {c}Nó to đến mức, nếu đặt vào chỗ Mặt Trời, nó sẽ nuốt cả Sao Hỏa. {d}Và có một mùa đông, nó bỗng mờ đi gần hai phần ba.',
    }),
    canh('s02', {
      say: '{a}Các nhà thiên văn khắp thế giới đã tự hỏi: nó sắp nổ tung rồi sao? {b}Nếu nổ, nó sẽ sáng gần bằng Mặt Trăng, nhìn thấy cả ban ngày. {c}Và mới năm ngoái, người ta có thể đã chụp được bí mật của nó: một ngôi sao nhỏ, lặng lẽ quay quanh nó suốt bao lâu nay.',
    }),
    canh('s03', {
      say: '{a}Ngôi sao ấy tên là Betelgeuse, ở vai chòm sao Lạp Hộ. {b}Những đêm cuối tháng mười một, khoảng chín giờ tối, nhìn về phía đông, bạn sẽ thấy ba ngôi sao xếp thẳng hàng. {c}Ngay gần đó là một ngôi sao màu cam đỏ, sáng hơn hẳn những sao xung quanh. {d}Đó chính là nó.',
    }),

    // ================= CHƯƠNG 1 =================
    canh('s04', {
      chapter: 'Betelgeuse lớn đến mức nào?', transition: 'fade',
      say: '{a}Betelgeuse là một sao siêu khổng lồ đỏ. {b}Theo một nghiên cứu năm hai nghìn không trăm hai mươi, bán kính của nó gấp khoảng bảy trăm sáu mươi lần Mặt Trời. {c}Nếu Mặt Trời là một quả bóng bàn, thì Betelgeuse là một quả cầu cao ba mươi mét, cao bằng một tòa nhà mười tầng.',
    }),
    canh('s04b', {
      say: '{a}Và đây là chính Betelgeuse. {b}Năm hai nghìn không trăm mười bảy, mạng kính thiên văn ALMA ở Chile chụp được bức ảnh này. {c}Nó là một trong rất ít ngôi sao mà loài người nhìn thấy được hình dạng, chứ không chỉ là một chấm sáng. {d}Và bề mặt của nó không tròn trịa: có những vùng nóng hơn, phình ra, như đang sôi.',
    }),
    canh('s05', {
      say: '{a}Đặt nó vào giữa Hệ Mặt Trời, lớp ngoài của nó sẽ vượt qua quỹ đạo Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa, {b}và cả vành đai tiểu hành tinh. {c}Chỉ có Sao Mộc là còn ở ngoài.',
    }),
    canh('s06', {
      say: '{a}Nó nặng gấp khoảng mười lăm đến hai mươi lần Mặt Trời. {b}Nghe thì có vẻ là một ngôi sao mạnh mẽ. Nhưng chính vì nặng, nó đốt nhiên liệu nhanh khủng khiếp. {c}Mặt Trời đã sống bốn tỷ sáu trăm triệu năm và còn sống thêm vài tỷ năm nữa. {d}Còn Betelgeuse, cả cuộc đời nó chỉ dài khoảng mười triệu năm. Và nó đã đi gần hết.',
    }),
    canh('s07', {
      say: '{a}Nó cách chúng ta khoảng năm trăm năm mươi đến bảy trăm năm ánh sáng. {b}Nghĩa là, ánh sáng bạn nhìn thấy tối nay đã rời khỏi nó từ khoảng thời nhà Trần, nhà Lê. {c}Bạn đang nhìn ngôi sao ấy như nó đã từng là, từ nhiều thế kỷ trước.',
    }),

    // ================= CHƯƠNG 2 =================
    canh('s08', {
      chapter: 'Vì sao nó bỗng mờ đi?', transition: 'fade',
      say: '{a}Cuối năm hai nghìn không trăm mười chín. Những người ngắm sao bắt đầu nhận ra có gì đó không ổn. {b}Betelgeuse, một trong mười ngôi sao sáng nhất bầu trời, đang mờ dần. {c}Đến tháng hai năm hai nghìn không trăm hai mươi, nó chỉ còn sáng khoảng một phần ba so với bình thường. {d}Hình dáng chòm Lạp Hộ trông như bị lệch đi.',
    }),
    canh('s09', {
      say: '{a}Trên mạng, người ta bàn tán khắp nơi: Betelgeuse sắp nổ! {b}Vì trước khi chết, một ngôi sao khổng lồ có thể co giãn và đổi độ sáng rất lạ. {c}Các kính thiên văn lớn nhất thế giới đồng loạt quay về phía nó.',
    }),
    canh('s09b', {
      say: '{a}Nhưng đến khoảng tháng tư, Betelgeuse sáng trở lại như cũ. {b}Nó không nổ. {c}Vậy điều gì đã xảy ra?',
    }),
    canh('s10', {
      say: '{a}Kính VLT của châu Âu ở Chile đã chụp được chính bề mặt của ngôi sao, trước và trong lúc nó mờ đi. {b}Nhìn kỹ bốn bức ảnh này. {c}Nửa dưới của ngôi sao tối hẳn đi, tối gấp khoảng mười lần bình thường.',
    }),
    canh('s11', {
      say: '{a}Lời giải được công bố năm hai nghìn không trăm hai mươi mốt trên tạp chí Nature. {b}Trước đó ít lâu, Betelgeuse đã phụt ra một bong bóng khí khổng lồ. {c}Rồi một vùng bề mặt nguội đi, làm khí ấy nguội theo và đặc lại thành bụi. {d}Một tấm màn bụi đã che mất một nửa ngôi sao, khi nhìn từ Trái Đất.',
    }),
    canh('s12', {
      say: '{a}Kính Hubble còn thấy khối khí bị phụt ra ấy nặng gấp nhiều lần Mặt Trăng. {b}Vậy là lần này, Betelgeuse không nổ. Nó chỉ đang ho. {c}Nhưng một ngôi sao ho ra cả những khối khí lớn như thế, liệu còn bao lâu nữa?',
    }),

    // ================= CHƯƠNG 3 =================
    canh('s13', {
      chapter: 'Bao giờ thì nó nổ?', transition: 'fade',
      say: '{a}Bên trong Betelgeuse giống như một củ hành. {b}Ngoài cùng là hydro. Vào trong là heli. Rồi các-bon, ô-xy, si-lic. {c}Mỗi lớp là nhiên liệu cho lớp kế tiếp, và mỗi lớp cháy nhanh hơn lớp trước. {d}Đến khi lõi chỉ còn sắt, ngọn lửa tắt.',
    }),
    canh('s14', {
      say: '{a}Sắt không thể cháy để sinh ra năng lượng. {b}Không còn gì chống đỡ, lõi sắt to cỡ Trái Đất sụp xuống chỉ trong chưa đầy một giây. {c}Nó bị ép thành một quả cầu rộng chừng hai mươi ki-lô-mét. Rồi toàn bộ ngôi sao bật ngược ra ngoài, trong một vụ nổ: siêu tân tinh.',
    }),
    canh('s14b', {
      say: '{a}Vụ nổ ấy mạnh đến mức nào? {b}Chỉ trong vài giây, nó giải phóng năng lượng nhiều hơn tổng năng lượng Mặt Trời phát ra trong suốt mười tỷ năm cuộc đời. {c}Trong vài tuần, một ngôi sao đơn lẻ có thể sáng ngang cả một thiên hà.',
    }),
    canh('s15', {
      say: '{a}Vậy Betelgeuse đang ở lớp nào? {b}Nghiên cứu năm hai nghìn không trăm hai mươi cho rằng nó vẫn đang đốt heli ở lõi, nghĩa là còn khoảng một trăm nghìn năm nữa mới nổ. {c}Một nghiên cứu năm hai nghìn không trăm hai mươi ba thì cho rằng nó đã đốt tới các-bon, và có thể nổ chỉ trong vài chục đến vài trăm năm. {d}Đó là giả thuyết, và nhiều nhà khoa học không đồng ý.',
    }),
    canh('s16', {
      say: '{a}Và có một điều kỳ lạ. {b}Vì ánh sáng cần hàng trăm năm để tới đây, có thể Betelgeuse đã nổ rồi, từ thời nhà Lê chẳng hạn. {c}Ánh sáng của vụ nổ ấy có thể vẫn đang trên đường bay tới Trái Đất. {d}Không ai biết được, cho đến khi nó tới.',
    }),

    // ================= CHƯƠNG 4 =================
    canh('s17', {
      chapter: 'Nếu Betelgeuse nổ, Trái Đất ra sao?', transition: 'fade',
      say: '{a}Người đầu tiên biết tin sẽ không nhìn thấy gì cả. {b}Vài giờ trước khi ánh sáng tới, một cơn mưa hạt cực nhỏ tên là neutrino sẽ xuyên qua Trái Đất, xuyên qua cả cơ thể bạn. {c}Năm một nghìn chín trăm tám mươi bảy, các máy dò chỉ bắt được khoảng hai mươi lăm hạt từ một vụ nổ cách xa một trăm sáu mươi tám nghìn năm ánh sáng. {d}Betelgeuse ở gần hơn rất nhiều. Các máy dò sẽ báo động trước cả khi bầu trời đổi màu.',
    }),
    canh('s18', {
      say: '{a}Rồi ngôi sao đỏ trên vai chòm Lạp Hộ bùng sáng. {b}Chỉ trong vài ngày, nó sáng gần bằng Mặt Trăng lúc bán nguyệt. {c}Bạn sẽ thấy nó giữa ban ngày, như một chấm sáng xanh trắng trên trời xanh. {d}Ban đêm, nó đủ sáng để đổ bóng cây xuống mặt đất.',
    }),
    canh('s19', {
      say: '{a}Nó sẽ sáng như thế trong khoảng ba tháng, rồi mờ dần trong khoảng một năm. {b}Và rồi chòm Lạp Hộ sẽ mất đi một bờ vai. {c}Bầu trời mà loài người đã ngắm hàng chục nghìn năm sẽ đổi khác, mãi mãi.',
    }),
    canh('s20', {
      say: '{a}Tổ tiên chúng ta từng thấy cảnh tương tự. {b}Năm một nghìn không trăm năm mươi tư, các nhà thiên văn Trung Hoa ghi lại một "sao khách" xuất hiện, sáng đến mức nhìn thấy giữa ban ngày suốt hai mươi ba ngày. {c}Ngày nay, ở đúng chỗ ấy là tinh vân Con Cua, phần còn lại của vụ nổ, vẫn đang nở ra.',
    }),
    canh('s21', {
      say: '{a}Vậy Trái Đất có gặp nguy hiểm không? {b}Một siêu tân tinh chỉ đe dọa tầng ô-dôn của chúng ta nếu nó nổ trong vòng vài chục năm ánh sáng. {c}Betelgeuse ở xa hơn thế hơn mười lần. {d}Với Trái Đất, đó sẽ chỉ là một màn trình diễn. Không có gì để sợ.',
    }),
    canh('s21b', {
      say: '{a}Còn tia gamma thì sao? {b}Một số vụ nổ sao phóng ra hai luồng tia gamma cực mạnh từ hai cực của ngôi sao. {c}Nhưng kiểu nổ ấy cần một ngôi sao đã mất lớp vỏ và quay cực nhanh. Betelgeuse không phải loại sao đó.',
    }),
    canh('s22', {
      say: '{a}Sau vụ nổ, thứ còn lại ở giữa có lẽ là một sao neutron, nặng hơn Mặt Trời nhưng chỉ rộng bằng một thành phố. {b}Còn lớp vỏ bị thổi tung sẽ thành một tinh vân mới, giống tinh vân Con Cua, để những người ở xa hàng nghìn năm sau chiêm ngưỡng.',
    }),

    // ================= CHƯƠNG 5 =================
    canh('s23', {
      chapter: 'Ngôi sao giấu mặt bên cạnh Betelgeuse', transition: 'fade',
      say: '{a}Ngoài những lần mờ đi bất thường, Betelgeuse còn có một nhịp sáng tối rất đều: cứ khoảng sáu năm một lần. {b}Nhịp ấy kéo dài hàng chục năm, và không ai giải thích được. {c}Năm hai nghìn không trăm hai mươi tư, hai nhóm nghiên cứu cùng đưa ra một ý: có một ngôi sao nhỏ quay quanh Betelgeuse, mỗi vòng mất khoảng sáu năm.',
    }),
    canh('s24', {
      say: '{a}Năm hai nghìn không trăm hai mươi lăm, một nhóm của NASA dùng kính Gemini North rộng tám mét ở Hawaii để tìm nó. {b}Họ chụp hàng nghìn tấm ảnh thật nhanh, để xoá đi sự nhoè của bầu khí quyển. Và họ có thể đã thấy một chấm sáng mờ, đúng ở vị trí dự đoán. {c}Độ tin cậy còn thấp. Nhưng nếu đúng, đó là lần đầu tiên loài người nhìn thấy người bạn đồng hành của Betelgeuse.',
    }),
    canh('s25', {
      say: '{a}Ngôi sao nhỏ ấy nặng khoảng một phẩy năm lần Mặt Trời. {b}Nhóm nghiên cứu đặt cho nó cái tên Siwarha, nghĩa là "chiếc vòng tay của nàng". {c}Nó quay khá gần, ngay trong vùng khí loãng bao quanh Betelgeuse.',
    }),
    canh('s26', {
      say: '{a}Và số phận của nó đã được định sẵn. {b}Lớp khí của Betelgeuse đang kéo chậm nó lại. Các nhà khoa học dự đoán, trong khoảng mười nghìn năm nữa, ngôi sao nhỏ sẽ bị kéo vào và bị Betelgeuse nuốt mất. {c}Lần tới nó ở xa Betelgeuse nhất, để kính thiên văn chụp lại cho rõ, là tháng mười một năm hai nghìn không trăm hai mươi bảy.',
    }),

    // ================= KẾT =================
    canh('s27', {
      chapter: 'Kết: sắt trong máu bạn', transition: 'fade',
      say: '{a}Hãy nhìn lại. {b}Một ngôi sao to hơn cả quỹ đạo Sao Hỏa. {c}Một mùa đông nó mờ đi vì tự che mình bằng bụi. {d}Bên trong là một củ hành đang cháy dần vào tới lõi. {e}Và bên cạnh nó, một ngôi sao nhỏ đang chờ bị nuốt.',
    }),
    canh('s28', {
      say: '{a}Nhưng có một điều đáng nghĩ hơn. {b}Sắt trong máu bạn, can-xi trong xương bạn, đều được tạo ra trong lòng các ngôi sao và trong những vụ nổ sao, nhiều vụ giống hệt thứ đang chờ Betelgeuse, từ trước khi Mặt Trời ra đời. {c}Khi Betelgeuse nổ, nó đang gieo vật liệu cho những hạt bụi xanh của tương lai.',
    }),
    canh('s29', {
      say: '{a}Tối nay, nếu trời quang, hãy ra ngoài và nhìn về phía đông. {b}Tìm ba ngôi sao thẳng hàng, rồi tìm ngôi sao màu cam đỏ ngay gần đó. {c}Bạn đang nhìn một ngôi sao hấp hối, bằng thứ ánh sáng đã bay hàng trăm năm, chỉ để chạm vào mắt bạn. {d}Và một ngày nào đó, có thể là tối nay, có thể là một trăm nghìn năm nữa, nó sẽ sáng lên lần cuối.',
    }),
    canh('s30', {
      say: '{a}Còn bạn: {b}bạn muốn được tận mắt nhìn Betelgeuse nổ trong đời mình, {c}hay muốn nó yên lặng thêm một trăm nghìn năm nữa? {d}Viết lựa chọn của bạn ở phần bình luận.',
    }),
    canh('s31', {
      tail: 2.2,
      say: '{a}Betelgeuse to gấp bảy trăm sáu mươi lần Mặt Trời. {b}Nhưng có những ngôi sao còn to hơn nó. Và có những thứ to hơn tất cả các ngôi sao cộng lại. {c}Tập sau trên Hạt Bụi Xanh: từ một hạt cát, đến rìa vũ trụ. Đăng ký kênh để không bỏ lỡ.',
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
export default video;
