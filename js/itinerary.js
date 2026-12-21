/* 22 天行程資料（2027/6/3 抵達巴黎 – 6/24 慕尼黑出發）
 * 多洛米蒂段順序：AV1(6/11–14) → Cortina(6/14) → 米蘇里納(6/15–16) → Auronzo 山屋(6/17) → Bressanone(6/18) → Ortisei
 *   行李：✅ Hotel Savoia 已同意代管 2 件大行李 6/10–6/18；6/18 下山經 Dobbiaco 時取回。
 *        6/18 不住 Dobbiaco（Savoia 客滿、全鎮只剩 3 間且貴約 €100），改住 Bressanone。
 *   （取消 Tofana 換來一天；6/15 上午五塔峰後搬去米蘇里納、6/16 從米蘇里納輕裝走 Sorapis）
 *   行李：6/15 五塔峰在西、米蘇里納在東、Cortina 夾中間，回程順路取行李，不必繞路。
 *        Sorapis 登山口離米蘇里納只有 10–15 分，比從 Cortina 還近。
 *        30/31 班次很少（樣本一天約 4 班），這兩天都要照班表倒推。
 *   （6/17 住山屋是為了 Cadini 夕陽：日落約 21:00、末班接駁 19:15，當天來回看不到。
 *    山屋未確認，訂不到就退回「6/18 從米蘇里納搭首班上去，先 Cadini 再環線」）
 * stay.status: "confirmed"（已訂）/ "suggested"（建議，未訂）/ "hut"（山屋，需預約）/ "none"
 * transport: from/to 給 Google Maps 路線連結用（gm: 交通模式，省略則不給連結）
 * pois: 對應 pois.js 的景點 id 前綴或 id 清單，用來抓當天照片
 */
var DAYS = [
{ day: 1, date: "6/3 週四", phase: "🇫🇷 巴黎", title: "巴黎全日：旅館周邊 → 休息 → 凱旋門・鐵塔", areas: ["巴黎"],
  transport: [
    { icon: "✈️", route: "<b>BR087</b>　台北 TPE 第二航廈 6/2(三) 23:30 → 巴黎 CDG <b>第一航廈</b>", time: "6/3(四) 08:05 抵達，飛行 14 小時 35 分", note: "長榮商務艙（D），波音 777，免費託運 <b>2 件、每件上限 32 公斤</b>。訂位代號見確認信。\n機上盡量睡後半段：巴黎時間 21:00 睡到 06:00，落地時只醒 2 小時。一上機就睡死的話，半夜會醒、落地前已醒 6 小時" },
    { icon: "🚕", route: "CDG 第一航廈 → 旅館（計程車，政府定額）", time: "約 45–60 分", gm: ["Charles de Gaulle Airport Terminal 1", "6 rue Clement, 75006 Paris"], note: "⚠️ <b>旅館在左岸，定額是 €65／車，不是右岸的 €56</b>（三人分攤每人約 €22）。含行李。\n金額為現行公告費率，<b>2027 年可能調整</b>。往 Taxi 官方排班處，別理航廈內拉客的。\n⚠️ <b>CDG 第一航廈</b>不是最大的 2 航廈，排班處與 CDGVAL 接駁的位置不同，落地前先看一下航廈圖" },
    { icon: "🚌", route: "16:00 旅館 → 傷兵院一帶（<b>63 號公車</b>，不換車）", time: "約 15–20 分", gm: ["Saint-Germain-des-Pres, Paris", "Pont Alexandre III, Paris"], note: "<b>⭐ 63 號公車是這趟巴黎最好用的一條線：Porte de la Muette ↔ 里昂車站，整條沿著聖日耳曼大道走，而且會經過特羅卡德羅。</b>旅館走到大道上的站牌約 300 公尺。\n往西搭到 <b>Solférino–Bellechasse 或 Invalides 一帶下車</b>，走過<b>亞歷山大三世橋</b>就是小皇宮——順路把橋先走掉，不必像原本排到 17:15 再折回來。\n<b>💰 公車票 €2.10，比地鐵票 €2.60 便宜</b>，而且不用在 Châtelet 轉車爬樓梯。地面路線看得到風景，對時差日也比較友善。\n⚠️ 確切站名與方向用 RATP／Bonjour RATP App 當天確認。" },
    { icon: "🚇", route: "凱旋門 → 比爾哈凱姆（地鐵 6 號線，直達）", time: "約 8 分", gm: ["Arc de Triomphe, Paris", "Bir-Hakeim, Paris"] }
  ],
  plan: ["<b>── 10:00–14:00　旅館周邊（全程步行 15 分內）──</b>",
    "10:00 到旅館寄放行李（<b>check-in 14:00 起</b>，寄放已在訂房備註，但到了再確認一次）",
    "新橋 → 西堤島散步 → <b>聖禮拜堂</b>（11:00 前後，需預約時段，約 40 分）",
    "<b>11:50 聖母院</b>（從聖禮拜堂走 3 分鐘，同一座島上）：入場免費，約 40 分。\n<b>⚠️ 這是 6/4 班機改成早上 09:55 之後移過來的</b>——原本排在 6/4 一早 07:50 開門第一批，現在來不及了。\n改成中午進場的代價是<b>人多</b>，所以<b>務必搶免費時段預約</b>（出發前 48–72 小時開放，手機設鬧鐘）。沒搶到就現場排，約 20–40 分。",
    "莎士比亞書店路過拍照、塞納河畔書報攤翻一翻（12:35 前後，就在聖母院對岸）",
    "<b>13:00 午餐吃大一點</b>——身體時間是 19:00，剛好是正餐時段，把主餐放中午",
    "羅浮宮<b>只看外觀</b>：玻璃金字塔與方庭 → 杜樂麗花園（綠鐵椅坐一下）",
    "<b>── 14:00–16:00　旅館休息 ──</b>",
    "14:00 check-in（比原本預估早一小時，多賺的就拿來喘）。⚠️ <b>不要躺床上睡滿兩小時</b>——沖澡 20 分 → 換衣服整理隨身包 → 腳抬高閉眼 30 分（<b>一定要設鬧鐘</b>）→ 剩下的時間坐著就好",
    "<b>── 16:00 出發往西 ──</b>",
    "16:25 <b>亞歷山大三世橋</b>（下公車後順路走過去，不必像原本排到 17:15 再折回）→ 16:35 小皇宮（免費館藏，<b>18:00 閉館</b>）",
    "17:30 香榭麗舍大道往上走（2 公里，約 30 分）",
    "<b>18:30 凱旋門：無名戰士墓永恆之火「復燃儀式」</b>（每晚 18:30；不登頂，重點在這）",
    "19:15 晚餐——<b>吃輕、吃快，別坐超過 45 分鐘</b>（身體時間凌晨 1:15，久坐會斷電）",
    "20:15 地鐵 6 號線 → 20:30 比爾哈凱姆橋（鋼構迴廊框鐵塔）",
    "21:00 特羅卡德羅 → <b>21:50 日落 → 22:00 鐵塔整點閃燈</b>",
    "22:30 回旅館，23:00 前睡"],
  stay: { city: "巴黎（1 晚）", status: "confirmed", name: "Hôtel Le Clément（6 rue le Clément, 75006 巴黎・聖日耳曼德佩）",
    booking: { room: "Junior Suite：1 張雙人床 ＋ 1 張單人床", people: 3, nights: 1, total: 266.75, paid: 0,
      board: "未含早餐（Room only）。房費 €257 ＋ 住宿稅 €9.75" },
    note: "<b>✅ 已訂</b>　訂位代號與 PIN 見確認信（不放在公開網頁上）　電話 +33 (0)1 43 26 53 60\n<b>入住 14:00 起、退房 11:00 前。</b>\n<b>✅ 可免費取消至 2027/5/31</b>（之後取消或 no-show 收一晚房費）。\n<b>⚠️ 全額 €266.75 入住時現場付清</b>——訂房只用<b>信用卡擔保</b>、零預付，6/3 下午要準備好付款。\n<b>💳 付款方式：現金與信用卡都收</b>（不是只能刷卡）。但有一個條件——\n<b>🔴 入住時必須出示「訂房時擔保用的那張信用卡」本人，而且卡上姓名要與證件相符。</b>拿不出那張卡的話，要出示另一張姓名與證件相符的信用卡。訂房人是 SHAO HSUEH LIN，<b>所以那張卡必須是他本人的、而且要帶在身上</b>——用別人的卡擔保會在櫃台卡住。\n⚠️ 可刷哪些卡別（Visa／Mastercard／Amex）沒有列出，<b>如果只帶美國運通，先去信問清楚</b>。刷卡手續費與 €9.75 城市稅怎麼付也未載明。\n<b>✅ 三張真正的床</b>（雙人床＋單人床），有<b>空調</b>、私人衛浴、保險箱。\n<b>✅ 行李寄放已在訂房時備註</b>（已寫明 CDG 08:00 落地、要在 check-in 前寄行李）。但那是「請求」不是確認，<b>出發前再跟飯店確認一次</b>。\n\n<b>📍 位置換了，不是原本的 1 區。</b>這裡是左岸聖日耳曼德佩，Mabillon 站（10 號線）約 150 公尺、Odéon（4／10 號線）約 350 公尺。\n・6/3 白天行程反而更順：聖禮拜堂、聖母院走路 12–15 分鐘過橋就到，莎士比亞書店就在對岸\n・<b>但 6/4 去 Orly 的動線整個改了——14 號線不到聖日耳曼，見下方交通欄</b>" },
  warn: ["<b>時差：巴黎慢台北 6 小時。最想睡的是 17:00–20:00</b>（身體以為 23:00–02:00），剛好是香榭麗舍到凱旋門那一段——<b>保持走動，別久坐</b>",
    "<b>16:00 之後不要再躺下</b>；撐到 22:00 再睡。傍晚的陽光會把生理時鐘往後推，正是向西飛需要的方向",
    "咖啡因用在 13:00–16:00 那一波，<b>16:00 後停</b>",
    "聖禮拜堂要線上預約時段（sainte-chapelle.fr），是付費景點；安檢排隊可能 20–30 分",
    "凱旋門要走<b>地下道</b>過去，別橫越圓環車陣",
    "<b>✅ 住宿換到 6 區之後，夜間動線反而變安全了</b>——聖日耳曼德佩是巴黎夜裡最舒服的區域之一，不再需要繞開 Châtelet–Les Halles 那一帶的扒手熱區",
    "<b>⭐ 22:30 從特羅卡德羅回旅館：搭 63 號公車，一班直達不用換車</b>（Georges Mandel–Trocadéro 上車，沿聖日耳曼大道回來），€2.10。地鐵要 6 號線轉蒙帕納斯再轉 4 號線，走了一整天不值得。<b>末班時間當天用 App 確認</b>，沒車就叫車",
    "<b>🎫 公車票與地鐵票是兩種票，不能互轉。</b>Bus-Tram €2.10 只能搭公車電車、Métro-Train-RER €2.60 只能搭地鐵 RER，中間換網路要再買一張。<b>2023 年起已經沒有 10 張回數票的折扣</b>，買幾趟就是幾趟的錢",
    "<b>🔴 睡前兩件事：① 請櫃台代叫隔天 07:00 的計程車 ② 買好隔天早餐</b>——6/4 是全程最不能出錯的早上"] },

{ day: 2, date: "6/4 週五", phase: "🇫🇷 巴黎 → 拿坡里", title: "一早飛拿坡里 → 拿坡里一整個下午", areas: ["巴黎", "拿坡里"],
  transport: [
    { icon: "🚕", route: "旅館 → Orly 1（計程車，政府定額）", time: "約 35–45 分", gm: ["6 rue Clement, 75006 Paris", "Orly Airport Terminal 1"], note: "<b>⏰ 07:00 出發</b>，約 07:45 到 Orly 1，<b>07:55 託運櫃台開，剛好第一批</b>。\n<b>⚠️ 住宿改到 6 區之後，這段的結論整個翻轉了——改搭計程車。</b>原本排 14 號線是因為住 Châtelet 旁邊，<b>但 14 號線不到聖日耳曼</b>。\n<b>💰 左岸 ↔ Orly 定額 €36／車</b>（現行公告費率，2027 年可能調整）。三人分攤每人 €12，<b>比地鐵機場票 €14／人還便宜</b>，而且門到門、不必拖三件大行李穿越 Châtelet 的長廊與樓梯。\n<b>🔴 前一晚請櫃台代叫 07:00 的車。</b>聖日耳曼清晨七點不一定攔得到，這件事不能臨時處理。\n<b>備援（只在計程車沒出現時用）：</b>走到 Odéon 站搭 4 號線 → Châtelet 轉 14 號線 → Orly 3／4 → 轉 Orly 1，<b>全程約 65 分鐘</b>，要買「Paris Region ↔ Airports」機場票（約 €14／人，一般 t+ 票不能進 Orly 站）。<b>最晚 07:10 要發現問題才來得及。</b>" },
    { icon: "✈️", route: "<b>EJU4953</b>　巴黎 Orly <b>ORY1</b> 09:55 → 拿坡里 NAP 12:10", time: "約 2 小時 15 分", note: "訂位代號見確認信。總額 <b>€352.53</b>（3 人，含 <b>3 件 23 公斤托運行李</b>）。\n⚠️ <b>班機時間已被航空公司改過兩次：12:35–14:50 → 12:10–14:25 → 現在是 09:55–12:10</b>，比最初早了 2 小時 40 分。\n<b>行李託運櫃台約 07:55 開、09:15 關</b>——依 easyJet 慣例（起飛前 2 小時開、前 40 分鐘關）推算，<b>請以最新確認信為準</b>。\n✅ <b>這次改點整體是賺的</b>：抵達拿坡里從 14:25 提前到 12:10，多出 2 小時 15 分，拿坡里從半天變成一整個下午。代價只有巴黎最後一個早上。\n線上報到 2027/5/5 18:35 開放。法義同時區，不用調錶。" },
    { icon: "🚌", route: "拿坡里機場 → 市中心（Alibus 機場巴士）", time: "約 20 分，約 13:05 進市區", gm: ["Naples Airport", "Napoli Centrale"], note: "<b>拿坡里不買套票</b>——只住一晚，Alibus 與隔天去龐貝的車票各自單買就好，交通卡划不來。\n⚠️ 12:10 落地、等行李約 30 分，約 12:45 出關搭車。<b>Alibus 直達 Napoli Centrale，下車走 386 公尺就到住處，入住 13:00 開始——時間剛好接上，不用寄行李。</b>" }
  ],
  plan: ["<b>⚠️ 巴黎的早上沒有了。</b>班機改成 09:55 起飛，07:00 就要出門——原本排在這天早上的塞納河晨走與 07:50 聖母院<b>已整段移到 6/3 中午</b>。",
    "06:15 起床，前一晚先把行李收完、早餐先買好（旅館供應時段幾乎一定趕不上）",
    "<b>07:00 出門</b>（這是硬時間，不是建議）→ 07:55 Orly 1 託運櫃台",
    "<b>12:10 抵達拿坡里</b> → 約 12:45 出關 → Alibus → 約 13:05 進市區",
    "下午：斯帕卡拿坡里老街 → 公民投票廣場 → 翁貝托一世拱廊",
    "<b>多出來的 2 小時建議放這裡：</b>地下拿坡里（Napoli Sotterranea，導覽約 1.5 小時）或國立考古博物館（龐貝文物的本體都在這，<b>隔天去龐貝之前先看這個，現場感受完全不同</b>）。兩者擇一，別都排。",
    "傍晚：蛋堡與海濱大道看維蘇威火山剪影",
    "晚上：Via dei Tribunali 吃正宗窯烤披薩！"],
  stay: { city: "拿坡里（1 晚）", status: "confirmed", name: "Dimora Neapolis Deluxe",
    booking: { room: "官網直訂（不走 OTA）", people: 3, nights: 1, total: 108, board: "⚠️ 未含早餐。官網直訂約 €108" },
    note: "<b>Via Firenze 81, 80142 拿坡里</b>（中央車站區）。評分 7.3／10，但只有 16 則評價，樣本很少。\n<b>✅ 可免費取消至約 2027/5/30</b>（入住前約 5 天，確切日期以確認信為準）。金額 €108 為概數。\n\n<b>✅ 班機改早完全沒問題，這間剛好對上：</b>\n・<b>入住 13:00 起</b>——你們約 13:05 進市區，幾乎零等待\n・<b>退房 11:00 前</b>\n・<b>有 24 小時櫃台</b>，不是約時間開門的那種民宿\n・有電梯、空調、隔音窗\n・房型 <b>Deluxe Triple Room 約 18 m²，一張特大雙人床 ＋ 一張單人床</b>（三張真正的床位，不是加床）\n\n<b>✅ 位置對隔天去龐貝是最佳解：步行到 Napoli Centrale 僅 386 公尺</b>（Porta Nolana 684 公尺）。Circumvesuviana 就在中央車站地下層，行李直接寄車站，看完龐貝回來拿了就搭高鐵去羅馬。\n\n<b>📮 還是要寫一封信：</b>住宿要求事先告知抵達時間，<b>註明 6/4 約 13:00 到</b>。順便問行李寄存免不免費（有這項服務，但條件未寫）。\n⚠️ <b>入住與退房時間來自 Booking 的同一物件頁，不是你的官網確認信。</b>確認信到手後要再核對一次。\n\n⚠️ <b>夜間動線：</b>晚上在 Via dei Tribunali 吃完披薩走回來約 1.3 公里，會經過加里波底廣場一帶。<b>走 Corso Umberto I 這種寬亮主幹道，不要抄小巷</b>；太晚就叫車，這一段不值得省。" },
  warn: ["<b>真正的死線是約 09:15 行李託運關櫃</b>（約 07:55 開櫃），不是 09:55 起飛。07:00 上車 → 約 07:45 到 Orly 1，剛好開櫃，到關櫃還有 90 分鐘緩衝",
    "<b>🔴 計程車一定要前一晚請櫃台預約。</b>這是整段行程最不能臨場發揮的一次叫車——清晨七點、三個人、三件大行李",
    "計程車直接到 <b>Orly 1</b> 航廈門口，不必處理航廈間移動。<b>只有走備援地鐵時</b>才會停在 Orly 3／4 側、需要再轉一段（預留 10–15 分）",
    "<b>早餐一定要前一晚先買好</b>——07:00 出門，巴黎的旅館與麵包店多半還沒開",
    "<b>巴黎最後一個早上整個沒了</b>：聖禮拜堂、莎士比亞書店、聖母院原本都靠這個早上或 6/3，現在全部集中在 6/3。6/3 是落地日、又有時差，<b>當天中午那一段會比原本緊</b>",
    "<b>不建議為了多看一眼而早起走塞納河</b>：日出約 05:47，06:20–06:40 確實走得了，但這是全程最不能出錯的一個早上，三個人、三件託運行李。要走就走旅館門口那 10 分鐘，不要過河",
    "Orly 與 CDG 是不同機場，別跑錯！",
    "票務：Navigo 日票<b>不含</b>機場、週票是固定週一到週日（6/3 是週四會浪費），兩趟機場單買機場票反而最省——詳見待辦頁"] },

{ day: 3, date: "6/5 週六", phase: "🇮🇹 龐貝 → 羅馬", title: "龐貝古城 → 傍晚進羅馬", areas: ["龐貝", "羅馬"],
  transport: [
    { icon: "🚆", route: "Napoli Garibaldi → Pompei Scavi（Circumvesuviana 私鐵）", time: "約 35 分", gm: ["Napoli Centrale", "Pompei Scavi"], note: "或加價搭有空調對號座的 Campania Express" },
    { icon: "🚆", route: "Pompei → Napoli Centrale → Roma Termini（高鐵）", time: "回拿坡里 35 分＋高鐵 1 小時 10 分", gm: ["Pompei Scavi", "Roma Termini"], note: "高鐵 Frecciarossa/Italo 建議先訂 16–17 點班次" }
  ],
  plan: ["08:30 開門就從海門進場（本站有 21 個定點語音導覽！）", "廣場看維蘇威火山 → 農牧神之家 → 維提之家 → 悲劇詩人之家", "妓院 → 豐饒大道 → 熱食店 → 圓形競技場 → 逃亡者花園", "體力夠加碼城外的神秘別墅（龐貝紅壁畫）", "午後回拿坡里轉高鐵，傍晚抵羅馬 check-in", "晚上：夜訪特雷維噴泉（飯店步行 8 分，打燈後超美，記得丟硬幣！）"],
  stay: { city: "羅馬（2 晚）", status: "confirmed", name: "Comfort Hotel Bolivar（Via della Cordonata 6, 00187 Roma）",
    booking: { room: "Choice 點數兌換（房費已折抵）", people: 3, nights: 2, board: "含早餐", ref: "Choice Privileges",
      onsite: "城市稅 €45（每人每晚 €7.50 × 3 人 × 2 晚）" },
    note: "位置絕佳：緊鄰威尼斯廣場與圖拉真市場，步行到特雷維噴泉約 8 分、萬神廟 12 分、競技場 15 分。\n<b>✅ 可免費取消至 2027/6/3 16:00</b>——也就是你們人在巴黎的那天下午。\n⚠️ <b>城市稅現場另付：每人每晚 €7.50 → 3 人 × 2 晚 = €45</b>（點數兌換不含稅，一定要付）。\n⚠️ 已比較過 Principessa Isabella（Ludovisi）與 Nova Domus（Prati）：那兩家各自在梵蒂岡那天比較順，但 6/6 競技場整日都要轉地鐵，<b>這家是三者中唯一三天都順的</b>。" },
  warn: ["龐貝門票提前在 pompeiisites.org 買好，週六人多", "古城內遮蔭極少：帽子、水、防曬必備；大行李寄拿坡里車站寄物處（遺址入口也有免費寄物）"] },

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
    "<b>免費日關閉地下層、競技場地板與頂層</b>，而且<b>當天不販售 Full Experience 票</b>——沒有付錢換進場的辦法。網站裡的地下層解說點這趟用不到",
    "<b>今天全程步行約 5–6 公里，不需要搭任何車</b>。順序由東向西排好了，照走不會折返",
    "<b>Roma Pass 不要買</b>：48 小時 €38、72 小時 €62.90，它最大的賣點是免費進競技場，但今天本來就免費，而且它不含梵蒂岡",
    "西班牙階梯與人民廣場今天塞不下就割愛，重點留給古羅馬"] },

{ day: 5, date: "6/7 週一", phase: "🇮🇹 羅馬 → 佛羅倫斯", title: "梵蒂岡早場 → 高鐵北上佛羅倫斯", areas: ["梵蒂岡", "羅馬", "佛羅倫斯"],
  transport: [
    { icon: "🚌", route: "飯店（威尼斯廣場）→ 梵蒂岡（40 或 64 號公車）", time: "約 20 分", gm: ["Piazza Venezia, Rome", "Vatican Museums"], note: "行李先寄放飯店，中午回程領取再去 Termini 搭高鐵" },
    { icon: "🚄", route: "羅馬 Termini → 佛羅倫斯 SMN（Frecciarossa／Italo 高鐵）", time: "1 小時 32 分", gm: ["Roma Termini", "Firenze Santa Maria Novella"], note: "建議訂 15:00 或 16:00 班次較穩" }
  ],
  plan: ["08:00 梵蒂岡博物館入場（地圖廊 → 拉斐爾房間 → 西斯汀禮拜堂，約 3–4 小時）", "有時間再快閃聖彼得大教堂看聖殤像，回程順路聖天使堡外觀", "下午高鐵到佛羅倫斯，check-in", "傍晚老橋（Ponte Vecchio）散步、天主聖三橋看夕陽"],
  stay: { city: "佛羅倫斯", status: "suggested", name: "Hotel Croce di Malta 或 B&B Hotel Firenze City Center",
    note: "建議住 SMN 車站與主教座堂之間，拖行李 10 分鐘內，去比薩、去美術館都方便" },
  warn: ["梵蒂岡務必提前預約 08:00 入場票（museivaticani.va），週一開館",
    "<b>64 號公車是羅馬扒手最惡名昭彰的一條線</b>（Termini ↔ 梵蒂岡，整車觀光客）。多個治安指南都點名這班。背包背前面，或改搭 40 號快線——同樣擁擠但停站少。\n羅馬的風險是扒竊不是暴力犯罪，另一個熱點是尖峰時段的地鐵與 Termini 周邊"] },

{ day: 6, date: "6/8 週二", phase: "🇮🇹 佛羅倫斯", title: "比薩半日遊 → 佛羅倫斯老城", areas: ["比薩", "佛羅倫斯"],
  transport: [
    { icon: "🚆", route: "佛羅倫斯 SMN → 比薩中央（區間車）", time: "約 1 小時，每 30 分一班", gm: ["Firenze Santa Maria Novella", "Pisa Centrale"], note: "免預約，上車前記得打票" },
    { icon: "🚶", route: "比薩車站 → 奇蹟廣場", time: "步行 25 分或 LAM Rossa 公車 10 分", gm: ["Pisa Centrale", "Piazza dei Miracoli, Pisa"] }
  ],
  plan: ["上午：斜塔、主教座堂、洗禮堂（聽回音示範！）、奇蹟廣場", "中午前後回佛羅倫斯", "下午：中央市場吃牛肚包 → 主教座堂圓頂外觀 → 領主廣場", "傍晚：可上米開朗基羅廣場看夕陽"],
  stay: { city: "佛羅倫斯", status: "suggested", name: "同前晚", note: "" },
  warn: ["想爬斜塔要事先在 opapisa.it 訂時段票"] },

{ day: 7, date: "6/9 週三", phase: "🇮🇹 佛羅倫斯 → 波爾扎諾", title: "大衛像 → 北上波爾扎諾 → 傍晚卡雷扎湖", areas: ["佛羅倫斯", "波爾扎諾", "卡雷扎湖"],
  transport: [
    { icon: "🚄", route: "佛羅倫斯 SMN → 波爾扎諾（直達或經 Bologna 轉車）", time: "約 3.5 小時，10:30 前後出發", gm: ["Firenze Santa Maria Novella", "Bolzano"], note: "<b>⚠️ 出發時間從 13:30 提前到 10:30——這是砍掉烏菲茲換來的。</b>有直達班次（最快約 3 小時 12 分），也可以 Frecciarossa 到 Bologna 轉 EC/RV。\n<b>⚠️ Bologna→波爾扎諾那一段班次稀疏</b>，不像佛羅倫斯→Bologna 那樣十幾分鐘一班。<b>訂票時先確認 10:00–11:00 之間真的有好接的班次</b>，不要假設一定有。\n午餐在車上吃，或 SMN 車站買 panini 帶上車。" },
    { icon: "🚌", route: "波爾扎諾巴士總站 → <b>卡雷扎湖（Lago di Carezza／Karersee）</b>（180 號巴士）", time: "約 50 分", gm: ["Bolzano Autostazione", "Lago di Carezza"], note: "<b>⭐ 這是把卡雷扎湖搬到今天的全部理由：從波爾扎諾只要 50 分鐘，從 Ortisei 要 2 小時。</b>\n路線：波爾扎諾巴士總站 → Cardano → Ponte Nova → Nova Levante（Welschnofen）→ Karersee。<b>巴士總站就在火車站旁。</b>\n⚠️ <b>2027 班表要再查</b>（南提洛每年 12 月換版、夏季另有版本）：現有資料大致每小時一班。suedtirolmobil.info 或 fahrplan.it。" },
    { icon: "🚌", route: "卡雷扎湖 → 波爾扎諾（180 號回程）", time: "約 50 分", gm: ["Lago di Carezza", "Bolzano"], note: "<b>🔴 回程班次是今天的硬限制，先把時刻抄下來。</b>2026 年夏季版本<b>最晚一班從山上回波爾扎諾約 19:57</b>，但<b>不要押在末班車上</b>——今晚還要趕在超市關門前採買。\n<b>抓 17:30 前後的班次，約 18:20 回到波爾扎諾。</b>" }
  ],
  plan: ["<b>⚠️ 今天的關鍵是把上午壓到最短——學院美術館訂 08:15 第一場。</b>砍掉烏菲茲省下的不只是那 2.5 小時，而是讓整個下午多出一趟卡雷扎湖。",
    "<b>08:15 學院美術館第一場：大衛像本尊</b>（約 1–1.5 小時）。開館即入場人最少，週三又是相對冷門的平日",
    "<b>09:45 出館 → 步行約 10 分鐘到 SMN 車站 → 10:30 前後的火車北上</b>",
    "<b>約 14:00 抵達波爾扎諾</b>：先到 Stay Cooper 放行李（車站步行 5 分鐘），只放行李、不要開始整理",
    "<b>⭐ 15:00 前後搭 180 號巴士 → 16:00 前後抵達卡雷扎湖</b>",
    "<b>環湖木棧道一圈約 30 分鐘</b>，加上拉特馬爾倒影觀景台——湖面正對一整排白色岩塔，是多洛米蒂被印上最多明信片的畫面之一。<b>初夏雪融水位最滿、顏色最漂亮</b>，湖區禁止下水，純觀景",
    "<b>17:30 前後搭回程巴士 → 約 18:20 回到波爾扎諾</b>",
    "<b>🔴 下車直奔超市</b>——今晚自煮、明早也自煮，義大利超市多半 19:30–20:00 關門。<b>不要先回住處</b>",
    "晚餐後散步老城：瓦爾特廣場、柱廊街、草藥廣場。<b>都在住宿步行範圍，不必另外排時間</b>——這裡開始是義德雙語區，菜色也從義大利轉向提洛風"],
  stay: { city: "波爾扎諾", status: "suggested", name: "Stay Cooper（有廚房；官網直訂 my.stay-cooper.com）",
    note: "<b>🎯 已決定訂這家，走官網 my.stay-cooper.com／search。尚未下訂。</b>\n<b>🍳 有廚房——6/9 晚餐與 6/10 早餐都自煮。</b>\n<b>🔴 但採買時間被卡雷扎湖壓縮了</b>：巴士約 18:20 才回到波爾扎諾，而義大利超市多半 19:30–20:00 關門——<b>下車就直接去超市，不要先回住處放東西</b>。\n住老城中心，車站步行 5 分鐘，隔天一早搭巴士進多洛米蒂方便。\n<b>❌ 已確認：Stay Cooper 不附 Südtirol Guest Card。</b>\n所以 <b>6/10 早上的 Ritten 纜車與下午的火車，就只剩 Savoia 那張 Guest Pass 可用</b>——而 Marco 說的是「之後再聯絡安排」，軟性承諾。<b>原本留的備援沒有了，那條追蹤待辦變得更重要。</b>\n<b>💡 但不會卡死，而且 6/9 這天本來就要買票</b>（下午要搭 180 號巴士去卡雷扎湖）。\n<b>⭐ 所以直接算 3 日 Mobilcard：€32／成人、三人 €96</b>，一張涵蓋 <b>6/9 卡雷扎湖 ＋ 6/10 Ritten 纜車與窄軌電車與 Bolzano→Dobbiaco 火車 ＋ 6/11 布萊耶斯湖 442 巴士</b>——<b>等於把「Savoia 到底寄不寄」整件事繞過去</b>，只比 1 日版（€22／成人）貴 €10／人。\n（€22／€32／€52 為官方 2026/4/1 起價格，部分旅遊網站仍寫 €20／€30／€50，<b>2027 待查</b>。）\n⚠️ 三人的床位配置要看清楚，歐洲三人房本來就少。\n（先前候補，若訂不到再回頭看：Stadt Hotel Città、Hotel Greif）" },
  warn: ["<b>⚠️ 今天最大的風險是火車，不是巴士。</b>佛羅倫斯→波爾扎諾最快約 3 小時 12 分，但<b>把人送上去的 Bologna→波爾扎諾那一段班次稀疏</b>。<b>10:30 前後到底有沒有好接的班次，要用 Trenitalia 查實際日期</b>——萬一只能搭 12:00 以後的車，卡雷扎湖就來不及，當天就改成老城散步＋從容採買，不要硬趕",
    "<b>⚠️ 學院美術館 08:15 第一場的票要搶。</b>官方 b-ticket 系統約 3 個月前開賣（2027/3/9 前後），<b>第一場最熱門</b>；旺季沒預約現場要排 2–3 小時。門票 2026 年 2 月起約 €20／人（含預約費）。<b>週一休館，6/9 是週三，沒問題</b>",
    "<b>🎫 今天的車票要自己買，沒有免費的。</b>Stay Cooper 已確認不附 Guest Card，Savoia 那張要 6/10 才生效。三個選項：\n・<b>單程票</b>——波爾扎諾到卡雷扎湖約 25 公里，南提洛按里程計費，<b>只跑這一趟來回的話很可能比日票便宜</b>，到車站售票機或 südtirolmobil App 比一下\n・<b>1 日 Mobilcard €22／成人</b>（三人 €66）\n・<b>⭐ 3 日 Mobilcard €32／成人（三人 €96）——這個最值得算</b>：一張涵蓋 6/9 卡雷扎湖 ＋ 6/10 Ritten 纜車與窄軌電車與 Bolzano→Dobbiaco 火車 ＋ 6/11 去布萊耶斯湖的 442 巴士，<b>等於把「Savoia 到底寄不寄 Guest Pass」整件事繞過去</b>，只比 1 日版貴 €10／人\n（€22／€32／€52 是官方 2026/4/1 起的價格，部分旅遊網站仍寫 €20／€30／€50，<b>2027 待查</b>）",
    "<b>🍝 烏菲茲就這樣放掉了。</b>之後若反悔想補，唯一的空檔是 <b>6/8 從比薩回佛羅倫斯的下午</b>——但那天下午原本排了中央市場與領主廣場，要自己取捨。別想塞回 6/9，塞回來卡雷扎湖就沒了",
    "<b>⚠️ 180 號巴士末班回程約 19:57（2026 夏季版）——但別押末班車。</b>今晚的超市比湖更關鍵：沒買到東西，自煮的晚餐跟明天的早餐一起泡湯"] },

{ day: 8, date: "6/10 週四", phase: "🏔 東多洛米蒂", title: "上午 Ritten 纜車看多洛米蒂 → 東行進駐 Dobbiaco", areas: ["波爾扎諾", "Renon / Ritten", "Alta Via 1"],
  transport: [
    { icon: "🚡", route: "<b>Rittner Seilbahn</b>：波爾扎諾 → Soprabolzano／Oberbozen", time: "約 12 分鐘，爬升 265m → 1,220m", gm: ["Bolzano", "Soprabolzano"], note: "<b>⭐ Guest Pass 免費。</b>已查證：<b>Rittner Seilbahn 與山上的 Rittner Bahn 窄軌電車都明列在 Guest Pass 範圍內</b>。\n⚠️ <b>但其他登山纜車（Seceda、Col de Varda 那種）不含</b>——Guest Pass 只涵蓋被歸類為「大眾運輸」的幾條，別弄混。\n⚠️ <b>每一趟上車前都要打票驗證</b>，火車是在月台前的機器。\n纜車站就在波爾扎諾車站旁，<b>行李可先寄 Stay Cooper 或車站</b>。\n<b>🎫 今天的票券只有一個來源：Savoia 那張 Guest Pass。</b>效期即住宿期間（6/10–6/11），涵蓋今天整天，Marco 已答應提前寄。<b>⚠️ 已確認 Stay Cooper 不附 Guest Card，所以沒有備援了。</b>\n<b>退路：臨櫃買 1 日 Mobilcard，€22／成人（三人約 €66），涵蓋同一個網路。</b>波爾扎諾車站售票機、südtirolmobil App 或遊客中心都買得到——<b>所以最壞情況是多花錢，不是去不成</b>。" },
    { icon: "🚋", route: "（可選）Soprabolzano → Collalbo（Rittner Bahn 窄軌電車）", time: "約 18 分鐘", gm: ["Soprabolzano", "Collalbo"], note: "一樣 Guest Pass 免費。Collalbo 下車可走<b>土柱（Erdpyramiden／Piramidi di Terra）</b>，來回約 30–40 分。\n時間不夠就只搭纜車上去看景再下來，<b>約 1.5 小時可來回</b>。" },
    { icon: "🚆", route: "波爾扎諾 → Fortezza → Dobbiaco（普斯特里亞線）", time: "約 2–2.5 小時", gm: ["Bolzano", "Dobbiaco"], note: "Fortezza 轉車。<b>Guest Pass 可用</b>（Savoia 若提前寄到就省下三張票；沒寄到就用當天買的 Mobilcard，同一張可以涵蓋早上的纜車與這段火車）。" }
  ],
  plan: ["<b>⭐ 上午：Ritten／Renon 高原——這是整趟第一次看見多洛米蒂的全貌。</b>",
    "纜車 12 分鐘從波爾扎諾直上 1,220m 的高原，<b>對面就是玫瑰園山群（Rosengarten／Catinaccio）與 Latemar</b>，居高臨下看整條 Adige 河谷",
    "時間夠就續搭窄軌電車到 Collalbo 看<b>土柱</b>（冰河沉積被雨水侵蝕出的尖塔，上面常頂著一塊石頭）；時間不夠就纜車上下來回約 1.5 小時",
    "<b>全程 Guest Pass 免費</b>——這天剛好是「從波爾扎諾退房、還沒進 Dobbiaco」的空檔，不花錢又不趕",
    "<b>中午前後回波爾扎諾取行李 → 搭火車東行</b>，下午到 Dobbiaco",
    "<b>入住 Savoia、把 2 件大行李交給櫃台寄放</b>——已獲同意，6/18 回來拿",
    "下午整裝：分裝上山四天的東西、確認睡袋內襯與頭燈、藥局補給",
    "還有餘力的話，Dobbiaco 湖（Lago di Dobbiaco）步行可達，環湖平緩約 1 小時",
    "超市採買四天的行動糧與現金（山屋多半只收現金）", "<b>晚餐是房費含的</b>，吃飽早睡：明天開始揹包上山"],
  stay: { city: "Dobbiaco（1 晚）", status: "confirmed", name: "Hotel Savoia（Via Pusteria 5, Dobbiaco）",
    booking: { room: "Loft Infrared（四人房、有露台，房內 2 張床，上限 3 人）", people: 3, nights: 1, total: 318.7, paid: 0,
      board: "✅ 含早餐與晚餐（半食宿）。房費 €309.10 ＋ 城市稅 €9.60（€3.20／人／晚，現場付）" },
    note: "<b>✅ 已訂（Booking.com）。可免費取消至 2027/5/26 23:59，目前零預付。</b>電話 +390474976311。訂位代號與 PIN 見確認信。\n<b>⭐ 含早餐＋晚餐</b>——上山前一晚能好好補碳水，不用出門找餐廳，三人 €318.70 含兩餐其實划算。<b>不收現金，刷卡。</b>免費停車、免費 WiFi。\n\n<b>🔴🔴 兩個要馬上處理的衝突：</b>\n\n<b>① 退房時間 07:00–10:00，但明早要搭 06:00 的 442 號巴士。</b>\n也就是說<b>你們得在退房櫃台開門前就離開</b>。要先寫信安排：前一晚結清帳款、鑰匙放哪裡、<b>以及能不能準備「早餐外帶包」</b>——早餐已經付過錢了，而且 6/11 當天要走 5 小時、爬升 1,000 公尺，不能空腹出發。\n談不成的話就改搭 07:00 那班（之後每半小時一班），抵達湖邊約 07:20，仍比日歸遊客早。\n\n<b>② 房間寫「2 beds」但上限 3 人。</b>四人房配 2 張床，很可能是兩張雙人床，但<b>要跟飯店確認三個大人實際怎麼睡</b>。\n\n<b>✅✅ 行李問題已解決——Savoia 的 Marco 回覆「Yes, you can leave your suitcases with us」。</b>\n2 件大行李從 6/10 寄放到 6/18，<b>人家一口答應，而且你們當晚就是房客，這是最單純的安排</b>。不必再繞去 Bressanone 放行李。\n\n<b>✅ Guest Pass 可以提前寄給你們。</b>Marco：「We can send you the guest pass in advance, but we'll be in touch later to arrange this.」\n<b>⚠️ 先前我判斷「大概寄不到台灣、要自己買 Bolzano→Dobbiaco 的車票」——這個判斷錯了。</b>能提前拿到的話，<b>6/10 從 Bolzano 北上那段火車就能用</b>，三個人省下來不少。\n<b>🔔 但 Marco 說「還早，之後再聯絡安排」——所以這件事要自己記得追，別等他。約 2027/4 主動寫信。</b>\n\n✅ 布萊耶斯湖的住宿不用訂——6/11 一早搭 442 首班上山即可。" },
  warn: ["<b>⚠️ Ritten 要嚴守時間，別讓它吃掉下午。</b>這天真正的任務是<b>把行李寄好、把上山的東西分裝好、吃飽睡飽</b>——明天 06:00 出發、走 5 小時爬升 1,000 公尺。\n<b>建議上限：中午前一定要回到波爾扎諾。</b>行程吃緊就砍掉窄軌電車與土柱，只搭纜車上下（約 1.5 小時）。",
    "<b>今天下午刻意留白</b>——原本安排去布萊耶斯湖，但改住 Dobbiaco 後那會變成多餘的一趟來回。湖明早上山時本來就會走到，而且是從湖東岸一路走到南岸登山口，看得比觀光客還久",
    "明天起連走四天：<b>大行李寄在 Savoia（已獲同意，6/10–6/18）</b>，只帶上山必需品（山屋有寢具，需自備睡袋內襯）",
    "山屋多半只收現金，今天在 Dobbiaco 把現金領足——Fanes 現場待付 €249.50、Lagazuoi €180，加上 Sennes 的費用"] },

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
    note: "<b>⚠️ 這間只含早餐，不是半食宿</b>——Fanes 與 Lagazuoi 都含晚餐，這晚的晚餐要另外在山屋點。\n現場待付 €117，山屋多半只收現金。" },
  warn: ["山屋需自備睡袋內襯；部分山屋不收信用卡，帶現金", "Biella 之前沒有水源，出發前在湖畔把水裝滿"] },

{ day: 10, date: "6/12 週六", phase: "🥾 Alta Via 1", title: "AV1 第二天：高原牧場 → Fanes", areas: ["Alta Via 1"],
  transport: [
    { icon: "🥾", route: "Sennes → Fodara Vedla → Pederü → Fanes", time: "約 3.5 小時（比第一天輕鬆）" }
  ],
  plan: ["今天路程短，可以睡飽再走", "Fodara Vedla 百年木造山屋喝一杯", "陡下 Pederü 谷底（落差 500m，護膝／登山杖）再緩上 Fanes", "Fanes 高原是 Ladin 傳說的核心舞台——今晚就住在傳說中的銀色王國"],
  stay: { city: "Rifugio Fanes（2,060m）", status: "confirmed", name: "Rifugio Fanes",
    booking: { room: "Stöa de Dolasilla – Piz Stiga（大床或分床，附私人衛浴）", people: 3, nights: 1, total: 499.5, paid: 250, board: "含早餐＋晚餐（半食宿）", ref: "Offer 4270/2026", hut: true },
    note: "已訂房，抵達後直接報名字即可" },
  warn: [] },

{ day: 11, date: "6/13 週日", phase: "🥾 Alta Via 1", title: "AV1 第三天：全程最硬 → Lagazuoi 2,752m", areas: ["Alta Via 1"],
  transport: [
    { icon: "🥾", route: "Fanes → Limo 湖 → Forcella del Lago → Lagazuoi", time: "約 6.5 小時，全程最長最硬" }
  ],
  plan: ["清晨出發：今天路長，下午容易起雷雨", "Limo 湖與 Limo 埡口 → 翻過 Forcella del Lago（2,486m）", "接皇家獵兵之路 Kaiserjägersteig 陡上 Lagazuoi", "傍晚在山屋露台看夕陽染紅 Tofane 與 Marmolada——這是全程最好的一晚"],
  stay: { city: "Rifugio Lagazuoi（2,752m）", status: "confirmed", name: "Rifugio Lagazuoi",
    booking: { room: "通鋪上下舖 3 床，共用衛浴", people: 3, nights: 1, total: 360, paid: 180, board: "含早餐＋晚餐（半食宿）", ref: "Lag-2026-09-16-46937", hut: true },
    note: "已訂房。全多洛米蒂景觀最好的山屋之一，露台正對日落" },
  warn: ["Forcella del Lago 是北向高繞，六月中殘雪機率高——出發前向 Fanes 山屋確認雪況，必要時帶微型冰爪", "今天沒有中途補給點，水與行動糧要帶足"] },

{ day: 12, date: "6/14 週一", phase: "🥾 Alta Via 1 → Cortina", title: "AV1 第四天：一戰隧道下山 → 進 Cortina", areas: ["Alta Via 1", "Cortina"],
  transport: [
    { icon: "🥾", route: "Lagazuoi → 一戰隧道 → Passo Falzarego", time: "隧道下切約 1 小時（或搭纜車 3 分鐘）" },
    { icon: "🚌", route: "Passo Falzarego → <b>Pocol</b>（Dolomitibus 466／30-31）", time: "約 20 分", gm: ["Passo Falzarego", "Pocol, Cortina d Ampezzo"], note: "<b>⭐ 住 Pocol 的好處之一：它就在 Falzarego 往 Cortina 的路上，今天不必坐到鎮上再折回。下車站先確認，跟司機說 Pocol／Villa Argentina。</b>\n<b>這裡開始換系統：Cortina 在威尼托省，巴士換成 Dolomitibus</b>，南提洛的 Guest Pass 從這段起不能用。\n班表 https://dolomitibus.it/" }
  ],
  plan: ["穿越 Lagazuoi 一戰隧道下山（頭燈必備！義軍在岩壁裡挖出的坑道）", "馬蒂尼岩棚、女巫石：一戰前線遺跡", "Falzarego 隘口：特雷薩西要塞博物館",
    "<b>✅ 五塔峰已移到明天（6/15）上午。</b>原本排在今天「順路」，但今天是 AV1 第四天、背著包、剛鑽完隧道——再加一個露天博物館太滿。",
    "<b>下午在 Pocol 下車</b>（Falzarego 往 Cortina 的路上，不必坐到鎮上）→ 入住 Villa Argentina",
    "<b>🧖 洗澡 → 桑拿／SPA → 旅館餐廳吃晚餐。</b>走完四天，今晚的重點是恢復，不是進城",
    "把登山鞋晾乾、裝備攤開整理，<b>明天只帶輕裝上五塔峰</b>"],
  stay: { city: "Cortina／Pocol（1 晚）", status: "confirmed", name: "Hotel Villa Argentina（Località Pocol 44, Cortina d'Ampezzo）",
    booking: { room: "Deluxe Triple Room（⚠️ 旅行社註明「不保證床型」）", people: 3, nights: 1, total: 207, paid: 10,
      board: "✅ 含早餐。€207 已含加值稅；城市稅現場另付（約 €10.50）" },
    note: "<b>✅ 已訂（透過 Amimir.com 旅行社）。訂位代號與 PIN 見確認信。電話 +39 0436 5641。</b>\n<b>入住 14:00–00:00、退房 07:00–10:00</b>（24 小時櫃台）。<b>可免費取消至 2027/6/9 23:59。</b>\n<b>💰 €207 比 Booking 同期的 €272.70 便宜約 €66，比市中心最便宜的 Hotel Olimpia（€358）省 €151。</b>\n\n<b>⚠️ 我之前把「Pocol 離鎮上遠」列為缺點——看完細節，那個判斷下得太快了。</b>這間其實很適合這一晚：\n<b>✅ 館內有餐廳與酒吧</b> → 走完 AV1 當晚不用再出門找飯吃\n<b>✅ 有桑拿與 SPA</b> → 連走四天之後，這個比「進城吃一頓」實在\n<b>✅ 有行李寄存、可代訂行動午餐</b> → 隔天去五塔峰的動線剛好\n<b>✅ Pocol 就在 Falzarego 公路上</b> → 6/14 從隘口下來會經過、6/15 上五塔峰也順路，<b>反而比住鎮上少繞</b>\n\n<b>🔴 但有一個真正的代價，要認清：六月進不了 Cortina 鎮上吃晚餐。</b>\nPocol ↔ 鎮中心那條 15–30 分鐘一班的 <b>S33 是「Skibus」，冬季限定</b>，六月不開。夏天只剩 30/31 號公路線，<b>一天大約只有 4 班</b>。走路約 3 公里（去程下坡、回程上坡）。\n<b>→ 所以 6/14 的晚餐就在旅館吃，別排進城。</b>\n\n<b>🔴 兩個付款細節：</b>\n① <b>2027/6/5 系統會自動扣掉剩下的 €197</b>——那天帳上的卡要是有效的\n② 免費取消到 6/9，<b>比自動扣款日晚 4 天</b>。6/5–6/9 之間取消雖然仍免費，但錢已經扣了，<b>退款要經旅行社，不會太快</b>\n\n<b>⚠️ 旅行社明寫「不保證床型」</b>——三個大人，建議直接打電話給旅館講一聲。" },
  warn: ["隧道內濕滑陰暗，頭燈與手套必備；不想走隧道可直接搭纜車下 Falzarego"] },

{ day: 13, date: "6/15 週二", phase: "🏔 Cortina → 米蘇里納", title: "五塔峰（上午）→ 取行李 → 移動到米蘇里納", areas: ["Cortina", "Misurina"],
  transport: [
    { icon: "🚌", route: "<b>Pocol</b> → Bai de Dones（Dolomitibus 30/31，往西）", time: "約 10–15 分", gm: ["Pocol, Cortina d Ampezzo", "Bai de Dones"], note: "<b>⭐ 住 Pocol 反而離五塔峰更近</b>——Pocol 已經在 Falzarego 公路上，比從 Cortina 鎮上出發少一段。\n30/31 是「Passo Falzarego–Cortina–米蘇里納–Tre Cime」同一條線，<b>今天回程會原路經過 Pocol（取行李）再進 Cortina，然後往東去米蘇里納——全部同一條線，不必繞路</b>。" },
    { icon: "🚡", route: "Bai de Dones → 五塔峰（Seggiovia 5 Torri 纜椅）", time: "約 10 分" },
    { icon: "🚌", route: "<b>Pocol（取行李）</b> → Cortina → 米蘇里納湖（同 30/31 線，續往東）", time: "約 45–55 分", gm: ["Pocol, Cortina d Ampezzo", "Misurina"], note: "⚠️ <b>班次很少，這天的時間軸要照實際班表倒推</b>：先確定「Cortina → 米蘇里納」下午那一班幾點，再決定早上幾點出發去五塔峰。\n<b>🔴 而且今天要在 Pocol 多停一次取行李。</b>班次銜接不上的話，考慮早上退房就把行李帶去五塔峰（纜椅站若能寄放），或請旅館幫忙想辦法。" }
  ],
  plan: ["<b>⚠️ 今天要帶著登山包搬家，所以排成「上午玩、下午搬」。</b>",
    "早上 10:00 前退房，<b>行李寄放在 Villa Argentina</b>——館內有列行李寄存，前一晚先跟櫃台講好",
    "從 Pocol 搭 30/31 往西到 Bai de Dones（只要 10–15 分）→ 纜椅上五塔峰",
    "<b>五塔峰露天博物館：一戰義軍陣地、戰壕與砲位原址保存，走一圈約 1–1.5 小時</b>",
    "Averau 山屋午餐，回望昨天走下來的 Lagazuoi 與 Falzarego",
    "<b>下午原路回 Pocol 取行李 → 續搭同一條線經 Cortina 往東到米蘇里納</b>，check-in",
    "<b>⭐ 傍晚是住這裡才有的：米蘇里納湖黃昏倒映 Sorapis 岩壁，日歸遊客與遊覽車都走了</b>"],
  stay: { city: "米蘇里納湖（第 1 晚，共 2 晚）", status: "suggested", name: "Hotel Sorapis（建議）／Sport Hotel／Grand Hotel Misurina",
    note: "<b>💰 三家都已報價，而且<b>三家都含早餐</b>——所以早餐不是區別，價差才是：</b>\n・<b>Sport Hotel</b>　€193／晚，含早餐、<b>含稅</b>、含停車（最少兩晚）→ <b>兩晚 €386 全包</b>\n・<b>Hotel Sorapis</b>　€200／晚含早餐 → €400 ＋城市稅約 €9 → <b>約 €409</b>\n・<b>Grand Hotel Misurina</b>　€250／晚含早餐 → €500 ＋稅約 €12 → <b>約 €512</b>\n\n<b>🎯 建議訂 Hotel Sorapis，理由是價差太小、而 Sport Hotel 有個沒解決的疑點。</b>\n<b>Sport Hotel 只便宜 €23——兩晚三人分攤，每人每晚不到 €4。</b>而<b>網路上查不到「湖邊的 Sport Hotel」</b>，搜尋跑出來的同名旅館在 <b>Comelico Superiore，距離米蘇里納 43 公里</b>。信箱是 sporthotel<b>misurina</b>，八成沒事，但<b>整個 Auronzo 接駁與 Sorapis 步道的動線都建立在「住在湖邊」上</b>，不值得為 €23 賭。\n\n<b>Hotel Sorapis 的優勢（Booking 資料）：</b>\n・<b>評分 8.6、910 則評價</b>——三家裡最好，樣本也夠\n・<b>Via Monte Piana 15，湖對面，位置確定</b>\n・<b>館內有餐廳</b> → 村子餐廳少，晚餐可以直接在館內解決，也好談半食宿\n・<b>有列行李寄存</b> → 6/17 上山屋那晚行李可以留著\n\n<b>💡 想犒賞自己的話，Grand Hotel Misurina 是合理的第三選擇：</b>貴 €103，但<b>4 星、室內泳池、SPA、桑拿</b>——剛走完 AV1 四天，泡一下是真的有用。代價是評分 7.9（2,223 則）較低。\n\n<b>⚠️ 不論訂哪家都要問：</b>\n① <b>有沒有半食宿（mezza pensione）</b>——晚餐還沒解決，村子餐廳少\n② <b>下午 4 點前能否寄放行李</b>（你們下午帶著登山包從 Cortina 過來）\n③ <b>6/17 上山屋那晚，行李能否留在旅館</b>（6/18 下山經過時取）\n④ 三人房的床位配置\n⑤ 訂 Sport Hotel 的話，<b>先要確切街道地址</b>\n\n⚠️ <b>米蘇里納在威尼托省，Südtirol Guest Pass 不適用。</b>村子很小，壞天氣沒有室內備案。" },
  warn: ["<b>🧳 行李動線就是今天的重點</b>：早上退房寄在 Villa Argentina（Pocol）→ 上午輕裝玩五塔峰 → 下午原路回 Pocol 取了再往東。<b>Pocol、五塔峰、Cortina、米蘇里納全在 30/31 同一條線上，由西往東一路過去，不必繞路。</b>",
    "<b>⚠️ 這天完全受制於班表。</b>30/31 班次很少，<b>先查「Cortina → 米蘇里納」下午那一班幾點，再倒推早上幾點出發</b>。查不到就把五塔峰縮短，不要賭最後一班。",
    "體力若還沒恢復，<b>只走五塔峰環圈就好</b>——Nuvolau 山屋（再上去約 1 小時）這次放棄，今天要留時間搬家",
    "<b>❌ Tofana di Mezzo（天空之箭纜車）已取消</b>——走完 AV1 四天高海拔大景之後，再上一個 3,244m 展望台邊際效益有限。\n<b>但先別忘記它：若遇壞天氣或膝蓋不行了，Tofana 是最省力又抗天候的備案</b>（起點站就在 Cortina 鎮上）。"] },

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
  warn: ["湖區禁止戲水與露營；<b>步道後段有鐵索與暴露感，懼高者注意</b>",
    "熱門路線，<b>搭早班巴士出發避開人潮</b>，而且要留足回程班次的時間",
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
    booking: { room: "Triple room 三人房（不是通鋪）", people: 3, nights: 1, total: 360, paid: 0,
      board: "✅ 含晚餐（兩道菜，飲料另計）＋ 隔天早餐。訂金 €180，餘額 €180 現場付、對方希望付現" },
    hut: true,
    note: "<b>✅ 已訂到！房型是 Triple room 三人房，不是通鋪</b>——比原本預期的好。總額 €360（每人 €120）。\n\n<b>🔴🔴 2026/12/26 前要匯出 €180 訂金，否則保留取消。匯款資料在你的確認信裡。</b>\n<b>⚠️ 從台灣匯款到義大利要 2–5 個工作天，而且 12/25 是耶誕節、12/26 是週六，銀行都不開。實際上 12/21（一）或 12/22（二）就要匯出。</b>\n<b>⚠️ 一定要用信上那組 RF 開頭的匯款備註，一字不改</b>——系統是靠它自動對帳、自動確認的。\n<b>⚠️ 手續費要選「匯款人全額負擔」</b>，中間行扣款導致到帳不足 €180 的話，自動對帳可能不成立。\n\n<b>⭐ 這一訂下去，Cadini 夕陽就定案了。</b>6/17 中午上山、傍晚走 117 號步道看夕陽、隔天早上從門口起步走三尖峰環線。" },
  warn: ["<b>🔋 22:00 全館熄燈、完全斷電。</b>這是今天最需要先想清楚的一件事——<b>你們 21:50 才會回到山屋</b>。充電、整理行李、認床位、拿盥洗用具，<b>全部要在出發看夕陽之前做完</b>。頭燈也要在那之前充飽",
    "<b>🚿 淋浴不保證有</b>——2021 年起乾旱，有水才開放、而且要在櫃台另外付費購買。<b>所以上山前在米蘇里納先洗乾淨</b>",
    "<b>💵 餘額 €180 現場結清，對方希望付現。</b>米蘇里納村子小、提款不方便，<b>現金要在 Cortina（6/14–15）就領好</b>",
    "<b>📄 要帶訂金的匯款證明</b>（對方明講會加快 check-in）——<b>而且山上沒電沒訊號，不要只存在手機裡等著臨時開啟，先截圖存離線或印出來</b>",
    "<b>🛏 睡袋內襯必帶</b>（怕冷的話帶睡袋）——山屋明文要求",
    "<b>Cadini 觀景岩台沒有護欄</b>，而且你們是傍晚去、回程天色漸暗，<b>拍照請退後一步</b>",
    "<b>Auronzo 在三尖峰南側，不是北壁角度。</b>北壁夕照要到 Locatelli（從 Auronzo 走 1.5–2 小時），今天二選一，<b>別想兩個都要</b>",
    "飲料不含在半食宿裡，晚餐想喝的要另外付"] },

{ day: 16, date: "6/18 週五", phase: "🏔 Tre Cime → Bressanone", title: "三尖峰環線（晨光）→ 下山 → 西行進 Bressanone", areas: ["Tre Cime", "Bressanone"],
  transport: [
    { icon: "🚌", route: "Auronzo 山屋 → 米蘇里納 → Dobbiaco", time: "接駁 20 分 ＋ 巴士約 40 分", gm: ["Rifugio Auronzo", "Dobbiaco"], note: "約 13:00 下山，<b>約 14:30 到 Dobbiaco</b>。今天只是路過轉火車，不住這裡。" },
    { icon: "🚆", route: "Dobbiaco → Fortezza → Bressanone", time: "約 1.5 小時", gm: ["Dobbiaco", "Bressanone"], note: "<b>⭐ 這段從 6/19 早上搬到今天傍晚</b>，明天就不必再跑一次。約 16:30–17:00 抵達。\n<b>⚠️ 到 Dobbiaco 後先去 Savoia 取回 6/10 寄放的 2 件大行李，再上火車。</b>要留取件與走到車站的時間。" }
  ],
  plan: ["<b>⭐ 住山屋的第二個紅利：環線從門口起步，不必等接駁。</b>",
    "<b>07:00 早餐</b>（含在房費裡，時間固定）。趕時間的話<b>可以前一天請他們準備早餐外帶包</b>",
    "<b>⚠️ 山屋規定 09:00 前要離開</b>——吃完直接出發剛好。<b>但要先問：環線這 4 小時能不能把背包寄放在山屋</b>，不然就得背著走完 10 公里",
    "<b>07:45 出發走三尖峰環線</b>（10 公里、約 4 小時，順時針）——上午光線最好、午後才起霧，而且日歸遊客要等 07:40 的首班接駁之後才陸續上來",
    "Lavaredo 埡口看三尖峰經典角度 → Locatelli 山屋看北壁（昨天沒看到的那一面，今天補上）",
    "約 12:00 走完 → 取行李 → 約 13:00 接駁下山 → 米蘇里納 → <b>約 14:30 Dobbiaco：先到 Savoia 取回大行李</b> → 轉火車",
    "<b>約 16:30–17:00 抵達 Bressanone</b>，check-in",
    "傍晚：洗衣、把登山裝備收進行李箱、逛 Bressanone 老城與主教座堂迴廊——<b>連走 8 天後的第一個「正常城鎮的晚上」</b>",
    "<b>（若山屋沒訂到：今天改成從米蘇里納搭 07:40 首班上去，先 Cadini 再環線，再下山——那樣會趕很多，Bressanone 可能要晚上才到。）</b>"],
  stay: { city: "Bressanone（1 晚）", status: "confirmed", name: "Residence Isarcus（Via Cesare Battisti 20, Bressanone）",
    booking: { room: "Family Apartment with Balcony – Northwest：臥室 1 張 queen ＋ 客廳 queen 沙發床、小廚房、陽台", people: 3, nights: 1, total: 213.4, paid: 0,
      board: "未含早餐。房費 €205 ＋ 城市稅 €8.40，現場付" },
    note: "<b>✅ 已訂。可免費取消至 2027/6/11 15:00（Flexible Rate），現場付款、目前零預付。</b>訂位編號見確認信。\n<b>💰 官網直訂 €213.40，比 Booking 同期報的 €258 便宜約 €45。</b>\n\n<b>✅ 入住 15:00–19:00，正好對上</b>——推算 16:30–17:00 抵達。<b>萬一環線或接駁延誤、超過 19:00，要事先通知，門口有鑰匙箱可自取</b>，所以不會被鎖在外面。\n<b>退房 6/19 11:00 前</b>，但那天要一早去 Val di Funes，行李寄櫃台即可。\n\n<b>⚠️ 床位：臥室只有一張 queen，第三個人睡客廳的 queen 沙發床。</b>三人能睡，但先講好誰睡沙發床。有電梯、保險箱、陽台、小廚房。\n\n<b>✅ 有附 Südtirol Guest Pass（已確認）。</b>6/19 去 Funes（330/331）與去 Ortisei（350）都在範圍內，等於那天的交通免費。\n\n<b>📝 記得做線上 check-in</b>（確認信裡有連結），可以省現場時間。\n\n<b>🧳 大行李不在這裡</b>——6/18 下午先在 Dobbiaco 的 Savoia 取回，再搭火車過來。\n<b>車站到住處約 700–800 公尺（依座標估算，未實走）</b>，拖兩個行李箱加三個登山包，必要時叫車。" },
  warn: ["環線海拔 2,300–2,450m，<b>午後易起霧，上午走完是對的</b>",
    "<b>⚠️ 今天的時間軸很長：上午 4 小時環線 ＋ 下午 3 小時多的車程。</b>環線一定要早走，拖到中午出發就會卡到火車",
    "<b>今晚把登山裝備整理進行李箱</b>——明天還是有三段移動（Funes 來回 ＋ 進 Ortisei），但<b>比原本少掉 Dobbiaco→Bressanone 那 1.5 小時</b>"] },

{ day: 17, date: "6/19 週六", phase: "🏔 西多洛米蒂", title: "移動日：順道 Val di Funes → 進駐 Ortisei", areas: ["Val di Funes", "Val Gardena"],
  transport: [
    { icon: "🚌", route: "Bressanone → 聖瑪達肋納（Val di Funes，330/331 號巴士）", time: "約 40 分", gm: ["Bressanone", "Santa Maddalena, Funes"], note: "<b>⭐ 改住 Bressanone 之後，今天一早就從這裡直接出發</b>——原本要先搭 1.5 小時火車從 Dobbiaco 過來，那段昨天傍晚已經走掉了。\n<b>大行李留在旅館，不必用車站寄物櫃。</b>\n南提洛巴士，<b>Guest Pass 可用</b>。" },
    { icon: "🚌", route: "Bressanone → Ponte Gardena → Ortisei（350 號巴士）", time: "約 1.5 小時", gm: ["Bressanone", "Ortisei"], note: "下午回 Bressanone 取行李後搭這班進 Val Gardena。南提洛巴士，<b>Guest Pass 可用</b>。" }
  ],
  plan: ["<b>⭐ 今天比原本輕鬆很多：人已經在 Bressanone，行李也在旅館，不用先跑一趟火車、也不用寄物櫃。</b>",
    "早上退房、行李寄旅館 → 搭 330/331 進 Val di Funes",
    "聖瑪達肋納觀景點——多洛米蒂最知名的那張構圖",
    "Ranui 聖若望小教堂（私人土地，觀景平台需付小額門票）",
    "時間夠可走一段 Adolf Munkel 步道（平緩人少）",
    "下午回 Bressanone 取行李 → 搭 350 進駐 Ortisei，晚上逛木雕小鎮"],
  stay: { city: "Ortisei（4 晚）", status: "suggested", name: "Apartments Salares／Garni Rumanc（St. Sneton 53，Family Moroder）",
    note: "<b>🎯 房東已回覆報價，尚未下訂。這個價格非常好，建議訂。</b>\n\n<b>💰 總額試算：</b>每晚 €180 × 4 晚 ＝ €720　＋　城市稅 €3／人／晚 × 3 人 × 4 晚 ＝ €36　＋　<b>清潔費 €100（一次性）</b>　→ <b>合計約 €856</b>（每人每晚約 €71）。\n⚠️ <b>城市稅是不是「每人每晚」要跟房東確認</b>——信上只寫「tax 3,00 a person」。\n\n<b>📊 和 Booking 同期比價（4 晚 3 人，含稅費）：</b>\n・<b>同一條街的 Residence Villa Stella（Via Sneton 46）要 €1,694</b>——<b>這間只要一半</b>\n・Residence Cesa Sassela €1,440／Alpinflair €1,900／Prapoz €2,916／Mirabel €2,619\n・最便宜的 Pension Sonnalp €775，但<b>沒有廚房、評分 7.8</b>，只省 €80\n\n<b>✅ 內容（房東信上列的）：</b>2 間臥室（可加一張小床）＋ 客廳 ＋ <b>全套廚房含洗碗機</b> ＋ 衛浴 ＋ <b>洗衣機</b>，附床單毛巾、衛星電視、WiFi、停車位。\n<b>✅ 免費使用 Ortisei 室內外游泳池</b>、<b>免費進 Ortisei 博物館</b>、<b>含 Mobilitycard／Guest Pass</b>（區內巴士免費——這正是之前交代要主動問的那張卡）。\n<b>✅ 位置：Rasciesa 纜車與 Seceda 纜車都很近，走到鎮中心 3–5 分鐘。</b>6/20 正好是 Seceda 日。\n\n<b>⭐ 廚房與洗衣機在這個行程裡特別值錢：</b>走完 AV1 與三尖峰共 8 天，到這裡剛好洗衣服、自己煮幾餐（Val Gardena 餐廳很貴）。\n\n<b>🔴 回信要問清楚的六件事：</b>\n① <b>確認總額</b>是不是 €856，城市稅是否每人每晚\n② <b>訂金多少、怎麼付、期限</b>（從台灣匯款慢又貴，問能不能刷卡）\n③ <b>取消政策</b>——目前完全沒有書面\n④ <b>三個大人怎麼睡</b>：兩間臥室的床型、那張「small bed」實際是什麼\n⑤ <b>入住時間與鑰匙怎麼交接</b>（公寓通常沒有櫃台）\n⑥ Mobilitycard 怎麼領" },
  warn: ["<b>✅ 改住 Bressanone 讓今天少掉 1.5 小時火車</b>；仍要一早出發，Funes 是來回同一條路線",
    "抵達後到遊客中心買 Gardena Card（3 天 €124）",
    "<b>Bressanone 的 Guest Pass 到退房日通常仍有效</b>——今天的 330/331 與 350 都在範圍內，離開前問清楚怎麼用"] },

{ day: 18, date: "6/20 週日", phase: "🏔 Val Gardena", title: "Seceda 刀鋒稜線", areas: ["Val Gardena"],
  transport: [
    { icon: "🚡", route: "Ortisei → Furnes → Seceda 纜車（兩段）", time: "約 15 分直上 2,500m", note: "Gardena Card Day 1" }
  ],
  plan: ["Seceda 稜線步道：Odle 峰群 45 度斜切大景", "山頂十字架 → 沿稜線散步，山屋午餐", "下午原路纜車下山，或走步道下到中站"],
  stay: { city: "Ortisei", status: "suggested", name: "同前晚", note: "" },
  warn: ["2026 起新規：Seceda 纜車需在 seceda.it 提前預約時段！", "山頂比山下低 10 度，帶風衣"] },

{ day: 19, date: "6/21 週一", phase: "🏔 Val Gardena", title: "Alpe di Siusi 修斯高原", areas: ["Val Gardena"],
  transport: [
    { icon: "🚡", route: "Ortisei → Mont Sëuc 纜車（直上高原）", time: "約 10 分", note: "Gardena Card Day 2" }
  ],
  plan: ["歐洲最大高山草原漫步（可租電動登山車）", "正面遠望 Sassolungo 山群", "傍晚看草原染金再下山"],
  stay: { city: "Ortisei", status: "suggested", name: "同前晚", note: "" },
  warn: [] },

{ day: 20, date: "6/22 週二", phase: "🏔 Val Gardena", title: "Sassolungo 棺材纜車（或 Rosengarten 鐵索）", areas: ["Val Gardena", "Rosengarten"],
  transport: [
    { icon: "🚌", route: "Ortisei → Passo Sella（巴士）", time: "約 40 分", gm: ["Ortisei", "Passo Sella"], note: "Gardena Card Day 3（最後一天）" },
    { icon: "🚡", route: "Passo Sella → Forcella del Sassolungo（立式吊籃纜車）", time: "約 10 分", note: "兩人一籃的復古『棺材纜車』，邊走邊跳上車！" }
  ],
  plan: ["<b>Val Gardena 最後一天，兩個方案擇一。</b>（<b>卡雷扎湖已經移到 6/9</b>——從波爾扎諾過去只要 50 分鐘，從這裡要 2 小時，排在這天不划算。）",
    "<b>主案：Forcella del Sassolungo（2,681m）</b>——Ortisei 搭巴士到 Passo Sella 約 40 分，再搭兩人一籃的復古『棺材纜車』上去，三面峭壁壓頂 → Toni Demetz 小屋。<b>交通最短，景觀最震撼，就選這個</b>",
    "<b>備案：Rosengarten 薔薇園 Santner Pass 鐵索</b>——經波爾扎諾轉車<b>單程約 2 小時</b>，而且<b>需要吊帶＋確保組</b>。真的要去的話，這天就只能做這一件事",
    "<b>下午一定要回 Ortisei 打包</b>——明天 08:00 前就要出發去慕尼黑，而且今晚要清冰箱、用完洗衣機"],
  stay: { city: "Ortisei", status: "suggested", name: "同前晚", note: "" },
  warn: ["吊籃纜車無預約制、<b>風大會停駛</b>，早上出發最穩",
    "<b>⚠️ Rosengarten 在波爾扎諾那一側，從 Ortisei 來回約 4 小時車程</b>，會吃掉整天，<b>而今天還要打包</b>。它原本排在 6/10，改成 AV1 先行後只剩當天來回這條路——<b>當備案就好</b>",
    "<b>交通費用：Ortisei 住宿附的 Mobilcard／Guest Pass 涵蓋這些巴士</b>，兩個方案都不額外花車錢"] },

{ day: 21, date: "6/23 週三", phase: "🇩🇪 慕尼黑", title: "Ortisei → 慕尼黑", areas: ["慕尼黑"],
  transport: [
    { icon: "🚌", route: "Ortisei → Ponte Gardena/Chiusa（350 號巴士）", time: "約 35 分，08:00 前出發", gm: ["Ortisei", "Ponte Gardena"] },
    { icon: "🚄", route: "Ponte Gardena／波爾扎諾 → 慕尼黑中央車站（EC 直達，經布倫納）", time: "約 4.5 小時", gm: ["Bolzano", "München Hbf"], note: "比原本從 Cortina 出發少一次轉車、快約 1 小時" }
  ],
  plan: ["中午前後抵達：瑪麗恩廣場（看整點音樂鐘）、聖母教堂魔鬼腳印", "穀物市場吃白香腸配椒鹽捲餅",
    "傍晚英式花園：先到衝浪橋看 Eisbach 駐波（2026/5 才重新開放，限有經驗者）",
    "<b>想漂流的話往下游走</b>——這一段是慕尼黑人夏天的消暑方式，但先看下面的警示",
    "晚上中國塔啤酒花園慶功——乾一杯 Mass！"],
  stay: { city: "慕尼黑", status: "confirmed", name: "Downtown Vi Vadi Hotel（Marsstraße 6-10，Maxvorstadt）",
    booking: { room: "Double or Twin Room ＋ 1 張加床", people: 3, nights: 1, board: "未含早餐（Room Only）", ref: "Agoda（代號見確認信）" },
    note: "<b>車站北側，步行約 250 公尺</b>，明早 S8 直達機場。Agoda 訂，MasterCard 尾號 1704 付款。\n<b>✅ 可免費取消至 2027/6/22</b>——6/22 之後取消或 no-show 收全額。\n含快速入住與免費 WiFi；備註已填 NonSmoke、LargeBed（依現場供應狀況）。\n⚠️ <b>入住要出示與訂房人同名、且有地址的附照片證件。</b>\n⚠️ 不含早餐；房內無空調（只有強力電扇）。" },
  warn: ["EC 直達班次一天數班，建議先訂位",
    "<b>⚡ 6/22–25 Messe München 三展同期</b>（automatica、LASER World of PHOTONICS、World of QUANTUM），6/23 正好是尖峰——房價約翻倍且可能訂不到。<b>現在就訂可免費取消的房間卡位</b>，別等",
    "車站南側（Schillerstr./Landwehrstr./Bayerstr.）入夜後是紅燈區，Alter Botanischer Garten 附近有毒品活動、扒手多。主要風險是扒竊而非暴力犯罪，但從中國塔喝完回來走北側比較安心",
    "<b>Eisbach 漂流：慕尼黑市規定河道禁止游泳</b>。夏天大量市民照漂、警方多半默許，但不是合法活動，出事自負",
    "水溫全年約 10°C、盛夏也只有 <b>14–17°C</b>；水流比看起來強，淺處僅半公尺且有暗樁與橋墩，<b>每年都有意外、出過人命</b>",
    "<b>沒有官方標示的上下岸點</b>——先在岸邊看二十分鐘，確認別人從哪下水、從哪上岸再決定",
    "要下水就帶泳衣與快乾毛巾（登山裝備裡應該有）；貴重物品別留岸邊無人看管"] },

{ day: 22, date: "6/24 週四", phase: "🇩🇪 回程", title: "慕尼黑機場出發", areas: ["慕尼黑"],
  transport: [
    { icon: "🚆", route: "München Hbf → 慕尼黑機場（S-Bahn S8）", time: "約 40 分，10 分鐘一班", gm: ["München Hbf", "Munich Airport"], note: "最晚 08:45 上車。飯店在 Marsstraße，走到 Hbf 約 250 公尺" },
    { icon: "✈️", route: "<b>BR072</b>　慕尼黑 MUC <b>第二航廈</b> 12:00 → 台北 TPE 第二航廈", time: "6/25(五) 06:35 抵達，飛行 12 小時 35 分", note: "長榮商務艙（D），波音 777，託運 2 件各 32 公斤。訂位代號見確認信" },
    { icon: "✈️", route: "<b>BR255</b>　台北 TPE 第二航廈 6/25(五) 09:50 → 峇里島 DPS", time: "15:15 抵達", note: "⚠️ <b>接續航段，桃園只停留 3 小時 15 分</b>" }
  ],
  plan: ["09:30 前抵達機場完成報到（MUC 第二航廈）", "✈️ 12:00 BR072 起飛", "6/25 06:35 回到桃園 → <b>09:50 轉 BR255 飛峇里島</b>"],
  stay: { city: "—", status: "none", name: "", note: "" },
  warn: ["早上不要安排任何行程！",
    "<b>6/25 桃園只有 3 小時 15 分轉機</b>（06:35 落地 → 09:50 起飛）。同一訂位代號、同為第二航廈，但<b>林劭學與另外兩人的機票號碼分屬不同票號序列</b>，行李是否直掛峇里島<b>要先跟長榮確認</b>——若不直掛，得入境提行李再重新報到，3 小時會很緊",
    "機票須<b>按順序使用</b>：前段未搭，後段會被取消。6/24 這班若沒搭上，6/25 的峇里島段也會失效",
    "多洛米蒂買的東西注意重量——託運雖有 2 件 ×32 公斤，但登機箱與液體規定照舊"] }
];
