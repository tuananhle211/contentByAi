// Nhân Gian Chưa Kể — Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 172. Khung (khác 172 thói quen đêm, 168 lỗi lầm người kể, 165 báo mộng): MỘT BÁT CHÁO ĐẶT RIÊNG
// mỗi rằm tháng Bảy + một người lạ quay lại sau mười năm. Không có điều cấm phạm phải.
// Luật 28/11/2026:
//   - tình tiết mạnh nhất trong 3 giây đầu;
//   - 2.300–2.700 chữ;
//   - móc mới mỗi 90–120 giây;
//   - không giới thiệu kênh;
//   - khung lấp kín 9:16 (fillBars trong doc()).
// Chân thật: nhà người Bắc ở hẻm ven kênh Quận 8 (gọi là "ngõ"), hàng cháo trắng đầu ngõ, tục giựt cô hồn trong Nam,
// nạn đói Ất Dậu 1945 ở Thái Bình. Đúng MỘT khoảnh khắc "không thể": rằm 2005, thằng bé áo nâu sau mười năm vẫn bằng ấy tuổi.
// KHUNG DỌC 1080×1920 (doc()). Chế độ song song: lời ở đây, hình ở hinh-1..5.js, bộ hình chung ở chung.js.
import * as thumbs from '/videos/178-cung-co-hon-bat-chao-du/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';
import * as h4 from './hinh-4.js';
import * as h5 from './hinh-5.js';

const canh = ghep(h1, h2, h3, h4, h5);

const video = {
  meta: {
    title: 'Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo',
    description: `Các cụ bảo, cháo cúng cô hồn thì người sống không ai được ăn. Rằm tháng Bảy năm tôi tám tuổi, có một thằng bé lạ ngồi dưới gầm mâm cúng, ăn sạch bát cháo trắng, rồi ngẩng lên gọi bà ngoại tôi một tiếng: chị.

Từ năm ấy, rằm tháng Bảy nào bà cũng nấu dư một bát cháo, đựng trong cái bát sành mẻ miệng, đặt lên chiếc ghế đẩu ở đầu ngõ. Sáng mười sáu nào, cái bát cũng sạch trơn. Phải mười năm sau, tôi mới biết thằng bé ấy đã nói gì với bà.`,
    footer: `📖 Truyện hư cấu dựa trên tục cúng cô hồn rằm tháng Bảy và ký ức về nạn đói năm Ất Dậu 1945. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Tấm Gương', '172-tam-guong-dau-giuong'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['cúng cô hồn', 'cúng cô hồn rằm tháng 7', 'giựt cô hồn', 'rằm tháng bảy', 'cháo cúng cô hồn', 'nạn đói ất dậu', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'chuyện bà ngoại', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'cungcohon', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU (tình tiết mạnh nhất trong 3 giây đầu; không năm, không địa danh, không tên; không giới thiệu kênh) =====
    canh('s01', { lead: 0.15, say: '{a}Có một thằng bé lạ ăn hết bát cháo cúng cô hồn nhà tôi. {b}Các cụ bảo, cháo cúng cô hồn, người sống không ai được ăn. {c}Nó ăn sạch, đặt bát xuống, ngẩng lên gọi bà tôi một tiếng: {q}chị. {d}Bà tôi năm ấy sáu mươi tuổi. Thằng bé trông chỉ bảy, tám tuổi.' }),
    canh('s02', { say: '{a}Bà tôi không đuổi nó. Bà đứng nhìn nó rất lâu, hai bàn tay run lên. {b}Tối hôm ấy, bà dặn cả nhà: từ nay, rằm tháng Bảy nào cũng phải nấu dư một bát cháo. Bát ấy không cúng ai, và không ai được ăn. {c}Phải mười năm sau, tôi mới biết thằng bé ấy đã nói gì với bà.' }),

    // ===== CHƯƠNG 1 =====
    canh('s03', { chapter: 'Hàng cháo đầu ngõ', say: '{a}Năm 1995, nhà tôi ở trong một con hẻm nhỏ ven kênh ở Quận Tám, Sài Gòn. Nhà tôi người Bắc, vẫn quen gọi nó là cái ngõ. {b}Bố mẹ tôi quê Thái Bình, vào Nam làm thợ từ năm 1985. Bà ngoại vào theo, ở với mẹ tôi. {c}Bà mở một hàng cháo trắng ngay đầu ngõ, sáng một nồi, chiều một nồi.' }),
    canh('s04', { say: '{a}Cháo của bà là cháo hoa, nấu nhừ, ăn với trứng muối, dưa cải, ruốc bông. Cả xóm gọi bà là bà Bắc. {b}Trẻ con nghèo trong xóm sà vào, bà bao giờ cũng múc cho đứa nhỏ trước, người lớn sau. {c}Đứa nào không có tiền, bà cũng múc, chỉ dặn: ăn chậm thôi, kẻo bỏng.' }),
    canh('s05', { say: '{a}Nhưng có một điều cả nhà tôi để ý mà không ai dám hỏi. {b}Bà tôi bán cháo mười năm, chưa ai thấy bà ăn một thìa cháo. {c}Ốm cũng không ăn. Mẹ tôi nấu bát cháo hành giải cảm, bà gạt đi: {q}Bà ăn cơm.' }),
    canh('s06', { say: '{a}Bà có một cái bát sành nhỏ, men đã ngả vàng, miệng mẻ một miếng to bằng đầu ngón tay. {b}Bà cất nó trên nóc chạn, không cho ai dùng, kể cả mẹ tôi. {c}Hỏi thì bà bảo: bát ngoài quê mang vào, vỡ thì không mua được cái khác.' }),
    canh('s07', { say: '{a}Và năm nào cũng thế, đêm mười bốn tháng Ba âm lịch, bà ngồi ở bậc cửa đến sáng. Không thắp hương, không khóc, không nói gì. {b}Mẹ tôi hỏi, bà bảo: {q}Già rồi, khó ngủ. {c}Sáng ra bà vẫn nhóm bếp, nấu cháo, như chưa có gì.' }),
    canh('s08', { say: '{a}Rằm tháng Bảy ở trong Nam, nhà nào cũng bày một mâm cúng cô hồn trước cửa: bánh in, kẹo, mía, ngô luộc, đĩa gạo muối, và một bát cháo trắng loãng. {b}Cháo cúng cả ngõ đều do bà tôi nấu. {c}Hương tàn, chủ nhà hô một tiếng, lũ trẻ trong xóm ùa vào giật. Trong Nam gọi là giựt cô hồn. {d}Bánh kẹo thì giật. Còn bát cháo, cúng xong người ta đổ ra gốc cây. Các cụ bảo, cô hồn đói lâu rồi, phần ấy là của họ.' }),

    // ===== CHƯƠNG 2 =====
    canh('s09', { chapter: 'Thằng bé áo nâu', say: '{a}Rằm tháng Bảy năm ấy, chiều oi, trời đầy mây. Mâm cúng nhà tôi bày ngay đầu ngõ, cạnh hàng cháo của bà. {b}Tôi tám tuổi, đứng sẵn ở mép mâm, mắt dán vào gói bánh in to nhất. {c}Bố tôi cắm nắm hương, vái bốn phương, lẩm nhẩm mời các vong về hưởng.' }),
    canh('s10', { say: '{a}Hương vừa tàn, bố tôi hô: {q}Giựt đi! {b}Cả lũ ùa vào. Tôi chộp được gói bánh in, bị đứa khác giằng mất một nửa. {c}Lúc ngẩng lên, tôi thấy nó. Một thằng bé trạc tuổi tôi, ngồi xổm dưới gầm mâm, hai tay bưng bát cháo trắng, ăn.' }),
    canh('s11', { say: '{a}Nó gầy, đen nhẻm, chân đất. Mặc cái áo nâu cũ rộng thùng thình, vai áo vá một miếng vải kẻ ô xanh. {b}Trẻ con trong ngõ, đứa nào tôi cũng biết mặt. Đứa này, tôi chưa thấy bao giờ. {c}Nó không giật gì cả. Bánh kẹo rơi đầy dưới chân, nó không nhặt một cái.' }),
    canh('s12', { say: '{a}Nó húp bát cháo cúng sạch đến hạt cuối cùng. Lũ trẻ đứng dạt ra, có đứa hét lên: {q}Nó ăn cháo cô hồn kìa! {b}Cả ngõ im phăng phắc. Người lớn nhìn nhau. Có bà hàng xóm vội kéo con vào nhà.' }),
    canh('s13', { say: '{a}Bà tôi từ trong bếp đi ra. Tôi tưởng bà sẽ đuổi nó. {b}Bà không đuổi. Bà quay vào, lấy cái bát sành mẻ miệng trên nóc chạn, múc đầy cháo nóng, mang ra đặt trước mặt nó. {c}Cái bát mười năm nay bà không cho ai đụng vào.' }),
    canh('s14', { say: '{a}Lần này nó ăn chậm. Thổi từng thìa. Ăn đến hạt cuối cùng, rồi đặt cái thìa ngang miệng bát, cẩn thận như người lớn. {b}Nó ngẩng lên nhìn bà, nói bằng giọng quê Thái Bình đặc sệt, giọng của bà tôi, chứ không phải giọng trẻ con Sài Gòn: {q}Chị ơi… {c}Câu sau bị tiếng lũ trẻ la ó át đi. Tôi không nghe rõ.' }),
    canh('s15', { say: '{a}Tôi quay sang nhìn bà. Bà đứng chết lặng, mặt trắng bệch, môi run run. {b}Lúc tôi quay lại, dưới gầm mâm chỉ còn cái bát sành, sạch trơn, cái thìa nằm ngang miệng bát. {c}Thằng bé đi đâu, cả ngõ không ai thấy.' }),
    canh('s16', { say: '{a}Tối ấy, bà dặn cả nhà: từ nay, rằm tháng Bảy nào cũng nấu dư một bát cháo, đựng vào cái bát sành, đặt lên cái ghế đẩu ở đầu ngõ. Không cúng ai. Không ai được ăn. {b}Mẹ tôi hỏi: để cho ai hả bà? {c}Bà nhìn ra đầu ngõ, bảo: {q}Cho đứa nó đói.' }),

    // ===== CHƯƠNG 3 =====
    canh('s17', { chapter: 'Cái ghế đẩu đầu ngõ', say: '{a}Từ năm ấy, rằm tháng Bảy nào, bà cũng tự tay nấu bát cháo ấy, đặt lên ghế đẩu lúc chập tối. {b}Và sáng mười sáu nào, cái bát cũng sạch trơn. Cái thìa vẫn đặt ngang miệng bát. {c}Bố tôi bảo: chó mèo trong ngõ nó ăn, có gì đâu.' }),
    canh('s18', { say: '{a}Năm 1997, mẹ tôi quyết làm cho ra nhẽ. Mẹ buộc con chó vàng nhà ông Tư xe ôm vào gốc cột, lấy cái rổ úp lên bát cháo, chèn một hòn gạch. {b}Sáng ra, hòn gạch vẫn nằm nguyên chỗ cũ. Cái rổ vẫn úp. {c}Mẹ nhấc rổ lên. Bát sạch trơn. Mẹ tôi không nói gì nữa.' }),
    canh('s19', { say: '{a}Năm 1999, tôi mười hai tuổi, quyết thức canh. Tôi ngồi sau cánh cửa sắt, nhìn qua khe, tay cầm cái đèn pin. {b}Hai giờ sáng, bát vẫn đầy. Ba giờ, tôi gục xuống ngủ lúc nào không biết. {c}Năm giờ tỉnh dậy, tôi chạy ra. Bát sạch. Trên mặt ghế đẩu có bảy hạt cơm, xếp thành một hàng thẳng tắp.' }),
    canh('s20', { say: '{a}Ông Tư xe ôm đầu ngõ cũng là người Bắc, quê Nam Định, vào Nam trước nhà tôi mấy năm. Thấy tôi hì hục canh bát cháo, ông gọi lại. {b}Ông bảo: {q}Bà mày nấu cho người quê đấy. Năm Ất Dậu, ngoài ấy chết đói đầy đường, có ai cúng cho đâu. {c}Rồi ông lảng sang chuyện khác, nhất định không nói thêm.' }),
    canh('s21', { say: '{a}Nếu là bạn, bạn có dám ăn một thìa cháo cúng cô hồn không? {b}Hay bạn tin rằng có những bát cháo phải để nguyên, cho những người không còn ai nấu cho? Hãy để lại suy nghĩ của bạn ở phần bình luận. {c}Còn tôi, phải đến năm mười sáu tuổi, tôi mới lật cái bát sành lên.' }),

    // ===== CHƯƠNG 4 =====
    canh('s22', { chapter: 'Chữ dưới đáy bát', say: '{a}Năm 2003, một trưa rửa bát cho bà, tôi lật cái bát sành lên xem chỗ mẻ. {b}Dưới đáy, trong vòng chân bát, có một chữ khắc bằng mũi dao. Nét chữ to, vụng, đã mòn: {q}Tí.' }),
    canh('s23', { say: '{a}Nhà tôi không ai tên Tí. Bà tôi tên Nhài. {b}Mẹ tôi kể, bà là con một. Năm Ất Dậu, bố mẹ bà chết đói, bà mười tuổi, được một bà cụ làng bên nhận về nuôi. {c}Cả đời bà chưa bao giờ nhắc đến một đứa em nào.' }),
    canh('s24', { say: '{a}Tôi cầm cái bát lên hỏi bà: Tí là ai hả bà? {b}Bà đang nhặt rau muống, tay dừng lại. Bà bảo: {q}Bát cũ, người ta khắc từ đời nào, bà biết đâu. {c}Nhưng tối ấy, tôi thấy bà ngồi ở bậc cửa rất lâu, cái bát sành đặt trong lòng, hai bàn tay úp lên miệng bát.' }),
    canh('s25', { say: '{a}Rồi tôi nhớ ra một thứ. Trong cái rương gỗ của bà có một chiếc khăn vuông vải kẻ ô xanh, cũ đến sờn, bị cắt khuyết mất một góc. {b}Tôi lôi chiếc khăn ra, nhìn rất lâu. Miếng vá trên vai áo thằng bé năm ấy cũng kẻ ô xanh, cũng đúng cỡ ấy. {c}Vải kẻ ô thì thiếu gì. Tôi tự nhủ thế, rồi cất chiếc khăn vào chỗ cũ, không dám kể với ai.' }),
    canh('s26', { say: '{a}Hai năm sau, bà tôi ốm nặng. {b}Rằm tháng Bảy năm ấy, lần đầu tiên sau mười năm, bà không tự nấu được bát cháo. {c}Bà giao việc ấy cho tôi.' }),

    // ===== CHƯƠNG 5 =====
    canh('s27', { chapter: 'Rằm tháng Bảy năm ấy', say: '{a}Năm 2005, bà bảy mươi tuổi, nằm liệt giường từ đầu tháng Bảy. Rằm, bà gọi tôi lại, dặn từng chữ: {q}Nấu cháo hoa, đừng cho muối. Đựng vào bát sành. Đặt lên ghế đẩu trước khi người ta giựt. {b}Tôi mười tám tuổi, vừa thi đại học xong. Tôi làm đúng từng chữ.' }),
    canh('s28', { say: '{a}Chiều ấy, tôi bưng bát cháo ra đầu ngõ. Ngõ bây giờ đông hơn, nhà nào cũng bày mâm. {b}Hương tàn, lũ trẻ ùa vào giật. Trời chạng vạng, đèn đường chưa bật. {c}Và trong đám trẻ ấy, tôi thấy một cái áo nâu.' }),
    canh('s29', { say: '{a}Một thằng bé gầy, chân đất, vai áo vá một miếng vải kẻ ô xanh. {b}Mười năm đã qua. Tôi từ đứa trẻ tám tuổi thành một thanh niên. Còn nó, vẫn đúng bằng ấy tuổi. {c}Nó ngồi xổm bên cái ghế đẩu, hai tay bưng bát cháo, ngẩng lên nhìn tôi. Không sợ. Không cười.' }),
    canh('s30', { say: '{a}Có đứa xô mạnh vào lưng tôi. Tôi quay lại, chỉ một giây. {b}Khi tôi quay về, bên ghế đẩu không có ai. Bát cháo sạch trơn, cái thìa đặt ngang miệng bát. {c}Tôi đặt tay lên mặt ghế. Mặt gỗ vẫn còn ấm.' }),
    canh('s31', { say: '{a}Tôi chạy vào buồng. Bà tôi mở mắt, hỏi ngay: {q}Nó ăn chưa? {b}Tôi gật đầu. Bà hỏi tiếp: {q2}Nó có nói gì không? Tôi lắc đầu. {c}Bà nhắm mắt lại. Nước mắt chảy ra hai bên thái dương, thấm vào gối. Rồi bà bảo: ngồi xuống đây, bà kể cho mà nghe.' }),

    // ===== CHƯƠNG 6 =====
    canh('s32', { chapter: 'Bát cháo năm Ất Dậu', say: '{a}Năm 1945, năm Ất Dậu, bà mười tuổi. Em trai bà là thằng Tí, lên bảy. {b}Tháng Giêng, bố mẹ bà chết đói, chỉ cách nhau ba hôm. {c}Tháng Ba, nghe nói ngoài thị xã có người nấu cháo thí, hai chị em dắt nhau đi.' }),
    canh('s33', { say: '{a}Bà mang theo cái bát sành của nhà. Thằng Tí hay lẫn bát, nên bố bà lấy mũi dao khắc tên nó dưới đáy. {b}Đường ra thị xã dài hơn hai mươi cây số. Thằng Tí đi không nổi nữa, bà cõng. {c}Áo nó rách toạc vai, bà cắt một góc chiếc khăn kẻ ô của mình, vá vào cho nó khỏi lạnh.' }),
    canh('s34', { say: '{a}Chiều mười bốn tháng Ba, nồi cháo thí đã gần cạn. Người ta xếp hàng dài, mỗi người được một muôi. {b}Thằng Tí yếu quá, không đứng nổi, ngồi dựa vào bức tường gạch. Bà dặn nó ngồi yên đấy. {c}Bà xếp hàng, xin được một muôi cháo loãng, đổ vào cái bát sành.' }),
    canh('s35', { say: '{a}Bà bưng bát cháo đi về phía em. Bà kể, bà đói đến mức không nhìn thấy đường. {b}Đi được mười bước, bà húp một ngụm. Rồi một ngụm nữa. Đến chỗ thằng Tí thì bát đã cạn. {c}Bà chạy quay lại xếp hàng. Nồi cháo đã hết. Người ta đã úp nồi.' }),
    canh('s36', { say: '{a}Đêm ấy, thằng Tí nằm trong lòng bà, nói câu cuối cùng: {q}Chị ơi, em đói. {b}Bà bảo: {q2}Mai chị lấy cho. {c}Sáng hôm sau, nó không dậy nữa. Người ta khiêng nó đi cùng nhiều người khác, chôn chung ngoài cánh đồng. Không mộ, không bia. Không ai biết ngày giỗ.' }),
    canh('s37', { say: '{a}Bà bảo, từ hôm ấy, bà không ăn một thìa cháo nào nữa. Sáu mươi năm. {b}Bà nấu cháo, bán cháo, múc cho trẻ con trước, người lớn sau. Còn mình thì ăn sau cùng. {c}Bà khai với mọi người mình là con một. Vì nhận có em, thì phải kể vì sao em chết.' }),
    canh('s38', { say: '{a}Rồi bà hỏi tôi: năm ấy, thằng bé dưới gầm mâm nói gì. Tôi bảo, tôi chỉ nghe được hai chữ: chị ơi. {b}Bà cười, nước mắt ròng ròng. Bà bảo, hôm ấy bà nghe rõ lắm. Nó nói: {q}Chị ơi, em no rồi.' }),
    canh('s39', { say: '{a}Mùng hai Tết năm sau, bà gọi tôi múc cho bà một bát cháo hoa, đựng vào cái bát sành. {b}Lần đầu tiên sau sáu mươi năm, bà ăn cháo. Ăn chậm, thổi từng thìa, ăn hết. Rồi bà đặt cái thìa ngang miệng bát. {c}Chiều hôm ấy, bà đi, trong giấc ngủ, mặt quay ra phía cửa.' }),
    canh('s40', { say: '{a}Bây giờ tôi ba mươi chín tuổi. Con ngõ ven kênh đã thành phố, nhà nào cũng xây cao tầng, chẳng còn mấy nhà giựt cô hồn. {b}Rằm tháng Bảy nào, tôi vẫn nấu dư hai bát cháo. Một bát sành mẻ miệng. Một bát cho bà. {c}Tôi đặt cả hai lên cái ghế đẩu cũ ở đầu ngõ, lúc chập tối.' }),
    canh('s41', { tail: 2.5, say: '{a}Các cụ bảo, cháo cúng cô hồn, người sống không ai được ăn. Nhà tôi chưa ai ăn. {b}Vậy mà sáng mười sáu nào, hai cái bát cũng sạch trơn. Hai cái thìa đặt ngang miệng bát, nằm sát vào nhau. {c}Chỉ có một điều đến giờ tôi vẫn không biết: bát của bà, bà có ăn không, hay lại nhường cho em.' }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ cấm huýt sáo sau khi trời tối, bảo là huýt sáo thì gọi ma về. Ông nội tôi đánh bố tôi chỉ vì một câu huýt sáo. Năm tôi mười tuổi, tôi lén huýt một câu ngoài bờ ao. Trong bụi tre có người huýt tiếp câu sau, đúng cái điệu mà cả làng chỉ một người biết huýt.',
      title: 'Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối',
      hook: 'Tôi huýt một câu. Trong bụi tre có người huýt tiếp.',
      art: (k) => h5.artNext?.(k),
    }),
    subScene({
      say: '{q}Một đứa trẻ mười tuổi, đói đến lả, lỡ ăn mất bát cháo của em. Theo bạn, bà tôi có lỗi không? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Đói đến lả, lỡ ăn mất bát cháo của em. Bà tôi có lỗi không?',
      art: (k) => h5.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc (lấp kín 9:16 bằng fillBars) + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng.
export default doc(video, { post: (k) => sepia(k, 0.72) });
