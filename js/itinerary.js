/* 22 天行程資料（2027/6/3 抵達巴黎 – 6/24 慕尼黑出發）
 * 多洛米蒂段順序：AV1(6/11–14) → Cortina(6/14) → 米蘇里納(6/15–16) → Auronzo 山屋(6/17) → Bressanone(6/18) → Ortisei
 *   行李：Hotel Savoia 代管 2 件大行李 6/10–6/18，6/18 下山經 Dobbiaco 時取回。
 *   6/17 住 Auronzo 山屋（已訂）是為了 Cadini 夕陽：日落約 21:00、末班接駁 19:15，當天來回看不到。
 *   30/31 班次很少（樣本一天約 4 班），6/15–16 都要照班表倒推。
 * stay.status: "confirmed"（已訂）/ "suggested"（建議，未訂）/ "hut"（山屋，需預約）/ "none"
 * transport: from/to 給 Google Maps 路線連結用（gm: 交通模式，省略則不給連結）
 * pois: 對應 pois.js 的景點 id 前綴或 id 清單，用來抓當天照片
 */
var DAYS = [
{ day: 1, date: "6/3 週四", phase: "🇫🇷 巴黎", title: "巴黎全日：旅館周邊 → 休息 → 凱旋門・鐵塔", areas: ["巴黎"],
  transport: [
    { icon: "✈️", route: "<b>BR087</b>　台北 TPE 第二航廈 6/2(三) 23:30 → 巴黎 CDG <b>第一航廈</b>", time: "6/3(四) 08:05 抵達，飛行 14 小時 35 分", note: "長榮商務艙（D），波音 777，免費託運 <b>2 件、每件上限 32 公斤</b>。訂位代號見確認信。\n機上盡量睡後半段：巴黎時間 21:00 睡到 06:00，落地時只醒 2 小時。一上機就睡死的話，半夜會醒、落地前已醒 6 小時" },
    { icon: "🚕", route: "CDG 第一航廈 → 旅館（計程車，政府定額）", time: "約 45–60 分", gm: ["Charles de Gaulle Airport Terminal 1", "6 rue Clement, 75006 Paris"], note: "<b>左岸定額 €65／車</b>（三人分攤每人約 €22），含行李。\n金額為現行公告費率，<b>2027 年可能調整</b>。往 Taxi 官方排班處，別理航廈內拉客的。\n⚠️ <b>是第一航廈，不是最大的 2 航廈</b>——排班處位置不同，落地前先看一下航廈圖" },
    { icon: "🚌", route: "16:00 旅館 → 傷兵院一帶（<b>63 號公車</b>，不換車）", time: "約 15–20 分", gm: ["Saint-Germain-des-Pres, Paris", "Pont Alexandre III, Paris"], note: "<b>⭐ 63 號公車是這趟巴黎最好用的一條線：Porte de la Muette ↔ 里昂車站，整條沿著聖日耳曼大道走，而且會經過特羅卡德羅。</b>旅館走到大道上的站牌約 300 公尺。\n往西搭到 <b>Solférino–Bellechasse 或 Invalides 一帶下車</b>，走過<b>亞歷山大三世橋</b>就是小皇宮。\n<b>💰 €2.10，不用在 Châtelet 轉車爬樓梯</b>，地面路線對時差日也比較友善。\n⚠️ 確切站名與方向用 RATP／Bonjour RATP App 當天確認。" },
    { icon: "🚇", route: "凱旋門 → 比爾哈凱姆（地鐵 6 號線，直達）", time: "約 8 分", gm: ["Arc de Triomphe, Paris", "Bir-Hakeim, Paris"] }
  ],
  plan: ["<b>── 10:00–14:00　旅館周邊（全程步行 15 分內）──</b>",
    "10:00 到旅館寄放行李（<b>check-in 14:00 起</b>，寄放已在訂房備註，但到了再確認一次）",
    "新橋 → 西堤島散步 → <b>聖禮拜堂</b>（11:00 前後，需預約時段，約 40 分）",
    "<b>11:50 聖母院</b>（從聖禮拜堂走 3 分鐘，同一座島上）：入場免費，約 40 分。\n<b>⚠️ 中午是人最多的時段，務必搶免費時段預約</b>（出發前 48–72 小時開放，手機設鬧鐘）。沒搶到就現場排，約 20–40 分。",
    "莎士比亞書店路過拍照、塞納河畔書報攤翻一翻（12:35 前後，就在聖母院對岸）",
    "<b>13:00 午餐吃大一點</b>——身體時間是 19:00，剛好是正餐時段，把主餐放中午",
    "羅浮宮<b>只看外觀</b>：玻璃金字塔與方庭 → 杜樂麗花園（綠鐵椅坐一下）",
    "<b>── 14:00–16:00　旅館休息 ──</b>",
    "14:00 check-in。⚠️ <b>不要躺床上睡滿兩小時</b>——沖澡 20 分 → 換衣服整理隨身包 → 腳抬高閉眼 30 分（<b>一定要設鬧鐘</b>）→ 剩下的時間坐著就好",
    "<b>── 16:00 出發往西 ──</b>",
    "16:25 <b>亞歷山大三世橋</b>（下公車後順路走過去）→ 16:35 小皇宮（免費館藏，<b>18:00 閉館</b>）",
    "17:30 香榭麗舍大道往上走（2 公里，約 30 分）",
    "<b>18:30 凱旋門：無名戰士墓永恆之火「復燃儀式」</b>（每晚 18:30；不登頂，重點在這）",
    "19:15 晚餐——<b>吃輕、吃快，別坐超過 45 分鐘</b>（身體時間凌晨 1:15，久坐會斷電）",
    "20:15 地鐵 6 號線 → 20:30 比爾哈凱姆橋（鋼構迴廊框鐵塔）",
    "21:00 特羅卡德羅 → <b>21:50 日落 → 22:00 鐵塔整點閃燈</b>",
    "22:30 回旅館，23:00 前睡"],
  stay: { city: "巴黎（1 晚）", status: "confirmed", name: "Hôtel Le Clément（6 rue le Clément, 75006 巴黎・聖日耳曼德佩）",
    booking: { room: "Junior Suite：1 張雙人床 ＋ 1 張單人床", people: 3, nights: 1, total: 266.75, paid: 0,
      board: "未含早餐（Room only）。房費 €257 ＋ 住宿稅 €9.75" },
    note: "<b>✅ 已訂</b>　訂位代號與 PIN 見確認信（不放在公開網頁上）　電話 +33 (0)1 43 26 53 60\n<b>入住 14:00 起、退房 11:00 前。</b>\n<b>🗓 免費取消至 2027/5/31</b>（之後取消或 no-show 收一晚房費）。\n<b>⚠️ 全額 €266.75 入住時現場付清</b>——訂房只用<b>信用卡擔保</b>、零預付，6/3 下午要準備好付款。\n<b>💳 現金與信用卡都收，但有一個條件——</b>\n<b>🔴 入住時要出示訂房擔保用的那張信用卡，卡上姓名須與證件相符。</b>訂房人是 SHAO HSUEH LIN，<b>所以那張卡必須是他本人的、而且要帶在身上</b>——用別人的卡會在櫃台卡住。\n<b>✅ 三張真正的床</b>（雙人床＋單人床），有<b>空調</b>、私人衛浴、保險箱。\n<b>✅ 行李寄放已在訂房時備註</b>（已寫明 CDG 08:00 落地、要在 check-in 前寄行李）。但那是「請求」不是確認，<b>出發前再跟飯店確認一次</b>。\n\n<b>📍 左岸聖日耳曼德佩</b>，Mabillon 站（10 號線）約 150 公尺、Odéon（4／10 號線）約 350 公尺。聖禮拜堂與聖母院走路 12–15 分鐘過橋就到，莎士比亞書店在對岸。\n<b>⚠️ 14 號線不到聖日耳曼</b>——6/4 去 Orly 搭計程車，見明天的交通欄。" },
  warn: ["凱旋門要走<b>地下道</b>過去，別橫越圓環車陣",
    "<b>⭐ 22:30 從特羅卡德羅回旅館：搭 63 號公車，一班直達不用換車</b>（Georges Mandel–Trocadéro 上車，沿聖日耳曼大道回來），€2.10（地鐵要轉兩次，走了一整天不值得）。<b>末班時間當天用 App 確認</b>，沒車就叫車",
    "<b>🔴 睡前兩件事：① 請櫃台代叫隔天 07:00 的計程車 ② 買好隔天早餐</b>——6/4 是全程最不能出錯的早上"] },

{ day: 2, date: "6/4 週五", phase: "🇫🇷 巴黎 → 拿坡里", title: "一早飛拿坡里 → 拿坡里一整個下午", areas: ["巴黎", "拿坡里"],
  transport: [
    { icon: "🚕", route: "旅館 → Orly 1（計程車，政府定額）", time: "約 35–45 分", gm: ["6 rue Clement, 75006 Paris", "Orly Airport Terminal 1"], note: "<b>⏰ 07:00 出發</b>，約 07:45 到 Orly 1，<b>07:55 託運櫃台開，剛好第一批</b>。\n<b>💰 左岸 ↔ Orly 定額 €36／車</b>（現行公告費率，2027 年可能調整）。三人分攤每人 €12，<b>比地鐵機場票 €14／人還便宜</b>，而且門到門、不必拖三件大行李穿越 Châtelet 的長廊與樓梯。\n<b>🔴 前一晚請櫃台代叫 07:00 的車。</b>聖日耳曼清晨七點不一定攔得到，這件事不能臨時處理。\n<b>備援（只在計程車沒出現時用）：</b>走到 Odéon 站搭 4 號線 → Châtelet 轉 14 號線 → Orly 3／4 → 轉 Orly 1，<b>全程約 65 分鐘</b>，要買「Paris Region ↔ Airports」機場票（約 €14／人，一般 t+ 票不能進 Orly 站）。<b>最晚 07:10 要發現問題才來得及。</b>" },
    { icon: "✈️", route: "<b>EJU4953</b>　巴黎 Orly <b>ORY1</b> 09:55 → 拿坡里 NAP 12:10", time: "約 2 小時 15 分", note: "訂位代號見確認信。總額 <b>€352.53</b>（3 人，含 <b>3 件 23 公斤托運行李</b>）。\n⚠️ <b>航空公司已經改過兩次時間，出發前再核對一次確認信。</b>\n<b>行李託運櫃台約 07:55 開、09:15 關</b>——依 easyJet 慣例（起飛前 2 小時開、前 40 分鐘關）推算，<b>以最新確認信為準</b>。\n線上報到 2027/5/5 18:35 開放。法義同時區，不用調錶。" },
    { icon: "🚌", route: "拿坡里機場 → 市中心（Alibus 機場巴士）", time: "約 20 分，約 13:05 進市區", gm: ["Naples Airport", "Napoli Centrale"], note: "<b>拿坡里不買套票</b>——只住一晚，Alibus 與隔天去龐貝的車票各自單買就好，交通卡划不來。\n⚠️ 12:10 落地、等行李約 30 分，約 12:45 出關搭車。<b>Alibus 直達 Napoli Centrale，下車走 386 公尺就到住處，入住 13:00 開始——時間剛好接上，不用寄行李。</b>" }
  ],
  plan: [    "06:15 起床，前一晚先把行李收完、早餐先買好（旅館供應時段幾乎一定趕不上）",
    "<b>07:00 出門</b>（這是硬時間，不是建議）→ 07:55 Orly 1 託運櫃台",
    "<b>12:10 抵達拿坡里</b> → 約 12:45 出關 → Alibus → 約 13:05 進市區",
    "下午：斯帕卡拿坡里老街 → 公民投票廣場 → 翁貝托一世拱廊",
    "<b>多出來的 2 小時建議放這裡：</b>地下拿坡里（Napoli Sotterranea，導覽約 1.5 小時）或國立考古博物館（龐貝文物的本體都在這，<b>隔天去龐貝之前先看這個，現場感受完全不同</b>）。兩者擇一，別都排。",
    "傍晚：蛋堡與海濱大道看維蘇威火山剪影",
    "晚上：Via dei Tribunali 吃正宗窯烤披薩！"],
  stay: { city: "拿坡里（1 晚）", status: "confirmed", name: "Dimora Neapolis Deluxe",
    booking: { room: "官網直訂（不走 OTA）", people: 3, nights: 1, total: 108, board: "⚠️ 未含早餐。官網直訂約 €108" },
    note: "<b>Via Firenze 81, 80142 拿坡里</b>（中央車站區）。\n<b>🗓 免費取消至約 2027/5/30</b>（入住前約 5 天，確切日期以確認信為準）。\n<b>入住 13:00 起、退房 11:00 前，有 24 小時櫃台。</b>\n房型 <b>Deluxe Triple Room 約 18 m²，一張特大雙人床 ＋ 一張單人床</b>。" },
  warn: ["<b>🔴 計程車一定要前一晚請櫃台預約。</b>這是整段行程最不能臨場發揮的一次叫車——清晨七點、三個人、三件大行李"] },

{ day: 3, date: "6/5 週六", phase: "🇮🇹 龐貝 → 羅馬", title: "龐貝古城 → 傍晚進羅馬", areas: ["龐貝", "羅馬"],
  transport: [
    { icon: "🚆", route: "Napoli Garibaldi → Pompei Scavi（Circumvesuviana 私鐵）", time: "約 35 分", gm: ["Napoli Centrale", "Pompei Scavi"], note: "或加價搭有空調對號座的 Campania Express" },
    { icon: "🚆", route: "Pompei → Napoli Centrale → Roma Termini（高鐵）", time: "回拿坡里 35 分＋高鐵 1 小時 10 分", gm: ["Pompei Scavi", "Roma Termini"], note: "高鐵 Frecciarossa/Italo 建議先訂 16–17 點班次" }
  ],
  plan: ["08:30 開門就從海門進場（本站有 21 個定點語音導覽！）", "廣場看維蘇威火山 → 農牧神之家 → 維提之家 → 悲劇詩人之家", "妓院 → 豐饒大道 → 熱食店 → 圓形競技場 → 逃亡者花園", "體力夠加碼城外的神秘別墅（龐貝紅壁畫）", "午後回拿坡里轉高鐵，傍晚抵羅馬 check-in", "晚上：夜訪特雷維噴泉（飯店步行 8 分，打燈後超美，記得丟硬幣！）"],
  stay: { city: "羅馬（2 晚）", status: "confirmed", name: "Comfort Hotel Bolivar（Via della Cordonata 6, 00187 Roma）",
    booking: { room: "Choice 點數兌換（房費已折抵）", people: 3, nights: 2, board: "含早餐", ref: "Choice Privileges",
      onsite: "城市稅 €45（每人每晚 €7.50 × 3 人 × 2 晚）" },
    note: "位置絕佳：緊鄰威尼斯廣場與圖拉真市場，步行到特雷維噴泉約 8 分、萬神廟 12 分、競技場 15 分。\n<b>🗓 免費取消至 2027/6/3 16:00</b>（已在巴黎，手機上處理）。\n步行動線對 6/6 的古羅馬與 6/7 的梵蒂岡都順。" },
  warn: ["龐貝門票提前在 pompeiisites.org 買好，週六人多"] },

{ day: 4, date: "6/6 週日", phase: "🇮🇹 羅馬", title: "羅馬一日：古羅馬＋老城精華", areas: ["羅馬"],
  transport: [
    { icon: "🚶", route: "飯店 → 競技場", time: "步行 15 分", gm: ["Piazza Venezia, Rome", "Colosseo, Rome"] }
  ],
  plan: ["<b>07:45 到競技場排隊</b>（今天免費但不能預約，見下方警示）",
    "08:30 開門進場：外牆 → <b>一樓與二樓看台（標準參觀的最高處，今天有開）</b> → 從二樓俯瞰競技場地板",
    "<b>進不去的是：地下層、競技場地板、以及 Belvedere 頂層</b>（頂層平日也要另外買票或參加導覽）",
    "君士坦丁凱旋門（就在出口旁，2 分鐘）→ 古羅馬廣場 → 帕拉提諾山（同一張免費票，園區內相通）",
    "<b>以下全程步行，一路向西不走回頭路</b>：帕拉提諾山出口 → 卡比托利歐廣場（10 分）",
    "午餐後：萬神廟（<b>今天也免費</b>，但一樣要排隊）→ 納沃納廣場（5 分）",
    "傍晚：花田廣場（5 分）→ 過西斯托橋 → 越台伯河區晚餐（10 分）",
    "<b>⭐ 回程順路：特拉維噴泉（離飯店 8 分）。22:00 後去——免費、打燈、人也散了</b>"],
  stay: { city: "羅馬", status: "confirmed", name: "Comfort Hotel Bolivar（同前晚）",
    note: "古羅馬區從飯店走路就到：卡比托利歐廣場 3 分鐘、羅馬廣場入口 10 分鐘。含早餐，趁 08:30 競技場開門前吃飽再出門" },
  warn: ["<b>6/6 是每月第一個週日：競技場＋古羅馬廣場＋帕拉提諾山全部免費</b>（省 3 × €18 = €54），萬神廟也免費。但<b>不能預約、只能現場排隊</b>，排超過 2 小時是常態——<b>07:45 前到場</b>。另有來源說古羅馬廣場 Via dei Fori Imperiali 的售票口也發免費票、通常短很多，到現場先比哪邊人少",
    "<b>免費日關閉地下層、競技場地板與頂層</b>，而且<b>當天不販售 Full Experience 票</b>——沒有付錢換進場的辦法"] },

{ day: 5, date: "6/7 週一", phase: "🇮🇹 羅馬 → 托斯卡尼", title: "梵蒂岡早場 → 中午北上 → 開進 Chianti 住酒莊", areas: ["梵蒂岡", "羅馬", "托斯卡尼"],
  transport: [
    { icon: "🚌", route: "飯店（威尼斯廣場）→ 梵蒂岡（40 或 64 號公車）", time: "約 20 分", gm: ["Piazza Venezia, Rome", "Vatican Museums"], note: "行李先寄放飯店，<b>11:30 回程領取直接去 Termini</b>。" },
    { icon: "🚄", route: "羅馬 Termini → 佛羅倫斯 SMN（Frecciarossa／Italo）", time: "1 小時 32 分，13:28 前後發車", gm: ["Roma Termini", "Firenze Santa Maria Novella"], note: "<b>⚠️ 班次改成中午</b>——下午要留給開車。羅馬→佛羅倫斯十幾到三十分鐘就一班，訂 13:00–13:30 之間的都行。" },
    { icon: "🚗", route: "佛羅倫斯取車 → <b>SR222 Chiantigiana</b> → Chianti 酒莊", time: "15:15 取車，約 1 小時車程", gm: ["Firenze Santa Maria Novella", "Panzano in Chianti"], note: "<b>⏱ 15:15 取車＝租期開始，6/8 15:15 前還車就在 24 小時內。</b>\n<b>SR222 本身就是景點</b>：佛羅倫斯通往 Siena 的葡萄酒之路，葡萄園、橄欖樹、絲柏。沿途停就是重點，不必趕。" }
  ],
  plan: ["<b>08:00 梵蒂岡博物館入場</b>（地圖廊 → 拉斐爾房間 → 西斯汀禮拜堂，約 3.5 小時）",
    "<b>11:30 出館</b> → 回飯店拿行李 → 12:50 到 Termini。<b>⚠️ 這天梵蒂岡要抓時間，拖到 12:00 才出來，Chianti 就少半小時日照</b>",
    "<b>13:28 高鐵 → 15:00 佛羅倫斯 SMN → 15:15 取車 → 15:45 上路</b>",
    "<b>16:40 Greve in Chianti</b>——三角形的 Piazza Matteotti，三面拱廊；Falorni 肉舖從 1729 年開到現在",
    "<b>17:15 Montefioralle</b>——Greve 上方的山村，整個聚落是橢圓形的城牆環，常住約 100 人，幾乎沒有遊客",
    "<b>18:00 Panzano 的 Conca d'Oro「金色盆地」觀景點</b>——一整片葡萄園盆地展開",
    "<b>18:30–19:00 進酒莊</b>，<b>20:53 在葡萄園裡看日落</b>"],
  stay: { city: "托斯卡尼酒莊", status: "suggested", name: "Chianti 的 agriturismo（尚未訂）",
    note: "<b>🍷 這一晚本身就是行程</b>，不是過夜而已——住進葡萄園裡，傍晚在露台看日落。\n\n<b>📍 建議區域：</b>\n・<b>Panzano in Chianti</b>——Conca d'Oro 葡萄園盆地，視野最好\n・<b>Castellina in Chianti</b>——位置居中，6/8 往西走最順\n・<b>Radda in Chianti</b>——更深、更安靜，車程多 15 分\n\n<b>🔴 挑有供餐的 agriturismo。</b>當晚喝了酒就不能開車，而 Chianti 村子之間都是山路。\n<b>💡 品酒可有可無</b>——多數酒莊的品酒 17:00–18:00 就收，16:40 才進 Chianti 不一定趕得上。真想品，約隔天早上在住的那家做。" },
  warn: ["梵蒂岡務必提前預約 08:00 入場票（museivaticani.va），週一開館",
    "<b>64 號公車是羅馬扒手最惡名昭彰的一條線</b>（Termini ↔ 梵蒂岡，整車觀光客）。<b>背包背前面，或改搭 40 號快線</b>——同樣擁擠但停站少",
    "<b>Chianti 日落 20:53。</b>15:45 上路到日落有 5 小時，沿途三個點加進酒莊綽綽有餘"] },

{ day: 6, date: "6/8 週二", phase: "🇮🇹 托斯卡尼 → 佛羅倫斯", title: "酒莊早晨 → 田野風光 → 比薩看塔 → 佛羅倫斯", areas: ["托斯卡尼", "比薩", "佛羅倫斯"],
  transport: [
    { icon: "🚗", route: "酒莊 → <b>Val d'Elsa 田野路線</b> → 比薩", time: "約 2 小時 15 分，10:30 出發", gm: ["Panzano in Chianti", "Pisa"], note: "<b>🛣 走 Castellina → San Gimignano（路過不停）→ Gambassi Terme → Montaione → 往 Volterra 的路 → 比薩。</b>\n這一段是 Val d'Elsa 的<b>開闊農田</b>，比 Chianti 視野開，也比走 FI-PI-LI 高速多約 40 分鐘——<b>那 40 分鐘就是這天的重點</b>。\n趕時間就改走高速（約 1 小時 35 分）。" },
    { icon: "🚗", route: "比薩 → 佛羅倫斯還車（FI-PI-LI）", time: "約 1 小時 15 分", gm: ["Pisa", "Firenze Santa Maria Novella"], note: "<b>⏱ 目標 14:45 還車，24 小時期限是 15:15</b>——留 30 分鐘緩衝。" }
  ],
  plan: ["<b>⏱ 今天的目標：準時在 24 小時內還車（6/8 15:15 前），所以排成「早上慢、下午準」。</b>",
    "<b>08:00–10:15 酒莊早晨</b>——早餐、葡萄園散步，想品酒就約這個時段。<b>這是整段托斯卡尼最從容的一塊，不要趕</b>",
    "<b>10:30 離開酒莊</b>，走 Val d'Elsa 田野路線",
    "<b>12:45–13:30 比薩</b>——奇蹟廣場看斜塔、拍照。<b>不登塔</b>，45 分鐘夠",
    "<b>14:45 回佛羅倫斯還車</b>（期限 15:15）→ 15:15 check in",
    "<b>15:30–18:30 佛羅倫斯老城</b>：中央市場吃牛肚包 → 主教座堂圓頂外觀 → 領主廣場 → 老橋",
    "<b>19:00–20:15 牛排</b>（Bistecca 上菜要 30–40 分，<b>一定要訂位</b>）",
    "<b>20:15 上米開朗基羅廣場 → 20:54 日落</b>。先吃再上山比較順，反過來牛排會拖到 21:30"],
  stay: { city: "佛羅倫斯", status: "suggested", name: "佛羅倫斯市中心（1 晚，尚未訂）",
    note: "<b>✅ 改成托斯卡尼之後，佛羅倫斯只要訂 1 晚</b>（原本是 6/7、6/8 兩晚）。\n建議住 <b>SMN 車站與主教座堂之間</b>——6/9 一早要去學院美術館、再拖行李回 SMN 搭 10:30 的車。\n<b>⚠️ 還車點也在 SMN 一帶，下午還完車走路就能到住處。</b>" },
  warn: ["<b>比薩不登塔。</b>登塔要在 opapisa.it 訂時段票，而且排進去就守不住 24 小時——這天只看外觀",
    "<b>日落 20:54（佛羅倫斯）。</b>米開朗基羅廣場走路上去約 25 分鐘（上坡），或搭 12／13 號公車，20:15 到位剛好"] },

{ day: 7, date: "6/9 週三", phase: "🇮🇹 佛羅倫斯 → 波爾扎諾", title: "大衛像 → 北上波爾扎諾 → 傍晚卡雷扎湖", areas: ["佛羅倫斯", "波爾扎諾", "卡雷扎湖"],
  transport: [
    { icon: "🚄", route: "佛羅倫斯 SMN → 波爾扎諾（直達或經 Bologna 轉車）", time: "約 3.5 小時，10:30 前後出發", gm: ["Firenze Santa Maria Novella", "Bolzano"], note: "有直達班次（最快約 3 小時 12 分），也可以 Frecciarossa 到 Bologna 轉 EC/RV。\n<b>⚠️ Bologna→波爾扎諾那一段班次稀疏</b>，不像佛羅倫斯→Bologna 那樣十幾分鐘一班。<b>訂票時先確認 10:00–11:00 之間真的有好接的班次</b>，不要假設一定有。\n午餐在車上吃，或 SMN 車站買 panini 帶上車。" },
    { icon: "🚌", route: "波爾扎諾巴士總站 → <b>卡雷扎湖（Lago di Carezza／Karersee）</b>（180 號巴士）", time: "約 50 分", gm: ["Bolzano Autostazione", "Lago di Carezza"], note: "路線：波爾扎諾巴士總站 → Cardano → Ponte Nova → Nova Levante（Welschnofen）→ Karersee。<b>巴士總站就在火車站旁。</b>\n⚠️ <b>2027 班表要再查</b>（南提洛每年 12 月換版、夏季另有版本）：現有資料大致每小時一班。suedtirolmobil.info 或 fahrplan.it。" },
    { icon: "🚌", route: "卡雷扎湖 → 波爾扎諾（180 號回程）", time: "約 50 分", gm: ["Lago di Carezza", "Bolzano"], note: "<b>🔴 回程班次是今天的硬限制，先把時刻抄下來。</b>2026 年夏季版本<b>最晚一班從山上回波爾扎諾約 19:57</b>，但<b>不要押在末班車上</b>——今晚還要趕在超市關門前採買。\n<b>抓 17:30 前後的班次，約 18:20 回到波爾扎諾。</b>" }
  ],
  plan: ["<b>⚠️ 今天的關鍵是把上午壓到最短——學院美術館訂 08:15 第一場</b>，下午才排得進卡雷扎湖。",
    "<b>08:15 學院美術館第一場：大衛像本尊</b>（約 1–1.5 小時）。開館即入場人最少，週三又是相對冷門的平日",
    "<b>09:45 出館 → 步行約 10 分鐘到 SMN 車站 → 10:30 前後的火車北上</b>",
    "<b>約 14:00 抵達波爾扎諾</b>：先到 Stay Cooper 放行李（車站步行 5 分鐘），只放行李、不要開始整理",
    "<b>⭐ 15:00 前後搭 180 號巴士 → 16:00 前後抵達卡雷扎湖</b>",
    "<b>環湖木棧道一圈約 30 分鐘</b>，加上拉特馬爾倒影觀景台——湖面正對一整排白色岩塔，是多洛米蒂被印上最多明信片的畫面之一。<b>初夏雪融水位最滿、顏色最漂亮</b>，湖區禁止下水，純觀景",
    "<b>17:30 前後搭回程巴士 → 約 18:20 回到波爾扎諾</b>",
    "<b>🔴 下車直奔超市</b>——今晚自煮、明早也自煮，義大利超市多半 19:30–20:00 關門。<b>不要先回住處</b>",
    "晚餐後散步老城：瓦爾特廣場、柱廊街、草藥廣場。<b>都在住宿步行範圍，不必另外排時間</b>——這裡開始是義德雙語區，菜色也從義大利轉向提洛風"],
  stay: { city: "波爾扎諾", status: "suggested", name: "Stay Cooper（有廚房；官網直訂 my.stay-cooper.com）",
    note: "<b>🎯 已決定訂這家，走官網 my.stay-cooper.com／search。尚未下訂。</b>\n<b>🍳 有廚房——6/9 晚餐與 6/10 早餐都自煮。</b>\n<b>🔴 但採買時間被卡雷扎湖壓縮了</b>：巴士約 18:20 才回到波爾扎諾，而義大利超市多半 19:30–20:00 關門——<b>下車就直接去超市，不要先回住處放東西</b>。\n住老城中心，車站步行 5 分鐘，隔天一早搭巴士進多洛米蒂方便。\n<b>❌ 已確認：Stay Cooper 不附 Südtirol Guest Card。</b>\n所以 <b>6/10 早上的 Ritten 纜車與下午的火車，就只剩 Savoia 那張 Guest Pass 可用</b>——而 Marco 說的是「之後再聯絡安排」，軟性承諾。<b>原本留的備援沒有了，那條追蹤待辦變得更重要。</b>\n<b>💡 但不會卡死：買 3 日 Mobilcard（€32／成人、三人 €96）就能把 6/9–6/11 整個包起來</b>，等於繞過「Savoia 到底寄不寄」這件事。<b>算式見下方警示與待辦頁。</b>\n⚠️ 三人的床位配置要看清楚，歐洲三人房本來就少。\n（先前候補，若訂不到再回頭看：Stadt Hotel Città、Hotel Greif）" },
  warn: [] },

{ day: 8, date: "6/10 週四", phase: "🏔 東多洛米蒂", title: "上午 Ritten 纜車看多洛米蒂 → 東行進駐 Dobbiaco", areas: ["波爾扎諾", "Renon / Ritten", "Alta Via 1"],
  transport: [
    { icon: "🚡", route: "<b>Rittner Seilbahn</b>：波爾扎諾 → Soprabolzano／Oberbozen", time: "約 12 分鐘，爬升 265m → 1,220m", gm: ["Bolzano", "Soprabolzano"], note: "<b>⭐ Guest Pass 免費。</b>已查證：<b>Rittner Seilbahn 與山上的 Rittner Bahn 窄軌電車都明列在 Guest Pass 範圍內</b>。\n⚠️ <b>但其他登山纜車（Seceda、Col de Varda 那種）不含</b>——Guest Pass 只涵蓋被歸類為「大眾運輸」的幾條，別弄混。\n⚠️ <b>每一趟上車前都要打票驗證</b>，火車是在月台前的機器。\n纜車站就在波爾扎諾車站旁，<b>行李可先寄 Stay Cooper 或車站</b>。\n<b>🎫 今天的票券只有一個來源：Savoia 那張 Guest Pass。</b>效期即住宿期間（6/10–6/11），涵蓋今天整天，Marco 已答應提前寄。<b>⚠️ 已確認 Stay Cooper 不附 Guest Card，所以沒有備援了。</b>\n<b>退路見下方火車欄：臨櫃買 Mobilcard，最壞情況是多花錢，不是去不成。</b>" },
    { icon: "🚋", route: "（可選）Soprabolzano → Collalbo（Rittner Bahn 窄軌電車）", time: "約 18 分鐘", gm: ["Soprabolzano", "Collalbo"], note: "一樣 Guest Pass 免費。Collalbo 下車可走<b>土柱（Erdpyramiden／Piramidi di Terra）</b>，來回約 30–40 分。\n時間不夠就只搭纜車上去看景再下來，<b>約 1.5 小時可來回</b>。" },
    { icon: "🚆", route: "波爾扎諾 → Fortezza → Dobbiaco（普斯特里亞線）", time: "約 2–2.5 小時", gm: ["Bolzano", "Dobbiaco"], note: "Fortezza 轉車。<b>Guest Pass 可用</b>（Savoia 若提前寄到就省下三張票；沒寄到就用當天買的 Mobilcard，同一張可以涵蓋早上的纜車與這段火車）。" }
  ],
  plan: ["<b>⭐ 上午：Ritten／Renon 高原——這是整趟第一次看見多洛米蒂的全貌。</b>",
    "纜車 12 分鐘從波爾扎諾直上 1,220m 的高原，<b>對面就是玫瑰園山群（Rosengarten／Catinaccio）與 Latemar</b>，居高臨下看整條 Adige 河谷",
    "時間夠就續搭窄軌電車到 Collalbo 看<b>土柱</b>（冰河沉積被雨水侵蝕出的尖塔，上面常頂著一塊石頭）；時間不夠就纜車上下來回約 1.5 小時",
    "<b>中午前後回波爾扎諾取行李 → 搭火車東行</b>，下午到 Dobbiaco",
    "<b>入住 Savoia、把 2 件大行李交給櫃台寄放</b>——已獲同意，6/18 回來拿",
    "下午整裝：分裝上山四天的東西、確認睡袋內襯與頭燈、藥局補給",
    "還有餘力的話，Dobbiaco 湖（Lago di Dobbiaco）步行可達，環湖平緩約 1 小時",
    "超市採買四天的行動糧", "<b>晚餐是房費含的</b>，吃飽早睡：明天開始揹包上山"],
  stay: { city: "Dobbiaco（1 晚）", status: "confirmed", name: "Hotel Savoia（Via Pusteria 5, Dobbiaco）",
    booking: { room: "Loft Infrared（四人房、有露台，房內 2 張床，上限 3 人）", people: 3, nights: 1, total: 318.7, paid: 0,
      board: "✅ 含早餐與晚餐（半食宿）。房費 €309.10 ＋ 城市稅 €9.60（€3.20／人／晚）",
      onsite: "⚠️ <b>這間不收現金</b>——€318.70 全額現場刷卡" },
    note: "<b>✅ 已訂（Booking.com），目前零預付。🗓 免費取消至 2027/5/26 23:59。</b>電話 +390474976311。訂位代號與 PIN 見確認信。\n<b>⭐ 含早餐＋晚餐</b>——上山前一晚能好好補碳水，不用出門找餐廳，三人 €318.70 含兩餐其實划算。<b>不收現金，刷卡。</b>免費停車、免費 WiFi。\n\n<b>🔴🔴 兩個要馬上處理的衝突：</b>\n\n<b>① 退房時間 07:00–10:00，但明早要搭 06:00 的 442 號巴士。</b>\n也就是說<b>你們得在退房櫃台開門前就離開</b>。要先寫信安排：前一晚結清帳款、鑰匙放哪裡、<b>以及能不能準備「早餐外帶包」</b>——早餐已經付過錢了，而且 6/11 當天要走 5 小時、爬升 1,000 公尺，不能空腹出發。\n談不成的話就改搭 07:00 那班（之後每半小時一班），抵達湖邊約 07:20，仍比日歸遊客早。\n\n<b>② 房間寫「2 beds」但上限 3 人。</b>四人房配 2 張床，很可能是兩張雙人床，但<b>要跟飯店確認三個大人實際怎麼睡</b>。\n\n<b>✅ 行李已確認：Marco 回覆「Yes, you can leave your suitcases with us」</b>，2 件大行李 6/10 放到 6/18。\n\n<b>✅ Guest Pass 可以提前寄給你們。</b>Marco：「We can send you the guest pass in advance, but we'll be in touch later to arrange this.」\n能提前拿到的話，<b>6/10 從 Bolzano 北上那段火車就能用</b>，三個人省下不少。\n<b>🔔 但 Marco 說「還早，之後再聯絡安排」——所以這件事要自己記得追，別等他。約 2027/4 主動寫信。</b>\n\n<b>━━ 🆕 另一個選項：Hotel Villa Monica（Via Fratelli Baur 8, Dobbiaco）━━</b>\n<b>💰 €345 半食宿 ＋ 城市稅 €9.60（€3.20／人／天，報價外加）＝ €354.60</b>，再加行李寄放 <b>€24–48</b>（見下方疑點）→ <b>合計約 €379–403，比 Savoia 貴 €60–84</b>。\n\n<b>✅ Monica 贏在這兩點：</b>\n① <b>Family Suite 42 m²，大雙人房＋獨立的單人或雙人房</b>——<b>三個大人有兩個房間、三個真正的床位</b>。Savoia 那間寫「2 beds、上限 3 人」，床位配置問到現在還沒答覆，這正是它解掉的問題。而且上山前一晚要攤開分裝四天裝備，42 m² 差很多\n② <b>晚餐是四道菜＋沙拉吧＋甜點，而且上午 10 點前還能改菜色</b>——隔天要爬升 1,000 公尺，補碳水這件事它比較認真。另含下午蛋糕、Guest Pass、免費 WiFi 與停車\n\n<b>❌ Savoia 仍然贏在這三點：</b>\n① <b>行李免費</b>（6/10–6/18、2 件，已白紙黑字回覆）；Monica 要收費\n② <b>取消條件好很多</b>：Savoia 免費取消到 <b>5/26</b>、零預付；<b>Monica 只到 5/13</b>，之後到 6/3 要賠 <b>70%（€241.50）</b>、最後一週 <b>90%（€310.50）</b>，而且訂金一律不退、只能抵未來住宿\n③ 便宜 €60–84\n\n<b>🔴 Monica 報價裡有兩個要先問清楚的矛盾：</b>\n① <b>城市稅到底含不含</b>——服務清單列了「Tourist tax」，但下面的但書又寫「不含城市稅 €3.20／人／天」。差 €9.60\n② <b>行李「3 € a day」是整批還是每件</b>——整批 8 天 €24，每件就是 €48\n\n<b>⚠️ 真正該拿來決定的那題，兩家都還沒答：6/11 要搭 06:00 的 442 首班車，能不能在退房時間之前離開、前一晚結清、備早餐外帶包？</b>Monica 有「每週 3 次嚮導健行」，對健行客應該比較熟，但沒問過就是沒問過。\n<b>💡 還有一題只對 Monica：Guest Pass 會不會提前寄到台灣？</b>6/10 白天那段火車發生在 check-in 之前，拿不到就用不到。\n\n<b>🧖 Monica 的 wellness 與 Technogym 健身房很好，但 6/10 這晚用不到</b>——當天是下午才到、要分裝裝備、採買、吃飯、早睡趕 06:00。<b>真要泡，6/18 下山那晚才是對的時機</b>（那時已連走 8 天）。" },
  warn: ["<b>✅ AV1 三間山屋都能刷卡（已確認）</b>——Sennes €117、Fanes €249.50、Lagazuoi €180 不必帶現金。<b>唯一要現金的是 6/17 Auronzo 的 €180</b>，那筆在 Cortina（6/14–15）領就好，今天不必特地領一大筆"] },

{ day: 9, date: "6/11 週五", phase: "🥾 Alta Via 1", title: "AV1 第一天：布萊耶斯湖 → Sennes 山屋", areas: ["Alta Via 1"],
  transport: [
    { icon: "🚌", route: "Dobbiaco → Lago di Braies（442 號巴士）", time: "約 20 分", gm: ["Dobbiaco", "Lago di Braies"], note: "<b>2026 年首班 06:00，之後每半小時一班</b>（<b>2027 班表春天才出，出發前務必重查</b>——整天的行程建立在這班車上）。營運商 SAD：https://www.sad.it/it/\n<b>搭 06:00 或 06:30 那班</b>：06:20 到湖邊，日歸遊客還沒上來，5 小時／爬升 1,000m 的行程也有充裕時間。旺季 09:30–16:00 管制自駕，巴士最單純" },
    { icon: "🥾", route: "Lago di Braies → Forcella Sora Forno → Biella → Sennes", time: "約 5 小時，爬升 1,000m" }
  ],
  plan: ["首班巴士到湖邊，<b>清晨的湖面最平靜、人最少</b>——這就是你們看布萊耶斯湖的時段",
    "沿湖東岸走到南岸的 AV1 起登點（等於把整個湖繞了半圈）",
    "之字坡陡上 Forcella Sora Forno 埡口（全天最硬的一段）", "Biella 山屋休息、補水（2,327m）", "續行穿越 Sennes 高原：喀斯特地形與放牧草原，平緩好走", "午後抵 Sennes 山屋（2,126m）"],
  stay: { city: "Rifugio Sennes（2,126m）", status: "confirmed", name: "Rifugio Sennes / Senneshütte",
    booking: { room: "山屋床位", people: 3, nights: 1, total: 207, paid: 90, board: "含早餐（每人每晚 €69）", hut: true },
    note: "<b>⚠️ 這間只含早餐，不是半食宿</b>——Fanes 與 Lagazuoi 都含晚餐，這晚的晚餐要另外在山屋點。\n<b>現場待付 €117，可以刷卡（已確認）。</b>" },
  warn: ["山屋需自備睡袋內襯；部分山屋不收信用卡，帶現金",
    "Biella 之前沒有水源，出發前在湖畔把水裝滿"] },

{ day: 10, date: "6/12 週六", phase: "🥾 Alta Via 1", title: "AV1 第二天：高原牧場 → Fanes", areas: ["Alta Via 1"],
  transport: [
    { icon: "🥾", route: "Sennes → Fodara Vedla → Pederü → Fanes", time: "約 3.5 小時（比第一天輕鬆）" }
  ],
  plan: ["今天路程短，可以睡飽再走", "Fodara Vedla 百年木造山屋喝一杯", "陡下 Pederü 谷底（落差 500m，護膝／登山杖）再緩上 Fanes", "Fanes 高原是 Ladin 傳說的核心舞台——今晚就住在傳說中的銀色王國"],
  stay: { city: "Rifugio Fanes（2,060m）", status: "confirmed", name: "Rifugio Fanes",
    booking: { room: "Stöa de Dolasilla – Piz Stiga（大床或分床，附私人衛浴）", people: 3, nights: 1, total: 499.5, paid: 250, board: "含早餐＋晚餐（半食宿）", ref: "Offer 4270/2026", hut: true },
    note: "已訂房，抵達後直接報名字即可。\n<b>💵 現場待付 €249.50</b>（總額 €499.50，訂金 €250 已付）。<b>✅ 可以刷卡（已確認）</b>，不必為這筆準備現金。" },
  warn: [] },

{ day: 11, date: "6/13 週日", phase: "🥾 Alta Via 1", title: "AV1 第三天：全程最硬 → Lagazuoi 2,752m", areas: ["Alta Via 1"],
  transport: [
    { icon: "🥾", route: "Fanes → Limo 湖 → Forcella del Lago → Lagazuoi", time: "約 6.5 小時，全程最長最硬" }
  ],
  plan: ["清晨出發：今天路長，下午容易起雷雨", "Limo 湖與 Limo 埡口 → 翻過 Forcella del Lago（2,486m）", "接皇家獵兵之路 Kaiserjägersteig 陡上 Lagazuoi", "傍晚在山屋露台看夕陽染紅 Tofane 與 Marmolada——這是全程最好的一晚"],
  stay: { city: "Rifugio Lagazuoi（2,752m）", status: "confirmed", name: "Rifugio Lagazuoi",
    booking: { room: "通鋪上下舖 3 床，共用衛浴", people: 3, nights: 1, total: 360, paid: 180, board: "含早餐＋晚餐（半食宿）", ref: "Lag-2026-09-16-46937", hut: true },
    note: "已訂房。全多洛米蒂景觀最好的山屋之一，露台正對日落。\n<b>💵 現場待付 €180</b>（總額 €360，訂金 €180 已付）。<b>✅ 可以刷卡（已確認）</b>，不必為這筆準備現金。" },
  warn: ["Forcella del Lago 是北向高繞，六月中殘雪機率高——出發前向 Fanes 山屋確認雪況，必要時帶微型冰爪",
    "今天沒有中途補給點，水與行動糧要帶足"] },

{ day: 12, date: "6/14 週一", phase: "🥾 Alta Via 1 → Cortina", title: "AV1 第四天：一戰隧道下山 → 進 Cortina", areas: ["Alta Via 1", "Cortina"],
  transport: [
    { icon: "🥾", route: "Lagazuoi → 一戰隧道 → Passo Falzarego", time: "隧道下切約 1 小時（或搭纜車 3 分鐘）" },
    { icon: "🚌", route: "Passo Falzarego → <b>Pocol</b>（Dolomitibus 466／30-31）", time: "約 20 分", gm: ["Passo Falzarego", "Pocol, Cortina d Ampezzo"], note: "<b>⭐ 住 Pocol 的好處之一：它就在 Falzarego 往 Cortina 的路上，今天不必坐到鎮上再折回。下車站先確認，跟司機說 Pocol／Villa Argentina。</b>\n<b>這裡開始換系統：Cortina 在威尼托省，巴士換成 Dolomitibus</b>，南提洛的 Guest Pass 從這段起不能用。\n班表 https://dolomitibus.it/" }
  ],
  plan: ["穿越 Lagazuoi 一戰隧道下山（頭燈必備！義軍在岩壁裡挖出的坑道）", "馬蒂尼岩棚、女巫石：一戰前線遺跡", "Falzarego 隘口：特雷薩西要塞博物館",
    "<b>✅ 五塔峰已移到明天（6/15）上午。</b>今天是 AV1 第四天、背著包、剛鑽完隧道，<b>再加一個露天博物館太滿</b>。",
    "<b>下午在 Pocol 下車</b>（Falzarego 往 Cortina 的路上，不必坐到鎮上）→ 入住 Villa Argentina",
    "<b>🧖 洗澡 → 旅館餐廳吃晚餐。</b>走完四天，今晚的重點是恢復，不是進城。<b>⚠️ 想用桑拿要另外付費（約 €10／人，土耳其浴 €10／小時）</b>，只有 Premium 以上房型才含，你們訂的是 Deluxe Triple",
    "把登山鞋晾乾、裝備攤開整理，<b>明天只帶輕裝上五塔峰</b>"],
  stay: { city: "Cortina／Pocol（1 晚）", status: "confirmed", name: "Hotel Villa Argentina（Località Pocol 44, Cortina d'Ampezzo）",
    booking: { room: "Deluxe Triple Room（⚠️ 旅行社註明「不保證床型」）", people: 3, nights: 1, total: 207, paid: 207,
      board: "✅ 含早餐。€207 已含加值稅（訂房時扣 €10，餘額 €197 於 2027/6/5 自動扣卡）",
      onsite: "城市稅約 €10.50（房費不經現場，6/5 已扣卡）" },
    note: "<b>✅ 已訂（透過 Amimir.com 旅行社）。訂位代號與 PIN 見確認信。電話 +39 0436 5641。</b>\n<b>入住 14:00–00:00、退房 07:00–10:00</b>（24 小時櫃台）。\n<b>🗓 免費取消至 2027/6/9 23:59</b>——<b>⚠️ 但 6/5 就會自動扣 €197</b>，6/5–6/9 之間取消雖然仍免費，錢已經扣了，退款要經旅行社。\n<b>這間很適合走完 AV1 的這一晚：</b>\n<b>✅ 館內有餐廳與酒吧</b> → 走完 AV1 當晚不用再出門找飯吃\n<b>◐ 有桑拿與 SPA，但要另外付費</b>（多個訂房站列 <b>桑拿約 €10、土耳其浴 €10／小時</b>；只有 Premium／Junior Suite 以上房型才免費，你們訂的是 Deluxe Triple）。<b>走完四天花 €10 泡一下仍然划算，但它不是房價的一部分</b>——先前寫成「含」是我弄錯了\n<b>✅ 有行李寄存、可代訂行動午餐</b> → 隔天去五塔峰的動線剛好\n<b>✅ Pocol 就在 Falzarego 公路上</b> → 6/14 從隘口下來會經過、6/15 上五塔峰也順路，<b>反而比住鎮上少繞</b>\n\n<b>🔴 但有一個真正的代價，要認清：六月進不了 Cortina 鎮上吃晚餐。</b>\nPocol ↔ 鎮中心那條 15–30 分鐘一班的 <b>S33 是「Skibus」，冬季限定</b>，六月不開。夏天只剩 30/31 號公路線，<b>一天大約只有 4 班</b>。走路約 3 公里（去程下坡、回程上坡）。\n<b>→ 所以 6/14 的晚餐就在旅館吃，別排進城。</b>\n\n<b>🔴 付款：2027/6/5 系統會自動扣掉剩下的 €197</b>——<b>那天帳上的卡必須是有效的</b>，扣款失敗訂房可能出問題\n\n<b>⚠️ 旅行社明寫「不保證床型」</b>——三個大人，建議直接打電話給旅館講一聲。" },
  warn: [] },

{ day: 13, date: "6/15 週二", phase: "🏔 Cortina → 米蘇里納", title: "五塔峰（上午）→ 取行李 → 移動到米蘇里納", areas: ["Cortina", "Misurina"],
  transport: [
    { icon: "🚌", route: "<b>Pocol</b> → Bai de Dones（Dolomitibus 30/31，往西）", time: "約 10–15 分", gm: ["Pocol, Cortina d Ampezzo", "Bai de Dones"], note: "<b>⭐ Pocol 就在 Falzarego 公路上，離五塔峰比 Cortina 鎮上更近。</b>\n30/31 是「Passo Falzarego–Cortina–米蘇里納–Tre Cime」同一條線，<b>今天回程會原路經過 Pocol（取行李）再進 Cortina，然後往東去米蘇里納——全部同一條線，不必繞路</b>。" },
    { icon: "🚡", route: "Bai de Dones → 五塔峰（Seggiovia 5 Torri 纜椅）", time: "約 10 分" },
    { icon: "🚌", route: "<b>Pocol（取行李）</b> → Cortina → 米蘇里納湖（同 30/31 線，續往東）", time: "約 45–55 分", gm: ["Pocol, Cortina d Ampezzo", "Misurina"], note: "<b>🔴 而且今天要在 Pocol 多停一次取行李。</b>班次銜接不上的話，考慮早上退房就把行李帶去五塔峰（纜椅站若能寄放），或請旅館幫忙想辦法。" }
  ],
  plan: ["<b>⚠️ 今天要帶著登山包搬家，所以排成「上午玩、下午搬」。</b>",
    "早上 10:00 前退房，<b>行李寄放在 Villa Argentina</b>——館內有列行李寄存，前一晚先跟櫃台講好",
    "從 Pocol 搭 30/31 往西到 Bai de Dones（只要 10–15 分）→ 纜椅上五塔峰",
    "<b>五塔峰露天博物館：一戰義軍陣地、戰壕與砲位原址保存，走一圈約 1–1.5 小時</b>",
    "Averau 山屋午餐，回望昨天走下來的 Lagazuoi 與 Falzarego",
    "<b>下午原路回 Pocol 取行李 → 續搭同一條線經 Cortina 往東到米蘇里納</b>，check-in",
    "<b>⭐ 傍晚是住這裡才有的：米蘇里納湖黃昏倒映 Sorapis 岩壁，日歸遊客與遊覽車都走了</b>"],
  stay: { city: "米蘇里納湖（第 1 晚，共 2 晚）", status: "suggested", name: "Hotel Sorapis（建議）／Sport Hotel／Grand Hotel Misurina",
    note: "<b>💰 三家都已報價，而且<b>三家都含早餐</b>——所以早餐不是區別，價差才是：</b>\n・<b>Sport Hotel</b>　€193／晚，含早餐、<b>含稅</b>、含停車（最少兩晚）→ <b>兩晚 €386 全包</b>\n・<b>Hotel Sorapis</b>　€200／晚含早餐 → €400 ＋城市稅約 €9 → <b>約 €409</b>\n・<b>Grand Hotel Misurina</b>　€250／晚含早餐 → €500 ＋稅約 €12 → <b>約 €512</b>\n\n<b>🎯 建議訂 Hotel Sorapis。</b>評分 8.6／910 則（三家最高）、<b>Via Monte Piana 15 位置確定在湖對面</b>、館內有餐廳（村子餐廳少）、有行李寄存（6/17 上山屋那晚用得到）。\n<b>⚠️ Sport Hotel 只便宜 €23，但查不到「湖邊的 Sport Hotel」</b>，同名旅館在 43 公里外的 Comelico Superiore。整個接駁與步道動線都建立在「住湖邊」上，<b>不值得為 €23 賭</b>。\n<b>💡 Grand Hotel Misurina 貴 €103 但有泳池 SPA 桑拿</b>，走完 AV1 泡一下是真的有用（評分 7.9／2,223 則）。\n\n<b>⚠️ 不論訂哪家都要問：</b>\n① <b>有沒有半食宿（mezza pensione）</b>——晚餐還沒解決，村子餐廳少\n② <b>下午 4 點前能否寄放行李</b>（你們下午帶著登山包從 Cortina 過來）\n③ <b>6/17 上山屋那晚，行李能否留在旅館</b>（6/18 下山經過時取）\n④ 三人房的床位配置\n⑤ 訂 Sport Hotel 的話，<b>先要確切街道地址</b>\n\n⚠️ <b>米蘇里納在威尼托省，Südtirol Guest Pass 不適用。</b>村子很小，壞天氣沒有室內備案。" },
  warn: ["<b>💡 Tofana di Mezzo（天空之箭纜車）留作備案</b>：遇壞天氣或膝蓋不行了，它最省力又抗天候，起點站就在 Cortina 鎮上。"] },

{ day: 14, date: "6/16 週三", phase: "🏔 米蘇里納", title: "Lago di Sorapis 翡翠湖（輕裝往返）", areas: ["Misurina"],
  transport: [
    { icon: "🚌", route: "米蘇里納 → 三十字隘口 Passo Tre Croci（Dolomitibus 30/31，往西）", time: "約 10–15 分", gm: ["Misurina", "Passo Tre Croci"], note: "<b>⭐ 住米蘇里納的意外紅利：Sorapis 的登山口離這裡只有 10–15 分鐘，比從 Cortina 出發（20 分）還近。</b>\n<b>⚠️ 這條線班次很少</b>——查到的樣本一天只有約 4 班到 Passo Tre Croci。<b>去回時刻都要先查好</b>，錯過一班可能要等兩小時。2027 班表春天才出。https://dolomitibus.it/" }
  ],
  plan: ["<b>⭐ 今天是純玩日：行李留在米蘇里納旅館，只帶水和午餐輕裝上山。</b>",
    "早班巴士到 Passo Tre Croci，215 號步道往 Sorapis 湖（<b>單程 2 小時，有鐵索與棧道路段</b>）",
    "冰河粉末造就的螢光藍綠湖水，背景是 Dito di Dio 上帝之指",
    "Vandelli 山屋午餐 → 原路折返回 Passo Tre Croci → 巴士回米蘇里納",
    "<b>下午有餘力可搭 Col de Varda 纜椅</b>看 Cadini 岩群（另一個角度，不是明晚那個經典觀景台）",
    "傍晚再看一次湖；<b>整理明天上山屋要帶的東西</b>——山屋只需過夜裝備，其餘留旅館"],
  stay: { city: "米蘇里納湖（第 2 晚）", status: "suggested", name: "同前晚", note: "<b>🧳 明天上山屋，大部分行李留在這裡</b>，6/18 下山經過時再取。訂房時先確認旅館願意代管一晚。" },
  warn: ["熱門路線，<b>搭早班巴士出發避開人潮</b>，而且要留足回程班次的時間",
    "<b>這天也是天氣的緩衝</b>：若預報差，Sorapis 可以和明天對調（山屋那晚不能動，但 Sorapis 可以挪到 6/18 下山後——不過那天會很滿，優先保住今天）"] },

{ day: 15, date: "6/17 週四", phase: "🏔 Tre Cime", title: "上 Auronzo 山屋 → Cadini 夕陽（魔戒之路）", areas: ["Misurina", "Tre Cime"],
  transport: [
    { icon: "🚌", route: "米蘇里納 Genzianella → Auronzo 山屋（接駁，經 Antorno 湖）", time: "約 20 分", gm: ["Misurina", "Rifugio Auronzo"], note: "住米蘇里納的好處：只要搭一趟、20 分鐘就到登山口。約 €10／人／日，<b>車上只收感應支付、不收現金</b>，首班約 07:40、末班約 19:15。\n<b>🔴 山屋入住時間是 15:00–18:00，所以搭 14:00–14:30 那班上去剛好</b>，不必趕早。上午留在米蘇里納（環湖、Col de Varda、<b>洗澡</b>——山上的淋浴不保證有）。\n⚠️ <b>接駁與停車 2026 整季都要線上預約，2027 預計 4 月底開放預約、停車場 5 月底開放</b>（trecime.it／auronzo.info）。各來源路線編號說法不一（31／50／444），以當地公告為準。" }
  ],
  plan: ["<b>⭐ 今天的目的只有一個：站在 Cadini 觀景台看夕陽。這件事只有住在山上才做得到。</b>",
    "六月中旬當地日落約 <b>21:00</b>，而<b>末班接駁約 19:15 就收了</b>——當天來回的人不可能在場。",
    "<b>── 上午：留在米蘇里納 ──</b>",
    "環湖、或搭 Col de Varda 纜椅。<b>⚠️ 最重要的是洗澡——山屋的淋浴不保證有水</b>（2021 年起乾旱，有的話要另外付費買）",
    "<b>── 14:00–14:30 搭接駁上山 ──</b>",
    "<b>山屋入住時間是 15:00–18:00</b>，這個時間上去剛好。遲到要先 email 通知 info@rifugioauronzo.it",
    "check-in、<b>餘額 €180 現場結清（對方希望付現）、出示訂金匯款證明</b>",
    "下午在山屋周邊晃，或往 Lavaredo 埡口方向走一小段熱身、順便探路",
    "<b>── 17:30 晚餐（餐廳只開 17:30–19:30）──</b>",
    "含在房費裡：<b>兩道菜，飲料另計</b>。<b>吃第一輪</b>，才有時間走夕陽",
    "<b>── 18:30 吃完後，出發前把這些做完 ──</b>",
    "<b>🔋 手機與頭燈充飽電、床位與行李整理好、拿好保暖層</b>——<b>22:00 全館熄燈斷電，回來時是摸黑的</b>",
    "<b>── 19:00–19:30 出發走 117 號步道 ──</b>",
    "單程 30–45 分，約 20:00 到 Cadini 觀景台。<b>20:00–21:00 是黃金時刻，光線比日落那一瞬間更好</b>",
    "<b>21:00 日落 → 21:15 回程 → 約 21:50 回到山屋</b>，剛好趕在熄燈前",
    "<b>🔦 回程全程摸黑，頭燈是必需品不是備品。</b>步道有來源形容「狹窄、多碎石、局部有暴露感」——<b>所以下午那趟探路很值得走</b>",
    "夜宿山屋：傍晚之後整個 Tre Cime 區只剩住宿的人"],
  stay: { city: "Rifugio Auronzo（山屋 1 晚）", status: "confirmed", name: "Rifugio Auronzo（2,320m，Tre Cime 登山口）",
    booking: { room: "Triple room 三人房（不是通鋪）", people: 3, nights: 1, total: 360, paid: 180, hut: true,
      board: "✅ 含晚餐（兩道菜，飲料另計）＋ 隔天早餐。訂金 €180，餘額 €180 現場付、對方希望付現" },
    hut: true,
    note: "<b>✅ 訂金 €180 已到帳（2026/12）——房間確定了，Cadini 夕陽也定案。</b>\n<b>💵 剩下的 €180 現場付現</b>，記得帶匯款證明（能加快 check-in）。\n6/17 中午上山、傍晚走 117 號步道看夕陽、隔天早上從門口起步走三尖峰環線。" },
  warn: ["<b>📄 要帶訂金的匯款證明</b>（對方明講會加快 check-in）——<b>而且山上沒電沒訊號，不要只存在手機裡等著臨時開啟，先截圖存離線或印出來</b>",
    "<b>🛏 睡袋內襯必帶</b>（怕冷的話帶睡袋）——山屋明文要求"] },

{ day: 16, date: "6/18 週五", phase: "🏔 Tre Cime → Bressanone", title: "三尖峰環線（晨光）→ 下山 → 西行進 Bressanone", areas: ["Tre Cime", "Bressanone"],
  transport: [
    { icon: "🚌", route: "Auronzo 山屋 → 米蘇里納 → Dobbiaco", time: "接駁 20 分 ＋ 巴士約 40 分", gm: ["Rifugio Auronzo", "Dobbiaco"], note: "約 13:00 下山，<b>約 14:30 到 Dobbiaco</b>。今天只是路過轉火車，不住這裡。" },
    { icon: "🚆", route: "Dobbiaco → Fortezza → Bressanone", time: "約 1.5 小時", gm: ["Dobbiaco", "Bressanone"], note: "<b>⭐ 今天傍晚先搬完這段，明天就不必再跑一次。</b>約 16:30–17:00 抵達。\n<b>⚠️ 到 Dobbiaco 後先去 Savoia 取回 6/10 寄放的 2 件大行李，再上火車。</b>要留取件與走到車站的時間。" }
  ],
  plan: ["<b>⭐ 住山屋的第二個紅利：環線從門口起步，不必等接駁。</b>",
    "<b>07:00 早餐</b>（含在房費裡，時間固定）。趕時間的話<b>可以前一天請他們準備早餐外帶包</b>",
    "<b>⚠️ 山屋規定 09:00 前要離開</b>——吃完直接出發剛好。<b>但要先問：環線這 4 小時能不能把背包寄放在山屋</b>，不然就得背著走完 10 公里",
    "<b>07:45 出發走三尖峰環線</b>（10 公里、約 4 小時，順時針）——上午光線最好、午後才起霧，而且日歸遊客要等 07:40 的首班接駁之後才陸續上來",
    "Lavaredo 埡口看三尖峰經典角度 → Locatelli 山屋看北壁（昨天沒看到的那一面，今天補上）",
    "約 12:00 走完 → 取行李 → 約 13:00 接駁下山 → 米蘇里納 → <b>約 14:30 Dobbiaco：先到 Savoia 取回大行李</b> → 轉火車",
    "<b>約 16:30–17:00 抵達 Bressanone</b>，check-in",
    "傍晚：洗衣、把登山裝備收進行李箱、逛 Bressanone 老城與主教座堂迴廊——<b>連走 8 天後的第一個「正常城鎮的晚上」</b>",
    "傍晚：洗衣、把登山裝備收進行李箱"],
  stay: { city: "Bressanone（1 晚）", status: "confirmed", name: "Residence Isarcus（Via Cesare Battisti 20, Bressanone）",
    booking: { room: "Family Apartment with Balcony – Northwest：臥室 1 張 queen ＋ 客廳 queen 沙發床、小廚房、陽台", people: 3, nights: 1, total: 213.4, paid: 0,
      board: "未含早餐。房費 €205 ＋ 城市稅 €8.40",
      onsite: "€213.40 全額現場付，<b>收不收卡未確認</b>——卡與現金都先備著" },
    note: "<b>✅ 已訂。現場付款、目前零預付。🗓 免費取消至 2027/6/11 15:00（Flexible Rate）。</b>訂位編號見確認信。\n<b>✅ 6/18 定案維持這裡。</b>曾去信問過 Dobbiaco 的 Villa Monica，<b>房東回覆當天沒有客房</b>，所以不必再比。\n<b>✅ 入住 15:00–19:00，正好對上</b>——推算 16:30–17:00 抵達。<b>萬一環線或接駁延誤、超過 19:00，要事先通知，門口有鑰匙箱可自取</b>，所以不會被鎖在外面。\n<b>退房 6/19 11:00 前</b>，但那天要一早去 Val di Funes，行李寄櫃台即可。\n\n<b>⚠️ 床位：臥室只有一張 queen，第三個人睡客廳的 queen 沙發床。</b>三人能睡，但先講好誰睡沙發床。有電梯、保險箱、陽台、小廚房。\n\n<b>✅ 有附 Südtirol Guest Pass（已確認）。</b>6/19 去 Funes（330/331）與去 Ortisei（350）都在範圍內，等於那天的交通免費。\n\n<b>📝 記得做線上 check-in</b>（確認信裡有連結），可以省現場時間。\n\n<b>🧳 大行李不在這裡</b>——6/18 下午先在 Dobbiaco 的 Savoia 取回，再搭火車過來。\n<b>車站到住處約 700–800 公尺（依座標估算，未實走）</b>，拖兩個行李箱加三個登山包，必要時叫車。" },
  warn: [] },

{ day: 17, date: "6/19 週六", phase: "🏔 西多洛米蒂", title: "移動日：順道 Val di Funes → 進駐 Ortisei", areas: ["Val di Funes", "Val Gardena"],
  transport: [
    { icon: "🚌", route: "Bressanone → 聖瑪達肋納（Val di Funes，330/331 號巴士）", time: "約 40 分", gm: ["Bressanone", "Santa Maddalena, Funes"], note: "<b>⭐ 改住 Bressanone 之後，今天一早就從這裡直接出發</b>——原本要先搭 1.5 小時火車從 Dobbiaco 過來，那段昨天傍晚已經走掉了。\n<b>大行李留在旅館，不必用車站寄物櫃。</b>\n南提洛巴士，<b>Guest Pass 可用</b>。" },
    { icon: "🚌", route: "Bressanone → Ortisei（<b>360 號直達</b>）", time: "59 分鐘", gm: ["Bressanone", "Ortisei"], note: "下午回 Bressanone 取行李後搭這班進 Val Gardena。\n<b>✅ 查過 2027 班表：360 是直達線，不必在 Ponte Gardena 轉車——比原本寫的 1.5 小時快了半小時。</b>\n<b>Bressanone 車站每小時 56 分發車</b>（7:56／8:56／9:56／10:56…），約 55–59 分到 Ortisei。南提洛巴士，<b>Guest Pass 可用</b>。" }
  ],
  plan: ["<b>⭐ 今天的優勢：人已經在 Bressanone、行李也放在旅館，不必跑火車、也不必用寄物櫃。</b>",
    "早上退房、行李寄旅館 → 搭 330/331 進 Val di Funes",
    "聖瑪達肋納觀景點——多洛米蒂最知名的那張構圖",
    "Ranui 聖若望小教堂（私人土地，觀景平台需付小額門票）",
    "時間夠可走一段 Adolf Munkel 步道（平緩人少）",
    "下午回 Bressanone 取行李 → 搭 350 進駐 Ortisei，晚上逛木雕小鎮"],
  stay: { city: "Ortisei（4 晚）", status: "confirmed", name: "Apartments Salares／Garni Rumanc（St. Sneton 53，Family Moroder）",
    note: "<b>✅ 房東已保留房間（Family Moroder 回信：I reserved you the apartment 19.06–23.06）。</b>\n<b>🔴 但要匯 €300 訂金才算數——這是目前唯一還沒完成的動作。</b>\n\n<b>💰 總額已確認，和我試算的完全一樣：</b>每晚 €180 × 4 晚 ＝ €720　＋　<b>城市稅 €36</b>　＋　<b>清潔費 €100（一次性）</b>　→ <b>合計 €856</b>（每人每晚約 €71）。\n<b>✅ 城市稅確認是「每人每晚」</b>——€3 × 3 人 × 4 晚 剛好 €36，之前的疑問解決了。\n\n<b>🕐 入住 12:00 之後／退房 09:30</b>（退房時間偏早，但 6/23 本來就要在 08:00 前出門趕 350 號巴士，不衝突——<b>只是鑰匙怎麼還要先講好</b>）。\n\n<b>💸 訂金 €300 要國際匯款。</b>收款人、IBAN 與 SWIFT 都在房東來信裡，<b>這個頁面是公開的，所以不抄在這裡</b>——匯款時直接從信裡複製，不要手打。\n<b>🔴 房東沒有講匯款期限</b>——但房間只是「保留」，拖久了不保險。<b>Auronzo 的 €180 已經匯完到帳，所以這是現在唯一還沒付的一筆</b>；同一個管道再匯一次就好。\n\n<b>📋 房東的取消條款（決定「什麼時候付」用得到）：</b>\n・<b>～2027/5/8（入住前 6 週）：免費取消，訂金退還</b>\n・<b>5/8–5/22（6→4 週）：沒收訂金 €300</b>\n・<b>5/22 之後（4 週內）：賠總額一半，€428</b>\n<b>→ 所以現在付訂金的風險是零：五月初之前都還退得回來。</b>要注意的是 <b>5/22 之後的賠償金額（€428）比訂金還高</b>，暴露是兩階段跳上去的。\n\n<b>✅ 內容（房東信上列的）：</b>2 間臥室（可加一張小床）＋ 客廳 ＋ <b>全套廚房含洗碗機</b> ＋ 衛浴 ＋ <b>洗衣機</b>，附床單毛巾、衛星電視、WiFi、停車位。\n<b>✅ 免費使用 Ortisei 室內外游泳池</b>、<b>免費進 Ortisei 博物館</b>、<b>含 Mobilitycard／Guest Pass</b>（區內巴士免費——這正是之前交代要主動問的那張卡）。\n<b>✅ 位置：Rasciesa 纜車與 Seceda 纜車都很近，走到鎮中心 3–5 分鐘。</b>6/20 正好是 Seceda 日。\n\n<b>⭐ 廚房與洗衣機在這個行程裡特別值錢：</b>走完 AV1 與三尖峰共 8 天，到這裡剛好洗衣服、自己煮幾餐（Val Gardena 餐廳很貴）。\n\n<b>✅ 總額與城市稅已完全確認；訂金金額與方式也有了，但沒講期限。</b>\n\n<b>🔴 還沒回答的四件事（回信付訂金時一起問）：</b>\n① <b>三個大人怎麼睡</b>——兩間臥室的床型、那張「small bed」實際是什麼。這件事問了兩次還沒答\n② <b>Mobilitycard 怎麼領</b>（含在房價裡，但沒說怎麼拿）\n③ <b>鑰匙怎麼交接</b>——6/23 要在退房時間（09:30）之前就離開，鑰匙放哪裡？6/19 傍晚才到，誰來開門？\n④ <b>尾款 €556 怎麼付</b>——現場現金還是可以刷卡？順便問訂金能不能改成刷卡（省掉一筆國際匯款）" },
  warn: ["<b>今天沒有任何有時間限制的點</b>——觀景點是戶外的、Ranui 的觀景台時間寬、Ortisei 入住 12:00 之後也沒有上限。<b>真正的限制只有巴士班次</b>：330/331 進 Funes 是來回同一條路線、班次不密，所以出發時間要照班表排，不是因為趕什麼。早出發的好處是 Funes 待得久、Adolf Munkel 步道走得到",
    "抵達後到遊客中心買 Gardena Card（3 天 €124）"] },

{ day: 18, date: "6/20 週日", phase: "🏔 Val Gardena", title: "Seceda 刀鋒稜線", areas: ["Val Gardena"],
  transport: [
    { icon: "🚡", route: "Ortisei → Furnes → Seceda 纜車（兩段）", time: "約 15 分直上 2,500m", note: "Gardena Card Day 1" }
  ],
  plan: ["Seceda 稜線步道：Odle 峰群 45 度斜切大景", "山頂十字架 → 沿稜線散步，山屋午餐", "下午原路纜車下山，或走步道下到中站"],
  stay: { city: "Ortisei", status: "confirmed", name: "同前晚", note: "" },
  warn: ["2026 起新規：Seceda 纜車需在 seceda.it 提前預約時段！"] },

{ day: 19, date: "6/21 週一", phase: "🏔 Val Gardena", title: "Alpe di Siusi 修斯高原", areas: ["Val Gardena"],
  transport: [
    { icon: "🚡", route: "Ortisei → Mont Sëuc 纜車（直上高原）", time: "約 10 分", note: "Gardena Card Day 2" }
  ],
  plan: ["歐洲最大高山草原漫步（可租電動登山車）", "正面遠望 Sassolungo 山群", "傍晚看草原染金再下山"],
  stay: { city: "Ortisei", status: "confirmed", name: "同前晚", note: "" },
  warn: [] },

{ day: 20, date: "6/22 週二", phase: "🏔 Val Gardena", title: "Sassolungo 棺材纜車（或 Rosengarten 鐵索）", areas: ["Val Gardena", "Rosengarten"],
  transport: [
    { icon: "🚌", route: "Ortisei → Passo Sella（巴士）", time: "約 40 分", gm: ["Ortisei", "Passo Sella"], note: "Gardena Card Day 3（最後一天）" },
    { icon: "🚡", route: "Passo Sella → Forcella del Sassolungo（立式吊籃纜車）", time: "約 10 分", note: "兩人一籃的復古『棺材纜車』，邊走邊跳上車！" }
  ],
  plan: ["<b>Val Gardena 最後一天，兩個方案擇一。</b>",
    "<b>主案：Forcella del Sassolungo（2,681m）</b>——Ortisei 搭巴士到 Passo Sella 約 40 分，再搭兩人一籃的復古『棺材纜車』上去，三面峭壁壓頂 → Toni Demetz 小屋。<b>交通最短，景觀最震撼，就選這個</b>",
    "<b>備案：Rosengarten 薔薇園 Santner Pass 鐵索</b>——經波爾扎諾轉車<b>單程約 2 小時</b>，而且<b>需要吊帶＋確保組</b>。真的要去的話，這天就只能做這一件事",
    "<b>下午一定要回 Ortisei 打包</b>——明天 08:00 前就要出發去慕尼黑，而且今晚要清冰箱、用完洗衣機"],
  stay: { city: "Ortisei", status: "confirmed", name: "同前晚", note: "" },
  warn: [] },

{ day: 21, date: "6/23 週三", phase: "🇩🇪 慕尼黑", title: "Ortisei → 慕尼黑", areas: ["慕尼黑"],
  transport: [
    { icon: "🚌", route: "Ortisei <b>09:31</b> →（<b>360 號直達</b>）→ <b>Bressanone 車站 10:32</b>", time: "61 分鐘，09:10 離開公寓", note: "<b>🎯 照 2027 官方班表（效期 13.12.2026–11.12.2027）。360 是 Val Gardena → Ponte Gardena → Bressanone 的直達線，不必轉車。</b>\n<b>09:10 離開公寓 → 09:31 Ortisei（Piazza S. Antonio）→ 10:01 Ponte Gardena → <b>10:32 Bressanone 車站</b> → 11:04 上車。緩衝 32 分鐘。</b>\n\n<b>360 去程每小時一班、整點過 31 分</b>：6:31（平日）／7:31／8:31／<b>9:31</b>／10:31…全程 61 分鐘。<b>🔴 10:31 那班 11:32 才到，趕不上。所以 9:31 是最後一班。</b>\n\n<b>✅ 這班有一個很好的退路：360 在 10:01 會停 Ponte Gardena 車站。</b>萬一巴士誤點，<b>在那裡改搭 10:18 的北上火車，10:33 到 Bressanone，仍有 31 分鐘</b>。也就是說只要巴士沒有晚超過 17 分鐘都還救得回來。\n\n<b>✅ 已決定搭 9:31 這班。</b>（備而不用：8:31 那班 9:32 到、緩衝 92 分鐘，真的睡不著或天氣很差再考慮。）\n\n<b>⚠️ 別跟 350 搞混</b>：350 是到波爾扎諾方向的，要在 Ponte Gardena 轉火車；而且它 8:24／9:24／10:24 那些班次標記「1」＝<b>12/27–3/29 冬季限定，六月不開</b>。\n\n<b>💳 360 在 Mobilcard／Guest Pass 範圍內</b>（Ortisei 公寓附的那張），只有 11:04 那班跨國車是另外買的票。", gm: ["Ortisei", "Bressanone"] },
    { icon: "🚄", route: "<b>Bressanone 11:04 → 慕尼黑中央車站 14:27</b>（經布倫納）", time: "3 小時 23 分", gm: ["Bressanone", "München Hbf"], note: "<b>ÖBB Sparschiene Komfort（SEMI-FLEX）€106.20 三人總額（每人 €35.40），含免費訂位。</b>\n<b>🔴 這種票綁定這一班車</b>——票面寫明「Valid Wed, 23 Jun. 11:04–14:27」。<b>沒趕上就是全額損失</b>，所以巴士那段一定要抓足緩衝。\n<b>🗓 免費取消至 2027/6/8；6/8–6/22 取消只退 €53.10</b>（約一半）；6/22 之後不退。\n<b>✅ 14:27 到其實比原訂的更好</b>：住宿離中央車站只有 250 公尺，下午還有完整的半天逛瑪麗恩廣場與英式花園。" }
  ],
  plan: ["<b>⏰ 09:10 離開公寓 → 09:31 搭 360 直達 → 10:32 到 Bressanone 車站 → 11:04 發車 → 14:27 慕尼黑。</b>09:31 是最後一班來得及的，詳見交通欄",
    "中午前後抵達：瑪麗恩廣場（看整點音樂鐘）、聖母教堂魔鬼腳印", "穀物市場吃白香腸配椒鹽捲餅",
    "傍晚英式花園：先到衝浪橋看 Eisbach 駐波（2026/5 才重新開放，限有經驗者）",
    "<b>想漂流的話往下游走</b>——這一段是慕尼黑人夏天的消暑方式。<b>🔴 但市規定河道禁止游泳、出事自負：水溫盛夏僅 14–17°C，水流強、有暗樁與橋墩，每年都有意外。要下水先在岸邊看二十分鐘別人從哪下、從哪上</b>",
    "晚上中國塔啤酒花園慶功——乾一杯 Mass！"],
  stay: { city: "慕尼黑", status: "confirmed", name: "Downtown Vi Vadi Hotel（Marsstraße 6-10，Maxvorstadt）",
    booking: { room: "Double or Twin Room ＋ 1 張加床", people: 3, nights: 1, board: "未含早餐（Room Only）", ref: "Agoda（代號見確認信）" },
    note: "<b>車站北側，步行約 250 公尺</b>，明早 S8 直達機場。Agoda 訂，MasterCard 尾號 1704 <b>已付清</b>。\n<b>🗓 免費取消至 2027/6/22</b>（之後取消或 no-show 收全額）。\n含快速入住與免費 WiFi；備註已填 NonSmoke、LargeBed（依現場供應狀況）。\n⚠️ <b>入住要出示與訂房人同名、且有地址的附照片證件。</b>\n⚠️ 不含早餐；房內無空調（只有強力電扇）。" },
  warn: [] },

{ day: 22, date: "6/24 週四", phase: "🇩🇪 回程", title: "慕尼黑機場出發", areas: ["慕尼黑"],
  transport: [
    { icon: "🚆", route: "München Hbf → 慕尼黑機場（S-Bahn S8）", time: "約 40 分，10 分鐘一班", gm: ["München Hbf", "Munich Airport"], note: "最晚 08:45 上車。飯店在 Marsstraße，走到 Hbf 約 250 公尺" },
    { icon: "✈️", route: "<b>BR072</b>　慕尼黑 MUC <b>第二航廈</b> 12:00 → 台北 TPE 第二航廈", time: "6/25(五) 06:35 抵達，飛行 12 小時 35 分", note: "長榮商務艙（D），波音 777，託運 2 件各 32 公斤。訂位代號見確認信" },
    { icon: "✈️", route: "<b>BR255</b>　台北 TPE 第二航廈 6/25(五) 09:50 → 峇里島 DPS", time: "15:15 抵達", note: "⚠️ <b>接續航段，桃園只停留 3 小時 15 分</b>" }
  ],
  plan: ["09:30 前抵達機場完成報到（MUC 第二航廈）", "✈️ 12:00 BR072 起飛", "6/25 06:35 回到桃園 → <b>09:50 轉 BR255 飛峇里島</b>"],
  stay: { city: "—", status: "none", name: "", note: "" },
  warn: [] }
];
