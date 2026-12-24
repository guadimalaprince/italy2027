/* 每日三餐與採買資料
 * k（餐別種類）：
 *   incl  住宿已含（不用另外花錢）
 *   hut   山屋供餐（含在住宿費或現場加點）
 *   self  自煮（住宿有廚房）
 *   out   外食
 *   pack  前一晚先買好／帶著吃（⚠️ 需要提早行動）
 *   trail 行動糧（山上沒得買）
 *   air   機上／車上
 * shop.lvl：must（一定要買）／good（建議買）／none
 * 住宿資料與行程頁同步；未訂的住宿餐食以「未定」標示，不要當成已確認。
 */

var MEAL_KINDS = {
  incl:  { label: "住宿含", cls: "mk-incl" },
  hut:   { label: "山屋",   cls: "mk-hut" },
  self:  { label: "自煮",   cls: "mk-self" },
  out:   { label: "外食",   cls: "mk-out" },
  pack:  { label: "先買好", cls: "mk-pack" },
  trail: { label: "行動糧", cls: "mk-trail" },
  air:   { label: "機上",   cls: "mk-air" }
};

var MEALS = [

{ date: "6/2", dow: "三", city: "台北 → 機上", stay: "長榮 BR087（機上過夜）", kitchen: false, booked: true,
  bf: { k: "air", t: "台北 23:30 起飛，機上供餐" },
  ln: { k: "air", t: "出發前在台北吃" },
  dn: { k: "air", t: "機上晚餐——<b>吃完就睡</b>，巴黎時間 21:00 睡到 06:00" },
  shop: { lvl: "none" } },

{ date: "6/3", dow: "四", city: "巴黎", stay: "Hôtel Le Clément（6 區）", kitchen: false, booked: true,
  bf: { k: "air", t: "機上早餐，08:05 落地" },
  ln: { k: "out", t: "<b>13:00 午餐吃大一點</b>——身體時間是 19:00，把主餐放中午，對時差最有利" },
  dn: { k: "out", t: "19:15 香榭麗舍一帶。<b>吃輕、吃快，別坐超過 45 分鐘</b>——身體時間凌晨 1:15，久坐會斷電" },
  shop: { lvl: "must", t: "<b>🔴 今晚一定要買好明天的早餐。</b>明早 07:00 出門趕 Orly，<b>旅館沒有早餐、巴黎的麵包店多半也還沒開</b>。\n超市或麵包店買：可頌／三明治、水果、水。Monoprix 一類的超市多半開到 21:00 左右。" },
  note: "住宿<b>未含早餐</b>（Room only）。" },

{ date: "6/4", dow: "五", city: "巴黎 → 拿坡里", stay: "Dimora Neapolis Deluxe", kitchen: false, booked: true,
  bf: { k: "pack", t: "<b>昨晚買好的</b>，06:15 起床吃，或帶上計程車／到 Orly 再吃" },
  ln: { k: "out", t: "Orly 機場，或 12:10 落地後在拿坡里吃" },
  dn: { k: "out", t: "<b>Via dei Tribunali 窯烤披薩</b>——拿坡里只有這一晚，這餐是重頭戲" },
  shop: { lvl: "must", t: "<b>🔴 吃完披薩順路買明天的早餐。</b>住宿<b>不含早餐</b>，而明早要早起搭 Circumvesuviana 去龐貝，<b>路上不一定找得到開的店</b>。\n順便把<b>龐貝的午餐與水</b>一起買了（每人至少 1.5 公升，六月的龐貝很曬）。" },
  note: "拿坡里住宿<b>不含早餐</b>（已確認）。" },

{ date: "6/5", dow: "六", city: "拿坡里 → 龐貝 → 羅馬", stay: "Comfort Hotel Bolivar（羅馬）", kitchen: false, booked: true,
  bf: { k: "pack", t: "<b>昨晚買好的</b>——拿坡里住宿不含早餐，而且今天要早出發搭 Circumvesuviana" },
  ln: { k: "pack", t: "<b>龐貝遺址裡的餐飲選擇少又貴</b>，建議早上在拿坡里買好三明治帶著。園區很大、遮蔭少，<b>水要帶足</b>" },
  dn: { k: "out", t: "羅馬。晚上才到，吃簡單一點" },
  shop: { lvl: "none", t: "<b>昨晚就買好了</b>（早餐 ＋ 龐貝的午餐與水）。" } },

{ date: "6/6", dow: "日", city: "羅馬", stay: "Comfort Hotel Bolivar", kitchen: false, booked: true,
  bf: { k: "incl", t: "✅ <b>住宿含早餐</b>" },
  ln: { k: "out", t: "羅馬市區" },
  dn: { k: "out", t: "羅馬市區" },
  shop: { lvl: "none" },
  note: "免費日競技場是走路行程，<b>水壺帶著</b>——羅馬街頭有很多免費飲水口（nasoni）。" },

{ date: "6/7", dow: "一", city: "羅馬 → 托斯卡尼", stay: "Chianti 酒莊（尚未訂）", kitchen: false, booked: false,
  bf: { k: "incl", t: "✅ 住宿含早餐，<b>但梵蒂岡 08:00 早場要很早出門</b>——先確認早餐幾點開始，太晚就請旅館準備外帶" },
  ln: { k: "out", t: "<b>13:28 的高鐵上</b>——Termini 月台邊買 panini 帶上車。這天中午沒有坐下來吃飯的時間" },
  dn: { k: "out", t: "🍷 <b>酒莊晚餐</b>——訂房時就要確認這家供不供晚餐。Chianti 村子之間都是山路，喝了酒不能開車出去吃" },
  shop: { lvl: "none" } },

{ date: "6/8", dow: "二", city: "托斯卡尼 → 比薩 → 佛羅倫斯", stay: "佛羅倫斯（1 晚，尚未訂）", kitchen: false, booked: false,
  bf: { k: "incl", t: "🍷 <b>酒莊早餐，這天最從容的一餐</b>——08:00 吃到 10:15 都還來得及，10:30 才要上路" },
  ln: { k: "out", t: "<b>比薩奇蹟廣場周邊</b>，12:45–13:30 之間。只有 45 分鐘，買了邊走邊吃也行" },
  dn: { k: "out", t: "🥩 <b>佛羅倫斯丁骨牛排（Bistecca alla Fiorentina）19:00</b>——上菜要 30–40 分鐘，<b>一定要訂位</b>，吃完 20:15 上米開朗基羅廣場看 20:54 的日落" },
  shop: { lvl: "none" },
  note: "訂佛羅倫斯住宿時<b>順便看含不含早餐</b>——市中心外食早餐不便宜。" },

{ date: "6/9", dow: "三", city: "佛羅倫斯 → 波爾扎諾", stay: "Stay Cooper（有廚房，尚未訂）", kitchen: true, booked: false,
  bf: { k: "out", t: "住宿未訂，含早與否未定。<b>08:15 學院美術館第一場</b>，要很早吃或買了邊走邊吃" },
  ln: { k: "pack", t: "<b>改成車上吃</b>——10:30 前後就要上車北上。SMN 車站買 panini 帶著，或車上餐車" },
  dn: { k: "self", t: "🍳 <b>Stay Cooper 有廚房，今晚自煮。</b>\n（想吃外面的話，波爾扎諾老城<b>開始是義德雙語區</b>，菜色從義大利轉向提洛風——餃子、燻肉、蘋果捲。）" },
  shop: { lvl: "must", t: "<b>🔴 今天的採買時間最緊，而且沒有第二次機會。</b>今晚自煮、明早也自煮，明天一早就上 Ritten。\n<b>⚠️ 卡雷扎湖的巴士約 18:20 才回到波爾扎諾，義大利超市多半 19:30–20:00 關門——只剩約一小時。</b>\n<b>→ 下車直接去超市，不要先回住處。</b>採買清單出發前就寫好，到現場不要想。\n<b>💡 Piazza Erbe 草藥廣場市集</b>就在住宿附近（生鮮好買，但收攤早）；超市請先查好一家離巴士總站近、開到 19:30 的。\n<b>萬一火車延誤、卡雷扎湖取消</b>，反而是從容採買的一天。" } },

{ date: "6/10", dow: "四", city: "波爾扎諾 → Ritten → Dobbiaco", stay: "Hotel Savoia（Dobbiaco）", kitchen: false, booked: true,
  bf: { k: "self", t: "🍳 <b>Stay Cooper 有廚房，自煮。</b>今天要趕 Ritten 纜車，自己弄比較快" },
  ln: { k: "out", t: "Ritten 高原上，或回波爾扎諾吃完再搭車" },
  dn: { k: "incl", t: "✅✅ <b>Savoia 含晚餐（半食宿）</b>——上山前一晚不用出門找餐廳，<b>好好補碳水</b>" },
  shop: { lvl: "must", t: "<b>🔴 這是全程最重要的一次採買：AV1 四天（6/11–6/14）的行動糧。</b>\n上山後<b>只有山屋能買東西，而且貴又選擇少</b>。要買：\n・能量棒、堅果、巧克力、肉乾\n・麵包、起司、火腿（第一天的午餐）\n・電解質粉或發泡錠\n<b>✅ 不必為山屋領現金</b>——Sennes、Fanes、Lagazuoi 三間都能刷卡（已確認）。唯一要現金的是 6/17 Auronzo 的 €180，在 Cortina 領就好。\nDobbiaco 鎮上有超市，但<b>下午就關、而且不確定幾點</b>，到了先辦這件事再整裝。" },
  note: "⚠️ <b>Ritten 要在中午前回波爾扎諾</b>，別讓它吃掉採買與整裝的時間。" },

{ date: "6/11", dow: "五", city: "AV1 第一天 → Sennes", stay: "Rifugio Sennes（2,126m）", kitchen: false, booked: true,
  bf: { k: "pack", t: "<b>🔴 Savoia 的早餐含在房費裡，但退房櫃台 07:00 才開、你們 06:00 就要上車。</b>\n<b>一定要事先請旅館準備外帶早餐包</b>——今天要走 5 小時、爬升 1,000 公尺，不能空腹。談不成就改搭 07:00 那班車。" },
  ln: { k: "trail", t: "昨天買的行動糧，路上吃" },
  dn: { k: "hut", t: "⚠️ <b>Sennes 的 €69 只含早餐，晚餐要現場加點付費。</b>山屋晚餐通常是固定菜單，<b>抵達時先點</b>，別拖到晚上" },
  shop: { lvl: "none" },
  note: "山屋有寢具但<b>要自備睡袋內襯</b>。" },

{ date: "6/12", dow: "六", city: "AV1 第二天 → Fanes", stay: "Rifugio Fanes（2,060m）", kitchen: false, booked: true,
  bf: { k: "hut", t: "✅ Sennes 含早餐" },
  ln: { k: "trail", t: "行動糧，或沿途山屋" },
  dn: { k: "hut", t: "✅ <b>Fanes 含晚餐（半食宿）</b>" },
  shop: { lvl: "none" } },

{ date: "6/13", dow: "日", city: "AV1 第三天 → Lagazuoi", stay: "Rifugio Lagazuoi（2,752m）", kitchen: false, booked: true,
  bf: { k: "hut", t: "✅ Fanes 含早餐" },
  ln: { k: "trail", t: "行動糧，或沿途山屋" },
  dn: { k: "hut", t: "✅ <b>Lagazuoi 含晚餐（半食宿）。</b>這間在 2,752m，<b>餐廳露台看得到日落</b>——全程最值得準時吃飯的一晚" },
  shop: { lvl: "none" } },

{ date: "6/14", dow: "一", city: "AV1 第四天 → Cortina／Pocol", stay: "Hotel Villa Argentina（Pocol）", kitchen: false, booked: true,
  bf: { k: "hut", t: "✅ Lagazuoi 含早餐" },
  ln: { k: "out", t: "Falzarego 隘口一帶，或剩下的行動糧" },
  dn: { k: "out", t: "<b>Villa Argentina 館內餐廳</b>——住 Pocol，六月進不了鎮上（S33 是冬季 skibus，夏天只剩一天約 4 班的 30/31）。\n<b>但這其實剛好：走完四天，先桑拿再吃飯，比搭車進城實在</b>" },
  shop: { lvl: "good", t: "<b>米蘇里納村子很小、商店極少。</b>明天下午就會過去住兩晚。\n⚠️ <b>但住 Pocol 買不到東西</b>——Pocol 只是個路邊聚落，<b>補貨要等明天經過 Cortina 的那一段，或請旅館代訂行動午餐</b>（Villa Argentina 有這項服務）。" } },

{ date: "6/15", dow: "二", city: "五塔峰 → 米蘇里納", stay: "米蘇里納湖畔（Hotel Sorapis 建議，尚未訂）", kitchen: false, booked: false,
  bf: { k: "incl", t: "✅ <b>Villa Argentina 含早餐</b>" },
  ln: { k: "out", t: "<b>Averau 山屋</b>——五塔峰旁，山屋午餐是多洛米蒂的樂趣之一" },
  dn: { k: "out", t: "米蘇里納。<b>村子小、餐廳少，多半就在住宿吃</b>" },
  shop: { lvl: "none" },
  note: "✅ <b>米蘇里納三家候選（Sport Hotel／Hotel Sorapis／Grand Hotel Misurina）全都含早餐</b>，所以明後兩天的早餐有著落了。\n🔴 <b>但晚餐三家都沒說——訂房時直接問半食宿（mezza pensione）</b>，村裡餐廳很少。" },

{ date: "6/16", dow: "三", city: "Sorapis（住米蘇里納）", stay: "米蘇里納湖畔（尚未訂）", kitchen: false, booked: false,
  bf: { k: "incl", t: "✅ <b>住宿含早餐</b>（三家候選都含）" },
  ln: { k: "out", t: "<b>Vandelli 山屋</b>（Sorapis 湖畔）。山屋午餐時段有限，<b>早班車出發比較保險</b>，另外帶一點行動糧墊底" },
  dn: { k: "out", t: "米蘇里納住宿" },
  shop: { lvl: "good", t: "<b>明天上 Auronzo 山屋，先備好山上的零食與水。</b>米蘇里納有小商店但選擇有限。" } },

{ date: "6/17", dow: "四", city: "上 Auronzo 山屋 ・ Cadini 夕陽", stay: "Rifugio Auronzo（2,320m）", kitchen: false, booked: true,
  bf: { k: "incl", t: "✅ <b>住宿含早餐</b>。上山前<b>先在旅館洗澡</b>——山屋的淋浴不保證有水" },
  ln: { k: "trail", t: "帶上山吃，或在 Auronzo 山屋餐廳吃（半食宿只含晚餐，午餐自理）" },
  dn: { k: "hut", t: "✅ <b>Auronzo 含晚餐：兩道菜，飲料另計。</b>\n🔴 <b>但餐廳只開 17:30–19:30</b>，而日落是 21:00——<b>一定要吃第一輪（17:30），18:30 吃完才走得了夕陽</b>" },
  shop: { lvl: "none" },
  note: "🔦 <b>傍晚走 Cadini 要帶頭燈與保暖層</b>，2,320m 入夜很冷。\n<b>🔋 22:00 全館熄燈斷電</b>——充電要在出發看夕陽前做完。\n<b>💵 餘額 €180 現場付現</b>，現金要在 Cortina 就領好。" },

{ date: "6/18", dow: "五", city: "三尖峰環線 → Bressanone", stay: "Residence Isarcus（Bressanone）", kitchen: true, booked: true,
  bf: { k: "hut", t: "✅ <b>Auronzo 含早餐，07:00 供應</b>（時間固定）。今天要走 4 小時環線，<b>一定要吃飽再出發</b>。\n<b>趕時間的話前一天可以請他們做早餐外帶包</b>" },
  ln: { k: "trail", t: "環線路上，或 Locatelli 山屋" },
  dn: { k: "self", t: "🍳 <b>Isarcus 有小廚房，自煮。</b>約 17:00 到，時間很夠。\n（Bressanone 老城就在旁邊，想吃外面隨時可以——提洛菜與義大利菜都有。）" },
  shop: { lvl: "must", t: "<b>🔴 到了先採買：今晚自煮 ＋ 明早自煮。</b>\nIsarcus <b>未含早餐</b>，而明早要出發去 Val di Funes。\nBressanone 是大鎮，老城超市選擇多。<b>約 17:00 到，趕得上關門前</b>。" },
  note: "住宿<b>未含早餐，但有小廚房</b>、陽台。" },

{ date: "6/19", dow: "六", city: "Val di Funes → Ortisei", stay: "Apartments Salares（Ortisei）", kitchen: true, booked: true,
  bf: { k: "self", t: "🍳 <b>Isarcus 的小廚房自煮</b>，吃完出發去 Val di Funes" },
  ln: { k: "out", t: "Val di Funes（聖瑪達肋納一帶），或帶麵包上去野餐" },
  dn: { k: "self", t: "🍳 <b>進 Ortisei 公寓，第一次自煮</b>。走了一整天，煮個簡單的就好" },
  shop: { lvl: "must", t: "<b>🔴🔴 全程第二關鍵的採買——而且時間壓力最大。</b>\n接下來<b>四晚都住有全套廚房的公寓</b>（含洗碗機、洗衣機），這次要買足。\n\n<b>⚠️ 兩個陷阱：</b>\n① <b>6/20 是星期日，義大利與南提洛的超市幾乎全休。</b>這次採買必須撐過週日。\n② <b>6/19 是星期六，超市多半 18:00–19:00 就關門</b>，而你們當天還要去 Val di Funes 再進 Ortisei。\n\n<b>→ 行程要倒推：先確認 Ortisei 超市的週六關門時間，趕不上就改成早上在 Bressanone 買好帶著走</b>（Bressanone 是大鎮、選擇多，但要多提一袋上巴士）。\n\n<b>買什麼：</b>早餐（麵包、奶油果醬、優格、水果、咖啡）、晚餐主食（義大利麵、醬料、雞蛋、起司、沙拉、當地燻肉）、山上帶的零食與水。" },
  note: "✅ Ortisei 公寓有<b>全套廚房含洗碗機</b>與<b>洗衣機</b>——這四天可以同時解決吃飯與洗衣。" },

{ date: "6/20", dow: "日", city: "Seceda（住 Ortisei）", stay: "Apartments Salares", kitchen: true, booked: true,
  bf: { k: "self", t: "🍳 自煮。<b>Seceda 要早上去，光線好、人少</b>，吃飽再上山" },
  ln: { k: "out", t: "Seceda 稜線上的山屋——這個景觀值得坐下來吃" },
  dn: { k: "self", t: "🍳 自煮" },
  shop: { lvl: "none", t: "<b>⚠️ 今天是星期日，超市公休。</b>完全靠昨天買的。" } },

{ date: "6/21", dow: "一", city: "Val Gardena（住 Ortisei）", stay: "Apartments Salares", kitchen: true, booked: true,
  bf: { k: "self", t: "🍳 自煮" },
  ln: { k: "out", t: "山上山屋，或自己帶三明治上去" },
  dn: { k: "self", t: "🍳 自煮" },
  shop: { lvl: "good", t: "<b>週一超市恢復營業</b>，補貨日。順便補週日用掉的。" } },

{ date: "6/22", dow: "二", city: "Val Gardena 最後一天", stay: "Apartments Salares", kitchen: true, booked: true,
  bf: { k: "self", t: "🍳 自煮" },
  ln: { k: "out", t: "山上" },
  dn: { k: "self", t: "🍳 自煮——<b>把冰箱清一清</b>，明天要退房" },
  shop: { lvl: "none", t: "<b>別再大買了</b>，明天就走。" },
  note: "⚠️ 今晚把廚房收乾淨（有清潔費 €100，但基本整理還是要做），<b>並把洗衣機用完</b>。" },

{ date: "6/23", dow: "三", city: "Ortisei → 慕尼黑", stay: "Downtown Vi Vadi（慕尼黑）", kitchen: false, booked: true,
  bf: { k: "self", t: "🍳 <b>把剩下的吃完</b>，08:00 前要出發搭巴士" },
  ln: { k: "pack", t: "火車上。<b>前一晚用剩的食材做三明治帶著</b>，省錢又省時" },
  dn: { k: "out", t: "<b>慕尼黑</b>——全程最後一晚。啤酒屋、豬腳、白香腸" },
  shop: { lvl: "good", t: "<b>買明天的早餐。</b>慕尼黑住宿<b>未含早餐</b>，而且隔天就要去機場。\n德國超市（REWE、EDEKA）週間開到 20:00 以後，車站裡也有。" },
  note: "⚠️ <b>6/22–25 慕尼黑有三個展會同期</b>，熱門餐廳要訂位。" },

{ date: "6/24", dow: "四", city: "慕尼黑 → 回程", stay: "—", kitchen: false, booked: true,
  bf: { k: "pack", t: "<b>昨晚買好的</b>，或機場吃" },
  ln: { k: "air", t: "機上" },
  dn: { k: "air", t: "機上" },
  shop: { lvl: "none" } }

];

/* 採買重點：給「什麼時候該進超市」用的總表 */
var SHOP_PLAN = [
  { when: "6/3 巴黎・晚上", lvl: "must",
    what: "隔天早餐（07:00 出門，旅館沒早餐、麵包店沒開）",
    where: "Monoprix 之類的超市，多半開到 21:00 左右" },
  { when: "6/4 拿坡里・晚上", lvl: "must",
    what: "<b>隔天早餐（住宿不含早餐）＋ 龐貝的午餐與水</b>。明早要早起搭 Circumvesuviana，路上不一定有開的店",
    where: "吃完 Via dei Tribunali 的披薩順路買。水每人至少 1.5 公升，六月的龐貝很曬" },
  { when: "6/9 波爾扎諾・傍晚", lvl: "must",
    what: "<b>今晚自煮的晚餐 ＋ 明早自煮的早餐</b>（Stay Cooper 有廚房）",
    where: "老城超市或 Piazza Erbe 草藥廣場市集。<b>⚠️ 傍晚才到，義大利超市多半 19:30–20:00 關門，放下行李就去</b>" },

  { when: "6/10 Dobbiaco・下午", lvl: "must",
    what: "<b>AV1 四天行動糧 ＋ 現金</b>。能量棒、堅果、巧克力、肉乾、麵包起司火腿、電解質",
    where: "Dobbiaco 鎮上超市。<b>山屋都能刷卡，不必在這裡領大額現金</b>" },
  { when: "6/15 Cortina・下午路過", lvl: "good",
    what: "米蘇里納兩晚的零食與水（村子小、商店極少）",
    where: "<b>⚠️ 6/14 晚上住 Pocol，那裡買不到東西</b>——要等 6/15 下午從五塔峰回來、經過 Cortina 轉車的那一段。<b>轉車時間要留夠</b>" },
  { when: "6/18 Bressanone・傍晚", lvl: "must",
    what: "<b>今晚自煮的晚餐 ＋ 明早自煮的早餐</b>（Isarcus 有小廚房、未含早餐）",
    where: "Bressanone 老城超市，選擇多。約 17:00 到，趕得上關門前" },
  { when: "6/19 ・最關鍵", lvl: "must",
    what: "<b>Ortisei 四晚自煮的全部食材</b>——而且要撐過週日公休",
    where: "<b>⚠️ 6/19 是週六（超市多半 18:00–19:00 關）、6/20 是週日（幾乎全休）。</b>趕不上 Ortisei 的關門時間，就改成早上在 Bressanone 買好帶著走。" },
  { when: "6/21 Ortisei・週一", lvl: "good",
    what: "補貨（週日用掉的）",
    where: "Ortisei 鎮上超市" },
  { when: "6/23 慕尼黑・傍晚", lvl: "good",
    what: "隔天早餐（住宿未含早餐，隔天就飛）",
    where: "REWE／EDEKA，或中央車站裡" }
];
