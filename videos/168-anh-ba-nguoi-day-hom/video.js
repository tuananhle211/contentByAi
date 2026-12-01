// Nhân Gian Chưa Kể — Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 165. Khung (khác 165 báo mộng + kỷ vật đào lên, 142 tiếng gõ lặp lại, 133 tự điều tra):
// MỘT LỖI LẦM của người kể (lén viết thư theo địa chỉ trên con dấu) kéo một người lạ từ quá khứ tới cổng nhà. Không điều cấm.
// Hook 0–20 giây (người dùng 25/11: "20s phải thật cuốn hút"): khung đầu là tấm ảnh hai mặt nhoè; niềm tin "người đứng giữa
// chết trước" → mẹ kiêng cả đời → vậy mà mẹ đứng giữa, mẹ vẫn sống → hai mặt hai bên nhoè như bị nước ngấm.
// Hướng CHÂN THẬT: đò ngang sông Luộc lật trong dông (1985), tiếng "mang dớp" ở làng, đổi tên bỏ đi, nhà máy dệt Nam Định,
// hiệu ảnh giữ phim gốc, làm chứng minh thư năm 14 tuổi. Cái rợn nhỏ, chối được: vũng nước dưới chân hòm, gấu quần ướt
// mỗi rằm tháng Sáu, hai vệt mờ trên vai áo trong ảnh năm 2026. Đúng MỘT khoảnh khắc "không thể": ảnh in lại từ phim gốc,
// hai cô gái hai bên đang nắm tay mẹ — mẹ nhớ chắc hôm ấy không ai nắm tay ai.
// KHUNG DỌC 1080×1920 (từ 24/11/2026): cảnh vẽ trên thế giới ngang 1920×1080, doc() chiếu vào khung dọc.
import * as thumbs from '/videos/168-anh-ba-nguoi-day-hom/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm',
    description: `Các cụ kiêng chụp ảnh ba người, vì ai đứng giữa, người ấy chết trước. Mẹ tôi kiêng cả đời, nhà ba người mà chưa từng có một tấm ảnh chung. Vậy mà dưới đáy hòm của mẹ có một tấm ảnh ba cô gái. Mẹ đứng giữa, mẹ vẫn sống. Hai cô hai bên, mặt nhoè hết như bị nước ngấm.

Sau lưng ảnh, mẹ chỉ viết bốn chữ: chỉ còn mình em. Tôi giấu mẹ viết một lá thư. Hai tuần sau, có một bà cụ lạ đứng ở cổng, gọi mẹ tôi bằng một cái tên cả phố chưa ai từng nghe.`,
    footer: `📖 Truyện hư cấu dựa trên điều kiêng chụp ảnh ba người trong dân gian Việt. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Báo Mộng', '165-bao-mong-duoi-goc-khe'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['chụp ảnh ba người', 'kiêng chụp ảnh 3 người', 'chụp ảnh 3 người có sao không', 'người đứng giữa', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'bí mật của mẹ', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'anhbanguoi', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU (0–20 giây: khung đầu là tấm ảnh; niềm tin + cú bẻ; không năm, không địa danh) =====
    canh('s01', { lead: 0.15, say: '{a}Các cụ kiêng chụp ảnh ba người: ai đứng giữa, người ấy chết trước. {b}Mẹ tôi kiêng cả đời. Nhà ba người, chưa từng có một tấm ảnh chung. {c}Vậy mà dưới đáy hòm của mẹ, tôi tìm thấy một tấm ảnh ba cô gái. {d}Mẹ đứng giữa. Mẹ vẫn sống. {e}Còn hai cô hai bên, mặt nhoè hết, như bị nước ngấm.' }),
    canh('s02', { say: '{a}Sau lưng ảnh, chữ mẹ tôi, chỉ bốn chữ: {q}Chỉ còn mình em. {b}Tôi hỏi hai cô ấy là ai. Mẹ bảo không quen. {c}Tôi giấu mẹ, viết một lá thư. Hai tuần sau, có một bà cụ lạ đứng ở cổng nhà tôi, gọi mẹ tôi bằng một cái tên mà cả phố chưa ai từng nghe.' }),
    // s03 (lời giới thiệu kênh + mời đăng ký ở giây ~33) bỏ ngày 27/11 theo skill hook-20-giay; cuối video vẫn có subScene.

    // ===== CHƯƠNG 1 =====
    canh('s04', { chapter: 'Nhà ba người', say: '{a}Nhà tôi ở một thị trấn nhỏ ở Nam Định, sát nhà máy dệt. Bố tôi là thợ máy, mẹ tôi là công nhân dệt, ca ba. Năm 2005, tôi mười bốn tuổi, học lớp tám. {b}Mẹ tôi tên Thu. Quê ở đâu, mẹ không bao giờ kể. Mẹ chỉ bảo mẹ mồ côi, không còn ai thân thích. {c}Mẹ không biết bơi, và cả đời chưa từng ngồi đò. Đi đâu có sông, mẹ cũng vòng lên cầu, xa mấy cũng vòng.' }),
    canh('s05', { say: '{a}Ảnh trong nhà tôi toàn ảnh hai người: bố với mẹ, mẹ với tôi, bố với tôi. {b}Ngày khai giảng lớp một, cô giáo bảo hai mẹ con đứng chụp với cô một kiểu. Mẹ kéo thêm một đứa bạn của tôi vào cho đủ bốn. {c}Ảnh cưới của bố mẹ cũng bốn người, có thêm cô phù dâu. Mẹ bảo: {q}Ba người thì kiêng. Người đứng giữa chết trước.' }),
    canh('s06', { say: '{a}Còn một chuyện nữa. Năm nào cũng vậy, đến rằm tháng Sáu, mẹ xin nghỉ ca, chiều tối đi đâu một mình. {b}Tối mịt mẹ mới về, gấu quần ướt sũng đến đầu gối, tóc có mùi bùn sông. {c}Bố tôi biết, nhưng bố không hỏi. Bố chỉ bảo tôi: {q}Mẹ có chuyện của mẹ. Con đừng hỏi.' }),
    canh('s07', { say: '{a}Tháng Năm năm ấy, tôi đủ tuổi làm chứng minh thư, cần giấy khai sinh. Mẹ đi ca đêm, tôi tự mở cái hòm gỗ của mẹ để tìm. {b}Dưới đáy hòm, dưới cái áo cưới đã ngả vàng, có một phong bì giấy dầu, gói rất kỹ, buộc bằng dây chun. {c}Trong phong bì là một tấm ảnh đen trắng.' }),

    // ===== CHƯƠNG 2 =====
    canh('s08', { chapter: 'Chỉ còn mình em', say: '{a}Ảnh ba cô gái mặc áo cánh, đứng trước một tấm phông vẽ cảnh sông nước. Cô đứng giữa là mẹ tôi, trẻ măng, tóc tết, cười rất tươi. {b}Hai cô hai bên đứng tay buông, hơi tách ra, không ai khoác tay ai. {c}Mặt hai cô ấy nhoè hết, loang lổ như bị nước ngấm. Chỉ có mặt mẹ là còn nguyên.' }),
    canh('s09', { say: '{a}Sau lưng ảnh có con dấu tím đã mờ: Hiệu ảnh Ánh Hồng, Thái Bình. Bên dưới, ai đó viết bút bi: rằm tháng Sáu, năm 1985. {b}Và một dòng chữ khác, chữ mẹ tôi. Tôi nhận ra ngay, vì nét chữ mẹ nghiêng hẳn sang trái, không lẫn vào đâu được. {c}Chỉ còn mình em.' }),
    canh('s10', { say: '{a}Sáng ra mẹ đi ca về, thấy tấm ảnh trên bàn. Mẹ đứng sững ở cửa, cái cặp lồng rơi xuống đất. {b}Tôi hỏi hai cô kia là ai. Mẹ giật lấy tấm ảnh, nói rất nhanh: {q}Không quen. {c}Rồi mẹ cất ảnh vào hòm, khoá lại. Cả ngày hôm ấy, mẹ không nói với tôi câu nào.' }),
    canh('s11', { say: '{a}Đêm ấy tôi dậy đi vệ sinh, thấy đèn trong buồng mẹ còn sáng. {b}Mẹ ngồi trên giường, tấm ảnh đặt trong lòng. Hai bàn tay mẹ úp lên hai bên tấm ảnh, đúng chỗ hai khuôn mặt nhoè, như che cho họ khỏi lạnh. {c}Mẹ không khóc. Mẹ chỉ ngồi như thế, đến sáng.' }),
    canh('s12', { say: '{a}Tôi mười bốn tuổi. Tôi nghĩ, người ta không ai giấu kỹ như thế ảnh của người không quen. {b}Ảnh chụp ở Thái Bình, đúng rằm tháng Sáu, cái ngày năm nào mẹ cũng đi đâu một mình. {c}Và tôi nhớ đến câu mẹ dặn: ba người thì kiêng, người đứng giữa chết trước. Trong ảnh, người đứng giữa là mẹ. Vậy hai người kia đâu?' }),
    canh('s12b', { say: '{a}Tối ấy tôi hỏi bố. Bố ngồi im một lúc, rồi kể: bố gặp mẹ năm 1989, ở nhà máy, mẹ mới vào làm ca ba, không có ai đến thăm, Tết cũng ở lại ký túc xá. {b}Bố bảo, hồi mới cưới, có đêm mẹ ngủ mê, gọi to một cái tên: {q}Hạnh ơi. {c}Bố tưởng là bạn cùng ca. Mẹ tỉnh dậy, bảo không nhớ mình mơ gì.' }),
    canh('s13', { say: '{a}Tôi làm một việc mà đến giờ tôi vẫn không biết là đúng hay sai. {b}Tôi chép địa chỉ trên con dấu, viết một lá thư gửi Hiệu ảnh Ánh Hồng, hỏi có ai còn nhớ ba cô gái chụp ảnh ngày rằm tháng Sáu năm 1985. {c}Tôi kẹp vào thư một bản phô tô tấm ảnh, ra bưu điện gửi đi, không nói với ai.' }),
    canh('s14', { say: '{a}Mấy hôm sau, trời mưa dầm. Sáng nào tôi cũng thấy dưới chân cái hòm gỗ có một vũng nước nhỏ. {b}Bố trèo lên xem mái, không thấy dột. Bố lau đi, sáng hôm sau lại có. {c}Mẹ nhìn vũng nước rất lâu, không nói gì. Từ hôm ấy, mẹ kê cái hòm lên hai viên gạch.' }),

    // ===== CHƯƠNG 3 =====
    canh('s15', { chapter: 'Người gọi tên Lụa', say: '{a}Gần hai tuần sau, đúng trưa chủ nhật, có một bà cụ đứng ở cổng nhà tôi. Bà gầy, lưng còng, đội nón, tay cầm một cái phong bì. {b}Bà nhìn vào trong nhà, rồi gọi, giọng run run: {q}Lụa ơi. {c}Cả phố không ai tên Lụa. Vậy mà mẹ tôi đang nhặt rau ở hiên, nghe tiếng gọi thì buông rổ rau, đứng dậy.' }),
    canh('s16', { say: '{a}Mẹ tôi đi ra cổng, từng bước một. Đến trước mặt bà cụ, mẹ quỳ sụp xuống, ngay giữa đường. {b}Mẹ nói: {q}Con lạy bác. Con xin bác. {c}Hàng xóm đổ ra nhìn. Bố tôi chạy ra đỡ mẹ dậy. Bà cụ đứng yên, tay cầm phong bì run lên từng hồi.' }),
    canh('s17', { say: '{a}Bố mời bà cụ vào nhà. Bà tên Nhàn, ở một làng ven sông Luộc, bên Thái Bình, đi ba chuyến xe khách mới tới đây. {b}Bà đặt cái phong bì lên bàn. Trong đó là lá thư của tôi, cùng bản phô tô tấm ảnh. {c}Bà bảo, ông thợ ảnh già ở hiệu Ánh Hồng nhận được thư, đạp xe sang làng tìm bà. Vì cô gái đứng bên trái trong ảnh là Hạnh, con gái bà.' }),
    canh('s18', { say: '{a}Mẹ tôi không tên Thu. Mẹ tên là Phạm Thị Lụa, người làng Bến Mía, bên bờ sông Luộc. {b}Năm 1985, mẹ mười chín tuổi. Hạnh và Mến là hai đứa bạn chơi với mẹ từ bé. Ba đứa gọi nhau là chị em. {c}Bà Nhàn nhìn mẹ tôi rất lâu, rồi nói: {q}Hai mươi năm rồi đấy, Lụa.' }),
    canh('s18b', { say: '{a}Bà Nhàn nhìn quanh nhà tôi. Trên tường toàn ảnh hai người: bố với mẹ, mẹ với tôi. Ảnh cưới bốn người. {b}Bà nhìn những tấm ảnh ấy rất lâu, rồi quay đi, lấy vạt áo lau mắt. {c}Bà nhìn sang tôi, bảo: {q}Con bé giống con Lụa ngày xưa quá. Cũng cái tóc tết ấy, cũng cái nhìn ấy.' }),

    // ===== CHƯƠNG 4 =====
    canh('s19', { chapter: 'Chuyến đò rằm tháng Sáu', say: '{a}Rằm tháng Sáu năm 1985, ba đứa rủ nhau sang thị xã chụp ảnh. Hạnh sắp lấy chồng xa, ba đứa muốn có một tấm ảnh chung để giữ. {b}Ông thợ ảnh bảo: {q}Ba người kiêng đấy, các cô ạ. {c}Hạnh sợ, không dám đứng giữa. Mẹ tôi kéo Hạnh sang một bên, đứng vào giữa, cười: {q2}Tao đứng. Tao không sợ.' }),
    canh('s19b', { say: '{a}Bà Nhàn kể, Hạnh hiền, nhát, ai to tiếng là khóc. Còn Mến nghịch nhất xóm, bơi giỏi nhất làng, mùa nước nào cũng bơi sang sông rồi bơi về. {b}Mến cứ đòi dạy mẹ tôi bơi. Mẹ tôi sợ nước, hẹn mãi. Hôm chụp ảnh, Mến còn trêu: {q}Mai tao dạy mày bơi. Không biết bơi thì sau này ai đỡ mày. {c}Mẹ tôi ngồi nghe đến đấy thì nước mắt chảy dài. Đó là lần đầu tôi thấy mẹ khóc.' }),
    canh('s20', { say: '{a}Chụp xong, ba đứa đi bộ ra bến, đón chuyến đò ngang cuối cùng về làng. Trên đò có mười một người, cả xe đạp, cả bao thóc. {b}Ra giữa sông thì trời nổi dông. Một con sóng lớn đánh ngang mạn. {c}Đò lật.' }),
    canh('s21', { say: '{a}Mẹ tôi không biết bơi. Hạnh và Mến thì bơi giỏi nhất làng. {b}Sáng hôm sau, người ta tìm thấy mẹ tôi bám vào mạn đò úp, dạt vào bãi ngô cách bến hơn một cây số. Tấm ảnh vẫn còn trong túi áo. {c}Chuyến đò ấy mất bốn người. Hai trong số đó là Hạnh và Mến.' }),
    canh('s21b', { say: '{a}Mẹ tôi nằm ở trạm xá ba ngày, sốt li bì. Tỉnh dậy, câu đầu tiên mẹ hỏi là Hạnh với Mến đâu. {b}Không ai trả lời. Người ta chỉ đưa lại cho mẹ tấm ảnh, đã ngấm nước, mặt hai cô hai bên nhoè hết. Chỉ có mặt mẹ là còn nguyên. {c}Mẹ cầm tấm ảnh, viết vào sau lưng bốn chữ. Bốn chữ mà hai mươi năm sau, tôi đọc thấy dưới đáy hòm.' }),
    canh('s22', { say: '{a}Đám tang Hạnh, mẹ tôi đến thắp hương. Bà Nhàn lúc ấy gần như hoá dại, lao ra giữa sân, chỉ thẳng vào mặt mẹ: {q}Mày đứng giữa. Đáng lẽ mày phải chết. Mày ăn mạng con tao. {b}Từ hôm ấy, cả làng gọi mẹ tôi là đứa mang dớp. Không ai cho con cái chơi với mẹ, không ai thuê mẹ đi cấy. {c}Năm sau, mẹ bỏ làng đi, đổi tên là Thu, không bao giờ quay lại.' }),
    canh('s23', { say: '{a}Bà Nhàn kể đến đấy thì dừng. Mẹ tôi ngồi cúi gằm, hai tay đan chặt vào nhau. {b}Mẹ nói, rất nhỏ: {q}Bác nói đúng. Đáng lẽ con phải chết. {c}Hai mươi năm, mẹ tôi tin như vậy. Rằm tháng Sáu nào mẹ cũng ra sông Đào sau nhà máy, lội xuống nước đến ngang gối, đứng đó đến tối, để xin lỗi hai người bạn.' }),
    canh('s24', { say: '{a}Tôi ngồi ở góc nhà, nghe hết. Giờ tôi mới hiểu vì sao nhà tôi không có một tấm ảnh ba người nào. {b}Nếu là bạn, bạn có tin người đứng giữa trong ảnh ba người sẽ chết trước, hay sẽ phải sống thay cho hai người kia? Hãy để lại suy nghĩ của bạn ở phần bình luận.' }),

    // ===== CHƯƠNG 5 =====
    canh('s25', { chapter: 'Cuốn sổ của ông lái đò', say: '{a}Nhưng bà Nhàn không đi ba chuyến xe chỉ để kể lại chuyện ấy. {b}Bà mở túi vải, lấy ra một cuốn sổ nhỏ, bìa đã mủn. Sổ của ông Cát, người chèo chuyến đò năm ấy. Ông Cát sống sót, nhưng từ hôm ấy không cầm mái chèo nữa. {c}Ông mất năm ngoái. Trước khi mất, ông gọi bà Nhàn sang, đưa cuốn sổ, và kể điều ông đã giấu hai mươi năm.' }),
    canh('s26', { say: '{a}Lúc đò lật, ông Cát bám được vào mạn đò úp. Ông thấy rõ hết. {b}Ông thấy Hạnh và Mến bơi lại, mỗi đứa một bên, đẩy mẹ tôi lên mạn đò. Mẹ tôi uống nước, ngất đi. Hai đứa giữ chặt hai tay mẹ, để mẹ khỏi tuột xuống. {c}Sóng mỗi lúc một to. Mạn đò úp chỉ đủ chỗ cho một người bám.' }),
    canh('s27', { say: '{a}Ông Cát nghe Mến hét lên: {q}Hạnh ơi, giữ con Lụa! {b}Rồi một con sóng nữa ập tới. Khi nước rút xuống, trên mạn đò chỉ còn mẹ tôi. Hai bàn tay mẹ vẫn nắm, như vẫn đang nắm tay ai. {c}Ông Cát không bơi lại được. Ông nhìn hai đứa con gái trôi đi trong dông.' }),
    canh('s28', { say: '{a}Hôm đám tang, ông Cát nghe bà Nhàn chửi mẹ tôi. Ông định nói, nhưng bốn người chết trên đò của ông. Ông sợ. {b}Ông im lặng hai mươi năm. Đến lúc sắp chết, ông mới viết vào sổ: {q}Hai đứa nó chết vì đỡ con Lụa. Con Lụa không ăn mạng ai. {c}Bà Nhàn đọc xong dòng ấy, ngồi ở hiên nhà ông Cát đến tối.' }),
    canh('s29', { say: '{a}Bà Nhàn quay sang mẹ tôi. Rồi bà quỳ xuống, đúng như mẹ tôi đã quỳ ở cổng lúc trưa. {b}Bà nói: {q}Bác sai rồi, Lụa ạ. Hai mươi năm nay bác mang tội với con. Con Hạnh nhà bác, nó thương con, nó cứu con. {c}Hai người đàn bà ôm nhau khóc giữa nhà. Bố tôi đứng ở cửa, quay mặt đi.' }),

    // ===== CHƯƠNG 6 =====
    canh('s30', { chapter: 'Phim gốc', say: '{a}Trước khi về, bà Nhàn đưa thêm một gói giấy nhỏ, của ông thợ ảnh gửi cho mẹ tôi. {b}Ông vẫn giữ phim gốc của tất cả các kiểu ảnh ông chụp từ năm 1980. Đọc thư của tôi, ông tìm lại cuộn phim năm ấy, in ra một tấm mới. {c}Tấm in lại từ phim gốc, nên rõ mặt cả ba cô gái.' }),
    canh('s31', { say: '{a}Mẹ tôi mở gói giấy. Lần đầu tiên, tôi nhìn thấy mặt Hạnh và Mến. Hai cô gái quê, răng khểnh, đang cười. {b}Rồi mẹ tôi khựng lại. Trong tấm ảnh mới, hai cô gái hai bên đang nắm tay mẹ tôi. Mỗi người nắm một bàn tay. {c}Mẹ lấy tấm ảnh cũ ra, đặt cạnh. Trong tấm ảnh cũ, hai cô đứng tay buông, hơi tách ra, không ai nắm tay ai.' }),
    canh('s32', { say: '{a}Mẹ tôi nói, giọng rất khẽ: {q}Hôm ấy không ai nắm tay ai. Con Hạnh sợ, nó còn đứng xích ra. {b}Bà Nhàn cầm hai tấm ảnh, nhìn đi nhìn lại. Ông thợ ảnh viết kèm một dòng: phim gốc, không sửa gì. {c}Không ai trong nhà tôi giải thích được. Đến bây giờ cũng vậy.' }),
    canh('s33', { say: '{a}Rằm tháng Sáu năm ấy, lần đầu tiên sau hai mươi năm, mẹ tôi về làng Bến Mía. Bố tôi và tôi đi cùng. {b}Đến bờ sông Luộc, mẹ đứng rất lâu trước bến đò. Cây cầu gần nhất cách đó mười hai cây số. {c}Rồi mẹ nắm tay tôi, bước xuống đò.' }),
    canh('s34', { say: '{a}Đò ra giữa sông, mẹ tôi nhắm mắt, tay nắm chặt tay tôi đến tím bầm. {b}Người chèo đò bây giờ là con trai ông Cát. Anh nhìn mẹ tôi, rồi nói: {q}Bố em dặn, nếu có ngày cô Lụa về, thì chở cô không lấy tiền. {c}Mẹ tôi mở mắt, nhìn xuống mặt nước. Lần đầu tiên, tôi thấy mẹ khóc thành tiếng.' }),
    canh('s35', { say: '{a}Mộ Hạnh và Mến nằm cạnh nhau ở bãi tha ma ven đê. Bà Nhàn đã đợi sẵn, cùng mẹ của Mến, giờ đã ngoài bảy mươi. {b}Mẹ tôi thắp hương, rồi đặt tấm ảnh in lại vào giữa hai ngôi mộ. {c}Mẹ nói với hai ngôi mộ, như nói với hai người đang đứng đó: {q}Chị em mình chụp lại một kiểu nhé. Lần này em đứng giữa, các chị nắm tay em.' }),
    canh('s35b', { say: '{a}Rồi mẹ ngồi xuống giữa hai ngôi mộ, kể cho hai người chị nghe. Kể là mẹ đã lấy chồng, chồng hiền. Có một đứa con gái, tóc tết, mười bốn tuổi rồi. {b}Kể là mẹ vẫn chưa biết bơi. {c}Tôi đứng sau lưng mẹ. Gió trên đê thổi rất mạnh, mà ba nén hương trên mỗi ngôi mộ cháy rất đều, khói bay thẳng lên.' }),
    canh('s36', { say: '{a}Chiều hôm ấy, nhiều người già trong làng sang nhà bà Nhàn. Có người nhận ra mẹ tôi, có người không. {b}Bà Nhàn đọc to dòng chữ trong cuốn sổ của ông Cát cho mọi người cùng nghe. {c}Một bà cụ, ngày xưa không cho con chơi với mẹ tôi, đến cầm tay mẹ rất lâu, không nói được câu nào.' }),

    // ===== CHƯƠNG 7 =====
    canh('s37', { chapter: 'Người đứng giữa', say: '{a}Mẹ tôi giữ lại cái tên Thu. Mẹ bảo, Lụa đã ở lại giữa sông năm ấy. {b}Nhưng từ năm 2005, rằm tháng Sáu nào mẹ cũng về Bến Mía, ngồi đò sang sông, thắp hương cho hai người chị. Mẹ không lội xuống nước nữa. {c}Tấm ảnh cũ và tấm in lại, mẹ lồng chung vào một khung, treo ở đầu giường.' }),
    canh('s37b', { say: '{a}Bà Nhàn sống thêm mười năm. Tết nào mẹ tôi cũng về thăm bà, gọi bà là mẹ, như Hạnh ngày xưa vẫn gọi. {b}Năm 2015, bà mất. Mẹ tôi chít khăn tang, đi sau linh cữu, ngay sau anh con trai của bà. {c}Người làng Bến Mía bây giờ không ai gọi mẹ tôi là đứa mang dớp nữa. Họ gọi mẹ là con Lụa, con bà Nhàn.' }),
    canh('s38', { say: '{a}Năm nay là năm 2026. Tôi ba mươi lăm tuổi, có một đứa con gái lên mười. {b}Tết vừa rồi, mẹ tôi tự đòi ra hiệu ảnh, bảo tôi và con gái tôi đứng vào. Ba bà cháu. Mẹ đứng giữa. {c}Tôi hỏi: {q}Mẹ không kiêng nữa à? Mẹ cười: {q2}Người đứng giữa là người được hai bên giữ lại. Mẹ đứng được rồi.' }),
    canh('s39', { tail: 2.5, say: '{a}Các cụ kiêng chụp ảnh ba người: ai đứng giữa, người ấy chết trước. {b}Mẹ tôi đã đứng giữa hai lần trong đời, và mẹ vẫn sống. {c}Chỉ có một điều đến giờ tôi vẫn không hiểu. Tấm ảnh Tết năm nay, hai tay mẹ tôi buông xuôi. Vậy mà trên hai vai áo mẹ, có hai vệt mờ, như hai bàn tay ai vừa đặt lên. Thợ ảnh bảo là lỗi ánh sáng. Mẹ tôi chỉ cười.' }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ kiêng treo gương đối diện giường ngủ. Bà ngoại tôi treo đúng chỗ ấy một tấm gương, suốt bốn mươi năm, và không cho ai gỡ xuống. Năm tôi mười hai tuổi, ngủ với bà, nửa đêm tôi mở mắt, thấy trong gương có hai người nằm. Bà tôi nằm quay mặt vào tường.',
      title: 'Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường',
      hook: 'Trong gương có hai người nằm. Bà tôi quay mặt vào tường.',
      art: (k) => h3.artNext?.(k),
    }),
    subScene({
      say: '{q}Theo bạn, người đứng giữa trong ảnh ba người là người chết thay, hay người được giữ lại? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Người đứng giữa: người chết thay, hay người được giữ lại?',
      art: (k) => h3.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng.
export default doc(video, { post: (k) => sepia(k, 0.72) });
