// Nhân Gian Chưa Kể — Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 181. Khung (khác 181 tín hiệu gọi–đáp, 178 bát cháo + người lạ, 172 thói quen đêm, 168 lỗi lầm người kể):
// MỘT ĐIỀU KIÊNG (phơi áo qua đêm) + MỘT MÓN ĐỒ LẠ LẶP LẠI (áo ướt sũng nước sông, trong túi có thứ từ bờ bên kia).
// Luật 28/11/2026: tình tiết mạnh nhất trong 3 giây đầu · 2.300–2.700 chữ · móc mới mỗi 90–120 giây · không giới thiệu kênh · khung lấp kín 9:16.
// Chân thật: làng ven sông Hồng, đò ngang, quán nước gốc đa, ông giáo về hưu, hiệu may phố Hiến, kẹo lạc gói giấy báo, bánh chưng lạt đỏ.
// Đúng MỘT khoảnh khắc "không thể": s30 cái áo căng phồng như có người mặc (chỉ người kể thấy, qua khe cửa sổ, trăng muộn).
// KHUNG DỌC 1080×1920 (doc()). Làm một agent; lời ở đây, hình ở hinh-1..3.js, bộ hình chung ở chung.js.
import * as thumbs from '/videos/182-phoi-ao-qua-dem/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi',
    description: `Các cụ kiêng phơi áo qua đêm, sợ người khuất mượn mặc. Có một đêm, mẹ tôi quên cái áo xanh của bố ngoài dây phơi. Sáng ra, cái áo ướt sũng, mùi nước sông, trong túi có một nắm cát vàng. Đêm ấy trời không mưa.

Hai đêm sau, tôi lén phơi lại, và trong túi áo có thêm một bông hoa gạo, mà bên này sông không có cây gạo nào. Phải đến khi lật cổ áo ra, tôi mới biết cái áo ấy chưa bao giờ là của bố, và mười hai năm nay, có một người vẫn qua sông vì nó.`,
    footer: `📖 Truyện hư cấu dựa trên điều kiêng phơi quần áo qua đêm trong dân gian Việt Nam. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Huýt Sáo Ban Đêm', '181-huyt-sao-ban-dem'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['phơi áo qua đêm', 'phơi quần áo qua đêm', 'kiêng phơi quần áo ban đêm', 'tại sao không nên phơi quần áo qua đêm', 'người khuất mượn áo', 'điều kiêng kỵ dân gian', 'truyện ma làng quê', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'phoiaoquadem', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.b,

  scenes: [
    // ===== MỞ ĐẦU (niềm tin + tình tiết mạnh nhất trong 3 giây đầu; không năm, không địa danh, không tên) =====
    canh('s01', {
      lead: 0.15,
      say: '{a}Các cụ kiêng phơi áo qua đêm, sợ người khuất mượn mặc. {b}Vậy mà có một đêm, mẹ tôi quên cái áo của bố ngoài dây phơi. {c}Sáng ra, cái áo ướt sũng, mùi nước sông. {d}Trong túi áo có một nắm cát. {e}Đêm ấy trời không mưa.',
      sfx: [['drip', ['c', 0.3], 0.45], ['drip', ['c', 1.6], 0.35]],
    }),
    canh('s02', { say: '{a}Hai đêm sau, tôi lén đem cái áo ra phơi lại. Sáng ra, nó lại ướt sũng. {b}Trong túi, ngoài nắm cát, còn có một bông hoa gạo đỏ, mà bên này sông không có cây gạo nào. {c}Phải đến khi lật cổ áo ra, tôi mới biết: cái áo ấy chưa bao giờ là của bố tôi.' }),

    // ===== CHƯƠNG 1 =====
    canh('s03', { chapter: 'Cái áo xanh', say: '{a}Năm 1996, tôi mười một tuổi. Làng tôi ở bờ sông Hồng. Bố làm thợ mộc trên thị xã, sáng thứ Hai đạp xe đi, chiều thứ Bảy mới về. {b}Mẹ tôi là người làng Bãi Gạo, bờ bên kia sông, đò ngang chừng hai mươi phút. {c}Vậy mà mười hai năm lấy bố, mẹ chưa sang sông lần nào. Chợ bên ấy rẻ hơn, mẹ cũng không sang.' }),
    canh('s04', { say: '{a}Bố tôi có một cái áo sơ mi xanh, vải tốt, cổ cứng, túi ngực có nắp. Cả năm bố chỉ mặc vài lần: Tết, đám cưới, đám giỗ. {b}Mẹ bảo mẹ mua ở phố Hiến bằng tiền dành dụm, cho bố mặc hôm cưới. {c}Mặc xong, mẹ giặt, phơi trong hiên, gấp vuông vức, cất dưới đáy rương. Cái áo ấy chưa bao giờ phải ngủ ngoài trời.' }),
    canh('s05', { say: '{a}Đầu ngõ nhà tôi có quán nước bà Sáu, dưới gốc đa. Từ hồi tôi năm, sáu tuổi, phiên chợ nào cũng có một ông già lạ ngồi ở đấy. {b}Ông đội mũ cối, mặc áo bộ đội bạc màu, đeo cặp kính lão buộc sợi chun. {c}Thấy tôi đi qua, ông gọi lại, hỏi học lớp mấy, được mấy điểm mười, rồi cho tôi một thanh kẹo lạc gói giấy báo. Lần nào cũng đúng một thanh.' }),
    canh('s06', { say: '{a}Tết nào cũng vậy, sáng mồng Một mở cổng, trên cái đinh ở cột cổng đã treo sẵn một đôi bánh chưng buộc lạt đỏ. Không ai nhận là của mình. Bà nội bảo của hội phụ nữ. {b}Mẹ tôi không nói gì. Mẹ vốn cẩn thận, tối nào cũng tự tay cài then cổng, cài xong còn lay thử hai lần. {c}Năm ấy, sau Tết, ông già ở quán nước không sang nữa. Tôi cũng chẳng để ý.' }),
    canh('s07', { say: '{a}Rằm tháng Giêng năm ấy, mẹ đi chợ về sớm, mắt đỏ hoe. Mẹ bảo bụi. {b}Chiều hôm ấy, mẹ mở rương, lấy cái áo xanh ra giặt. Cái áo đã giặt, đã cất từ sau Tết, có bẩn gì đâu. {c}Mẹ phơi nó lên dây, sát cột cổng. Rồi tối ấy, lần đầu tiên, mẹ không cất.' }),

    // ===== CHƯƠNG 2 =====
    canh('s08', { chapter: 'Nắm cát vàng', say: '{a}Sáng ra, tôi là người thấy đầu tiên. Cái áo xanh treo trên dây, ướt sũng, nước còn nhỏ giọt xuống sân. {b}Mà sân gạch khô cong. Nong rơm bà nội phơi bên cạnh vẫn giòn. Đêm qua trăng rằm sáng vằng vặc, không một hạt mưa. {c}Tôi gỡ cái áo xuống. Nó nặng trĩu, mùi bùn, mùi rong, đúng cái mùi nước sông mùa lũ.', sfx: [['drip', ['a', 2.2], 0.4], ['drip', ['a', 3.4], 0.3]] }),
    canh('s09', { say: '{a}Túi ngực áo cộm lên. Tôi mở nắp túi, dốc ra lòng bàn tay: một nắm cát. {b}Cát vàng, hạt mịn, còn ướt. Bờ sông bên làng tôi toàn bùn phù sa, giẫm xuống lún đến mắt cá. {c}Cát vàng mịn như thế, chỉ có ở cái bãi bên kia sông.' }),
    canh('s10', { say: '{a}Bà nội nhìn cái áo, lắc đầu: {q}Đã bảo rồi. Các cụ kiêng phơi áo qua đêm, người khuất mượn mặc. {b}Mẹ tôi không cãi. Mẹ đứng nhìn nắm cát trong tay tôi, mặt trắng bệch. {c}Rồi mẹ đem cái áo ra giếng giặt lại, giặt rất lâu, rất kỹ, phơi trong hiên. Trời chưa tối đã gấp, cất vào rương.' }),
    canh('s11', { say: '{a}Tôi thì không tin. Tôi nghĩ có đứa nào trêu: nhúng áo xuống sông, nhét cát vào túi. {b}Đêm mười bảy, chờ cả nhà ngủ say, tôi lén mở rương, đem cái áo ra phơi đúng chỗ cũ. {c}Tôi định thức canh. Nhưng gần nửa đêm, tôi ngủ quên lúc nào không biết.' }),
    canh('s12', { say: '{a}Sáng ra, cái áo lại ướt sũng, nước nhỏ thành một vũng dưới dây phơi. {b}Trong túi, lại một nắm cát vàng. Và lẫn trong cát, một bông hoa gạo đỏ, dập nát. {c}Bà nội cầm bông hoa lên: {q}Bên này sông làm gì có cây gạo. Cây gạo to nhất vùng là cây ở bến làng Bãi Gạo. {d}Cái rổ trên tay mẹ tôi rơi xuống sân.', sfx: [['drip', ['a', 0.8], 0.35]] }),
    canh('s13', { say: '{a}Mẹ không mắng tôi. Mẹ chỉ ôm cái áo vào buồng, khóa vào rương, giấu chìa khóa trong ống tre trên vách. {b}Nếu là bạn, cái áo của người nhà hai đêm ướt sũng nước sông, bạn sẽ đốt nó đi, hay phơi nó thêm một đêm nữa? Hãy để lại câu trả lời của bạn. {c}Mẹ tôi không chọn cách nào. Nhưng đêm hôm sau, không có cái áo, nó vẫn đến.', sfx: [['click', ['a', 2.6], 0.35]] }),

    // ===== CHƯƠNG 3 =====
    canh('s14', { chapter: 'Thanh kẹo trên cột cổng', say: '{a}Đêm mười tám, tôi nằm không ngủ. Gần sáng, con Vện ngoài sân rên khe khẽ. Nó không sủa. {b}Tôi hé cửa sổ nhìn ra: con Vện đứng sát cổng, đuôi vẫy, mõm dí vào khe cổng, như mỗi lần bố tôi đi làm về. {c}Ngoài cổng không có ai. Chỉ có ánh trăng, và sợi dây phơi trống trơn.', sfx: [['creak', ['b', 0.2], 0.3]] }),
    canh('s15', { say: '{a}Sáng ra, trên đầu cột cổng, đúng chỗ cái đinh Tết nào cũng treo đôi bánh chưng, có một nhúm cát vàng còn ướt. {b}Trên nhúm cát là một thanh kẹo lạc gói giấy báo. {c}Tôi nhận ra ngay. Từ hồi tôi biết đi chơi ngõ, chỉ có một người cho tôi đúng thứ kẹo ấy, gói đúng kiểu ấy.' }),
    canh('s16', { say: '{a}Tôi chạy ra quán bà Sáu. Bà bảo ông già ấy người bên kia sông, phiên nào cũng sang chuyến đò sớm nhất. {b}Ông chỉ gọi một chén nước chè, ngồi đúng cái ghế ấy, quay mặt vào ngõ nhà tôi, ngồi đến trưa rồi về. Chẳng mua bán gì. {c}Bà Sáu nói thêm: {q}Sau Tết không thấy ông ấy sang phiên nào. Phiên cuối năm, ông ấy ngồi đến tối mịt.' }),
    canh('s17', { say: '{a}Chiều ấy, lúc mẹ ra đồng, tôi trèo lên lấy chìa khóa trong ống tre, mở rương. {b}Tôi lật cổ áo xanh ra. Mặt trong cổ áo có một miếng nhãn vải đã bạc: Hiệu may Hồng Phúc, phố Hiến, 1979. {c}Bên dưới, ai đó viết bằng mực tím, nét chữ nghiêng của người dạy học, đúng một chữ: {q}Khang.', sfx: [['click', ['a', 2.4], 0.35]] }),
    canh('s18', { say: '{a}Ông giáo Khang. Cả làng tôi ai cũng biết, chỉ không ai nói trước mặt mẹ: mẹ tôi là con gái ông giáo Khang bên kia sông. {b}Mười hai năm trước, mẹ bỏ nhà theo bố. Ông giáo từ con. {c}Tôi cầm cái áo, đứng giữa buồng. Mười hai năm, bố tôi mặc áo của ông ngoại đi ăn cưới, ăn giỗ, mà không hề biết.' }),

    // ===== CHƯƠNG 4 =====
    canh('s19', { chapter: 'Lời ở bến đò', say: '{a}Tối ấy, tôi đặt cái áo lên giường, trước mặt mẹ, lật cổ áo ra. Mẹ nhìn chữ "Khang" rất lâu. {b}Rồi mẹ kể. Mười hai năm trước, một đêm tháng Chạp, mẹ mười chín tuổi, xuống đò theo bố. Ông ngoại chạy ra đến bến, đứng trên bờ, gọi với theo: {q}Mày bước xuống đò thì đừng bao giờ về cái nhà này nữa. {c}Mẹ không quay lại.' }),
    canh('s20', { say: '{a}Nhà bố nghèo, hôm làm mấy mâm cơm ra mắt họ hàng, bố không có lấy một cái áo tử tế. Đêm bỏ nhà, mẹ đã mở tủ, lấy cái áo đẹp nhất của ông, cái áo ông chỉ mặc đi họp. {b}Mẹ bảo bố là áo mua. Mười hai năm, mẹ giấu cả nhà. {c}Tôi hỏi: thế sao bây giờ mẹ lại giặt nó? Mẹ ngồi im một lúc rồi nói: {q}Ông mất rồi. Ông mất đêm mười ba tháng Giêng.' }),
    canh('s21', { say: '{a}Hôm rằm, mẹ nghe người bên ấy sang chợ kể. Mẹ về, mắt đỏ, bảo bụi. Mẹ không dám sang đám. {b}Mẹ bảo, hôm ấy mẹ không quên. Mẹ cố tình để cái áo ngoài dây. Các cụ bảo người khuất mượn mặc, thì mẹ để cho ông lấy về. {c}Nhưng sáng nào ông cũng mang trả, ướt sũng. Mẹ ôm cái áo: {q}Ông không nhận con ạ. Ông vẫn giận mẹ.' }),
    canh('s22', { say: '{a}Chiều thứ Bảy, bố về. Nghe hết, bố ngồi lặng, tay vuốt cái áo mình đã mặc mười hai năm. {b}Rồi bố bảo: {q}Áo của ai thì trả tận tay người ấy. Mai anh đưa em sang. {c}Mẹ lắc đầu: ông dặn rồi, bước xuống đò thì đừng về. Bố nói: {q2}Ông mất rồi, em ạ. Không còn ai đứng ở bến mà đuổi em nữa.' }),

    // ===== CHƯƠNG 5 =====
    canh('s23', { chapter: 'Bến cây gạo', say: '{a}Sáng chủ nhật, hai mươi mốt tháng Giêng, nhà tôi xuống đò. Mẹ ôm cái áo gói trong khăn, ngồi giữa khoang, không nhìn ra sông. {b}Gần bờ bên kia, tôi thấy cây gạo. To như một cái đình, đỏ rực, hoa rụng đầy mặt nước, rụng cả xuống bãi cát vàng dưới gốc. {c}Mẹ ngẩng lên nhìn cây gạo, rồi khóc. Mười hai năm, mẹ mới lại thấy nó.' }),
    canh('s24', { say: '{a}Bà ngoại đứng ở cổng, như đã đợi từ lâu. Mẹ quỳ xuống giữa ngõ. Bà đỡ mẹ dậy, không nói một lời trách. {b}Bà dắt tôi vào nhà, bảo: {q}Vào thắp hương cho ông đi cháu. {c}Tôi cầm nén hương, ngẩng lên bàn thờ. Và tôi đứng sững.' }),
    canh('s25', { say: '{a}Trong ảnh thờ là một ông già đeo kính lão, gọng kính buộc một sợi chun. {b}Là ông già ở quán nước bà Sáu. Ông già phiên nào cũng cho tôi một thanh kẹo lạc. {c}Tôi buột miệng: {q}Ông này ngồi quán đầu ngõ nhà cháu! Bố tôi quay sang nhìn tôi. Mẹ tôi thì không. Mẹ chỉ cúi đầu.' }),
    canh('s26', { say: '{a}Bà ngoại kể, mười hai năm, phiên chợ nào ông cũng đi chuyến đò sớm nhất sang bên ấy. Ông bảo đi chợ, mà chưa bao giờ mua gì về. {b}Tết nào ông cũng tự tay gói một đôi bánh chưng, buộc lạt đỏ, gà gáy đã xuống đò. {c}Bà hỏi sao không vào nhà. Ông bảo: {q}Nó bước đi thì nó phải tự bước về. Tao vào, nó lại tưởng tao tha.' }),
    canh('s27', { say: '{a}Ra Giêng, ông yếu hẳn, không sang sông được nữa. Đêm mười ba, ông đột quỵ. Nửa đêm tỉnh lại một lúc, nói không ra hơi, tay cứ chỉ cái tủ. {b}Ông bảo: {q}Áo xanh. Lấy áo xanh. Tao mặc sang bên ấy. {c}Bà tưởng ông lẫn. Cái áo xanh mất từ cái đêm con gái bỏ đi. Bà tưởng "bên ấy" là bên kia thế giới. {d}Bà không biết, "bên ấy" là bên này sông.' }),
    canh('s28', { say: '{a}Mẹ tôi ôm lấy cái áo, gục xuống trước bàn thờ. Rồi mẹ nói một điều cả nhà tôi chưa từng biết. {b}Mẹ biết. Phiên chợ nào mẹ cũng biết ông ngồi ở quán đầu ngõ. Mẹ đứng sau bụi chuối nhìn ông, nhìn ông cho con mình thanh kẹo. {c}Mười hai năm, mẹ đợi ông bước vào cổng. Ông đợi mẹ bước ra. {d}Giữa hai người chỉ có một cái ngõ, dài ba chục bước chân.' }),

    // ===== CHƯƠNG 6 =====
    canh('s29', { chapter: 'Cổng mở', say: '{a}Mẹ định để cái áo lại cho bà. Bà ngoại lắc đầu: {q}Ông mượn được thì để ông mặc. Mày mang về. {b}Tối hôm ấy về đến nhà, mẹ tự tay giặt cái áo, phơi lên dây, sát cột cổng. {c}Rồi mẹ làm một việc mười hai năm chưa làm: mẹ mở toang hai cánh cổng, không cài then. Ngọn đèn dầu đặt trên bậc hiên.', sfx: [['creak', ['c', 1.4], 0.35]] }),
    canh('s30', { say: '{a}Nửa đêm, tôi tỉnh dậy. Con Vện không sủa. Trăng hai mươi mốt lên muộn, nhợt nhạt. {b}Tôi nhìn qua khe cửa sổ. Ngoài sân không có gió, ngọn đèn trên hiên đứng im. {c}Vậy mà cái áo xanh trên dây phơi từ từ căng phồng lên, hai vai đầy lại, hai ống tay hơi nhấc lên, như có một người vừa mặc nó vào. {d}Tôi trùm chăn kín đầu, nằm im đến sáng.', sfx: [['heartbeat', ['c', 0.5], 0.35]] }),
    canh('s31', { say: '{a}Sáng ra, dây phơi trống trơn. Cái áo xanh nằm trên bậc hiên, ngay cạnh ngọn đèn đã tắt, gấp vuông vức, đúng kiểu mẹ vẫn gấp. {b}Cái áo khô cong. Túi áo không còn một hạt cát. {c}Mẹ ngồi xuống bậc hiên, ôm cái áo vào lòng: {q}Ông vào nhà rồi. {d}Mười hai năm, đó là lần đầu tiên ông bước qua cổng nhà tôi.' }),
    canh('s32', {
      tail: 3.5,
      say: '{a}Bây giờ mẹ tôi đã ngoài sáu mươi. Năm nào cũng vậy, đêm mười ba tháng Giêng, mẹ giặt cái áo xanh, phơi ngoài dây, mở cổng. Sáng ra, áo bao giờ cũng khô, gấp gọn trên hiên. {b}Các cụ kiêng phơi áo qua đêm, sợ người khuất mượn mặc. Nhà tôi thì phơi, mỗi năm một đêm. {c}Chỉ có một năm, năm bà ngoại tôi mất, sáng ra cái áo ướt sũng, mùi nước sông. {d}Trong túi áo có hai nắm cát.',
      sfx: [['drip', ['c', 2.0], 0.35], ['wind', ['d', 0.2], 0.3]],
    }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ dặn, tiền rơi ở ngã ba là tiền mua đường của người đã khuất, nhặt lên là người ta theo về. Năm tôi chín tuổi, tôi nhặt một tờ năm trăm đồng ở ngã ba đầu làng. Tối ấy, bà tôi dọn mâm, đếm thế nào cũng thừa ra một cái bát.',
      title: 'Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng',
      hook: 'Tối ấy, mâm cơm nhà tôi thừa ra một cái bát.',
      art: (k) => h3.artNext?.(k),
    }),
    subScene({
      say: '{q}Mười hai năm, cách nhau một con sông, một cái ngõ. Theo bạn, ai nên là người bước qua trước: người cha, hay đứa con? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Mười hai năm cách một con sông. Ai nên bước qua trước: người cha hay đứa con?',
      art: (k) => h3.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc (lấp kín 9:16 bằng fillBars) + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng.
export default doc(video, { post: (k) => sepia(k, 0.72) });
