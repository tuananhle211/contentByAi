// Nhân Gian Chưa Kể — Báo Mộng | Dưới Gốc Khế, Một Gang Tay. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 142. Khung (khác 133 điều tra, 136 đồ vật + lời hứa, 142 tiếng gõ lặp lại): một lời báo mộng
// + một kỷ vật đào lên + một ngày hẹn có sẵn (14 tháng Bảy âm, ngày người mẹ về thắp hương). Không có điều cấm.
// Hướng CHÂN THẬT: thế giới thật (y sĩ trạm xá, sơ tán 1967, bom đường tàu, sổ đỡ đẻ, giấy khai sinh, lịch âm);
// cái rợn nhỏ, chối được (chó nằm gốc khế, khế rụng xanh, chuông kêu đêm, giấc mơ của bà Thanh); đúng MỘT khoảnh khắc
// "không thể": ba nén hương đã cháy trên ngôi mộ nhỏ lúc trời chưa sáng, chưa ai đến.
// KHUNG DỌC 1080×1920 (người dùng 24/11/2026): cảnh vẽ trên thế giới ngang 1920×1080, doc() chiếu vào khung dọc, máy quay
// tự bám nhân vật; thumbnail vẫn 16:9. Chế độ song song: lời ở đây, hình ở hinh-1..3.js (engine/song-song.js).
import * as thumbs from '/videos/165-bao-mong-duoi-goc-khe/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Báo Mộng | Dưới Gốc Khế, Một Gang Tay',
    description: `Các cụ bảo, người mới mất mà còn điều chưa nói kịp sẽ về báo mộng. Ông nội tôi về đúng đêm thứ bốn mươi chín, chỉ nói một câu: dưới gốc khế, sâu một gang tay. Bố tôi đào, gặp một cái hộp sắt han gỉ, rễ khế ôm chặt bốn góc.

Trong hộp là một chiếc vòng bạc trẻ con khắc tên Lương An, và một tờ giấy xé từ sổ đỡ đẻ năm 1967. Cả nhà tôi chưa ai từng nghe cái tên ấy. Ngoài nghĩa địa làng có một ngôi mộ nhỏ không tên, năm nào cũng có một bà từ Hà Nội về thắp hương.`,
    footer: `📖 Truyện hư cấu dựa trên tín ngưỡng dân gian về báo mộng và lễ bốn mươi chín ngày của người Việt. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Ông Kẹ', '142-ong-ke-tieng-go-thu-tu'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['báo mộng', 'người chết báo mộng', 'cúng 49 ngày', 'nằm mơ thấy người đã mất', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'bí mật gia đình', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'baomong', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU (0–20 giây: niềm tin quen thuộc + cú bẻ; không năm, không địa danh) =====
    // Sửa 26/11 theo skill hook-20-giay (hook cũ chấm 6/10): khung 0 là hộp sắt trong rễ, chữ hiện ngay; chữ to "ĐÊM THỨ 49" ở giây 3;
    // cú bẻ trước giây 10; tiếng thuổng chạm hộp. Bỏ lời giới thiệu kênh + mời đăng ký ở giây ~33 (cuối video đã có subScene).
    canh('s01', { lead: 0.15, say: '{a}Các cụ bảo, người chết về báo mộng là vì còn điều chưa nói kịp. {b}Ông nội tôi về báo mộng đúng đêm thứ bốn mươi chín. {c}Không dặn chia đất. Không dặn giỗ chạp. {d}Ông chỉ xoè bàn tay, đo một gang: {q}Dưới gốc khế. Sâu một gang tay. {e}Bố tôi đào. Đúng một gang tay, lưỡi thuổng chạm vào một cái hộp sắt.' }),
    canh('s02', { say: '{a}Trong hộp là một chiếc vòng bạc trẻ con, hai quả chuông nhỏ, khắc một cái tên cả nhà tôi chưa ai từng nghe. {b}Phải mười ngày sau, tôi mới biết người ấy là ai. {c}Và người ấy, ở gần chúng tôi hơn ai hết.' }),

    // ===== CHƯƠNG 1 =====
    canh('s04', { chapter: 'Cây khế bằng tuổi bố', say: '{a}Nhà tôi ở làng Vân Khê, cách Hà Nội sáu mươi cây số, sát đường tàu đi Lạng Sơn. Năm 2003, tôi mười hai tuổi, vừa học hết lớp sáu. {b}Nhà có ông nội, bố mẹ tôi, và tôi. Bà nội mất từ năm tôi lên bốn. {c}Giữa sân có một cây khế ngọt. Ông trồng năm bố tôi lên một, nên cả nhà gọi nó là cây khế bằng tuổi bố.' }),
    canh('s05', { say: '{a}Ông nội tôi làm y sĩ ở trạm xá xã ba mươi năm. Ngón trỏ bàn tay trái của ông cụt mất một đốt. Ai hỏi, ông bảo hồi trẻ bị dao rựa phạt phải. {b}Ông có một thói quen. Năm nào cũng vào đúng ngày mùng tám tháng Tám dương lịch, ông bắt tôi đứng sát gốc khế, đặt gang tay lên đỉnh đầu tôi, rồi lấy dao khắc một vạch lên thân cây. {c}Hỏi sao lại là ngày ấy, ông bảo: {q}Hôm ấy lập thu.' }),
    canh('s06', { say: '{a}Trên thân khế có hai hàng vạch. Hàng bên phải là của tôi, từ năm tôi hai tuổi. {b}Hàng bên trái, ông bảo là của bố, khắc từ năm 1969, đến năm bố mười tám tuổi thì thôi. {c}Cạnh vạch thấp nhất có mấy con số nhỏ, nét dao đã toè. Tôi nhìn chúng mười năm, chưa bao giờ đọc kỹ.' }),
    canh('s07', { say: '{a}Rằm tháng Năm năm ấy, ông tôi mất. Ông bảy mươi tám tuổi, đi nhẹ, trong giấc ngủ trưa. {b}Đám tang xong, bố tôi lập bàn thờ, thắp hương đủ bốn mươi chín ngày theo lệ. Mẹ tôi để phần cơm ông mỗi bữa. {c}Chú Toàn, em trai bố, nhà ở đầu làng, ngày nào cũng sang. Nhưng chú sang không phải để thắp hương. Chú sang để hỏi chuyện sổ đỏ.' }),
    canh('s08', { say: '{a}Trong bốn mươi chín ngày ấy, nhà tôi có vài chuyện lạ, nhỏ thôi. Con chó vàng đêm nào cũng ra nằm dưới gốc khế, gọi thế nào cũng không vào. {b}Đêm thứ bốn mươi tám, trời lặng gió, vậy mà sáng ra khế rụng đầy sân, quả nào cũng còn xanh. {c}Mẹ tôi vừa nhặt vừa bảo: {q}Chắc sâu đục cuống.' }),

    // ===== CHƯƠNG 2 =====
    canh('s09', { chapter: 'Một gang tay', say: '{a}Cúng bốn mươi chín ngày xong, đêm ấy bố tôi ngủ ở gian giữa, cạnh bàn thờ. {b}Ba giờ sáng, bố choàng dậy, mồ hôi ướt lưng áo. Bố kể, trong mơ, ông đứng ở chân giường, mặc cái áo blu trắng cũ của trạm xá. {c}Ông giơ bàn tay trái cụt một đốt lên, xoè ra một gang, rồi nói: {q}Dưới gốc khế. Sâu một gang tay. {d}Rồi ông quay ra sân. Con chó vàng ngoài gốc khế rên ư ử đến sáng.' }),
    canh('s10', { say: '{a}Sáng ra, bố kể cho cả nhà nghe. Mẹ tôi bảo: {q}Ông báo mộng thì phải nghe. {b}Chú Toàn sang, nghe xong thì cười, nhưng mắt sáng lên: {q2}Ông cụ làm y sĩ ba mươi năm, có khi chôn cái gì dưới ấy thật. {c}Ở quê tôi, ai cũng từng nghe chuyện người chết về báo mộng, chỉ chỗ chôn vàng.' }),
    canh('s11', { say: '{a}Bố tôi lấy thuổng, đào sát gốc khế. Chú Toàn ngồi xổm bên cạnh, không rời mắt khỏi lưỡi thuổng. {b}Đào được một gang tay thì vướng rễ. Bố phải lấy dao chặt bớt một cái rễ con. {c}Rồi lưỡi thuổng chạm vào một thứ gì cứng, kêu đánh keng.' }),
    canh('s12', { say: '{a}Đó là một cái hộp sắt, han gỉ đỏ quạch. Rễ khế mọc ôm lấy bốn góc, như những ngón tay. {b}Tôi nhận ra cái hộp. Hồi ông còn làm ở trạm xá, ông dùng loại hộp này để luộc kim tiêm. Trên nắp vẫn còn vết sơn chữ thập đỏ. {c}Gỡ mất nửa tiếng mới lấy được hộp lên. Chú Toàn giục: {q}Mở ra đi anh.' }),
    canh('s13', { say: '{a}Trong hộp không có vàng. {b}Chỉ có một gói vải điều đã bạc màu. Bố mở gói vải. Bên trong là một chiếc vòng bạc trẻ con, đen xỉn, có hai quả chuông nhỏ. {c}Bố cầm lên. Hai quả chuông kêu leng keng, rất khẽ. {d}Mặt trong vòng có khắc chữ. Mẹ tôi lấy cây kim khều lớp đen, đọc to: {q}Lương An.' }),
    canh('s14', { say: '{a}Dưới gói vải còn một tờ giấy gấp tư, xé ra từ một cuốn sổ. Chữ ông tôi, nghiêng nghiêng. {b}Ngày 8 tháng 8 năm 1967. Sản phụ: Ngô Thị Thanh, hai mươi hai tuổi. Con trai, nặng hai cân chín. Tên con: An. {c}Nhà tôi họ Đỗ. Cả họ Đỗ, không ai tên An. Cả làng tôi, không ai tên Ngô Thị Thanh.' }),
    canh('s15', { say: '{a}Chú Toàn nhìn tờ giấy, rồi nhìn bố: {q}Con rơi của ông cụ à? {b}Bố tôi đứng bật dậy. Từ bé đến giờ, tôi chưa thấy bố to tiếng với chú bao giờ. {c}Chú Toàn cũng không vừa: {q2}Thế anh bảo ông chôn cái vòng con nhà ai dưới gốc cây nhà mình, ba mươi mấy năm? {d}Mẹ tôi kéo bố vào nhà. Chú Toàn về, không chào ai. Cái hộp sắt nằm trên bàn thờ, cạnh ảnh ông.' }),

    // ===== CHƯƠNG 3 =====
    canh('s16', { chapter: 'Ngôi mộ không tên', say: '{a}Hôm sau, bố đi hỏi các cụ cao tuổi trong làng: có ai biết người tên Ngô Thị Thanh, có đứa con tên An, sinh năm 1967 không. {b}Không ai biết. Năm ấy làng tôi chỉ có mấy đứa trẻ ra đời. Một trong số đó là bố tôi, sinh ngày ba mươi tháng Bảy. {c}Chỉ có cụ Tảo, bạn đánh cờ của ông, ngẫm một lúc rồi bảo: {q}Hỏi bà Mùi. Năm ấy bà Mùi đỡ đẻ ở trạm xá với ông mày.' }),
    canh('s17', { say: '{a}Bà Mùi năm ấy tám mươi mốt tuổi, ở với cháu gái ở cuối làng. Bà đi không vững, hai năm nay không ra khỏi ngõ. {b}Bố đưa cái vòng. Bà Mùi cầm lên, sờ hai quả chuông, rồi đặt xuống rất nhanh, như bị bỏng tay. {c}Bà bảo: {q}Người chết rồi. Đào lên làm gì. Anh về đi. {d}Bố hỏi thế nào, bà cũng chỉ nói đúng câu ấy.' }),
    canh('s18', { say: '{a}Trên đường về, bố dắt tôi rẽ ra nghĩa địa, thắp hương cho ông. Cạnh phần mộ họ Đỗ nhà tôi có một ngôi mộ nhỏ, chỉ bằng cái nong, không bia, không tên. {b}Ông bảo, đó là mộ con một cô giáo Hà Nội đi sơ tán, mất đúng đêm có bom năm 1967. Tết nào ông cũng bắt bố ra thắp cho nó ba nén hương. {c}Và năm nào cũng vậy, sáng mười bốn tháng Bảy âm lịch, có một bà từ Hà Nội về thắp hương ngôi mộ ấy, rồi đi ngay. Nhà tôi gọi là bà giáo.' }),
    canh('s19', { say: '{a}Năm tôi chín tuổi, tôi gặp bà giáo một lần. Bà mặc áo sơ mi trắng, đội nón, ngồi bên ngôi mộ nhỏ, không khóc. {b}Bà cho tôi cái kẹo, rồi hỏi: {q}Bố cháu năm nay bao nhiêu tuổi? Tôi bảo, bố cháu ba mươi ba. {c}Bà nhìn tôi rất lâu, rồi bảo: {q2}Con bà mà còn, cũng bằng ngần ấy.' }),
    canh('s20', { say: '{a}Bố tôi nghe tôi kể lại, đứng lặng trước ngôi mộ nhỏ. Một cô giáo đi sơ tán. Một đứa trẻ sinh năm 1967. {b}Bố bảo: {q}Có khi cái vòng là của đứa bé nằm dưới này. Ông không cứu được nó, nên ông giữ lại. {c}Nghe cũng có lý. Bố tính, mười bốn tháng Bảy năm nay bà giáo về, bố sẽ trả cái vòng cho bà. Cả nhà tôi thở ra được một hơi.' }),
    canh('s21', { say: '{a}Đêm ấy, cái vòng để trong hộp sắt, trên bàn thờ. {b}Gần sáng, tôi nghe tiếng chuông leng keng, rất khẽ, như có ai cầm lên rồi đặt xuống. Tôi nằm im, không dám dậy. {c}Sáng ra, cái vòng vẫn nằm trong hộp. Nhưng nắp hộp mở. Mẹ tôi bảo: {q}Chắc chuột.' }),
    canh('s22', { say: '{a}Mấy ngày sau, người làng bắt đầu xì xào: ông y sĩ có con rơi với một bà Thanh nào đó, chôn kỷ vật dưới gốc khế. Chú Toàn không sang nữa. {b}Bố đi làm đồng về là ra ngồi ở gốc khế, nhìn cái hố đã lấp. {c}Nếu là bạn, bạn sẽ đi tìm người tên An ấy đến cùng, hay chôn cái vòng xuống, như ông đã chôn? Hãy để lại suy nghĩ của bạn ở phần bình luận.' }),

    // ===== CHƯƠNG 4 =====
    canh('s23', { chapter: 'Ngày lập thu', say: '{a}Ngày tám tháng Tám năm ấy là ngày lập thu đầu tiên không có ông. {b}Tôi ra gốc khế một mình, đứng sát vào thân cây như mọi năm, tự đặt gang tay lên đầu, rồi lấy dao khắc một vạch. {c}Rồi tôi nhìn sang hàng vạch của bố. Lần đầu tiên, tôi cúi xuống đọc kỹ vạch thấp nhất, sát gốc. {d}Bên cạnh vạch ấy, ông khắc mấy con số: tám, tám, sáu chín.' }),
    canh('s24', { say: '{a}Tôi chạy vào gọi bố. Bố ra, nhìn vạch khắc, rồi nhìn tờ giấy trong tay: ngày 8 tháng 8 năm 1967. {b}Bố tôi sinh ngày ba mươi tháng Bảy. Giấy khai sinh ghi thế, sổ hộ khẩu ghi thế. Vậy mà năm nào ông cũng đo bố vào ngày tám tháng Tám, ngày sinh của một đứa trẻ tên An. {c}Bố không nói gì. Bố cầm cái vòng, đi thẳng xuống cuối làng.' }),
    canh('s25', { say: '{a}Lần này bà Mùi không đuổi bố. Bà bảo cháu gái đóng cổng, rồi ngồi im rất lâu. {b}Bà kể: mùa hè năm 1967, trạm xá xã đỡ hai đứa con trai, cách nhau chín ngày. {c}Đứa thứ nhất là con bà nội tôi, đặt tên là Hoà. Đứa thứ hai là con một cô giáo Hà Nội đi sơ tán theo trường, chồng đi bộ đội ở chiến trường. Cô ấy tên Thanh. Cô đặt tên con là An.' }),
    canh('s26', { say: '{a}Thằng Hoà được mười tám ngày tuổi thì sốt cao, co giật. Ông tôi là y sĩ, thức ba đêm liền, không cứu được. {b}Ông chôn con trong đêm, ở góc nghĩa địa, không báo ai. Bà nội tôi nằm liệt, không ăn, không uống. {c}Hai ngày sau, đêm mười bốn tháng Bảy âm lịch, máy bay ném bom đường tàu.' }),
    canh('s27', { say: '{a}Đêm ấy, thằng An bị sốt, cô Thanh gửi con ở trạm xá cho ông tôi trông. Bom rơi trúng dãy nhà cô ở trọ, sát đường tàu. {b}Ông tôi chạy ra, bới gạch kéo cô lên. Một đốt ngón trỏ của ông mất ở đống gạch ấy. {c}Cô Thanh bất tỉnh, được xe bộ đội chở đi. Mấy hôm sau, có tin cô không qua khỏi.' }),
    canh('s28', { say: '{a}Ông tôi bế thằng An về nhà, đặt vào tay bà nội tôi. {b}Bà Mùi bảo: {q}Bà mày ôm nó vào lòng, mới ăn được bát cháo đầu tiên. {c}Làng chỉ biết thằng Hoà nhà ông y sĩ ốm nặng rồi khỏi. Không ai biết, đứa trẻ nằm trong nôi đã là một đứa khác.' }),
    canh('s29', { say: '{a}Bố tôi ngồi đó, hai tay ôm đầu. {b}Rồi bố hỏi: {q}Thế ngôi mộ nhỏ ngoài nghĩa địa là ai? {c}Bà Mùi nhìn bố rất lâu: {q2}Là thằng Hoà. Đứa mà anh mang tên nó ba mươi sáu năm nay.' }),

    // ===== CHƯƠNG 5 =====
    canh('s30', { chapter: 'Người mẹ ở ngôi mộ nhỏ', say: '{a}Nhưng chuyện chưa hết. {b}Mùa hè năm sau, cô Thanh về. Cô không chết. Cô nằm viện gần một năm, chồng cô đã hy sinh ở chiến trường. Cô về tìm con. {c}Bà nội tôi ôm thằng bé một tuổi trốn trong buồng. Ông tôi ra tiếp cô ở sân.' }),
    canh('s31', { say: '{a}Ông tôi bảo cô: thằng An mất rồi, mất đúng đêm có bom. Rồi ông dẫn cô ra nghĩa địa, chỉ ngôi mộ nhỏ của thằng Hoà. {b}Cô hỏi cái vòng bạc của con đâu. Ông bảo: chôn theo cháu rồi. {c}Cô ngồi bên ngôi mộ ấy đến tối. Sáng hôm sau, ông tôi trồng cây khế giữa sân. {d}Hôm ấy là ngày tám tháng Tám. Thằng bé tròn một tuổi.' }),
    canh('s32', { say: '{a}Bà Mùi bảo, từ năm ấy, năm nào cô Thanh cũng về, đúng ngày mười bốn tháng Bảy âm lịch, ngày trận bom. {b}Và năm nào ông tôi cũng dậy từ sớm, ra đứng sau bụi tre đầu nghĩa địa, nhìn cô thắp hương cho đứa con mà cô tưởng đã chết. {c}Ba mươi lăm năm. Không năm nào ông bước ra.' }),
    canh('s33', { say: '{a}Bà Mùi bảo, Tết năm ngoái, ông sang nhà bà, ngồi đến khuya. Ông bảo: {q}Tôi chẳng sống được bao lâu nữa. Chị ấy cũng già rồi. {b}Bà hỏi, thế ông định nói chưa. Ông lắc đầu: {q2}Tôi không dám. Để tôi đi rồi, tôi nói. {c}Bà Mùi tưởng ông định viết thư để lại. Nhưng ông mất rồi, nhà tôi không tìm thấy lá thư nào.' }),
    canh('s34', { say: '{a}Tối ấy, bố gọi chú Toàn sang. Bố kể hết, giọng đều đều, như đọc một tờ giấy. {b}Chú Toàn ngồi im rất lâu. Rồi chú hỏi đúng một câu: {q}Hôm nay là mười mấy âm rồi? {c}Mẹ tôi lật tờ lịch: {q2}Mười một. Ba hôm nữa là mười bốn tháng Bảy.' }),
    canh('s35', { say: '{a}Ba ngày ấy, bố tôi không ra đồng. Bố ra nghĩa địa, nhổ cỏ ngôi mộ nhỏ, đắp thêm đất, rồi ngồi đó. {b}Bố bảo tôi: {q}Bố thắp hương cho nó ba mươi mấy cái Tết, mà không biết nó là ai. {c}Đêm mười ba, bố không ngủ. Con chó vàng nằm dưới gốc khế, không rên nữa.' }),

    // ===== CHƯƠNG 6 =====
    canh('s36', { chapter: 'Mười bốn tháng Bảy', say: '{a}Bốn giờ rưỡi sáng mười bốn tháng Bảy, bố gọi tôi dậy. Hai bố con đi bộ ra nghĩa địa. Trời còn tối, sương xuống ướt cả vai áo. {b}Bố ôm cái hộp sắt. Tôi cầm đèn pin. {c}Ra đến nơi, tôi rọi đèn vào ngôi mộ nhỏ, rồi đứng sững lại.' }),
    canh('s37', { say: '{a}Trên mộ đã có ba nén hương đang cháy. Cháy được non nửa. {b}Xung quanh không có ai. Vào nghĩa địa chỉ có một lối, hai bố con vừa đi qua, không gặp một bóng người. {c}Bố tôi nhìn ba nén hương rất lâu. Rồi bố cắm thêm ba nén nữa, ngồi xuống bên ngôi mộ, đợi.' }),
    canh('s38', { say: '{a}Gần sáu giờ, có tiếng xe khách dừng ở đầu đường. Một bà cụ đội nón, mặc áo sơ mi trắng, xách cái làn, đi chậm qua bờ ruộng. {b}Bà nhìn thấy một người đàn ông ngồi bên ngôi mộ nhỏ, thì dừng lại. {c}Bố tôi đứng dậy. Hai người nhìn nhau qua mấy ngôi mộ, không ai nói gì.' }),
    canh('s39', { say: '{a}Bố tôi mở hộp sắt, lấy cái vòng ra, đưa bằng hai tay. {b}Hai quả chuông kêu leng keng. Bà cụ nghe tiếng chuông trước khi nhìn thấy cái vòng. Bà đánh rơi cái làn. {c}Bà nói, giọng run run: {q}Cái vòng này, tôi tưởng đã chôn theo con tôi rồi.' }),
    canh('s40', { say: '{a}Bố tôi không biết nói gì. Bố chỉ nói được một câu: {q}Con sinh ngày tám tháng Tám. {b}Bà cụ đưa tay lên, chạm vào mặt bố, như người mù sờ một vật quen. Rồi bà ngồi thụp xuống, bên ngôi mộ của thằng Hoà, và khóc. {c}Ba mươi lăm năm bà về đây. Đến hôm ấy, tôi mới thấy bà khóc.' }),
    canh('s41', { say: '{a}Lúc trời sáng hẳn, bà kể. Đêm qua, ở Hà Nội, bà mơ thấy ông y sĩ ngày xưa đứng ngoài cửa nhà bà, mặc áo blu trắng, tay trái cụt một đốt. {b}Ông không vào. Ông chỉ cúi đầu, nói: {q}Mai chị về sớm. Có người đợi. {c}Bố tôi hỏi, có phải bà thắp ba nén hương kia không. Bà lắc đầu: {q2}Tôi vừa xuống xe.' }),

    // ===== CHƯƠNG 7 =====
    canh('s42', { chapter: 'Hai cái tên', say: '{a}Bố tôi giữ tên Hoà. Bố bảo, ba mươi sáu năm, cái tên ấy đã thành của bố. {b}Nhưng Tết năm ấy, bố dựng một tấm bia nhỏ cho ngôi mộ: Đỗ Văn Hoà, sinh ngày ba mươi tháng Bảy, mất ngày mười bảy tháng Tám năm 1967. Chú Toàn là người chở đá về. {c}Bố bảo: {q}Anh ấy hơn tôi chín ngày. Tôi mượn tên anh ấy cả một đời.' }),
    canh('s43', { say: '{a}Bà Thanh vẫn về làng tôi mỗi năm, đúng ngày mười bốn tháng Bảy. Nhưng bà không đi về trong ngày nữa. Bà ở lại, ăn cơm với nhà tôi. {b}Năm đầu, bố tôi gọi bà là cô. Phải đến Tết năm sau, tôi mới nghe bố gọi được một tiếng mẹ. {c}Bà thắp hương cho hai người: thằng Hoà ngoài nghĩa địa, và ông tôi trên bàn thờ.' }),
    canh('s44', { say: '{a}Bà mất năm 2019. Cái vòng bạc giờ nằm trong hộp sắt, trên bàn thờ nhà tôi, cạnh ảnh ông, ảnh bà nội, và ảnh bà Thanh. {b}Cây khế vẫn còn. Năm nào đến ngày tám tháng Tám, tôi cũng bắt con trai tôi đứng sát gốc, đặt gang tay lên đầu nó, khắc một vạch. {c}Nó hỏi sao lại là ngày ấy. Tôi bảo: {q}Hôm ấy lập thu.' }),
    canh('s45', { tail: 2.5, say: '{a}Các cụ bảo, qua bốn mươi chín ngày, người mất mới đi hẳn. {b}Ông tôi về báo mộng cho bố tôi vào đêm thứ bốn mươi chín. Vậy mà mười ngày sau, ông còn đứng ngoài cửa một căn nhà ở Hà Nội. {c}Và đến giờ, tôi vẫn không biết, sáng hôm ấy, lúc trời chưa sáng, ai đã thắp ba nén hương đầu tiên trên ngôi mộ nhỏ.' }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ kiêng chụp ảnh ba người, sợ người đứng giữa chết trước. Mẹ tôi cả đời không cho ai chụp ảnh ba người. Năm tôi mười bốn tuổi, tôi tìm thấy dưới đáy hòm của mẹ một tấm ảnh ba cô gái, mẹ đứng giữa. Sau lưng ảnh có một dòng chữ của mẹ: chỉ còn mình em.',
      title: 'Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm',
      hook: 'Mẹ đứng giữa. Hai người hai bên, mẹ bảo không quen.',
      art: (k) => h3.artNext?.(k),
    }),
    subScene({
      say: '{q}Nếu là ông tôi năm 1968, bạn có nói thật với người mẹ ấy không? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Nếu là ông tôi năm 1968, bạn có nói thật với người mẹ ấy không?',
      art: (k) => h3.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
// Khung dọc + máy quay đẩy chậm 5% + phủ sepia ngả nâu vàng (như 142).
export default doc(video, { post: (k) => sepia(k, 0.72) });
