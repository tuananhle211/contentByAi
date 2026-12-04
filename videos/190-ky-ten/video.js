// Nhân Gian Chưa Kể — Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 187. Luật "KHÓ ĐOÁN, ĐỔI MÔ TÍP" (02/12/2026): đổi 7/7 điểm — người kể 17 tuổi, khu tập thể nhà máy dệt ở
// thị xã (2001), bí mật 11 năm của mẹ, tự lần qua gia phả + hộp thư, cú lật lạnh (bà đóng cổng; người "đã khuất" vẫn sống), kết ở một câu thoại.
// Hai lớp lạc hướng: (1) cô Nguyệt đã chết, về đòi tên → gia phả không có ngày giỗ: cô còn sống; (2) tôi ngờ "Na" là con riêng của mẹ →
// giấy báo tử họ Đỗ. Đúng MỘT khoảnh khắc "không thể": s30 cái nôi tự đưa lúc một giờ sáng (chỉ tôi thấy). Không vẽ Na, không máu, không xác.
// KHUNG DỌC 1080×1920 (doc()). Làm một agent; lời ở đây, hình ở hinh-1..3.js, bộ hình chung ở chung.js.
import * as thumbs from '/videos/190-ky-ten/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc',
    description: `Các cụ kiêng đặt tên con trùng tên người đã khuất trong họ. Mẹ tôi đặt cho em gái tôi đúng cái tên cả họ nội không ai dám nhắc. Từ hôm ấy, đêm nào em cũng khóc, đúng một giờ sáng, và chỉ nín khi có người gọi em bằng một cái tên khác.

Bà nội tin người khuất về đòi tên. Bà thắp hương, buộc chỉ đỏ, gọi em bằng tên xấu, em vẫn khóc. Phải đến khi tôi lật cuốn gia phả của họ và mở cái hộp bánh quy mẹ giấu trong tủ, tôi mới biết cái tên em chịu nghe là tên của ai.`,
    footer: `📖 Truyện hư cấu dựa trên tục kiêng đặt tên con trùng tên người trong họ và tục gọi trẻ bằng tên xấu. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Tiền Mua Đường', '187-tien-mua-duong'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['kỵ tên', 'kiêng đặt tên con trùng tên người đã mất', 'đặt tên con trùng tên ông bà', 'trẻ khóc đêm', 'trẻ sơ sinh khóc đêm không rõ nguyên nhân', 'gọi tên xấu cho trẻ', 'gia phả', 'điều kiêng kỵ dân gian', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'hoạt hình kinh dị', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'kyten', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU =====
    canh('s01', { lead: 0.15, say: '{a}Các cụ kiêng đặt tên con trùng tên người đã khuất trong họ. {b}Mẹ tôi đặt cho em gái tôi đúng cái tên cả họ nội không ai dám nhắc. {c}Từ hôm ấy, đêm nào em cũng khóc, đúng một giờ sáng. {d}Và em chỉ nín khi có người gọi em bằng một cái tên khác. Một cái tên không ai trong nhà tôi đặt.', sfx: [['tick', ['c', 0.2], 0.35]] }),
    canh('s02', { say: '{a}Bà nội tôi tin người khuất đã về đòi tên. Bà thắp hương, buộc chỉ đỏ, gọi em bằng tên xấu cho ma quỷ khỏi để ý. Em vẫn khóc. {b}Phải đến khi tôi lật cuốn gia phả của họ, tôi mới biết: người cả họ không dám nhắc, chưa từng có ngày giỗ.' }),

    // ===== CHƯƠNG 1 =====
    canh('s03', { chapter: 'Cái tên', say: '{a}Năm 2001, nhà tôi ở tầng ba một khu tập thể nhà máy dệt, trên thị xã. Bố tôi là thợ máy, mẹ là công nhân dệt. Tôi mười bảy tuổi, học lớp mười một. {b}Đầu tháng Ba, mẹ sinh em gái tôi. Mẹ đã ba mươi tám tuổi, em kém tôi mười bảy năm. {c}Bà nội ở quê lên trông cháu, định ở đến đầy tháng mới về.' }),
    canh('s04', { say: '{a}Hôm làm giấy khai sinh, mẹ đưa bố một mẩu giấy viết sẵn tên em: Đỗ Minh Nguyệt. {b}Bà nội đang bế em, nghe đến chữ Nguyệt thì đứng phắt dậy: {q}Tên ấy, nhà này không ai được gọi. {c}Mẹ không cãi. Mẹ chỉ nhìn bố. Bố cầm mẩu giấy, đi ra phường. Chiều về, trên giấy khai sinh ghi đúng chữ Nguyệt.' }),
    canh('s05', { say: '{a}Tối ấy tôi hỏi bố, Nguyệt là ai. Bố im một lúc rồi bảo: {q}Cô út, em bố. Mất lâu rồi. {b}Mười bảy năm, tôi chưa từng nghe nhà mình có cô út. Trên bàn thờ ở quê không có ảnh cô. Ngày giỗ trong họ, không ai nhắc đến cô. {c}Cả họ nội nhà tôi giữ cái tên ấy như giữ một cái gai.' }),
    canh('s06', { say: '{a}Đêm đầu tiên sau hôm làm giấy khai sinh, đúng một giờ sáng, em tôi khóc. {b}Không phải tiếng khóc đói hay khóc ướt. Em khóc thét, người cong lên, mặt đỏ tía, dỗ thế nào cũng không nín. {c}Tôi nằm trên cái giường xếp cạnh cửa, nhìn cái đồng hồ treo tường. Kim ngắn chỉ số một. Kim dài chỉ số mười hai.', sfx: [['tick', ['c', 3.5], 0.35]] }),
    canh('s07', { say: '{a}Đêm sau, lại đúng một giờ. Đêm sau nữa, cũng thế. {b}Mẹ bế em đi khám ở trạm y tế phường. Bác sĩ bảo em khoẻ, không sốt, không đau bụng. {c}Bà nội không tin bác sĩ. Bà nhìn ra cửa, bảo: {q}Nó về đòi tên đấy.' }),
    canh('s08', { say: '{a}Bà nội làm đủ cách người xưa vẫn làm. Bà thắp hương khấn ở cửa, buộc sợi chỉ đỏ vào cổ tay em, kẹp một con dao nhỏ dưới gối. {b}Bà còn gọi em bằng một cái tên xấu, cái Mít. Các cụ bảo gọi tên xấu thì ma quỷ chê, không bắt. {c}Một giờ sáng, bà ngồi cạnh nôi, gọi: Mít ơi, Mít ơi. Em vẫn khóc. Khóc đến gần hai giờ mới lả đi.' }),

    // ===== CHƯƠNG 2 =====
    canh('s09', { chapter: 'Na', say: '{a}Đêm thứ bảy, bà mệt quá, ngủ say. Mẹ nằm cạnh nôi, tay cầm dây đưa, mắt nhắm mắt mở. {b}Đúng một giờ, em khóc. Mẹ ngồi dậy, bế em vào lòng, nói khẽ, như nói trong mơ: {q}Na ơi, nín đi con. Mẹ đây. {c}Em tôi nín. Nín ngay lập tức, như có ai tắt tiếng.' }),
    canh('s10', { say: '{a}Mẹ giật mình mở mắt, nhìn em, rồi nhìn sang tôi. Tôi đang ngồi dậy trên giường. {b}Mẹ bảo: {q}Mẹ nói mê. Con nghe nhầm. {c}Tôi không nghe nhầm. Nhà tôi không có ai tên Na.' }),
    canh('s11', { say: '{a}Đêm sau, tôi thức canh. Một giờ, em khóc. Mẹ dỗ, bà gọi Mít. Em không nín. {b}Tôi cúi xuống nôi, gọi rất khẽ: Na. {c}Em tôi nín. Em mở mắt, nhìn lên trần nhà, như đang nhìn theo ai. {d}Từ hôm ấy, đêm nào cũng thế. Gọi Nguyệt, em khóc. Gọi Mít, em khóc. Chỉ khi gọi Na, em mới nín.' }),
    canh('s12', { say: '{a}Bà nội nói với mẹ, giọng rất lạnh: con bé không chịu cái tên ấy, đổi tên đi. Mẹ nói: không. Hai người không nói với nhau thêm câu nào suốt mấy ngày. {b}Nếu là bạn, bạn đứng về phía mẹ tôi, hay bà nội tôi? Hãy để lại câu trả lời. {c}Còn tôi, tôi chỉ muốn biết: Na là ai, và vì sao mẹ tôi lại xưng mẹ với cái tên ấy.' }),
    canh('s13', { say: '{a}Tôi bắt đầu nghĩ những điều một đứa mười bảy tuổi không nên nghĩ. Mẹ lấy bố năm mười chín tuổi. Trước đấy mẹ ở đâu, làm gì, tôi không biết. {b}Có khi nào mẹ đã từng có một đứa con tên Na, trước tôi? Có khi nào cái tên Nguyệt chỉ là cái cớ? {c}Tôi nhớ ra mẹ không đeo nhẫn cưới. Mẹ bảo năm tôi lên năm, mẹ đánh rơi ở chợ.' }),
    canh('s14', { say: '{a}Rồi tôi nhớ thêm một chuyện, mà mười một năm nay tôi cứ tưởng là mơ. Một đêm mùa đông năm tôi lên năm, bố đi ca đêm. {b}Có người đập cửa. Mẹ ra mở. Ngoài hành lang là một người đàn bà tóc ướt, bế một đứa bé gái mặc áo len đỏ. {c}Mẹ bảo tôi ngủ đi. Sáng ra mẹ về, tóc rối, mắt sưng. Tôi hỏi, mẹ bảo con mơ.', sfx: [['knock', ['b', 0.2], 0.4]] }),

    // ===== CHƯƠNG 3 =====
    canh('s15', { chapter: 'Không có ngày giỗ', say: '{a}Cuối tháng Ba, bà nội sai tôi về quê lấy gạo nếp với con gà, để làm lễ đầy tháng cho em. Quê nội tôi cách thị xã hai mươi bảy cây số, đi xe khách hơn một tiếng. {b}Bà đưa tôi chùm chìa khoá, dặn về thắp hương bàn thờ ông. {c}Tôi biết, nếu ở đâu đó trong họ còn ghi lại chuyện cô út, thì chỉ có thể là trên cái bàn thờ ấy.' }),
    canh('s16', { say: '{a}Nhà bà nội vắng, lạnh. Trên bàn thờ, cạnh ảnh ông, có cuốn gia phả bọc vải điều, ông tôi viết tay trước khi mất. {b}Tôi thắp hương, rồi mở ra. Mỗi người trong họ một dòng: tên, năm sinh. Ai đã mất thì ghi thêm ngày mất, ngày giỗ, nét chữ ông rất cẩn thận.' }),
    canh('s17', { say: '{a}Đến đời bố tôi, có bốn anh em. Bố, chú Hải, cô Hằng. {b}Và dòng cuối cùng: Đỗ Thị Nguyệt, sinh năm Ất Tỵ, 1965. {c}Cả dòng bị gạch một nét mực đỏ, đè rất mạnh, rách cả giấy. {d}Không có ngày mất. Không có ngày giỗ.', sfx: [['scratch', ['c', 0.2], 0.3]] }),
    canh('s18', { say: '{a}Trong họ tôi, người chết nào cũng có ngày giỗ, kể cả đứa trẻ mất khi mới ba ngày tuổi. {b}Cô Nguyệt không có. Người ta không gạch tên người chết bằng mực đỏ. {c}Người ta gạch tên người sống. {d}Cô út của tôi chưa bao giờ chết. Cô bị cả họ xoá đi.', sfx: [['heartbeat', ['d', 0.2], 0.35]] }),
    canh('s19', { say: '{a}Tôi ra quán nước đầu làng, hỏi bà cụ bán nước, giả như hỏi bâng quơ. Bà nhìn tôi rất lâu, chỉ nói một câu: {q}Con Nguyệt chửa hoang, ông mày đuổi đi từ năm tám bảy. Đừng hỏi nữa. {b}Một đứa con gái chưa chồng mà có mang, năm ấy, ở làng tôi, là cả họ phải cúi mặt. {c}Vậy người đã khuất mà bà tôi sợ về đòi tên, là ai? Tôi ôm bao gạo nếp lên xe khách, trong đầu chỉ có một cái tên: Na.' }),

    // ===== CHƯƠNG 4 =====
    canh('s20', { chapter: 'Cái hộp bánh quy', say: '{a}Mẹ có một cái hộp bánh quy bằng sắt, đựng kim chỉ, để trong ngăn tủ quần áo. Từ bé tôi đã bị dặn không được đụng vào. {b}Hôm ấy mẹ bế em đi tiêm phòng, bà ra chợ. Tôi mở tủ. {c}Dưới lớp cuộn chỉ, cái kéo, mấy cái khuy áo, là một xấp thư buộc dây chun.', sfx: [['click', ['b', 1.0], 0.3]] }),
    canh('s21', { say: '{a}Thư gửi cho mẹ, qua địa chỉ nhà máy. Dấu bưu điện Biên Hoà, Đồng Nai. Người gửi ký một chữ: Nguyệt. {b}Lá thư mới nhất gửi tháng Hai năm ấy, trước khi em tôi ra đời một tuần: {q}Em đừng đặt tên chị cho con. Cả họ không ai muốn gọi tên ấy đâu. Chị không muốn con em sinh ra đã bị ghét. {c}Mẹ tôi đọc thư ấy. Rồi mẹ vẫn đặt.' }),
    canh('s22', { say: '{a}Dưới xấp thư là một cái áo len đỏ trẻ con, cỡ đứa hai tuổi, đã bạc màu. Tôi nhận ra nó. Đứa bé trong giấc mơ năm tôi lên năm mặc đúng cái áo ấy. {b}Kẹp trong áo là hai tờ giấy. Một tờ giấy cầm đồ, ngày tám tháng Một năm 1990: một nhẫn vàng, một chỉ. Nhẫn cưới của mẹ. {c}Tờ thứ hai là giấy báo tử của bệnh viện thị xã. Họ tên: Đỗ Thị Na. Hai tuổi. Mất lúc một giờ năm phút sáng, ngày chín tháng Một năm 1990.' }),
    canh('s23', { say: '{a}Đỗ. Họ Đỗ. Na không phải con riêng của mẹ tôi. Na mang họ nhà tôi. {b}Na là con của cô Nguyệt. {c}Và Na mất lúc một giờ sáng. Đúng cái giờ em tôi khóc, mười một năm sau.', sfx: [['heartbeat', ['c', 0.4], 0.35]] }),

    // ===== CHƯƠNG 5 =====
    canh('s24', { chapter: 'Lễ đầy tháng', say: '{a}Tôi cất cái hộp về chỗ cũ, không nói với ai. Ba hôm sau là lễ đầy tháng của em. {b}Nhà tôi bày mâm cúng mụ trên cái bàn con: đĩa xôi gấc, con gà luộc, mười hai chén chè nhỏ. Bà nội thắp hương khấn, vì bà là người lớn nhất. {c}Đến đoạn phải đọc tên cháu để trình các bà mụ, bà khấn: cháu gái con anh Thành, chị Hoà. Bà bỏ qua cái tên.' }),
    canh('s25', { say: '{a}Mẹ đứng sau, nói rất khẽ: {q}Mẹ đọc tên nó đi. Một lần thôi. {b}Bà không quay lại: {q2}Nhà này không có đứa nào tên ấy. {c}Tôi không chịu được nữa. Tôi vào tủ, lấy cái hộp bánh quy, đặt tờ giấy báo tử lên mâm cúng, cạnh đĩa xôi.' }),
    canh('s26', { say: '{a}Bà nội cầm tờ giấy lên. Tay bà run. Bà biết cái tên Na. Bà chỉ không biết Na đã mất. {b}Mẹ tôi kể, chỉ vài câu. Chiều hôm ấy, cô Nguyệt bế Na đang sốt cao về làng, xin bà tiền đưa con đi viện. Bà đứng sau cổng, không mở. {c}Bà bảo: {q}Nhà này không có đứa con gái nào tên Nguyệt.' }),
    canh('s27', { say: '{a}Tối ấy cô bế con lên thị xã tìm bố tôi. Bố đi ca đêm. Mẹ mở cửa. Mẹ mang nhẫn cưới ra hiệu cầm đồ đầu chợ, gõ cửa người ta lúc mười giờ đêm, rồi đưa hai mẹ con vào viện. {b}Viện bắt tạm ứng thêm tiền. Cô Nguyệt chạy sang nhà máy tìm anh trai. Bảo vệ không cho vào. Bố tôi đang đứng máy ở trong, cách cổng có mấy trăm mét. {c}Cô đứng ở cổng nhà máy đến sáng.' }),
    canh('s28', { say: '{a}Còn mẹ tôi ngồi ở hành lang khoa nhi, bế Na. Gần một giờ sáng, Na mở mắt, gọi mẹ ơi. Mẹ tôi không phải mẹ nó, nhưng mẹ đáp: Na ơi, mẹ đây. {b}Một giờ năm phút, Na mất, trong tay mẹ tôi. Cô Nguyệt xin mẹ đừng nói với ai, cô bảo anh cô nghe lời bà. Mười một năm, mẹ giữ đúng lời. {c}Mẹ bảo: mười một năm, cả họ không ai gọi tên cô ấy. Mẹ muốn trong họ có một người, ngày nào cũng phải gọi.' }),
    canh('s29', { say: '{a}Bố tôi đứng ở cửa, nghe hết. Bố không nói gì. Bố đi ra hành lang, đứng ở đấy, nhìn về phía nhà máy, đến tận khuya. {b}Bà nội đặt tờ giấy xuống mâm, đi vào trong, nằm quay mặt vào tường. {c}Đêm ấy, bà vẫn không gọi cái tên ấy. Không gọi Nguyệt. Không gọi Na.' }),

    // ===== CHƯƠNG 6 =====
    canh('s30', { chapter: 'Một giờ sáng', say: '{a}Đêm ấy tôi không ngủ. Gần một giờ, tôi ngồi dậy, chờ em khóc. {b}Một giờ. Em không khóc. Trong ánh đèn hành lang hắt qua ô cửa, tôi thấy cái nôi đang đưa. Chậm, đều, kẽo kẹt, như có ai đứng cạnh đẩy khẽ. {c}Mẹ ngủ. Bà ngủ. Bố vẫn đứng ngoài hành lang. Không ai cầm dây nôi.', sfx: [['creak', ['b', 1.2], 0.4], ['creak', ['b', 3.4], 0.35], ['creak', ['c', 0.8], 0.35]] }),
    canh('s31', { say: '{a}Tôi không dám gọi Nguyệt. Tôi gọi rất khẽ: Na à? {b}Cái nôi đứng lại. {c}Em tôi vẫn ngủ say, hai tay nắm lại, đặt hai bên má, như trẻ con ngủ khi biết có người canh.', sfx: [['heartbeat', ['b', 0.1], 0.3]] }),
    canh('s32', { say: '{a}Sáng hôm sau bà nội về quê. Bố đưa bà về. Tôi đi theo. {b}Bố mở cuốn gia phả, cầm bút, viết thêm một dòng dưới tên cô Nguyệt: Đỗ Thị Na, con của Nguyệt, sinh năm 1987, mất ngày chín tháng Một năm 1990. {c}Bà ngồi cạnh, nhìn bố viết. Bà không ngăn. Bà cũng không nói một câu nào.' }),
    canh('s33', { say: '{a}Mẹ viết thư cho cô Nguyệt, kể hết. Cô không về. Một tháng sau, cô gửi lại một lá thư, ba dòng. Dòng cuối: {q}Em đừng gọi con bé là Na nữa. Na của chị chỉ có một. {b}Từ hôm ấy, mẹ chỉ gọi em là Nguyệt. Và từ hôm ấy, một giờ sáng, em không khóc nữa. {c}Bà nội tôi sống thêm sáu năm. Đến lúc mất, bà vẫn gọi em tôi là cái Mít.' }),
    canh('s34', {
      tail: 3.5,
      say: '{a}Các cụ kiêng đặt tên con trùng tên người đã khuất trong họ. {b}Mẹ tôi chưa từng làm thế. Mẹ đặt tên em theo một người còn sống. {c}Vậy mà năm em lên ba, lần đầu có người lạ hỏi em tên gì, em tôi chưa nghĩ đã đáp: {d}Con tên là Na.',
      sfx: [['wind', ['d', 1.4], 0.3]],
    }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ kiêng cắm đũa thẳng đứng giữa bát cơm, vì đó là bát cơm cúng người chết. Năm tôi làm hộ lý ở bệnh viện huyện, đêm nào chị y tá trực cũng cắm đúng một đôi đũa vào bát cơm đặt ở đầu giường số chín. Giường số chín không có người nằm.',
      title: 'Đũa Cắm Bát Cơm | Đêm Nào Chị Y Tá Cũng Để Một Bát Cơm Ở Giường Số Chín',
      hook: 'Giường số chín không có người nằm.',
      art: (k) => h3.artNext?.(k),
    }),
    subScene({
      say: '{q}Bà nội tôi đến lúc mất vẫn không gọi cái tên ấy. Nếu là bà, bạn có gọi không? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Nếu là bà nội tôi, bạn có gọi cái tên ấy không?',
      art: (k) => h3.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
export default doc(video, { post: (k) => sepia(k, 0.72) });
