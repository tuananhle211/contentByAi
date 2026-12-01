// Nhân Gian Chưa Kể — Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 178. Khung (khác 178 bát cháo + người lạ, 172 thói quen đêm, 168 lỗi lầm người kể):
// MỘT ĐIỀU KIÊNG duy nhất (huýt sáo ban đêm) + MỘT TÍN HIỆU CŨ (câu sáo gọi – đáp, ngọn đèn ở cửa sổ) mà người kể vô tình đánh thức.
// Luật 28/11/2026: tình tiết mạnh nhất trong 3 giây đầu · 2.300–2.700 chữ · móc mới mỗi 90–120 giây · không giới thiệu kênh · khung lấp kín 9:16.
// Chân thật: làng ven sông Luộc (Hưng Yên), đèn Hoa Kỳ, bằng Tổ quốc ghi công, hầm bí mật dưới bụi tre thời chống Pháp, đò ngang.
// Đúng MỘT khoảnh khắc "không thể": tấm ván cầu ao lún xuống + vệt chân trần ướt (chỉ người kể thấy, đèn pin).
// Âm thật: tiếng huýt sáo tổng hợp trong scripts/sfx.mjs (huyt = câu đầu, huyt2 = câu sau có đuôi láy, huyt2dai, huytbe, huytgia, loi = lội nước).
// KHUNG DỌC 1080×1920 (doc()). Chế độ song song: lời ở đây, hình ở hinh-1..5.js, bộ hình chung ở chung.js.
import * as thumbs from '/videos/181-huyt-sao-ban-dem/thumbs.js';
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
    title: 'Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối',
    description: `Các cụ bảo, huýt sáo ban đêm là gọi ma về. Năm tôi mười tuổi, tôi lén huýt một câu sáo ngoài bờ ao, và trong bụi tre có người huýt tiếp câu sau, đúng cái điệu cả làng chỉ một người huýt được. Người ấy đã chết bốn mươi lăm năm.

Ông nội tôi cấm cả nhà huýt sáo vào ban đêm, và tối nào cũng thắp một ngọn đèn dầu ở cửa sổ, trông ra bụi tre đầu ao. Phải đến đêm tôi nghe tiếng lội nước giữa ao, tôi mới bắt đầu hiểu ông đang canh ai.`,
    footer: `📖 Truyện hư cấu dựa trên điều kiêng huýt sáo ban đêm trong dân gian và ký ức thời kháng chiến chống Pháp ở đồng bằng Bắc Bộ. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Cúng Cô Hồn', '178-cung-co-hon-bat-chao-du'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['huýt sáo ban đêm', 'huýt sáo vào ban đêm', 'không được huýt sáo vào ban đêm', 'kiêng huýt sáo ban đêm', 'điều kiêng kỵ dân gian', 'truyện ma làng quê', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'chuyện ông nội', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'huytsao', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU (niềm tin + tình tiết mạnh nhất trong 3 giây đầu; tiếng huýt sáo thật; không năm, không địa danh, không tên) =====
    canh('s01', {
      lead: 0.15,
      say: [
        { text: '{a}Các cụ bảo, huýt sáo ban đêm là gọi ma về. {b}Tôi huýt một câu,', pause: 2.3 },
        { text: '{c}và trong bụi tre, có người huýt tiếp câu sau.', pause: 3.2 },
        '{d}Câu sau ấy, cả làng chỉ một người huýt được. {e}Người ấy đã chết bốn mươi lăm năm.',
      ],
      sfx: [['huyt', ['c', -2.28], 0.9], ['huyt2', ['d', -3.3], 0.9]],
    }),
    canh('s02', { say: '{a}Ông tôi cấm cả nhà huýt sáo sau khi trời tối. Cả đời ông chỉ đánh con đúng một lần: đánh bố tôi, vì một câu huýt sáo. {b}Vậy mà tối ấy nghe tôi kể, ông không đánh tôi. Ông buông đôi đũa, hỏi rất khẽ: {q}Nó huýt thế nào? Huýt lại cho ông nghe. {c}Phải rất lâu sau, tôi mới hiểu vì sao bốn mươi lăm năm, tối nào ông cũng thắp một ngọn đèn dầu ở cửa sổ, trông ra bụi tre.' }),

    // ===== CHƯƠNG 1 (≤ 70 giây dựng nhà, biến cố chính trước phút 2) =====
    canh('s03', { chapter: 'Ngọn đèn ở cửa sổ', say: '{a}Tháng Chạp năm 1998, tôi mười tuổi. Nhà tôi ở một làng ven sông Luộc, Hưng Yên. Sau nhà là cái ao, đầu ao có một bụi tre gai rất to. {b}Ông tôi hiền, ít nói, nhưng có một luật không ai được phạm: trời tối rồi, không ai được huýt sáo. {c}Ông bảo, các cụ dạy thế. Huýt sáo ban đêm là gọi ma về.' }),
    canh('s04', { say: '{a}Năm bố tôi mười hai tuổi, một chiều nhá nhem, bố ngồi ở cầu ao huýt sáo. Ông tôi lao ra, bẻ một cành tre, quất ba roi. {b}Từ đấy, bố chỉ dám huýt ngoài đồng, xa nhà, đúng một câu bảy nốt, học lỏm của ông Cửu lái đò. {c}Bố bảo câu ấy còn một câu sau, nhưng không ai huýt được. Tôi theo bố ra đồng, nghe mãi, thuộc lúc nào không biết.' }),
    canh('s05', { say: '{a}Tối nào ông tôi cũng làm một việc. Trời vừa sẩm, ông thắp ngọn đèn dầu, đặt lên bậu cửa sổ buồng, trông thẳng ra bụi tre đầu ao. {b}Nhà có điện rồi, ông vẫn thắp, đèn cháy đến sáng. {c}Có lần mẹ tôi tiện tay thổi tắt. Ông dậy thắp lại, rồi ngồi canh ngọn đèn ấy đến sáng.' }),
    canh('s06', { say: '{a}Trên bàn thờ nhà tôi có tấm bằng Tổ quốc ghi công của ông Út Lành, em ruột ông tôi. {b}Ông Út làm liên lạc cho du kích, mười sáu tuổi bị lính bốt bắt ở bến đò, rồi không về nữa. Ông tôi chỉ kể có thế. {c}Giỗ ông Út là ngày mười sáu tháng Chạp. Và đúng tối giỗ năm ấy, tôi đã huýt câu sáo của bố.' }),

    // ===== CHƯƠNG 2 =====
    canh('s07', { chapter: 'Câu sau trong bụi tre', tail: 3, say: '{a}Chiều giỗ, khách về hết. Ông tôi uống mấy chén rượu, ngồi lặng bên mâm. {b}Mẹ sai tôi bưng chồng bát ra cầu ao rửa. Trời đã sẩm hẳn. Ngọn đèn của ông đã thắp trên cửa sổ, hắt một vệt vàng xuống mặt ao. {c}Bên kia, bụi tre đen sì. Tôi sợ. Và cho đỡ sợ, tôi làm đúng cái việc ông cấm.', sfx: [['huyt', ['end', 0.3], 0.9]] }),
    canh('s08', {
      say: [
        { text: '{a}Huýt xong, tôi cúi xuống rửa tiếp. {b}Bên kia ao, trong bụi tre, có tiếng huýt sáo vọng ra. Không phải câu đầu. Là câu sau.', pause: 3.7 },
        '{c}Năm nốt đi xuống, rồi một cái đuôi láy rất dài, vút lên như tiếng chim. Tôi chưa nghe ai huýt như thế bao giờ. {d}Tôi đứng chết trân. Bụi tre không động một cành lá.',
      ],
      sfx: [['huyt2', ['c', -3.65], 0.9]],
    }),
    canh('s09', { say: '{a}Tôi bỏ cả chồng bát, chạy vào nhà, kể một hơi. Bố quát: đã bảo không được huýt sáo. Mẹ bảo: chim nó kêu, ma quỷ gì. {b}Chỉ có ông tôi là không nói gì. Ông đặt đôi đũa xuống, nhìn tôi, rồi hỏi rất nhỏ: {q}Nó huýt thế nào? Huýt lại cho ông nghe.' }),
    canh('s10', {
      say: [
        { text: '{a}Tôi huýt lại câu sau. Cái đuôi láy thì tôi không làm được, chỉ được mấy nốt đầu.', pause: 2.2 },
        '{b}Ông nghe hết, mặt trắng ra. Ông đứng dậy, đi thẳng vào buồng. {c}Đêm ấy ông không ngủ. Ông ngồi bên cửa sổ, hai tay khum quanh ngọn đèn như sợ gió thổi tắt, mắt nhìn ra bụi tre đến sáng.',
      ],
      sfx: [['huytbe', ['b', -2.15], 0.8]],
    }),
    canh('s11', { say: '{a}Sáng hôm sau, bố gọi tôi ra ngõ, hỏi lại từng nốt. Rồi bố bảo: câu sau ấy là câu của ông Út. {b}Ngày xưa ông Út huýt sáo hay nhất làng, nhại được cả tiếng chim. Ông Cửu bảo, cái đuôi láy ấy cả làng không ai bắt chước được. {c}Bố nói thêm, rất khẽ: cái câu năm xưa bố huýt ở cầu ao, rồi bị ông đánh, chính là câu đầu.' }),
    canh('s12', { say: '{a}Mẹ bảo chim. Bố bảo chắc đứa trẻ nhà nào nấp trong tre trêu tôi. {b}Nhưng đứa trẻ nào biết câu sau, khi cả làng không ai biết? {c}Và sao ông tôi lại hỏi "nó huýt thế nào", như thể ông biết người huýt là ai? {d}Tôi quyết định huýt thêm một lần nữa.' }),

    // ===== CHƯƠNG 3 =====
    canh('s13', { chapter: 'Tiếng lội nước', tail: 3, say: '{a}Tối hai mươi ba tháng Chạp, cúng ông Công ông Táo xong, ông tôi đi nằm sớm. {b}Tôi lẻn ra cầu ao, tay cầm cái đèn pin của bố, không dám bật. Ngọn đèn của ông vẫn sáng trên cửa sổ. {c}Tôi hít một hơi, huýt câu đầu.', sfx: [['huyt', ['end', 0.3], 0.9]] }),
    canh('s14', {
      say: [
        { text: '{a}Lần này bụi tre trả lời ngay. Câu sau, với cái đuôi láy dài.', pause: 3.7 },
        '{b}Rồi tôi nghe một tiếng khác: tiếng lội nước. Có ai đó đang lội từ gốc tre ra, chậm rãi, từng bước, về phía cầu ao. Về phía tôi. {c}Mặt ao gợn lên từng vòng. Tôi đứng cứng người, không bật nổi cái đèn pin.',
      ],
      sfx: [['huyt2', ['b', -3.65], 0.9], ['loi', ['b', 2.2], 0.75]],
    }),
    canh('s15', { say: '{a}Tiếng lội nước ra đến giữa ao thì dừng lại. Dừng rất lâu. {b}Rồi nó quay đi, từng bước, từng bước, lội ngược về phía bụi tre, rồi im hẳn. {c}Lúc ấy tôi mới để ý: chỗ nó dừng, đúng là chỗ ánh đèn của ông hắt xuống mặt ao.', sfx: [['loi', ['b', 0], 0.45]] }),
    canh('s16', { say: '{a}Tôi chạy vào nhà. Ông tôi không ngủ. Ông đứng ở cửa sổ buồng, hai tay khum quanh ngọn đèn, vặn bấc lên thật cao. {b}Ông không quay lại, chỉ nói: {q}Mày còn huýt nữa thì nó lại về. {c}Tôi hỏi: nó là ai hả ông? Ông không trả lời. Ông đứng đấy canh ngọn đèn, đến sáng.' }),
    canh('s17', { say: '{a}Sáng ra, tôi ra bờ ao. Lớp bèo tấm phủ kín mặt ao bị rẽ ra một vệt, từ gốc tre thẳng ra giữa ao. {b}Đến giữa ao, vệt bèo dừng lại, rồi vòng ngược về gốc tre. {c}Bố bảo, chắc con rái cá. Làng tôi mấy chục năm nay chưa ai thấy con rái cá nào.' }),
    canh('s18', { say: '{a}Nếu là bạn, nghe bụi tre huýt trả lời, rồi nghe tiếng lội nước tiến về phía mình, bạn có dám huýt thêm lần nữa không? Hãy để lại câu trả lời của bạn. {b}Còn tôi, tôi không dám huýt nữa. Tôi đi tìm người duy nhất trong làng còn huýt được câu đầu: ông Cửu lái đò.' }),

    // ===== CHƯƠNG 4 =====
    canh('s19', { chapter: 'Ông lái đò', say: '{a}Ông Cửu chở đò ngang sông Luộc đã bốn chục năm. Ông trạc tuổi ông Út, gầy đen, tai trái nghe không rõ. {b}Chống đò, ông hay huýt câu đầu ấy. Huýt xong, bao giờ ông cũng ngừng sào một lúc, như đợi. {c}Tôi ngồi đò sang sông, rồi ngồi đò về, đợi đến lúc đò vắng khách mới dám hỏi.', sfx: [['huytgia', ['b', 1.2], 0.35]] }),
    canh('s20', { say: '{a}Tôi hỏi: câu sau của câu sáo ấy, ông có huýt được không? {b}Ông Cửu dừng sào: {q}Cái đuôi ấy chỉ thằng Lành huýt được. Tao tập cả đời không ra. {c}Tôi hỏi: tối hôm giỗ ông Út, ông có ra bụi tre nhà cháu không? Ông nhìn tôi rất lâu: {q2}Tối ấy tao ngồi đò đến khuya. Cả bến biết.' }),
    canh('s21', { say: '{a}Tôi kể chuyện tiếng lội nước, chuyện ông tôi canh ngọn đèn. Ông Cửu nghe xong, ngồi thụp xuống mạn đò. {b}Tôi bảo: ông cháu kể, ông Út bị bắt ở bến đò này. {c}Ông Cửu nhìn xuống nước, nói một câu tôi nhớ đến bây giờ: {q}Không phải bến đò. Thằng Lành bị bắt ở bờ ao nhà mày.' }),
    canh('s22', { say: '{a}Tôi hỏi: sao ông biết? Ông Cửu không trả lời. Ông chống đò sang bờ bên kia, bỏ tôi đứng trên bến. {b}Cả đường về, tôi chỉ nghĩ một câu: nếu ông Út bị bắt ở bờ ao nhà tôi, sao bốn mươi lăm năm, ông tôi lại bảo cả làng là ở bến đò?' }),
    canh('s23', { say: '{a}Hai mươi bảy Tết, tôi giúp bà lau bàn thờ. Tôi nhấc tấm bằng của ông Út xuống, tấm bìa sau khung bung ra. {b}Mặt sau tấm bằng có một dòng chữ viết bút chì, nét chữ run run của ông tôi. Chỉ có bốn chữ: {q}Anh gọi em về. {c}Bà tôi mắt kém, không đọc được. Bà bảo tôi cài lại cho khéo, kẻo ông biết.' }),
    canh('s24', { say: '{a}Ra Giêng, ông tôi ốm một trận, sốt li bì. {b}Đêm thứ hai, tôi ngồi quạt cho ông, nghe ông nói mê, giọng như một người trai trẻ: {q}Đừng về. Có đèn. Đừng về. {c}Sáng hôm sau ông tỉnh, gọi tôi lại: {q2}Mày đi hỏi ông Cửu rồi phải không? Ngồi xuống đây.' }),

    // ===== CHƯƠNG 5 (hồi tưởng 1953) =====
    canh('s25', { chapter: 'Đêm mười sáu tháng Chạp', say: '{a}Ông kể, năm 1953, ông hai mươi tuổi, ông Út mười sáu. Ông Út làm liên lạc, đêm mới dám về nhà. Dưới gốc bụi tre đầu ao có một cái hầm bí mật, ông Út về thì nấp ở đấy trước. {b}Trong nhà yên, ông ra cầu ao huýt câu đầu. Ông Út huýt trả câu sau, rồi mới lội qua ao về. {c}Nhà có động, cụ tôi thắp ngọn đèn đặt ở cửa sổ buồng. Thấy đèn, ông Út phải bỏ đi.' }),
    canh('s26', { say: '{a}Đêm mười sáu tháng Chạp năm ấy, lính bốt về phục trong nhà từ chập tối. Không biết ai đã báo cho chúng chuyện huýt sáo. {b}Chúng giữ cụ tôi trong nhà. Thằng đội dí súng vào lưng ông tôi, đẩy ra cầu ao: {q}Huýt đi. Không huýt, tao đốt nhà. {c}Ông bảo, ông đứng ở cầu ao rất lâu, quay lưng vào nhà. Trong nhà là mẹ ông.' }),
    canh('s27', {
      say: [
        { text: '{a}Rồi ông huýt. Câu đầu.', pause: 2.6 },
        { text: '{b}Bụi tre im rất lâu. Lâu đến mức ông đã mừng, tưởng em mình không về. {c}Rồi câu sau vọng ra, với cái đuôi láy dài hơn mọi khi.', pause: 5.1 },
        '{d}Rồi tiếng lội nước. Ông Út vừa lên đến cầu ao thì lính ập ra. {e}Lúc bị dẫn đi, ông Út chỉ quay lại nhìn ông một cái. Không nói gì.',
      ],
      sfx: [['huyt', ['b', -2.5], 0.85], ['huyt2dai', ['d', -5.05], 0.85], ['loi', ['d', 0.2], 0.5]],
    }),
    canh('s28', { say: '{a}Ông Út không về nữa. Hòa bình rồi, người ta bảo ông Út chết ngay mùa đông năm ấy, trong bốt. Không ai trả xác. {b}Ông tôi bảo với cả làng, em mình bị bắt ở bến đò. Cụ tôi mất năm sau đấy, chưa từng nhắc lại đêm ấy. {c}Ông bảo tôi: {q}Ông không dám nói. Chính ông huýt gọi nó về.' }),
    canh('s29', { say: '{a}Lúc lính dẫn ông Út đi, ông mới quay lại nhìn nhà. Ngọn đèn đã sáng trên cửa sổ buồng. {b}Ông tin rằng cụ thắp đèn muộn quá. Giá đèn sáng sớm hơn một chút, em ông đã thấy, đã không về. {c}Từ đấy, tối nào ông cũng thắp ngọn đèn ấy, từ lúc trời sẩm đến sáng, cho em thấy mà quay đi. Để không bao giờ muộn nữa.' }),
    canh('s30', { say: '{a}Và ông cấm cả nhà huýt sáo sau khi trời tối. Ông bảo, hôm bố tôi huýt câu đầu ở cầu ao, ông nghe như chính mình đêm ấy đang gọi em. {b}Ông nắm tay tôi, tay ông lạnh ngắt: {q}Mày huýt, nó trả lời mày. Bốn mươi lăm năm rồi, nó vẫn nghe tiếng gọi là về. {c}Đêm ấy tôi nằm mãi không ngủ. Có một câu ông Cửu vẫn chưa trả lời tôi: sao ông ấy biết.' }),

    // ===== CHƯƠNG 6 =====
    canh('s31', { chapter: 'Cái đuôi láy', say: '{a}Sáng hôm sau, tôi ra bến đò, kể hết cho ông Cửu: cái hầm, ngọn đèn, câu huýt sáo dưới họng súng. {b}Ông Cửu nghe xong, mặt méo đi: {q}Ông mày tưởng thế à? Bốn mươi lăm năm, ông mày tưởng thế à? {c}Chiều hôm ấy, ông Cửu buộc đò, đi bộ theo tôi về nhà.' }),
    canh('s32', { say: '{a}Hai ông già ngồi ở cầu ao, mỗi người một đầu tấm ván. Trời đã sẩm, ngọn đèn đã thắp trên cửa sổ. {b}Ông Cửu nói: {q}Đêm ấy, tôi nấp cùng thằng Lành dưới hầm. {c}Ông tôi quay phắt lại. Bốn mươi lăm năm, ông không hề biết đêm ấy còn có người thứ hai.' }),
    canh('s33', { say: '{a}Ông Cửu kể, hai đứa mười sáu tuổi, cùng làm liên lạc. Ngọn đèn trên cửa sổ sáng từ lúc lính vừa vào nhà, trước khi ông tôi huýt rất lâu. {b}Thằng Lành thấy đèn. Rồi nó nghe anh nó huýt. {c}Nó nắm tay ông Cửu, bảo: {q}Anh tao bị ép rồi. Tao không ra, chúng nó đốt nhà. Mày bò ra lối sau mà chạy.' }),
    canh('s34', { say: '{a}Rồi ông Út huýt trả câu sau. Cái đuôi láy dài hơn mọi khi, dài mãi. {b}Ông Cửu bảo, đến bây giờ ông mới hiểu: nó láy dài, để ông kịp bò ra khỏi bụi tre mà lính không nghe thấy. {c}Ông Cửu ôm mặt: {q}Tôi chạy. Bốn mươi lăm năm tôi không dám nói, vì tôi chạy. Nói ra, người ta lại bảo tôi chỉ điểm.' }),
    canh('s35', { say: '{a}Ông tôi ngồi im rất lâu. Rồi ông nói, như nói với chính mình: {q}Nó thấy đèn. Nó biết. {b}Bốn mươi lăm năm, ông tin mình đã lừa em về chỗ chết. Hóa ra em ông không bị lừa. Ông Út thấy đèn, biết anh bị ép, và tự lội về, để cứu mẹ, cứu anh, cứu cả bạn. {c}Câu huýt sáo ông sợ suốt nửa đời, hóa ra là câu cuối cùng em ông nói với ông.' }),
    canh('s36', { tail: 3.2, say: '{a}Tối hôm ấy, lần đầu tiên sau bốn mươi lăm năm, ông tôi tự tay thổi tắt ngọn đèn trên cửa sổ. {b}Ông ra cầu ao. Ông Cửu đứng một bên, tôi đứng một bên, cầm cái đèn pin. {c}Ông tôi huýt câu đầu. Tiếng sáo run run, hụt hơi, của một ông già sáu mươi lăm tuổi.', sfx: [['huytgia', ['end', 0.3], 0.9]] }),
    canh('s37', {
      say: [
        { text: '{a}Bụi tre im rất lâu. Ông Cửu đứng sát cạnh tôi, môi mím chặt. {b}Rồi câu sau vọng ra, với cái đuôi láy dài.', pause: 3.7 },
        '{c}Rồi tiếng lội nước. Lần này không có ngọn đèn nào. Tiếng lội nước đi qua giữa ao, không dừng lại, đi thẳng về phía cầu ao.',
      ],
      sfx: [['huyt2', ['c', -3.65], 0.9], ['loi', ['c', 0.4], 0.8]],
    }),
    canh('s38', { say: '{a}Tấm ván cầu ao dưới chân chúng tôi lún xuống một cái, như có người vừa bước lên. {b}Ông tôi nói, giọng rất bình thường, như bốn mươi lăm năm trước vẫn nói mỗi đêm: {q}Về rồi à. Vào nhà đi em. {c}Ông Cửu quay mặt đi. Ông tôi nhắm mắt. Chỉ mình tôi bật đèn pin. Trên cầu ao không có ai. {d}Chỉ có một vệt chân trần ướt nước, nhỏ như chân một đứa con trai mười sáu tuổi, đang khô dần trên tấm ván.', sfx: [['creak', ['a', 0.6], 0.45]] }),
    canh('s39', {
      tail: 7.6,
      say: '{a}Ông tôi sống thêm gần ba năm nữa, không thắp đèn thêm một đêm nào. Ông mất mùa đông năm 2001, trong giấc ngủ. {b}Nhà tôi bây giờ không ai cấm huýt sáo nữa, cũng không ai huýt câu ấy nữa. {c}Các cụ bảo, huýt sáo ban đêm là gọi ma về. Vậy mà đêm mười sáu tháng Chạp nào đi qua bờ ao, tôi vẫn nghe trong bụi tre có hai người huýt sáo. {d}Một câu đầu run run, hụt hơi. Một câu sau, có cái đuôi láy rất dài.',
      sfx: [['huytgia', ['end', 0.6], 0.4], ['huyt2', ['end', 3.6], 0.4]],
    }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ kiêng phơi quần áo qua đêm, sợ người khuất mượn mặc. Có một đêm, mẹ tôi quên cái áo của bố ngoài dây phơi. Sáng ra, cái áo ướt sũng, có mùi nước sông, trong túi áo có một nắm cát. Đêm ấy trời không mưa.',
      title: 'Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi',
      hook: 'Đêm ấy trời không mưa. Sáng ra cái áo ướt sũng.',
      art: (k) => h5.artNext?.(k),
    }),
    subScene({
      say: '{q}Dưới họng súng, giữa mẹ và em, ông tôi đã huýt câu sáo ấy. Nếu là bạn, bạn có huýt không? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Giữa mẹ và em, ông tôi đã huýt. Nếu là bạn, bạn có huýt không?',
      art: (k) => h5.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc (lấp kín 9:16 bằng fillBars) + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng.
export default doc(video, { post: (k) => sepia(k, 0.72) });
