// Chuyện Ma Phố Sương · Truyện 01: Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ (23/11/2026, chế độ song song lam-video §5).
// Lời + thứ tự cảnh ở đây; hình từng chương ở hinh-1..4.js (mỗi agent một file); dùng chung: chung.js. Sổ dữ kiện: kich-ban.md.
// Khung 4 tầng: chuyện ma (người đi nhờ xe) → bọn trẻ tìm hiểu → lật 2 lớp (hồ sơ 1977: nhân chứng là ông Tư; 19 chiếc khăn trên gác)
// → một điều không giải thích được (năm ông Tư ốm liệt giường, ai đã quàng chiếc khăn về?).
import { ghep } from '/engine/song-song.js';
import * as thumbs from '/videos/148-co-gai-di-nho-xe-khan-len-do/thumbs.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';
import * as h4 from './hinh-4.js';
import { nextScene, subScene, sanhNhaNghi, rain, grade, mimosa } from '/channel/pho-suong-canh.js';

const canh = ghep(h1, h2, h3, h4);
const push = (sc) => ({ ...sc, draw(k) { const s = 1 + 0.04 * Math.min(1, k.t / Math.max(1, k.d)); k.group({ x: k.W / 2, y: k.H / 2, s }, () => k.group({ x: -k.W / 2, y: -k.H / 2 }, () => sc.draw(k))); } });

const video = {
  meta: {
    title: 'Truyện Ma Đà Lạt | Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ',
    description: `Người ta bảo, đi đêm trong sương mà gặp người xin đi nhờ thì đừng ngoảnh lại. Anh trai tôi đã ngoảnh lại: sau lưng xe không còn ai, chỉ còn một chiếc khăn len đỏ và một cành hoa mimosa còn ướt sương.

Nhưng thứ làm cả nhà tôi khóc lại không phải con ma, mà là mười chín chiếc khăn len đỏ xếp ngay ngắn trong một cái hộp gỗ, trên gác nhà người tôi thương nhất.

Truyện ma Đà Lạt năm 1997: một bà mẹ hai mươi năm đan khăn cho đứa con gái đã mất, một bí mật được giữ suốt mười chín mùa đông, và một cô gái ngồi sau xe mà đến giờ vẫn chưa ai biết là ai.`,
    footer: `📖 Truyện ma hư cấu lấy bối cảnh Đà Lạt những năm 1990. Mọi nhân vật, địa điểm đều không có thật.
🌫️ Chuyện Ma Phố Sương: Đà Lạt có những đêm sương dày đến mức người sống và người đã khuất đi chung một con dốc.`,
    links: [['🔔 Đăng ký kênh', 'https://www.youtube.com/@chuyenmaphosuong?sub_confirmation=1']],
    tags: ['truyện ma đà lạt', 'truyện ma', 'truyện ma cảm động', 'chuyện ma có thật', 'truyện ma hoạt hình', 'ma đi nhờ xe', 'cô gái đi nhờ xe', 'khăn len đỏ', 'chuyện tâm linh', 'chuyện ma phố sương'],
    hashtags: ['truyenma', 'dalat', 'truyenmadalat'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, camera: 0.03, scribble: false,
    sfxVolume: 0.5, paper: '#07090c', privacy: 'private',
  },
  thumbnail: thumbs.b,

  scenes: [
    // ===== MỞ ĐẦU (hinh-1) =====
    canh('s01', { say: '{a}Người ta bảo, đi đêm trong sương mà gặp người đứng đợi xin đi nhờ, thì đừng ngoảnh lại. {b}Anh trai tôi đã ngoảnh lại. {c}Sau lưng xe không còn ai. Chỉ còn một chiếc khăn len đỏ vắt trên yên, và một cành hoa mimosa còn ướt sương.' }),
    canh('s02', { say: '{a}Chuyện ấy làm cả nhà tôi sợ suốt một tuần. {b}Nhưng thứ làm cả nhà tôi khóc, lại không phải con ma. {c}Mà là mười chín chiếc khăn len đỏ, xếp ngay ngắn trong một cái hộp gỗ, trên gác nhà người tôi thương nhất.' }),
    canh('s03', { say: '{a}Tôi tên là Đăng. Năm ấy tôi mười hai tuổi. Cuốn sổ bìa đỏ này là của Khuê, cô bạn hàng xóm luôn mặc áo mưa vàng của tôi. Trang đầu tiên ghi: chiếc khăn thứ hai mươi. {b}Đây là Chuyện Ma Phố Sương. Nếu bạn muốn nghe những chuyện như thế này, hãy bấm đăng ký. {c}Còn bây giờ, xin bạn tắt bớt đèn.' }),

    // ===== CHƯƠNG 1 (hinh-1) =====
    canh('s04', { chapter: 'Người đi nhờ xe', say: '{a}Đà Lạt, tháng Chạp năm 1997. Tháng ấy sương xuống sớm, đến tám giờ tối thì đèn đường chỉ còn là những quầng vàng nhoè, đứng cách năm bước đã không nhìn rõ mặt nhau. {b}Anh Khánh, anh trai tôi, làm trinh sát ở công an thành phố. Tối thứ Bảy, hai mươi tháng Mười Hai, anh trực đến gần nửa đêm, rồi chạy chiếc Cub cũ về nhà theo con đường ven hồ.' }),
    canh('s05', { say: '{a}Chỗ ghế đá dưới cột đèn cũ, gần khúc quanh, có một cô gái đứng đợi. Áo len trắng, váy dài, quàng một chiếc khăn len đỏ. {b}Cô vẫy tay. Anh Khánh dừng xe. Giọng cô nhỏ, rất lễ phép: "Anh cho em đi nhờ về dốc Mimosa. Nhà số mười bảy." {c}Anh bảo, lúc ấy anh không nghĩ gì. Nửa đêm, sương dày, một cô gái đứng một mình. Ai cũng sẽ dừng.' }),
    canh('s06', { say: '{a}Cô ngồi lên yên sau, hai tay vịn vào eo anh. Qua cả lớp áo da, anh vẫn thấy hai bàn tay ấy lạnh như vừa nhúng nước hồ. {b}Suốt quãng đường, cô không nói câu nào. Chỉ có mùi hoa mimosa, thoang thoảng sau lưng anh, mỗi lần gió lật vạt khăn. {c}Mười phút sau, xe đến trước cổng sắt nhà số mười bảy. Ngôi nhà tối om. Cạnh cổng có một cây mimosa đang trổ hoa vàng.' }),
    canh('s07', { say: '{a}Anh Khánh nói: "Đến rồi em." Không ai trả lời. {b}Anh ngoảnh lại. {c}Yên sau trống không. Trên yên chỉ có chiếc khăn len đỏ, ướt sương, và một cành mimosa nhỏ đặt ngay ngắn bên cạnh, như có ai cố ý để lại.', sfx: [['stinger', 'b', 0.45]] }),
    canh('s08', { say: '{a}Anh gọi mấy tiếng. Con dốc im phắc, chỉ có sương trôi qua đèn xe. Anh soi đèn pin quanh bờ rào, xuống tận chân dốc. Không có ai. {b}Nửa đêm, anh không dám gõ cửa nhà người lạ. Anh cầm chiếc khăn và cành hoa về nhà, đặt lên bàn, và ngồi đó đến sáng.' }),
    canh('s09', { say: '{a}Sáng Chủ nhật, cả nhà tôi ngồi quanh chiếc khăn. Mẹ tôi gạt đi: "Con bé nào nghịch, nhảy xuống ở khúc quanh. Sương dày thế, anh thấy sao được." {b}Anh Khánh không cãi. Anh chỉ chìa hai tay ra cho mẹ xem: từ đêm qua đến giờ, hai bàn tay anh vẫn chưa ấm lại. {c}Còn tôi, tôi chạy một mạch xuống tiệm đồng hồ cuối dốc, tìm Khuê.' }),
    canh('s10', { say: '{a}Mấy hôm ấy Khuê xin nghỉ học. Ông Tư, ông ngoại nó, bị viêm phổi từ hôm thứ Tư, bác sĩ dặn nằm yên trên gác, không được ra gió. Đêm nào Khuê cũng ngồi cạnh giường ông đến khuya. {b}Ông Tư cả đời đi bộ, không biết đi xe máy, chưa ốm ngày nào. Đây là lần đầu tôi thấy ông nằm. {c}Tôi kể chuyện chiếc khăn, kể to đến mức ông ở trong phòng cũng nghe thấy. {d}Đến chữ "nhà số mười bảy, dốc Mimosa", trong phòng ông Tư ho một tràng rất dài, rồi quay mặt vào tường.' }),
    canh('s11', { say: '{a}Khuê nghe hết, không hỏi gì về con ma. Nó chỉ hỏi một câu: "Cái khăn còn ướt không?" {b}Tôi bảo còn. Khuê xin giữ cành mimosa, ép nó vào cuốn sổ bìa đỏ. Rồi nó lấy chiếc đồng hồ quả quýt của ông ngoại ra xem giờ, đóng nắp lại. {c}"Đi trả khăn," nó nói. "Đồ của người ta, phải trả về đúng nhà."' }),

    // ===== CHƯƠNG 2 (hinh-2) =====
    canh('s12', { chapter: 'Chiếc khăn thứ hai mươi', say: '{a}Chín giờ sáng, anh Khánh chở hai đứa chúng tôi lên dốc Mimosa. Ban ngày, ngôi nhà số mười bảy không còn đáng sợ: tường vàng đã bong, cửa sổ xanh, cây mimosa trước cổng nở vàng rực. {b}Người ra mở cổng là một bà cụ nhỏ người, tóc bạc búi thấp, mặc áo len màu rượu chát. {c}Bà nhìn chiếc khăn trên tay anh Khánh rất lâu. Rồi bà đưa tay ra, nhận lấy, áp nó lên má.' }),
    canh('s13', { say: '{a}"Khăn của tôi đan," bà nói. "Năm nay là chiếc thứ hai mươi." {b}Bà lật mép khăn cho chúng tôi xem. Ở đầu khăn có một chữ H đan bằng len trắng, và bốn con số: một chín chín bảy. {c}"Tối qua, chín giờ, tôi để nó trên ghế đá bờ hồ. Như mọi năm."' }),
    canh('s14', { say: '{a}Bà tên là Thục. Bà mời chúng tôi vào nhà, rót trà, rồi kể bằng một giọng rất bình thản, như kể chuyện của ai khác. {b}Bà có một đứa con gái tên Hiền. Đêm hai mươi tháng Mười Hai năm 1977, Hiền đi chợ đêm mua hoa mimosa về cho mẹ, đến khúc quanh bờ hồ thì bị một chiếc xe tải tông phải trong sương. Xe chạy mất. Hiền mất năm mười bảy tuổi. {c}Chiếc ghế đá dưới cột đèn ấy, là chỗ người ta tìm thấy nó.' }),
    canh('s15', { say: '{a}"Con bé sợ lạnh lắm," bà Thục nói. "Hôm ấy nó đi vội, quên khăn ở nhà. Tôi cầm khăn đứng đợi ở cổng đến gần sáng." {b}Từ năm sau, cứ đêm hai mươi tháng Mười Hai, bà lại đan một chiếc khăn len đỏ mới, mang ra đặt trên ghế đá, dặn khẽ: con quàng vào mà về. {c}"Và năm nào nó cũng lấy," bà nói. "Sáng ra tôi ra hồ, khăn không còn. Trên ghế chỉ có một cành mimosa. Con bé thích hoa ấy nhất."' }),
    canh('s16', { say: '{a}Bà chỉ lên kệ gỗ. Cạnh ảnh thờ một cô gái tóc dài là một bình gốm, cắm những cành mimosa khô đã ngả màu nâu. {b}Khuê đứng lặng trước cái bình rất lâu. Rồi nó đếm. {c}Mười chín cành.' }),
    canh('s17', { say: '{a}"Mười chín năm, nó chưa bỏ năm nào," bà Thục nói, tay vuốt chiếc khăn. "Năm nay nó không lấy. Nó mang trả lại." {b}Bà không sợ. Tôi nhìn bà, và tôi biết bà không sợ chút nào. {c}Người sợ là tôi. Và anh Khánh, người cả đời không tin ma, đang cầm chén trà bằng cả hai tay, như để sưởi.' }),

    // ===== CHƯƠNG 3 (hinh-2) =====
    canh('s18', { chapter: 'Không ai đứng đó cả', say: '{a}Ra khỏi nhà bà Thục, anh Khánh nói một câu rất công an: "Phải có người lấy chiếc khăn từ ghế đá. Người đó có thật." {b}Chiều hôm ấy anh đi hỏi. Ký túc xá nữ sinh gần bờ hồ khoá cổng lúc mười giờ đêm, sổ trực ghi không ai ra ngoài. {c}Bác bảo vệ trông bãi xe ven hồ thì nhớ rõ: gần nửa đêm, có một chiếc Cub dừng dưới cột đèn chừng một phút, rồi chạy đi. "Sương dày quá, tôi chỉ thấy đèn xe," bác nói. "Không thấy ai đứng đó cả."' }),
    canh('s19', { say: '{a}Còn ai biết chuyện chiếc khăn? Bà Thục bảo, bà chưa kể với ai. Hàng xóm chỉ biết bà hay đan len. {b}Khuê lặng lẽ ghi vào sổ ba dòng: Khăn để lúc chín giờ. Khăn ướt sương, nghĩa là nằm ngoài trời lâu. Cành mimosa. Rồi nó gạch chân hai chữ cuối. {c}Nếu là bạn, bạn tin cô gái ngồi sau xe anh tôi là ai? Một cô gái nghịch ngợm trong sương, hay là Hiền? Hãy để lại suy nghĩ của bạn, rồi nghe tiếp.' }),
    canh('s20', { say: '{a}Tối hôm ấy, tôi không dám ngủ một mình. Tôi sang tiệm đồng hồ, trải chiếu nằm dưới chân giường ông Tư. {b}Khuê ngồi bên ông, chườm khăn ấm lên trán ông. Nửa đêm, ông Tư mê sảng, cứ hỏi đi hỏi lại: "Mấy giờ rồi? Hôm nay ngày mấy?" {c}Khuê trả lời: "Hai mươi mốt rồi ông ạ." Ông nhắm mắt, thở ra một hơi rất dài, như người vừa lỡ một chuyến tàu.' }),

    // ===== CHƯƠNG 4 (hinh-3) =====
    canh('s21', { chapter: 'Hồ sơ năm 1977', say: '{a}Thứ Hai, anh Khánh xuống phòng lưu trữ của công an thành phố. Chú Bảy giữ kho, người đã làm ở đó từ năm 1976, lục cho anh một tập hồ sơ giấy đã ố vàng. {b}Biên bản tai nạn giao thông, đêm hai mươi tháng Mười Hai năm 1977. Nạn nhân: Lê Thị Hiền, mười bảy tuổi. Xe gây tai nạn: xe tải, không rõ biển số, bỏ chạy trong sương. {c}Rồi anh đọc đến dòng cuối, và anh im lặng rất lâu.' }),
    canh('s22', { say: '{a}Nhân chứng duy nhất: ông Tư Hoà, bốn mươi tám tuổi, thợ sửa đồng hồ, chợ Đà Lạt. Đi bộ về nhà qua bờ hồ, phát hiện nạn nhân lúc mười một giờ bốn mươi phút đêm. {b}Tối hôm ấy anh Khánh mang tập giấy sang tiệm đồng hồ, đưa cho Khuê xem. {c}Khuê đọc đi đọc lại cái tên ấy. Tên ông ngoại nó. Ông Tư chưa bao giờ kể với ai trong nhà rằng ông từng ở đó.' }),
    canh('s23', { say: '{a}Tôi nhớ mình đã nghĩ một điều rất xấu. Tôi nghĩ: hay chính ông Tư… {b}Khuê lắc đầu, trước cả khi tôi nói hết câu. "Ông tôi không biết đi xe máy. Cả đời ông đi bộ." Biên bản cũng ghi rõ: xe gây tai nạn là xe tải, chạy về phía đèo. {c}Vậy tại sao ông không bao giờ kể? Và vì sao đêm ông ốm, ông cứ hỏi hôm nay ngày mấy?' }),

    // ===== CHƯƠNG 5 (hinh-3) =====
    canh('s24', { chapter: 'Mười chín chiếc khăn', say: '{a}Gác xép trên tiệm đồng hồ thấp đến mức người lớn phải cúi đầu. Ông Tư cất ở đó những thứ ông không dùng nữa: lịch cũ, hộp linh kiện, mấy chiếc đồng hồ hỏng. {b}Khuê leo lên tìm tập lịch cũ của ông. Nó muốn xem những năm trước, ngày hai mươi tháng Mười Hai ông đã làm gì. {c}Tôi cầm đèn pin đứng dưới chân thang. Và tôi nghe Khuê gọi tên tôi, bằng một giọng tôi chưa nghe bao giờ.' }),
    canh('s25', { say: '{a}Tờ lịch nào cũng vậy. Từ năm 1978 đến năm 1996, ngày hai mươi tháng Mười Hai đều được khoanh bằng bút đỏ. {b}Phía sau chồng lịch là một cái hộp gỗ thông, nắp có khoá cài. {c}Khuê mở nắp. Bên trong, xếp ngay ngắn từng chiếc một, là những chiếc khăn len đỏ.', sfx: [['stinger', 'c', 0.4]] }),
    canh('s26', { say: '{a}Mười chín chiếc. Chiếc nào cũng gấp làm ba, cài một mẩu giấy nhỏ ghi năm, bằng nét chữ nghiêng nghiêng của ông Tư: một chín bảy tám, một chín bảy chín, một chín tám mươi… cho đến một chín chín sáu. {b}Ở đầu mỗi chiếc khăn, có một chữ H đan bằng len trắng. {c}Tôi lùi lại, suýt ngã khỏi thang. Đèn pin trong tay tôi rung bần bật, ánh sáng nhảy múa trên mười chín chiếc khăn đỏ như mười chín ngọn lửa.' }),
    canh('s27', { say: '{a}Khuê không khóc. Nó ôm cái hộp gỗ, đi xuống thang, đi thẳng vào phòng ông ngoại. {b}Tôi đi sau, và tôi nghĩ đến bà Thục. Mười chín năm, sáng hai mươi mốt tháng Mười Hai nào bà cũng ra bờ hồ, thấy chiếc khăn đã được lấy, thấy cành mimosa, rồi về nhà cắm vào bình. {c}Mười chín năm, bà tin con gái mình đã về.' }),

    // ===== CHƯƠNG 6 (hinh-4) =====
    canh('s28', { chapter: 'Lời nhờ cuối cùng', say: '{a}Ông Tư đang nửa nằm nửa ngồi, tựa lưng vào gối. Ông nhìn cái hộp gỗ trên tay cháu, rồi nhìn tôi, rồi nhìn ra cửa sổ, nơi sương đang dày lên. {b}"Ông định để đến lúc ông đi, mới có người biết," ông nói. Rồi ông kể.' }),
    canh('s29', { say: '{a}Đêm ấy năm 1977, ông đóng cửa tiệm muộn, đi bộ về theo bờ hồ. Sương dày đặc. Gần ghế đá, ông thấy một bó hoa mimosa vương vãi trên mặt đường. {b}Rồi ông thấy cô bé. {c}Ông quỳ xuống, đỡ đầu nó lên tay mình. Không có ai khác. Chiếc xe đã đi mất từ lâu.' }),
    canh('s30', { say: '{a}"Con bé còn tỉnh được một lúc," ông Tư nói. "Nó hỏi ông có lạnh không. Rồi nó nhờ ông một việc." {b}Ông nhắm mắt lại, nói chậm từng chữ, như sợ quên: {q}"Bác ơi, mẹ cháu đang đợi ở cổng. Bác bảo mẹ cháu vào nhà đi, trời lạnh lắm." {c}Đó là câu cuối cùng.' }),
    canh('s31', { say: '{a}Đêm hai mươi tháng Mười Hai năm 1978, đúng một năm sau, ông Tư ra bờ hồ thắp cho cô bé một nén hương. Trên ghế đá đã có một chiếc khăn len đỏ, mới đan. {b}Ông nhìn quanh, và thấy bà Thục đứng tận đầu kia bờ hồ, trong sương, nhìn về phía chiếc ghế. Bà đứng đó rất lâu, rồi mới chịu quay về. {c}"Ông biết, sáng mai bà ấy sẽ ra xem," ông Tư nói. "Một bà mẹ ra bờ hồ, thấy khăn của con vẫn còn nằm nguyên, ướt lạnh. Năm nào cũng thấy như vậy, thì bà ấy sống thế nào được."' }),
    canh('s32', { say: '{a}Thế là ông cầm chiếc khăn đi, đặt lại một cành mimosa mua ở chợ đêm, loài hoa cô bé đã ôm trên tay năm trước. {b}Năm này qua năm khác. Mười chín năm. Ông chưa từng nói với bà Thục một lời, chưa từng nói với ai. {c}"Nếu bà ấy biết là ông," ông Tư nói, "thì con bé không còn về nữa. Mà bà ấy chỉ còn mỗi việc chờ con về."' }),
    canh('s33', { say: '{a}Rồi ông quay sang Khuê, hỏi, giọng run run: "Năm nay ông ốm, không ra được. Sáng nay bà ấy có ra hồ không? Có thấy chiếc khăn còn nằm đó không?" {b}Khuê ngồi xuống mép giường, nắm lấy bàn tay nhăn nheo của ông. {c}"Năm nay chiếc khăn không nằm đó, ông ạ. Có người đã quàng nó, về tận cổng nhà bà Thục."' }),
    canh('s34', { say: '{a}Ông Tư nhìn cháu rất lâu. "Ai?" ông hỏi. {b}Không ai trả lời. Đêm hai mươi tháng Mười Hai, ông Tư nằm trên chiếc giường này, sốt cao, Khuê ngồi cạnh ông đến một giờ sáng. Chiếc khăn rời ghế đá vào lúc nào, chúng tôi không biết. Chỉ biết gần nửa đêm, nó đang quàng trên cổ một cô gái, ngồi sau xe anh tôi. {c}Ngoài cửa sổ, sương vẫn trôi qua dốc, chậm và trắng, như mọi đêm.', sfx: [['wind', 'c', 0.3]] }),

    // ===== CHƯƠNG 7 + KẾT (hinh-4) =====
    canh('s35', { chapter: 'Đêm Giáng sinh', say: '{a}Đêm Giáng sinh năm ấy, chuông nhà thờ con gà ngân từng hồi xuống thung lũng. Ông Tư đã cắt sốt. Anh Khánh chở ông lên dốc Mimosa. Khuê ôm cái hộp gỗ thông. Tôi cầm đèn pin đi trước. {b}Bà Thục ra mở cổng, thấy ông Tư thì đứng sững. Bà nhận ra ông. Hai mươi năm trước, ông là người cùng công an đến báo tin cho bà.' }),
    canh('s36', { say: '{a}Ông Tư không nói được câu nào cho ra hồn. Khuê đặt cái hộp lên bàn, mở nắp. Mười chín chiếc khăn len đỏ, mười chín mẩu giấy ghi năm. {b}Bà Thục nhìn rất lâu. Bà cầm chiếc khăn năm 1978 lên, mở ra, nhìn chữ H trắng ở đầu khăn. {c}Rồi ông Tư nói, lần đầu tiên sau hai mươi năm, câu mà cô bé đã nhờ ông: "Con bé bảo chị vào nhà đi. Trời lạnh lắm."' }),
    canh('s37', { say: '{a}Bà Thục khóc. Lần đầu tiên tôi thấy bà khóc. {b}Bà không giận. Bà nắm hai bàn tay ông Tư, những bàn tay đã lặng lẽ cầm mười chín chiếc khăn ướt sương, và nói: {q}"Hai mươi năm, tôi cứ sợ con tôi lạnh. Hoá ra có người giữ ấm cho nó hộ tôi." {c}Rồi bà lấy chiếc khăn thứ hai mươi, chiếc anh Khánh mang về, quàng lên cổ ông Tư: "Anh đang ốm. Anh quàng vào."' }),
    canh('s38', { say: '{a}Từ mùa đông năm sau, đêm hai mươi tháng Mười Hai nào, người ta cũng thấy hai ông bà già ngồi trên chiếc ghế đá bờ hồ, dưới cột đèn cũ. Không ai đặt khăn ở đó nữa. Bà Thục quàng chiếc khăn mới đan, còn ông Tư quàng chiếc thứ hai mươi. {b}Họ ngồi đến nửa đêm, rồi đi bộ về, chậm chậm, trong sương. {c}Còn Khuê, nó lấy cành mimosa vẫn ép trong cuốn sổ bìa đỏ, cành hoa trên yên xe anh Khánh đêm ấy, cắm vào cái bình gốm trên kệ nhà bà Thục. Cành thứ hai mươi.' }),
    canh('s39', { tail: 2.5, say: '{a}Hai mươi mấy năm rồi, tôi vẫn không biết cô gái ngồi sau xe anh tôi đêm ấy là ai. Anh Khánh cũng không bao giờ kể lại chuyện đó với ai ngoài nhà. {b}Tôi chỉ biết, cô ấy đã mang chiếc khăn về đúng nhà. {c}Người ta bảo, đi đêm trong sương mà gặp người xin đi nhờ, thì đừng ngoảnh lại. {d}Anh tôi đã ngoảnh lại. Và nhờ thế, một bà mẹ biết rằng suốt hai mươi năm, con mình chưa bao giờ phải lạnh.' }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Truyện sau: nhà nghỉ Đồi Thông của mẹ tôi có một căn phòng, đêm nào cũng có người gõ cửa đúng ba tiếng, lúc ba giờ sáng. Khách ở phòng hai lẻ ba mở cửa ra, hành lang không có ai. Chỉ còn thoang thoảng mùi dầu gió, như có một người già vừa đứng đó rất lâu.',
      title: 'Truyện Ma Đà Lạt | Phòng 203 Gõ Cửa Lúc 3 Giờ Sáng',
      hook: 'Ba tiếng gõ. Hành lang không có ai. Chỉ còn mùi dầu gió.',
      sfx: [['knock', ['next', 2.5], 0.5], ['knock', ['next', 3.1], 0.5], ['knock', ['next', 3.7], 0.5]],
      art(k) { k.group({ x: 1080, y: 380 }, () => k.group({ s: 1.5 }, () => k.group({ x: -1080, y: -380 }, () => sanhNhaNghi(k, { keys: [1, 1, 1, 1, 1, 1, 1, 0, 1, 1] })))); rain(k, 0.25); grade(k, 'night', [{ x: 1060, y: 220, r: 300 }]); },
    }),
    subScene({
      say: '{q}Nếu là ông Tư, bạn có giấu bà Thục suốt mười chín năm như vậy không? Hãy để lại câu trả lời của bạn nhé. {sub}Và nếu muốn nghe tiếp những chuyện ma ở Phố Sương, hãy đăng ký kênh.',
      question: 'Nếu là ông Tư, bạn có giấu bà Thục suốt 19 năm không?',
      art(k) { mimosa(k, 960, 1010, 0.55, { rot: 0.05, n: 12 }); },
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
video.scenes = video.scenes.map(push);
export default video;
