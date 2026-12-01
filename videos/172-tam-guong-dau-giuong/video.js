// Nhân Gian Chưa Kể — Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 168. Khung (khác 168 lỗi lầm + người lạ, 165 báo mộng + kỷ vật, 142 tiếng gõ): MỘT THÓI QUEN KỲ LẠ
// lặp mỗi đêm (bà nằm quay vào vách, chừa chỗ giữa, không cho gỡ gương) + một đêm giỗ có bão. Một lệ duy nhất: "chỗ giữa là chỗ của ông".
// Theo skill hook-20-giay: khung 0 là cảnh nhìn từ trong gương, chữ hiện ngay; chữ to ở giây 3; cú bẻ trước giây 12; KHÔNG có lời
// giới thiệu kênh. Chân thật: làng biển Quảng Bình, mộ gió cho người chết biển không tìm được xác, lệ phủ gương khi có tang,
// nợ sửa thuyền, đài báo bão. Đúng MỘT khoảnh khắc "không thể": tia chớp rọi gương, chỗ giữa có bóng người nằm (gối ướt nước mặn).
// KHUNG DỌC 1080×1920 (doc()). Chế độ song song: lời ở đây, hình ở hinh-1..4.js.
import * as thumbs from '/videos/172-tam-guong-dau-giuong/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';
import * as h4 from './hinh-4.js';

const canh = ghep(h1, h2, h3, h4);

const video = {
  meta: {
    title: 'Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường',
    description: `Các cụ kiêng treo gương đối diện giường ngủ. Bà ngoại tôi treo đúng chỗ ấy một tấm gương, suốt bốn mươi năm, không cho ai gỡ. Năm tôi mười hai tuổi, một đêm bão, tôi ngồi dậy nhìn vào gương. Trong gương có hai người nằm.

Bà tôi nằm quay mặt vào vách. Còn người kia nằm ở chỗ giữa, chỗ bà chưa bao giờ cho ai nằm. Sáng hôm sau, lần đầu tiên sau mười sáu năm, bà quay mặt ra phía gương.`,
    footer: `📖 Truyện hư cấu dựa trên điều kiêng treo gương đối diện giường và tục đắp mộ gió của làng biển miền Trung. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Ảnh Ba Người', '168-anh-ba-nguoi-day-hom'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['gương đối diện giường', 'kiêng treo gương đối diện giường', 'treo gương trong phòng ngủ', 'mộ gió', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'chuyện bà ngoại', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'tamguong', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU (skill hook-20-giay; không năm, không địa danh, không tên; không giới thiệu kênh) =====
    canh('s01', { lead: 0.15, say: '{a}Các cụ kiêng treo gương đối diện giường. {b}Bà ngoại tôi treo đúng chỗ ấy một tấm gương, bốn mươi năm, không cho ai gỡ. {c}Năm tôi mười hai tuổi, một đêm bão, tôi nhìn vào gương. {d}Trong gương có hai người nằm. {e}Bà tôi nằm quay mặt vào vách. Còn người kia nằm ở chỗ giữa, chỗ bà chưa bao giờ cho ai nằm.' }),
    canh('s02', { say: '{a}Tôi quay lại. Chỗ giữa giường trống trơn. Chỉ có cái gối, ướt sũng, mặn chát mùi nước biển. {b}Sáng hôm sau, lần đầu tiên sau mười sáu năm, bà tôi nằm quay mặt ra phía gương. {c}Bà nhìn vào gương rất lâu, rồi nói một câu làm tôi lạnh gáy: {q}Ông về rồi.' }),

    // ===== CHƯƠNG 1 =====
    canh('s03', { chapter: 'Tấm gương bốn mươi năm', say: '{a}Năm 1999, bố mẹ tôi vào Bình Dương làm công nhân, gửi tôi về ở với bà ngoại, ở một làng biển nhỏ ở Quảng Bình. Tôi mười hai tuổi, vừa lên lớp bảy. {b}Nhà bà ba gian lợp ngói, sau lưng là đồi cát, trước mặt là biển. Bà ở một mình đã mười sáu năm. {c}Bà sáu mươi tuổi, lưng thẳng, tay chai, sáng nào cũng ra bến cá từ bốn giờ.' }),
    canh('s04', { say: '{a}Trong buồng bà có một tấm gương lớn, khung gỗ mít chạm đôi chim én, treo trên vách, đối diện cái giường. {b}Cả làng biết. Người già đi qua còn lắc đầu: gương đối giường là rước ma vào buồng. {c}Bà không cãi ai. Bà chỉ bảo: {q}Gương của ông. Ông treo thì để đấy.' }),
    canh('s05', { say: '{a}Tấm gương ấy ông ngoại tôi mua ở chợ Đồng Hới, năm 1959, năm ông cưới bà. Ông tự tay đóng đinh, treo lên. {b}Các cụ trong họ bắt gỡ xuống. Ông cười: {q}Treo đấy để sáng nào mở mắt, tôi cũng thấy mặt vợ tôi. {c}Năm 1983, ông đi biển gặp bão, không về. Tấm gương vẫn ở đấy.' }),
    canh('s05b', { say: '{a}Mẹ tôi kể, hồi nhỏ, mỗi lần ông bà giận nhau, bà lại lên giường nằm quay mặt vào vách. {b}Ông không dỗ. Ông chỉ ngồi ở mép giường, nhìn vào tấm gương. Một lúc sau, tự nhiên bà bật cười. {c}Mẹ tôi không hiểu vì sao. Mẹ chỉ nhớ, chưa lần nào ông bà giận nhau quá một đêm.' }),
    canh('s06', { say: '{a}Ngủ với bà, tôi phải theo một lệ. Tôi nằm phía ngoài. Bà nằm phía trong, sát vách. {b}Chỗ giữa để trống, có một cái gối thêu đôi chim én, tối nào bà cũng vỗ cho phồng lên. {c}Bà dặn: {q}Con nằm đâu thì nằm. Chỗ giữa là chỗ của ông.' }),
    canh('s07', { say: '{a}Và bà luôn nằm quay mặt vào vách. Đêm nào cũng thế. {b}Treo gương đối diện giường, mà cả đời bà không nằm quay ra phía gương. {c}Trước khi tắt đèn, bà nói hai lần: ngủ đi. Một lần cho tôi. Một lần cho chỗ giữa.' }),
    canh('s07b', { say: '{a}Bà có một cái đài bán dẫn cũ, tối nào cũng mở nghe dự báo thời tiết, kể cả những hôm trời trong vắt. {b}Nghe đến tin áp thấp ngoài biển Đông, bà tắt đài, ngồi im rất lâu. {c}Tôi nhớ bố mẹ, có đêm nằm khóc. Bà không quay sang. Bà chỉ đưa một tay ra sau lưng, vỗ vỗ vào chân tôi, cho đến khi tôi ngủ.' }),
    canh('s08', { say: '{a}Một đêm đầu tháng Chín âm lịch, trời nóng, tôi ngủ say, lăn vào chỗ giữa. {b}Bà tôi bật dậy, kéo tôi ra, tay run bần bật. Lần đầu tiên tôi nghe bà quát: {q}Không phải chỗ của con! {c}Rồi bà ngồi vuốt lại cái gối, vuốt mãi, như vuốt lưng một người, đến gần sáng.' }),

    // ===== CHƯƠNG 2 =====
    canh('s09', { chapter: 'Chỗ giữa', say: '{a}Sau đêm ấy, tôi để ý nhiều thứ hơn. {b}Có những sáng, cái gối ở chỗ giữa lõm xuống, như có người vừa gối đầu. {c}Có sáng, dưới chân giường có mấy hạt cát biển, trong khi tối hôm trước bà đã quét sạch. Bà nhìn, rồi lặng lẽ quét đi.' }),
    canh('s09b', { say: '{a}Một đêm tôi tỉnh giấc vì lạnh. Gió biển lùa qua khe cửa. {b}Trong bóng tối, tôi nghe bà thì thầm, rất khẽ, về phía chỗ giữa: {q}Ông có lạnh không. {c}Sáng ra, mép chăn ở chỗ giữa được gấp lại gọn gàng, phủ lên cái gối thêu chim én, như có ai vừa đắp cho ai.' }),
    canh('s10', { say: '{a}Ban ngày, bà vẫn là bà ngoại của mọi đứa trẻ trong xóm. Bà nướng cá cho tôi ăn, kể chuyện con cá voi dạt vào bờ năm nào, cười rất to. {b}Chỉ có buổi tối, khi bà vỗ cái gối thêu chim én, mặt bà mới khác đi. {c}Như người đang đợi ai về muộn.' }),
    canh('s11', { say: '{a}Cuối tháng Chín, vợ ông Thìn nhà bên mất. Theo lệ làng, nhà nào có tang, gương trong xóm phải lấy vải phủ lại, kẻo hồn người mới mất đi lạc vào gương. {b}Cả xóm phủ gương. Riêng bà tôi không phủ. {c}Bà Nhiêu đầu xóm sang tận nhà mắng. Bà tôi chỉ nói: {q}Gương này mà phủ lại, người nhà tôi về không thấy đường.' }),
    canh('s12', { say: '{a}Đám tang xong, ông Thìn sang ngồi uống nước với bà. Ông Thìn với ông tôi ngày xưa cùng một tổ thuyền. {b}Tôi ngồi ngoài hiên, nghe ông Thìn hỏi rất khẽ: {q}Bà vẫn nằm quay vào vách à? {c}Bà tôi không trả lời. Ông Thìn thở dài, đứng dậy về.' }),
    canh('s13', { say: '{a}Hôm sau ra giếng, tôi nghe bà Nhiêu nói với mấy bà trong xóm, tưởng tôi không nghe. {b}Bà Nhiêu bảo: {q}Đêm ông Lưu đi, cả xóm nghe hai ông bà cãi nhau to lắm. {c}Thấy tôi, mấy bà im bặt, quay đi.' }),
    canh('s13b', { say: '{a}Tối ấy, tôi hỏi bà: sao bà treo gương đối diện giường mà không bao giờ nằm quay ra nhìn? {b}Bà im rất lâu. Rồi bà nói, giọng rất nhỏ: {q}Bà sợ. {c}Tôi hỏi bà sợ gì. Bà bảo: {q2}Sợ nhìn vào gương, chỉ thấy có một mình.' }),

    // ===== CHƯƠNG 3 =====
    canh('s14', { chapter: 'Mộ gió', say: '{a}Hôm sau tôi sang nhà ông Thìn, hỏi chuyện ông ngoại. {b}Ông Thìn dắt tôi ra đồi cát sau làng. Giữa bãi phi lao có một nấm cát nhỏ, cắm một tấm bia gỗ đã mục: Hồ Văn Lưu, 1935, 1983. {c}Ông Thìn bảo, đó là mộ gió. Người chết ngoài biển không tìm được xác, làng đắp mộ, chôn bộ quần áo, gọi hồn về nằm đấy.' }),
    canh('s15', { say: '{a}Ông Thìn bảo, mười sáu năm, bà tôi chưa ra mộ gió lần nào. Thanh minh không ra, giỗ cũng không ra. {b}Có lần ông hỏi, bà bảo: {q}Ông không nằm đấy. {c}Tối ấy tôi hỏi bà, thế ông nằm đâu. Bà nhìn lên tấm gương, không nói gì.' }),
    canh('s16', { say: '{a}Ông Thìn kể tiếp. Đêm mười hai tháng Mười năm 1983, cả xóm có ba thuyền định ra khơi. Chiều ấy trời có quầng, gió đổi hướng. {b}Ông tôi không muốn đi. Ông bảo với ông Thìn: {q}Trời này không đi được, để mai. {c}Vậy mà gần nửa đêm, ông lại vác lưới ra thuyền, một mình, không nói với ai câu nào.' }),
    canh('s17', { say: '{a}Đến sáng, bão vào. Hai thuyền kia quay về kịp. Thuyền ông tôi không về. {b}Người ta tìm ba ngày. Chỉ vớt được cái mái chèo, và cái nón của ông. {c}Ông Thìn bảo: {q}Ông ấy đã bảo để mai. Tôi không hiểu sao nửa đêm ông ấy lại đi.' }),
    canh('s17b', { say: '{a}Ông Thìn bảo, đêm ấy ông là người cuối cùng nhìn thấy ông tôi. Ông Thìn ra bến kéo thuyền lên cao, thấy ông Lưu đang đẩy thuyền xuống nước, một mình. {b}Ông Thìn gọi to: {q}Trời quầng thế này, đi đâu? {c}Ông tôi chỉ giơ tay vẫy, rồi chèo thẳng ra khơi, ngọn đèn bão trên mũi thuyền nhỏ dần, rồi tắt.' }),
    canh('s18', { say: '{a}Tôi đi về, đầu óc rối bời. Một người đã bảo để mai, tại sao nửa đêm lại đi? Và đêm ấy, ông bà cãi nhau chuyện gì? {b}Nếu là bạn, bạn sẽ hỏi thẳng bà, hay để bà giữ bí mật ấy đến hết đời? Hãy để lại suy nghĩ của bạn ở phần bình luận.' }),

    // ===== CHƯƠNG 4 =====
    canh('s19', { chapter: 'Đêm giỗ có bão', say: '{a}Mười hai tháng Mười năm ấy là giỗ ông. Bà làm mâm cơm, rồi đặt thêm một bát cơm, một đôi đũa ở đầu giường, ngay chỗ giữa. {b}Chiều, trời có quầng. Gió đổi hướng. Đài báo bão vào bờ lúc nửa đêm. {c}Bà tôi đứng ở cửa nhìn ra biển rất lâu, rồi bảo: {q}Y như năm ấy.' }),
    canh('s20', { say: '{a}Đêm đó gió rít qua mái ngói. Bà chèn cửa, thắp đèn dầu, rồi lên giường, nằm quay mặt vào vách như mọi đêm. {b}Bà nói hai lần: ngủ đi. Một lần cho tôi. Một lần cho chỗ giữa. {c}Tôi nằm phía ngoài, mắt mở thao láo, nghe biển gầm sau đồi cát.' }),
    canh('s20b', { say: '{a}Trước khi lên giường, bà ngồi trước tấm gương, chải tóc rất lâu. Bà búi lại tóc, cài cái trâm bạc, thứ mà ngày thường bà không bao giờ cài. {b}Bà lấy cái áo cánh màu xanh nhạt trong hòm ra mặc, cái áo đã sờn hết vai. {c}Mẹ tôi sau này bảo, đó là cái áo bà mặc ngày cưới.' }),
    canh('s21', { say: '{a}Gần một giờ sáng, đèn dầu tắt. Tôi ngồi dậy, định thắp lại. {b}Đúng lúc ấy, một tia chớp loé lên, rọi thẳng vào tấm gương. {c}Trong gương có hai người nằm. Bà tôi nằm quay mặt vào vách. Còn ở chỗ giữa, có một người nằm nghiêng, quay mặt về phía lưng bà.' }),
    canh('s22', { say: '{a}Chớp tắt. Tôi quay phắt lại. {b}Chỗ giữa trống trơn. Cái gối thêu chim én lõm xuống, ướt sũng. Tôi chạm tay vào. Nước lạnh, mặn chát, như nước biển. {c}Bà tôi vẫn nằm im. Nhưng vai bà rung lên từng hồi. Bà đang khóc, không thành tiếng.' }),
    canh('s23', { say: '{a}Tôi không dám nằm xuống nữa. Tôi ngồi co ro ở mép giường đến sáng. {b}Lúc trời rạng, tôi nghe tiếng bà trở mình. Lần đầu tiên sau mười sáu năm, bà tôi nằm quay mặt ra phía gương. {c}Bà nhìn vào gương rất lâu. Rồi bà cười, nước mắt chảy xuống gối: {q}Ông về rồi.' }),
    canh('s24', { say: '{a}Sáng ấy tôi lật cái gối lên xem. Vỏ gối đã khô, chỉ còn những hạt muối trắng li ti, đúng chỗ người ta gối đầu. {b}Tôi bảo bà đem giặt. Bà lắc đầu, ôm cái gối vào lòng. {c}Bà bảo: {q}Để đấy. Muối của ông.' }),

    // ===== CHƯƠNG 5 =====
    canh('s25', { chapter: 'Câu nói dở', say: '{a}Trưa ấy bão tan. Bà nấu nồi cháo cá, rồi gọi tôi ngồi xuống chiếu, ngay dưới tấm gương. {b}Bà bảo: {q}Con lớn rồi. Bà kể cho con nghe, để sau này có người biết. {c}Đó là lần duy nhất bà kể về đêm mười hai tháng Mười năm 1983.' }),
    canh('s26', { say: '{a}Năm ấy nhà vay nợ sửa lại cái thuyền bị bão đánh hỏng năm trước, lãi nặng. Chiều hôm ấy, chủ nợ đến tận nhà, nói những lời rất khó nghe. {b}Tối, ông bảo trời có quầng, để mai đi. Bà giận, nói một câu mà mười sáu năm bà không quên: {q}Ông không đi thì để mẹ con tôi đi ăn mày. {c}Rồi bà lên giường, nằm quay mặt vào vách.' }),
    canh('s27', { say: '{a}Ông ngồi ở mép giường rất lâu. Rồi ông nói với lưng bà một câu. Câu ấy dài, bà nghe không rõ, vì bà đang khóc, và vì bà không muốn nghe. {b}Bà không quay lại. {c}Gần nửa đêm, bà nghe tiếng ông vác lưới ra cửa. Bà vẫn không quay lại.' }),
    canh('s27b', { say: '{a}Sáng hôm sau bão vào. Bà chạy ra biển, đứng trên đồi cát suốt ba ngày người ta đi tìm. {b}Khi làng đắp mộ gió, bà không ra. Người làng bảo bà cứng lòng, chồng chết không rơi một giọt nước mắt. {c}Bà bảo tôi: {q}Bà không ra, vì bà chưa nghe hết câu ông nói. Chưa nghe hết, thì ông chưa đi được.' }),
    canh('s28', { say: '{a}Bà bảo, ông treo tấm gương đối diện giường, không phải để soi. {b}Hồi mới cưới, ông bảo: {q}Em có giận, có quay mặt vào vách, anh nhìn vào gương vẫn thấy mặt em. {c}Đêm ấy, ông ngồi nhìn vào gương, thấy bà khóc. Bà biết ông thấy. Mà bà vẫn không quay lại.' }),
    canh('s29', { say: '{a}Mười sáu năm, đêm nào bà cũng nằm quay mặt vào vách, đúng như đêm ấy. {b}Bà bảo, bà nằm như thế để nếu ông có về, ông thấy bà vẫn ở chỗ cũ, và ông nói nốt câu ấy. {c}Tấm gương bà không cho gỡ, để ông còn nhìn thấy mặt bà.' }),
    canh('s29b', { say: '{a}Còn chỗ giữa, bà bảo, là chỗ ông ngồi đêm ấy, ở mép giường, nói với lưng bà. {b}Bà để trống chỗ ấy mười sáu năm, để ông có chỗ ngồi mà nói nốt. {c}Bà vuốt cái gối thêu chim én, bảo: {q}Cái gối này bà thêu tặng ông ngày cưới. Ông gối nó hai mươi tư năm.' }),
    canh('s30', { say: '{a}Tôi hỏi bà: {q}Đêm qua ông có nói không, bà? {b}Bà gật đầu. {c}Tôi hỏi ông nói gì. Bà chỉ cười, vuốt cái gối thêu đôi chim én, không trả lời. Đến tận lúc mất, bà không nói câu ấy cho ai biết.' }),

    // ===== CHƯƠNG 6 =====
    canh('s31', { chapter: 'Tấm vải phủ gương', say: '{a}Từ hôm ấy, bà tôi ngủ quay mặt ra phía gương. Bà ra mộ gió thắp hương, lần đầu tiên sau mười sáu năm. {b}Bà bảo với ông Thìn: {q}Giờ thì ông nằm đâu cũng được. {c}Hết năm học, bố mẹ đón tôi vào Bình Dương. Bà tiễn tôi ra tận đầu làng, tay ôm cái gối thêu chim én.' }),
    canh('s32', { say: '{a}Những năm sau, bà viết thư cho tôi bằng thứ chữ to, run run. Thư nào cuối cũng có một dòng: ông vẫn khoẻ. {b}Mẹ tôi đọc thư, lắc đầu. Tôi thì hiểu. {c}Bà tôi không còn nằm quay mặt vào vách nữa.' }),
    canh('s33', { say: '{a}Bà tôi mất năm 2006, sáu mươi bảy tuổi, trong giấc ngủ, nằm quay mặt ra phía gương. {b}Theo lệ, nhà có tang phải phủ gương. Mẹ tôi lấy một tấm vải trắng, phủ lên tấm gương khung chim én. {c}Tôi đứng nhìn. Tôi nhớ câu bà nói năm nào: gương mà phủ lại, người nhà về không thấy đường.' }),
    canh('s34', { say: '{a}Sáng hôm sau, tấm vải trắng không còn trên gương. {b}Nó nằm gấp vuông vức trên cái gối thêu đôi chim én, ở chỗ giữa giường. {c}Mẹ tôi hỏi cả nhà. Không ai nhận đã gỡ. Mẹ tôi đứng nhìn tấm gương rất lâu, rồi bảo: {q}Thôi, để ông bà nhìn nhau.' }),
    canh('s35', { say: '{a}Đám tang xong, cả nhà bàn nên đắp mộ cho bà ở đâu. Mẹ tôi muốn đưa bà vào nghĩa trang làng. {b}Ông Thìn khi ấy đã ngoài bảy mươi, chống gậy sang, chỉ ra đồi cát: {q}Đắp cạnh mộ gió. Để ông bà nằm cạnh nhau. {c}Bây giờ trên đồi phi lao có hai nấm mộ. Một nấm có người nằm. Một nấm chỉ có bộ quần áo cũ.' }),

    // ===== CHƯƠNG 7 =====
    canh('s36', { chapter: 'Người treo gương', say: '{a}Năm nay tôi ba mươi chín tuổi. Nhà bà ngoại vẫn còn, con trai ông Thìn trông nom giúp. {b}Tấm gương vẫn treo đúng chỗ ấy, không ai gỡ, cũng không ai phủ. Trên giường, vẫn có cái gối thêu đôi chim én ở chỗ giữa. {c}Anh ấy bảo, mùa bão nào, sáng ra mặt gương cũng mờ hơi nước, đúng chỗ ngang tầm một người nằm.' }),
    canh('s37', { say: '{a}Năm tôi cưới vợ, tôi treo một tấm gương đối diện giường cưới. Mẹ tôi mắng, bảo tôi rước ma vào nhà. {b}Tôi chỉ cười: {q}Treo đấy để sáng nào mở mắt, con cũng thấy mặt vợ con. {c}Vợ tôi không hiểu. Mẹ tôi thì im lặng rất lâu, rồi quay đi lau nước mắt.' }),
    canh('s38', { tail: 2.5, say: '{a}Các cụ kiêng treo gương đối diện giường, sợ hồn người ngủ lạc vào gương. {b}Bà ngoại tôi treo đúng chỗ ấy bốn mươi năm, để người kia còn nhìn thấy mặt mình. {c}Chỉ có một điều đến giờ tôi vẫn không biết: đêm bão năm ấy, ông tôi đã nói nốt câu gì, mà sáng ra, bà quay lại được.' }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: rằm tháng Bảy, các cụ cúng cô hồn ngoài ngõ, lũ trẻ trong xóm ùa vào giật đồ cúng. Năm tôi tám tuổi, có một đứa trẻ lạ không giật gì cả, chỉ ngồi ăn hết bát cháo trắng. Bà tôi nhìn nó rất lâu, rồi dặn cả nhà: từ nay năm nào cũng nấu dư một bát.',
      title: 'Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo',
      hook: 'Đứa trẻ lạ không giật gì, chỉ ăn hết bát cháo trắng.',
      art: (k) => h4.artNext?.(k),
    }),
    subScene({
      say: '{q}Nếu là bà tôi, bạn có giữ tấm gương ấy suốt bốn mươi năm, hay gỡ xuống để quên đi? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Nếu là bà tôi, bạn giữ tấm gương hay gỡ xuống để quên?',
      art: (k) => h4.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng.
export default doc(video, { post: (k) => sepia(k, 0.72) });
