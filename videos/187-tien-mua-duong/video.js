// Nhân Gian Chưa Kể — Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng. Kịch bản + Sổ dữ kiện: kich-ban.md.
// Đã hứa trên poster cuối tập 182. TẬP ĐẦU THEO LUẬT "KHÓ ĐOÁN, ĐỔI MÔ TÍP" (người dùng 02/12/2026): bí mật mới một tháng của bố,
// cú lật lạnh (tông xe bỏ chạy), người kể tự rình và ghép vật chứng, ngã ba quốc lộ thay làng ven sông, kết ở một tối duy nhất.
// Đánh lạc hướng: (1) người chết theo về vì tôi nhặt tiền → trả tiền, cúng lễ, bát vẫn thừa; (2) ngờ bà Hến rải tiền.
// Đúng MỘT khoảnh khắc "không thể": s24 ghế đẩu ở chỗ trống tự lùi ra (chỉ tôi và bố thấy). Không máu, không xác.
// KHUNG DỌC 1080×1920 (doc()). Làm một agent; lời ở đây, hình ở hinh-1..3.js, bộ hình chung ở chung.js.
import * as thumbs from '/videos/187-tien-mua-duong/thumbs.js';
import { nextScene, subScene, doc } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ghep } from '/engine/song-song.js';
import * as h1 from './hinh-1.js';
import * as h2 from './hinh-2.js';
import * as h3 from './hinh-3.js';

const canh = ghep(h1, h2, h3);

const video = {
  meta: {
    title: 'Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng',
    description: `Các cụ dặn, tiền rơi ở ngã ba là tiền mua đường của người chết, nhặt lên là người ta theo về. Năm chín tuổi, tôi nhặt một tờ năm trăm đồng ở ngã ba đầu làng. Tối ấy, nhà năm người, bà tôi dọn mâm, đếm đi đếm lại vẫn thừa ra một cái bát.

Bà bắt tôi đem trả tờ tiền, cúng lễ ở ngã ba, mà cái bát thừa vẫn nằm đấy, úp sấp, tối nào cũng đúng một chỗ. Phải đến đêm tôi trốn ra ngã ba rình xem ai là người rải tiền, tôi mới biết người ấy theo về nhà tôi không phải vì tôi.`,
    footer: `📖 Truyện hư cấu dựa trên tục rải tiền mua đường và điều kiêng nhặt tiền rơi ở ngã ba. Tên người, tên địa danh và tình tiết đều hư cấu.
🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.`,
    links: [['▶ Tập trước: Phơi Áo Qua Đêm', '182-phoi-ao-qua-dem'], ['🔔 Đăng ký', 'https://www.youtube.com/@nhangianchuake?sub_confirmation=1']],
    tags: ['tiền mua đường', 'nhặt tiền ở ngã ba', 'nhặt tiền rơi ngoài đường', 'kiêng nhặt tiền ngã ba', 'tiền rải đám ma', 'điều kiêng kỵ dân gian', 'truyện ma', 'chuyện tâm linh', 'truyện ma hoạt hình', 'chuyện tâm linh có thật', 'hoạt hình kinh dị', 'nhân gian chưa kể'],
    hashtags: ['truyenma', 'tienmuaduong', 'tamlinh'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, scribble: false,
    sfxVolume: 0.5, paper: '#07080c', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU =====
    canh('s01', { lead: 0.15, say: '{a}Các cụ dặn, tiền rơi ở ngã ba là tiền mua đường của người chết, nhặt lên là người ta theo về. {b}Năm chín tuổi, tôi nhặt một tờ năm trăm đồng ở ngã ba đầu làng. {c}Tối ấy, bà tôi dọn mâm. {d}Nhà năm người, bà đếm đi đếm lại, vẫn thừa ra một cái bát.' }),
    canh('s02', { say: '{a}Cả nhà tin người chết đã theo tôi về. Bà bắt tôi đem trả tờ tiền, đốt vàng mã, khấn vái. {b}Cái bát thừa vẫn nằm đấy. {c}Phải đến đêm tôi trốn ra ngã ba, rình xem ai là người rải tiền, tôi mới biết: người ấy theo về nhà tôi, không phải vì tôi.' }),

    // ===== CHƯƠNG 1 =====
    canh('s03', { chapter: 'Ngã ba đầu làng', say: '{a}Năm 1994, làng tôi nằm ngay chỗ đường làng đổ ra quốc lộ. Chỗ ấy là một cái ngã ba, có cột mốc cây số sơn trắng, chóp đỏ. {b}Người làng bảo ngã ba ấy độc. Năm nào cũng có người chết ở đấy, phần nhiều là đi xe đạp về khuya. {c}Đám ma nào đi qua ngã ba cũng rải tiền lẻ với vàng mã, gọi là tiền mua đường.' }),
    canh('s04', { say: '{a}Bố tôi lái xe công nông chở gạch cho lò gạch xã. Lò đốt đêm, nên bố hay đi đêm, có hôm gần sáng mới về. {b}Bố ít nói, thương con kiểu đàn ông. Sáng nào bố cũng cho tôi với em Bống mỗi đứa một tờ tiền ăn quà, {c}lần nào cũng gấp thành hình tam giác, nhét vào túi áo. Cả làng chẳng ai gấp tiền như thế.' }),
    canh('s05', { say: '{a}Giữa tháng Chín năm ấy, ngã ba lại có người chết. Một anh thanh niên làng bên, mười chín tuổi, đạp xe về khuya, bị xe gì đó tông phải rồi bỏ chạy. {b}Sáng ra người ta mới thấy anh nằm dưới mương, cạnh cái xe đạp méo bánh. Trên ghi đông còn buộc một cái đèn pin, anh tự chế làm đèn xe, vẫn còn sáng yếu. Công an xuống hỏi cả làng. Không ai thấy gì. {c}Hôm đưa tang, tiền lẻ rải trắng cả ngã ba. Tôi nhớ tên anh, vì cả làng nhắc mãi: anh Khải.' }),
    canh('s06', { say: '{a}Cũng dạo ấy, bố tôi bỏ ăn. Mẹ bảo lò gạch ế, bố lo. Cái đèn pha xe công nông vỡ một mảng, bố dán băng dính đen, bảo đâm phải cột mốc. {b}Bố cũng thôi đi lối ngã ba. Chở gạch ra quốc lộ, bố vòng đường đê, xa thêm hai cây số. {c}Tôi chẳng để ý. Chín tuổi, tôi chỉ để ý một thứ: ngã ba ấy, sáng nào cũng có tiền rơi.' }),
    canh('s07', { say: '{a}Bà tôi dặn đi dặn lại: tiền ở ngã ba là tiền mua đường, đứa nào nhặt là người chết theo về. {b}Lũ trẻ trong làng đi qua đều nhắm mắt, lấy chân đá ra xa. {c}Sáng mười lăm tháng Mười, tôi đi học muộn, một mình qua ngã ba. Dưới chân cột mốc có một tờ năm trăm đồng, gấp nhỏ, còn ướt sương. {d}Tôi nhìn quanh. Rồi tôi nhặt.' }),

    // ===== CHƯƠNG 2 =====
    canh('s08', { chapter: 'Cái bát thừa', say: '{a}Tối ấy, bà dọn mâm. Nhà tôi năm người: bà, bố, mẹ, tôi, với em Bống. {b}Bà lấy năm cái bát ở chạn, bày quanh mâm. Bà xới cơm, đếm lại. Sáu cái. {c}Bà tưởng mình lẩm cẩm, cất một cái vào chạn. Lúc cả nhà ngồi xuống, trên mâm vẫn là sáu cái bát.', sfx: [['click', ['b', 3.2], 0.3]] }),
    canh('s09', { say: '{a}Cái bát thừa nằm ở chỗ trống giữa bố và em Bống, úp sấp. Nhà tôi không bao giờ úp bát. {b}Bà lật nó lên. Đáy bát còn đọng mấy giọt nước, như vừa rửa xong. {c}Bố tôi nhìn cái bát rất lâu, rồi buông đũa, nói no, đi ra sân.', sfx: [['click', ['b', 0.3], 0.3]] }),
    canh('s10', { say: '{a}Tôi sợ quá, khai thật chuyện tờ tiền. Bà mắng tôi một trận, rồi ôm tôi khóc. {b}Bà bảo đấy là tiền của anh Khải. Người chết oan, đường về chưa thông, mình lại nhặt mất tiền mua đường của người ta, người ta phải theo về nhà mình mà đòi. {c}Cả nhà ai cũng tin thế. Tôi cũng tin.' }),
    canh('s11', { say: '{a}Sáng hôm sau, bà bắt tôi mang tờ tiền ra trả đúng chỗ cũ. Bà sắm một mâm lễ nhỏ, đốt vàng mã ở ngã ba, khấn: cháu nó dại, anh thương mà đi cho thanh thản. {b}Tối ấy bà dọn mâm, đếm từng cái bát một. Năm cái. Cả nhà thở phào. {c}Đến lúc xới cơm, cái bát thứ sáu lại nằm đấy, giữa bố với em Bống. Úp sấp.' }),
    canh('s12', { say: '{a}Ba tối liền như thế. Bà dọn bát xong là ngồi canh, không rời mắt. Cứ quay đi xới cơm, quay lại là thừa một cái. {b}Mẹ ngờ em Bống nghịch. Em Bống khóc, bảo không. Mẹ tôi bắt đầu mất ngủ. {c}Còn bố tôi, bố không ngồi vào mâm nữa. Bố bưng bát ra hiên, ăn một mình, quay lưng vào nhà.' }),
    canh('s13', { say: '{a}Tiền đã trả, lễ đã cúng, mà cái bát vẫn thừa. {b}Tôi nghĩ mãi, nghĩ theo kiểu một đứa chín tuổi: nếu người ta theo tôi vì tờ tiền, thì trả tiền rồi, người ta phải đi chứ. {c}Người ta không đi. Vậy người ta ở lại nhà tôi để làm gì?' }),
    canh('s13b', { say: '{a}Đêm ấy, em Bống ngủ mê, giơ tay chỉ vào khoảng trống ở mép phản, nói rõ từng chữ: {q}Anh ngồi đây này. Chỗ này còn rộng. {b}Mẹ tôi ôm chặt lấy em. Sáng ra hỏi, em không nhớ gì cả. {c}Em chỉ nhớ có một anh tóc cắt ngắn, áo sơ mi trắng lấm bùn, ngồi ở mép phản, không nói gì, cứ nhìn về phía bố tôi mãi.' }),

    // ===== CHƯƠNG 3 =====
    canh('s14', { chapter: 'Người rải tiền', say: '{a}Tôi để ý một điều: ngã ba sáng nào cũng có tiền mới. Không phải tiền của đám ma, đám ma đã qua một tháng rồi. Tiền mới, còn ướt sương, rải đúng chỗ người ta thấy anh Khải. {b}Tức là đêm nào cũng có người ra đấy rải. {c}Cả làng ngờ bà Hến bán xôi đầu ngã ba. Con trai bà chết ở chính chỗ ấy, tám năm trước.' }),
    canh('s15', { say: '{a}Tôi đến hàng xôi, hỏi thẳng bà Hến. Bà nhìn tôi rất lâu, rồi bảo: {q}Tao rải cho con tao mỗi rằm, mùng một thôi. Mấy tháng nay, đêm nào cũng có người rải trước tao. {b}Bà ghé sát tai tôi, nói rất khẽ: {q2}Người rải ấy không đi lối làng. Người ấy đến bằng đường đê.' }),
    canh('s16', { say: '{a}Đêm hai mươi tháng Mười, chờ cả nhà ngủ say, tôi trốn ra ngã ba, nấp sau đống gạch vỡ ở mép đường. Có trăng, nhưng mây che. {b}Tôi đinh ninh sẽ thấy bà Hến, hay một ai đó trong nhà anh Khải. {c}Gần một giờ sáng, có một người đi từ phía đê xuống, dừng lại ở chân cột mốc.' }),
    canh('s17', { say: '{a}Người ấy cúi xuống, rải tiền, từng tờ một, quanh mép mương. Rồi người ấy quỳ xuống, dập đầu xuống mặt đường. {b}Một chiếc xe tải chạy qua, đèn pha quét ngang ngã ba. {c}Tôi thấy cái áo bộ đội bạc, cái lưng hơi gù. Tôi thấy người ấy đưa mu bàn tay lên quệt mặt, đúng như bố tôi vẫn làm. {d}Là bố tôi.', sfx: [['whoosh', ['b', 0.4], 0.35], ['heartbeat', ['d', 0.2], 0.35]] }),
    canh('s18', { say: '{a}Bố quỳ rất lâu. Tôi nghe bố nói, giọng khàn đặc: {q}Anh xin em. Anh còn hai đứa con nhỏ. {b}Rồi bố đứng dậy, đi ngược về phía đê, không ngoảnh lại. {c}Tôi bò ra, nhặt một tờ tiền bố vừa rải. Tờ năm trăm, gấp hình tam giác. Cả làng chẳng ai gấp tiền như thế.' }),

    // ===== CHƯƠNG 4 =====
    canh('s19', { chapter: 'Cái đèn pha vỡ', say: '{a}Tôi chạy về trước bố, chui vào giường, nằm run. Rồi tôi nhớ ra một đêm, đêm giữa tháng Chín. {b}Đêm ấy tôi dậy đi tiểu, thấy bố đứng ở bờ giếng, múc nước dội đầu xe công nông, dội mãi, dội đến gần sáng. {c}Sáng hôm sau, cái đèn pha vỡ một mảng. Và cũng sáng hôm ấy, người ta tìm thấy anh Khải.', sfx: [['drip', ['b', 1.5], 0.35]] }),
    canh('s20', { say: '{a}Từ hôm ấy bố bỏ ăn, bố thôi đi lối ngã ba, bố vòng đường đê, đúng con đường bà Hến bảo người rải tiền đi xuống. {b}Người theo về nhà tôi, ngồi giữa bố với em Bống, không phải vì tôi nhặt tiền. {c}Mà vì nhà tôi có người anh ấy cần tìm.' }),
    canh('s21', { say: '{a}Tôi không nói với ai. Nói ra, bố tôi đi tù. Không nói, cái bát thừa cứ nằm đấy, tối nào cũng nằm đấy. {b}Nếu là bạn, chín tuổi, biết bố mình làm chuyện ấy, bạn có nói ra không? Hãy để lại câu trả lời của bạn. {c}Tôi chọn im lặng. Nhưng từ đêm ấy, tôi để ý ánh mắt bố mỗi lần nhìn cái bát thừa.' }),
    canh('s22', { say: '{a}Bố gầy rộc đi. Đêm nào bố cũng ra ngã ba, tôi biết, vì sáng nào ngã ba cũng có tiền mới gấp hình tam giác. {b}Có một sáng, tôi thấy một người đàn bà đội khăn tang ngồi ở mép mương, nhặt từng tờ tiền ấy lên, vuốt phẳng, xếp vào cái khăn mùi xoa. Là mẹ anh Khải. {c}Bà không biết tiền ấy của ai. Bà nhặt về, có lẽ để thắp hương cho con. Bố tôi đứng sau rặng xoan bên kia đường, nhìn bà, không dám bước ra. Tôi đứng ở đầu ngõ, nhìn bố.' }),

    // ===== CHƯƠNG 5 =====
    canh('s23', { chapter: 'Ăn đi em', say: '{a}Tối hai mươi ba tháng Mười, mưa phùn. Bà dọn mâm, vẫn thừa một cái bát, úp sấp giữa bố và em Bống. {b}Lần đầu tiên sau mấy hôm, bố ngồi vào mâm. Bố ra hiên bê vào thêm một cái ghế đẩu, đặt vào chỗ trống. {c}Bố lật cái bát lên, xới đầy cơm, gắp cho nó một miếng cá, đẩy về phía cái ghế, nói khẽ: {q}Ăn đi em.' }),
    canh('s24', { say: '{a}Đúng lúc ấy, cái ghế đẩu ở chỗ trống khẽ xê dịch, kêu ken két trên nền gạch, lùi ra một chút, như có người vừa kéo ghế ngồi xuống. {b}Bà đang cúi xới cơm. Mẹ đang bón cho em Bống. Chỉ có tôi với bố nhìn thấy. {c}Bố nhìn cái ghế, mặt trắng bệch. Rồi bố gục xuống mâm, khóc như một đứa trẻ.', sfx: [['creak', ['a', 1.8], 0.45], ['heartbeat', ['b', 0.5], 0.3]] }),
    canh('s25', { say: '{a}Bố kể, giọng đứt quãng. Đêm mười bốn tháng Chín, bố chở gạch về, ngủ gật trên tay lái. Đến ngã ba, bố nghe một tiếng rầm. {b}Bố xuống xe, thấy một người nằm dưới mương, còn thở. Cái đèn pin buộc trên ghi đông xe đạp vẫn sáng, rọi thẳng vào mặt bố. Bố đã định bế anh ấy lên xe, đưa đi viện. {c}Rồi một chiếc xe khác từ xa rọi đèn tới. Bố sợ. Bố leo lên xe, bỏ chạy. {d}Sau này người ta bảo, nếu được đưa đi viện sớm, anh Khải đã sống.' }),
    canh('s26', { say: '{a}Bà tôi ngồi lặng. Mẹ ôm em Bống vào lòng. Không ai nói một câu tha, cũng không ai nói một câu trách. {b}Đêm ấy bố không ngủ. Bố ngồi gấp hết số tiền trong nhà thành những hình tam giác nhỏ. {c}Sáng hôm sau, bố đi bộ ra ngã ba, đặt cả nắm tiền dưới chân cột mốc, rồi đứng đợi xe khách lên huyện. Bố đi đầu thú.' }),

    // ===== CHƯƠNG 6 =====
    canh('s27', { chapter: 'Không thừa, mà thiếu', say: '{a}Bố bị xử ba năm tù, vì gây tai nạn rồi bỏ mặc người bị nạn. {b}Mẹ tôi mang một phong bì tiền sang nhà anh Khải. Mẹ anh Khải nghe hết, cầm cái phong bì, rồi ném ra ngoài cổng: {q}Tiền thì nhà tôi nhặt ở ngã ba đủ rồi. {c}Bà không tha. Mẹ tôi nhặt cái phong bì lên, đứng ở cổng rất lâu, rồi về. Đến bây giờ, tôi vẫn nghĩ bà có quyền không tha.' }),
    canh('s28', { say: '{a}Ba năm bố đi, mâm cơm nhà tôi không thừa cái bát nào nữa. Bà dọn bốn cái, đếm, đúng bốn. {b}Nhưng chỗ giữa tôi với em Bống, chỗ của bố, lúc nào cũng trống. {c}Mẹ tôi bảo: nhà mình không thừa nữa, giờ lại thiếu một.' }),
    canh('s29', { say: '{a}Năm 1997, bố mãn hạn. Bố về vào một buổi chiều, gầy, tóc bạc nửa đầu. Việc đầu tiên bố làm là đi bộ ra ngã ba, đứng ở chân cột mốc rất lâu, đến lúc trời tối. Không ai biết bố đứng đấy nói gì. {b}Tối ấy, bà dọn mâm. Nhà tôi lại đủ năm người. Bà lấy năm cái bát, bày quanh mâm.' }),
    canh('s30', {
      tail: 3.5,
      say: '{a}Các cụ dặn, tiền rơi ở ngã ba, nhặt lên là người ta theo về. {b}Tôi đã trả lại tờ tiền ấy từ năm chín tuổi. Bố tôi đã trả bằng ba năm tù. {c}Vậy mà tối hôm bố về, bà đếm đi đếm lại, trên mâm vẫn là sáu cái bát. {d}Cái thứ sáu nằm giữa bố tôi với em Bống. Úp sấp.',
      sfx: [['click', ['d', 0.6], 0.35], ['wind', ['d', 1.4], 0.3]],
    }),

    // ===== CUỐI =====
    nextScene({
      say: '{next}Tập sau: các cụ kiêng đặt tên con trùng tên người đã khuất trong họ. Em tôi sinh ra, mẹ nhất quyết đặt đúng cái tên cả họ không ai dám nhắc. Từ hôm ấy, đêm nào em cũng khóc đúng một giờ sáng, và chỉ nín khi có người gọi em bằng một cái tên khác.',
      title: 'Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc',
      hook: 'Em chỉ nín khi có người gọi một cái tên khác.',
      art: (k) => h3.artNext?.(k),
    }),
    subScene({
      say: '{q}Bố tôi đã quỳ ở ngã ba, đã đi tù ba năm. Nếu là mẹ anh Khải, bạn có tha cho bố tôi không? Hãy để lại câu trả lời. {sub}Và nếu muốn nghe tiếp những chuyện chưa có lời giải, hãy đăng ký Nhân Gian Chưa Kể.',
      question: 'Nếu là mẹ anh Khải, bạn có tha cho bố tôi không?',
      art: (k) => h3.artSub?.(k),
    }),
  ],
};
if (canh.thua().length) console.error('Mã cảnh trong hinh-*.js mà video.js không dùng:', canh.thua());
export default doc(video, { post: (k) => sepia(k, 0.72) });
