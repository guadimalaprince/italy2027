/* 待辦事項資料
 * opens: 開賣／開放訂位日（YYYY-MM-DD）；null = 隨時可訂
 * prio: 排序優先度，小的排前面（省略 = 50）。用在「現在就該做」但 opens 是 null 的項目，
 *       否則「隨時可訂」會被排到清單最後面，反而看不到。
 * 行程日期：2027/6/2 台北出發 – 6/24 慕尼黑回程
 */
var TRIP_DEPART = "2027-06-02";

/* ---------- 必訂項目 ---------- */
var MUST_BOOK = [
  { id: "bk-trains-de", cat: "火車", title: "Ortisei → 慕尼黑 EC 車票（6/23）", opens: "2026-12-23",
    note: "ÖBB Sparschiene 早鳥票約出發前 180 天開賣，€29 起；晚訂會貴 3–4 倍。這是回程前最後一段，訂有座位的班次。",
    url: "https://www.oebb.at/" },

  { id: "bk-huts-other", cat: "山屋", title: "確認 Fanes／Lagazuoi 尾款與抵達方式", opens: "2027-01-15",
    note: "兩間已付訂金（Fanes €250／Lagazuoi €180）。出發前一個月再次來信確認訂房仍在、尾款金額與是否收卡。" },

  { id: "bk-auronzo", cat: "山屋", title: "🔴 Rifugio Auronzo 已訂——12/26 前要匯出 €180 訂金", opens: null, prio: 1,
    who: "3 人 1 晚",
    note: "<b>✅ 已訂到，而且是 Triple room 三人房、不是通鋪。</b>總額 €360（每人 €120），訂金 €180、餘額現場付。\n<b>✅ 順便回答了最大的未知數：它六月中旬有開。</b>\n\n<b>🔴🔴 保留到 2026/12/26 為止，逾期自動取消。匯款資料在確認信裡。</b>\n\n<b>⏰ 時間比看起來緊得多：</b>\n・從台灣匯歐元到義大利，一般銀行電匯要 <b>2–5 個工作天</b>\n・<b>12/25 耶誕節、12/26 週六，銀行都不開</b>\n・<b>→ 實際上 12/21（一）或 12/22（二）就要匯出</b>\n\n<b>⚠️ 三個會讓錢白匯的細節：</b>\n① <b>匯款備註要用信上那組 RF 開頭的號碼，一字不改</b>——系統靠它自動對帳、自動確認\n② <b>手續費選「匯款人全額負擔（OUR）」</b>——中間行扣款導致到帳不足 €180，自動對帳可能不成立\n③ 收款人是 Stichting Mollie Payments（荷蘭金流商），<b>不是山屋本身，這是正常的</b>，別以為填錯\n\n<b>💡 比銀行電匯更快更便宜的選項：</b>用 Wise 之類的服務匯歐元到義大利 IBAN，走 SEPA 通常<b>一個工作天內到帳</b>、手續費低很多，而且金額不會被中間行扣。有帳號的話優先用。\n\n<b>💡 同時做一件事：</b>寫信告訴山屋訂金已匯出，<b>並問有沒有刷卡連結</b>（Mollie 本來就支援信用卡）。萬一匯款趕不上，刷卡是最後的保險。\n\n<b>✅ 山屋已回覆細節（12/21）：</b>\n・<b>含晚餐（兩道菜、飲料另計）＋ 07:00 早餐</b>，可要求早餐外帶包\n・<b>入住 15:00–18:00</b>（會遲到要先 email info@rifugioauronzo.it）\n・<b>晚餐只開 17:30–19:30</b> → 夕陽計畫要吃第一輪\n・<b>🔋 22:00 全館熄燈、完全斷電</b> → 充電與整理都要在出門看夕陽前做完\n・<b>09:00 前要離開</b> → 要問環線那 4 小時能不能寄放背包\n・<b>餘額 €180 現場付現、要帶訂金匯款證明</b>（山上沒訊號，先截圖離線或印出來）\n・<b>淋浴不保證有</b>（乾旱），有的話櫃台另外買 → 上山前在米蘇里納先洗\n・<b>睡袋內襯必帶</b>",
    url: "https://rifugioauronzo.it/en/booking/" },

  { id: "bk-hotels-dolomiti", cat: "住宿", title: "多洛米蒂住宿：Dobbiaco／Cortina／米蘇里納／Ortisei（晚數已改）", opens: "2027-01-01",
    note: "<b>🆕 取消 Tofana、把一晚移到米蘇里納之後，這個區塊的晚數全部變了。照新的訂：</b>\n・<b>✅ Cortina 6/14 已訂：Hotel Villa Argentina（Pocol）</b>，€207 含早餐、6/9 前可免費取消。<b>⚠️ 2027/6/5 自動扣 €197，那天卡要有效</b>\n・<b>🆕 米蘇里納湖 2 晚</b>（6/15、6/16）——三家都報價了、<b>也都含早餐</b>：Sport Hotel €386 全包／Hotel Sorapis 約 €409／Grand 約 €512。<b>建議 Hotel Sorapis</b>：只貴 €23，但評分 8.6（910 則）最高、位置確定在湖對面、館內有餐廳與行李寄存。<b>Sport Hotel 的地址查不到，43 公里外有同名旅館，要訂先問確切地址</b>\n・<b>✅ Auronzo 山屋 1 晚（6/17）已訂</b>——三人房 €360，<b>但 12/26 前要匯訂金</b>\n・<b>✅ Dobbiaco 6/10 已訂：Hotel Savoia</b>（€318.70 含早餐＋晚餐，5/26 前可免費取消）\n・<b>✅ 6/18 已訂：Bressanone 的 Residence Isarcus</b>（€213.40，官網直訂比 Booking 便宜 €45，6/11 前可免費取消）。行李由 Savoia 代管，6/18 下午經 Dobbiaco 取回。\n・<b>Ortisei 4 晚（6/19–6/22）</b>——房東已報價 €856，見城市住宿那一條\n<b>✅ Auronzo 訂到了，所以上面的晚數就是定案，可以放心訂 Cortina、米蘇里納與 Dobbiaco。</b>\n\n<b>💰 Cortina 的價差（2026/12 實查，三人房）：</b>市中心一晚 <b>€358 起</b>（Olimpia）、de la Poste €429、Radisson €500。<b>最後訂的 Villa Argentina 在 Pocol，€207——比市中心最便宜的省 €151。</b>代價是六月進不了鎮上吃晚餐（S33 是冬季 skibus），<b>但館內有餐廳與桑拿，走完 AV1 當晚反而更合適</b>。\n米蘇里納湖景房 <b>€200–270／晚</b>，<b>而且官網比 Booking 便宜</b>：Hotel Sorapis 官網 €200 vs Booking ≈€270／晚、Grand Hotel Misurina 官網 €250 vs Booking ≈€269／晚。\n<b>→ Hotel Sorapis 官網直訂是目前首選</b>（評分 8.6／910 則，三家裡最高；Grand Hotel 是 4 星有泳池 SPA，但 7.9／2,223 則）。Sports Hotel 已寄信待回。\n\n<b>✅ 行李已解決：Savoia 答應代管 6/10–6/18</b>，所以 6/18 那晚不再被「誰肯收行李」綁住，純比價格與動線即可。AV1 從布萊耶斯湖往南走，<b>結束在 Falzarego／Cortina，不會回到湖邊</b>——所以大行李寄 Dobbiaco，不是布萊耶斯湖。訂房時先寫信確認（山區旅館對健行客做這件事是常態）。\n<b>這也是米蘇里納那晚能成立的原因</b>：6/14–6/17 身上只有登山包，多換一個點不痛。\n<b>✅ 布萊耶斯湖的住宿不用訂</b>——6/11 一早搭 442 首班車上山即可。\n\n<b>🆕 米蘇里納訂房注意：</b>村子很小、旅館選擇少、<b>三人房更少，要早訂</b>。候補待查：Grand Hotel Misurina、Hotel Lavaredo、Hotel Sorapiss。<b>米蘇里納在威尼托省，Guest Pass 不適用。</b>\n\n⚠️ <b>訂 Dobbiaco／Ortisei 時主動問旅館有沒有附 Südtirol Guest Pass</b>——免費、含南提洛全境大眾運輸，但<b>只能由住宿發放、不能自己買</b>，不問就拿不到。（Cortina 與米蘇里納在威尼托省，不適用）\n\n<b>🔥 還有一個變數：Rifugio Auronzo 6/17 若訂到，Dobbiaco 的 6/17 那晚要退掉</b>（變成 6/10 ＋ 6/18 兩晚）。<b>先等山屋回覆再訂 Dobbiaco，或訂可免費取消的。</b>" },

  { id: "bk-munich-confirm", cat: "住宿", title: "慕尼黑 6/23 已訂——出發前要確認的事", opens: null,
    who: "3 人 1 晚",
    note: "<b>✅ Downtown Vi Vadi Hotel 已訂</b>（Agoda 訂房，訂位代號見確認信；Marsstraße 6-10，距車站 250 公尺）。房型 Double or Twin ＋ 1 張加床，未含早餐。\n<b>可免費取消至 2027/6/22</b>，所以手上是完全有彈性的。\n出發前要做三件事：\n① <b>跟飯店確認那張加床怎麼擺</b>——三個大人，加床品質差很多，提早講比現場講有用。\n② 入住要出示<b>與訂房人同名、且載有地址的附照片證件</b>（Agoda 條款寫明）。\n③ 房內<b>沒有空調</b>，六月底可能 30°C 以上。但 <b>Bayer 89 已經從 €243 漲到 €303（2026/12 查證）</b>——有空調的選項現在一律 €300 上下，比已付的約 €190 貴 €110。只住一晚、當晚很晚才回旅館、隔天一早就走，<b>不建議為空調加這筆</b>。\n💡 <b>比價結果：Hotel Amba（距車站 300 公尺）€122、三張獨立床、可免費取消</b>，比現在這張便宜約 €68，三個大人也不必擠加床。要換的話先在 Trip.com 走到結帳頁確認含稅總額（€122 是起價，可能未稅），而且<b>先確認新的訂成了再取消舊的</b>。\n⚠️ 6/22–25 Messe München 三展同期，房價仍在高點；因為可免費取消，出發前一個月可以再比一次價。",
    url: "https://www.agoda.com/" },

  { id: "bk-hotels-city", cat: "住宿", title: "城市住宿：巴黎／佛羅倫斯／波爾扎諾", opens: null,
    note: "<b>已訂：巴黎（Hôtel Le Clément，6 區，€266.75）、羅馬（Comfort Hotel Bolivar）、拿坡里（Dimora Neapolis Deluxe，官網直訂約 €108）、慕尼黑（Downtown Vi Vadi）。</b>\n<b>⚠️ 現在只剩佛羅倫斯沒訂。</b>\n\n<b>🎯 波爾扎諾（6/9）已選定：Stay Cooper，走官網直訂</b> → my.stay-cooper.com／search\n\n<b>🎯 Ortisei（6/19–6/23，4 晚）已找到，而且很划算：Apartments Salares／Garni Rumanc</b>（St. Sneton 53，Family Moroder）。\n報價 €180／晚 ＋ 城市稅 €3／人 ＋ 清潔費 €100 一次 → <b>合計約 €856</b>。\n<b>同一條街的 Residence Villa Stella 同期要 €1,694，這間只要一半</b>；最便宜的 Pension Sonnalp €775 卻沒廚房、評分 7.8。\n<b>含廚房、洗衣機、免費泳池、博物館，以及 Mobilitycard／Guest Pass</b>（就是之前交代要主動問的那張卡）。走到 Seceda 纜車與鎮中心 3–5 分鐘。\n<b>回信要確認：總額與城市稅計法、訂金與付款方式、取消政策、三人床型、入住與鑰匙、Mobilcard 怎麼領。</b>\n\n<b>佛羅倫斯（6/7–6/9，2 晚）還沒有口袋名單——現在是唯一完全沒著落的一段。</b>\n⚠️ <b>三人房稀少</b>——多數歐洲旅館最多雙人房，triple 房型數量少、很早被訂走。",
    url: "https://my.stay-cooper.com/search" },

  { id: "bk-notredame", cat: "門票", title: "聖母院免費時段預約（改為 6/3 中午 11:50 場）", opens: "2027-05-31", prio: 20,
    note: "<b>⚠️ 已從 6/4 早上改到 6/3 中午</b>——easyJet 把 6/4 的班機改成 09:55 起飛，07:00 就得出門，原本 07:50 開門第一批已經不可能。改排在聖禮拜堂之後，兩者相距 3 分鐘路程。\n<b>入內免費</b>，週四 07:50–22:00（延長日）、其餘平日到 19:00，末班入場閉館前 30 分。\n<b>⭐ 這次預約的重要性比原本高很多。</b>原本 07:50 第一批幾乎不用排，現在改成中午進場，<b>正是人最多的時段</b>——沒預約現場要排 20–40 分，而 6/3 中午那一段行程已經被壓縮了。\n<b>開放窗口只有出發前 48–72 小時</b>（約 5/31–6/1），人還在台北或飛機上，<b>手機一定要設鬧鐘</b>。\n鐘樓是另外付費 €16，走 CMN 官網，<b>現場不售票</b>。",
    url: "https://www.notredamedeparis.fr/" },

  { id: "bk-saintechapelle", cat: "門票", title: "聖禮拜堂時段票（6/3）", opens: "2027-03-03",
    note: "跳過羅浮宮後，這是巴黎唯一排進去的室內景點，<b>要線上預約時段——訂 11:00 前後那場</b>。旅館步行 10 分，約 40 分鐘看完，安檢排隊可能 20–30 分。\n下午 3 點 check-in 前的行程都排在旅館步行 15 分內，這場剛好卡在中間。",
    url: "https://www.sainte-chapelle.fr/" },

  { id: "bk-paris-fares", cat: "票務", title: "巴黎交通票：結論是單程票＋兩趟計程車（已算過）", opens: "2027-05-03",
    note: "<b>✅ 已完整試算（2027/1/1 新票價，含公車）。結論：單程票 ＋ 兩趟機場都搭計程車。不要買 Navigo 週票。</b>\n\n<b>🎫 最重要的一件事：公車票與地鐵票是兩種票，不能互轉。</b>\n・<b>Métro-Train-RER €2.60</b>——地鐵／RER／火車，2 小時內可互轉\n・<b>Bus-Tram €2.10</b>——公車／電車，可互轉\n・<b>兩者之間不能轉</b>，換網路就要再買一張\n・<b>2023 年起已取消 10 張回數票</b>，沒有任何量購折扣\n・Navigo Liberté+ 每趟更便宜（公車 €1.70），但<b>要法國銀行帳戶扣款，觀光客用不了</b>\n\n<b>🚌 會搭到公車，而且該搭。</b><b>63 號公車</b>（Porte de la Muette ↔ 里昂車站）整條沿聖日耳曼大道走、經過特羅卡德羅——旅館與當天下午／晚上的點正好都在線上：\n・16:00 旅館 → 傷兵院一帶（走亞歷山大三世橋到小皇宮）：公車 €2.10，比地鐵 €2.60 便宜又不用在 Châtelet 轉車\n・22:30 特羅卡德羅 → 旅館：<b>一班直達</b>，地鐵要轉兩次\n地鐵只剩凱旋門→比爾哈凱姆那段（6 號線高架景觀，值得搭）。\n\n<b>每人實際用量約：地鐵 2 趟 ＋ 公車 3 趟 ＝ €11.50</b>（三人 €34.50）。\n\n<b>其他票價：</b>機場票 <b>€14.90</b>／Navigo 日票 €12.60（<b>不含機場</b>）／Navigo 週票 <b>€33.40</b>＋€5 卡（全區，含機場，但<b>不含 Orlyval</b>）。\n\n<b>三人總計：</b>\n・<b>單程票＋兩趟計程車＝€141</b> ←<b>採用</b>\n・單程票＋CDG 搭 RER＋Orly 計程車＝€121\n・單程票＋兩趟搭軌道＝€130\n・Navigo 週票＋兩趟搭軌道＝€115\n\n<b>❌ Navigo 週票為什麼還是不買：</b>\n<b>⭐ 關鍵——只看市區，週票每人 €38.40，單程票只要 €11.50，週票大輸 €27。</b>它唯一的優勢是「含機場」，但你們兩趟機場都要搭計程車（CDG 是為了避開尖峰 RER B 扛六件行李，Orly 是因為計程車 €36／車本來就比機場票 €14.90／人便宜）——<b>優勢用不到，就只剩缺點</b>：三張證件照、每人 €5 購卡、<b>固定週一至週日而 6/3 是週四（花 €33.40 只用 2 天）</b>、最晚落地當天才買得到、不含 Orlyval。\n加上公車後差距從 €15 拉大到 €26，但每人仍不到 €9，<b>買的是不必在尖峰 RER 上顧行李</b>。\n\n<b>🔴 紙本車票已全面停用</b>（地面網路 2026/5 起、地鐵 RER 2026/12 起）——必須用 <b>Navigo Easy 卡（約 €2）或支援的手機</b>，iPhone 錢包可直接加。三人都用手機就再省 €6。\n\n⚠️ 2027 新價是 2026/12/9 董事會表決的版本，<b>尚未經官方頁面確認</b>；計程車定額也可能調整。出發前一個月複查 iledefrance-mobilites.fr 與巴黎警察局公告，公車路線用 Bonjour RATP App 當天確認。",
    url: "https://www.iledefrance-mobilites.fr/" },

  { id: "tk-luggage", cat: "行李", title: "✅ 大行李已解決：Savoia 代管 6/10–6/18", opens: null, prio: 45,
    note: "<b>✅ 定案。Hotel Savoia 的 Marco 回覆：「Yes, you can leave your suitcases with us.」</b>\n2 件大行李 <b>6/10 入住時放下、6/18 下山經過 Dobbiaco 時取回</b>，共 8 天。你們當晚就是房客，這是最單純的安排。\n\n<b>因此先前評估的兩個方案都不必了：</b>\n❌ 方案一「6/10 繞去 Cortina 寄放、€50」——要花掉上山前緩衝日的 2 小時\n❌ 方案二的 Bressanone 變化版「6/10 順路放在 6/18 那間」——不必了，而且<b>6/18 的選擇不再被「誰肯收行李」綁住，可以純比價</b>\n\n<b>🧳 剩下唯一要確認的小事：Savoia（Via Pusteria 5）走到 Dobbiaco 火車站多遠。</b>6/18 要拖兩個行李箱加三個登山包去搭車，距離太長就搭當地巴士或叫車。\n\n<b>💡 搭配做法仍然成立：</b>登山包裡各帶一套輕便乾淨衣物。6/14 Cortina、6/15–16 米蘇里納這三晚住正規旅館，行李箱不在身上。",
    url: "" },

  { id: "ck-meals", cat: "確認", title: "三餐：三間住宿的含餐狀況還沒確認", opens: null, prio: 28,
    note: "<b>新開了「🍽 三餐」頁，每天的早午晚餐與採買時機都在上面。</b>目前有三個洞要補：\n\n<b>① 拿坡里 Dimora Neapolis Deluxe（6/4）——含不含早餐不確定。</b>官網直訂的確認信上沒寫清楚。隔天 6/5 要早起搭 Circumvesuviana 去龐貝，<b>沒含的話得前一晚先買</b>。\n\n<b>✅ ② Rifugio Auronzo 已回覆：含晚餐（兩道菜、飲料另計）＋ 07:00 早餐。</b>但帶出新的限制——<b>餐廳只開 17:30–19:30、22:00 全館斷電、09:00 前要離開</b>，詳見行程頁 6/17。\n\n<b>③ 米蘇里納（6/15–16）——三家候選都含早餐，但晚餐三家都沒說。</b>訂房時直接問半食宿（mezza pensione），村子小、餐廳少。\n\n<b>順帶：</b>佛羅倫斯與 Cortina 還沒訂，<b>訂的時候順便看含不含早餐</b>——這兩地外食早餐都不便宜。\n\n<b>✅ Cortina 已解決：Villa Argentina 含早餐</b>，而且<b>館內有餐廳</b>——6/14 晚餐在旅館吃（住 Pocol，六月進不了鎮上）。\n<b>🔴 還要做：2027/6/5 系統自動扣 €197，確認那天帳上的卡有效；另外旅行社註明「不保證床型」，三個大人建議直接打電話給旅館 +39 0436 5641 講一聲。</b>",
    url: "" },

  { id: "ck-savoia-pass", cat: "確認", title: "追 Savoia：Guest Pass 提前寄送 ＋ 早退房早餐", opens: "2027-04-01", prio: 30,
    note: "<b>✅ Marco 已答應可以提前寄 Südtirol Guest Pass</b>（「We can send you the guest pass in advance」）。\n<b>⚠️ 但他說「還早，之後再聯絡安排」——所以這件事要你自己記得追，不要等他。</b>\n\n<b>拿得到的價值：Guest Pass 的效期就是住宿期間，Savoia 是 6/10–6/11，所以涵蓋 6/10 整天</b>——<b>早上的 Ritten 纜車 ＋ 窄軌電車 ＋ 下午 Bolzano→Dobbiaco 的火車全免費</b>，三個人省下一筆；6/11 去布萊耶斯湖的 442 巴士也在範圍內。<b>三個人要三張。</b>\n<b>🔴 備援沒了：已確認 Stay Cooper 不附 Guest Card。</b>所以 6/10 的票券只剩 Savoia 這一張，<b>這條追蹤變成唯一的免費路徑</b>。\n<b>💡 但不會卡死：</b>沒寄到就當天買 <b>1 日 Mobilcard，€22／成人（三人約 €66）</b>，涵蓋同一個網路——Rittner Seilbahn、窄軌電車、Bolzano→Dobbiaco 的火車全含。波爾扎諾車站售票機、südtirolmobil App 或遊客中心都買得到。<b>（€22 是官方現價，2027 待查。）</b>\n<b>→ 追到了省 €66，追不到就花錢，不影響行程。</b>\n\n<b>同一封信順便解決 6/11 清晨那兩件事（這兩件比 Guest Pass 更關鍵）：</b>\n① <b>退房時間是 07:00–10:00，但 6/11 要搭 06:00 的 442 首班車</b>——要安排前一晚結清、鑰匙怎麼還、能不能提早出門\n② <b>早餐外帶包</b>——早餐已含在房費裡，而且當天要走 5 小時、爬升 1,000 公尺，不能空腹\n③ 順便確認房間「2 beds」三個大人怎麼睡\n\n談不成 ① 的話就改搭 07:00 那班（之後每半小時一班），約 07:20 到湖邊，仍比日歸遊客早。",
    url: "" },

  { id: "tk-rental-car", cat: "交通", title: "多洛米蒂要不要租車？結論：不租，但 6/19 之後可考慮", opens: null, prio: 35,
    note: "<b>❌ 先回答最關鍵的一題：租車沒辦法取代 Auronzo 山屋。</b>\nTre Cime 收費道路<b>多數來源寫 06:00–20:00</b>，只有單一來源說「旺季 24 小時」且無法證實；門票還限<b>入場後 12 小時</b>。六月日落約 21:00——<b>有車也進不去看夕陽</b>。想看 Cadini 夕陽，就是要住山上。\n\n<b>❌ 6/10–6/18 租車會變成負擔，不是幫助：</b>\n① <b>AV1 是 6/11–14 徒步點對點</b>：車停 Dobbiaco，你們四天後走到 Falzarego／Cortina，<b>兩地相距 40 公里以上</b>，還得搭車回去取車——這正是當初決定把行李寄 Dobbiaco 要避開的問題\n② <b>Tre Cime 開車不划算</b>：收費道路 2026 年約 <b>€40／車</b>、且<b>只能線上預約</b>；接駁是 €10／人＝三人 €30。開車沒省到，反而多一層預約風險\n③ <b>Südtirol Guest Pass 與 Val Gardena Mobil Card 直接作廢</b>——這兩張都是旅館免費給、含區內大眾運輸\n④ Cortina／Ortisei 旅館停車多半另外收費\n⑤ 米蘇里納、Cortina 這段公共運輸其實夠用（30/31 一條線全包）\n\n<b>❌ 不要開到慕尼黑：</b>6/23 Ortisei → 慕尼黑<b>跨國單程還車費很貴</b>，而且慕尼黑完全用不到車。<b>ÖBB 早鳥票那條（12/23 開賣）不受影響，照訂。</b>\n\n<b>✅ 真的想租，只值得租這一段：6/19–6/22（或 6/23 早上）</b>\n・<b>6/19 是全程最碎的移動日</b>：Dobbiaco →（火車）Bressanone →（巴士）Val di Funes →（巴士）Ortisei，行李還要寄 Bressanone 車站。有車這天會輕鬆非常多\n・Val Gardena 四天可以自由跑 Passo Sella／Gardena、Lago di Carezza\n・<b>在 Bressanone 或 Bolzano 取車、Bolzano 還車</b>，6/23 再搭 EC 去慕尼黑\n⚠️ <b>但先知道：Alpe di Siusi（Seiser Alm）09:00–17:00 禁止自用車進入</b>，Seceda 與 Alpe di Siusi 本來就是搭纜車，<b>租車在 Val Gardena 的加值沒有想像中大</b>。\n\n<b>💰 粗估（未實際詢價，僅供判斷量級）：</b>\n・全程 6/10–6/22（13 天）：租金 €700–1,100 ＋ 油 €120–160 ＋ 停車約 €200 ＋ Tre Cime 道路 €40 ≈ <b>€1,050–1,500</b>\n・只租 6/19–6/23（4–5 天）：約 <b>€350–500</b>\n・目前的大眾運輸方案：三人全部加起來大概 <b>€150–250</b>（Guest Pass／Mobil Card 免費、巴士單程都很便宜）\n<b>⚠️ 以上是量級估算，沒有實際查價。要認真考慮就去比價，並確認自排車與三人行李的車型。</b>\n\n<b>還要考慮：</b>國際駕照（義大利要求 IDP ＋ 台灣駕照）、山路髮夾彎、ZTL 限行區、三個大人加行李的車型大小。",
    url: "https://auronzo.info/en/parking-tre-cime-di-lavaredo/" },

  { id: "tk-dolomiti-bus", cat: "票務", title: "多洛米蒂巴士：三家營運商，分管不同路段", opens: null, prio: 40,
    note: "<b>⭐ 先理解一件事：Cortina 是分界線。</b>Cortina 在<b>威尼托省（Belluno）</b>，往北全是<b>南提洛／上阿迪傑</b>。兩邊是不同的公共運輸系統、不同營運商、不同票務——<b>這也是 Südtirol Guest Pass 在 Cortina 不能用的原因</b>。\n\n<b>🚌 SAD（南提洛，Cortina 以北全部靠它）</b>\nhttps://www.sad.it/it/\n・<b>442</b>　Dobbiaco → Lago di Braies（6/11 上 AV1，首班 06:00）\n・<b>444</b>　Dobbiaco → Misurina → Auronzo 山屋（6/17–18 Tre Cime）\n・<b>330／331</b>　Bressanone → 聖瑪達肋納（6/19 Val di Funes）\n・<b>350</b>　Bressanone ↔ Ponte Gardena ↔ Ortisei（6/19 進 Val Gardena、6/23 出來）\n⚠️ Tre Cime 那條各來源編號說法不一（31／50／444），<b>以當地公告為準</b>。\n\n<b>🚌 Dolomitibus（Belluno 省，Cortina 周邊）</b>\nhttps://dolomitibus.it/\n・<b>466</b>　Passo Falzarego → Cortina（6/15 AV1 下山）\n・<b>30／31</b>　Cortina → Passo Tre Croci（6/16 Sorapis 湖）\n・Cortina ↔ Misurina 一帶\n\n<b>🚌 Cortina Express（長途客運）</b>\nhttps://www.cortinaexpress.it/en/\n・Cortina ↔ Dobbiaco（6/17 北上接鐵路）\n・另有威尼斯／特雷維索機場 ↔ Cortina——<b>這條我們用不到，但出狀況要脫離多洛米蒂時，它是最直接的逃生路線</b>，先知道有這個選項。\n\n<b>🔴 出發前要做的：</b>\n① <b>2027 年夏季班表通常春天才公布</b>——上面每一條的首末班時間都要重查，尤其 442 的 06:00 首班（整個 6/11 的行程建立在它上面）。\n② <b>Tre Cime 接駁與 Auronzo 停車場 2026 年整季都要線上預約</b>（trecime.it），2027 極可能比照，不要當天碰運氣。\n③ Val Gardena 的旅館多半附 Mobil Card 可免費搭區內巴士，<b>訂房時要問</b>。",
    url: "https://www.sad.it/it/" },

  { id: "ck-easyjet", cat: "報到", title: "easyJet 線上報到開放（EJU4953，6/4 Orly→拿坡里）", opens: "2027-05-05",
    who: "3 人",
    note: "<b>2027/5/5（三）18:35 開放線上報到</b>，訂位代號見確認信。\n<b>⚠️ 班機現為 09:55–12:10</b>——航空公司已改過兩次（12:35–14:50 → 12:10–14:25 → 09:55–12:10），比最初早了 2 小時 40 分。<b>報到時務必再核對一次時間，別憑記憶。</b>\neasyJet 的登機證要<b>自己先印或存進手機</b>——沒有線上報到就到機場，現場補辦要收費。三個人都要各自取得登機證。\n已付 3 件 23 公斤托運，所以當天還是要走<b>行李託運櫃台（約 07:55 開、09:15 關）</b>，線上報到只是省掉人工報到那一關。\n<b>🔴 配套：巴黎住處 07:00 出發的計程車，前一晚請櫃台預約。</b>",
    url: "https://www.easyjet.com/en/" },

  { id: "tk-city-transit", cat: "票務", title: "各城市交通票：怎麼買最划算（結論：都不必提早買）", opens: null,
    who: "3 人",
    note: "<b>總結：沒有任何一張市區交通票需要提早買。但有一張免費的要主動開口要。</b>\n\n<b>🇫🇷 巴黎（6/3–6/4）｜不買套票</b>\n住 1 區幾乎全程步行。只有兩趟機場：CDG 進城搭計程車（定額 €56／車），6/4 去 Orly 買<b>「Paris Region ↔ Airports」機場票 ≈ €14／人</b>。Navigo 日票不含機場、週票綁週一到週日會浪費，單買最省。\n\n<b>🇮🇹 拿坡里（6/4–6/5）｜不買套票</b>\n只住一晚。Alibus 機場巴士與隔天去龐貝的 Circumvesuviana 各自單買。\n\n<b>🇮🇹 羅馬（6/5–6/7）｜直接感應支付，什麼都不用買</b>\nATAC 有 <b>Tap &amp; Go 每日上限 €8.50</b>（＝24 小時票價）：刷卡搭到超過就當日免費。市中心多半用走的，實際每天大概 2–4 趟、花不到上限，所以<b>連日票都不用買</b>。\n單程 BIT 100 分鐘：原價 €1.50，但 2026 年 7 月起可能調為 €2.00（來源不一致，現場看）。24／48／72 小時票為 €8.50／€15／€22——以你們的用量都不划算。\n\n<b>🇮🇹 佛羅倫斯（6/7–6/9）｜不買套票</b>\n老城區全步行，烏菲茲、學院、主教座堂都在走路範圍。6/8 去比薩是 Trenitalia 區間車，單買來回。\n\n<b>🏔 波爾扎諾與南提洛（6/9–6/11、6/15–6/22）｜⭐ 免費的 Südtirol Guest Pass</b>\n<b>這是唯一「不問就拿不到」的東西。</b>免費、由住宿發放、<b>不能自己買</b>，含南提洛全境公車與區域火車（不含 Frecciarossa／Eurocity 等長程車）。涵蓋<b>波爾扎諾、Braies、Dobbiaco、Ortisei</b>。訂房時就要問。\n拿不到才退而求其次買 Mobilcard：官方 2026 年為 1 日 €22／3 日 €32／7 日 €52（另有來源寫 €20／€30／€50，出發前以 suedtirolmobil 官網為準）。\n\n<b>🏔 Cortina（6/14–6/15）｜上車買，不適用 Guest Pass</b>\nCortina 在<b>威尼托省</b>，不在南提洛，Guest Pass 不涵蓋。Dolomitibus 直接上車買，收現金與感應卡。Cortina→Dobbiaco 2025 年約 €6.50。\n\n<b>🏔 Val Gardena（6/20–6/22）｜已排 Gardena Card</b>\n行程裡已安排，纜車與當地公車包含在內。\n\n<b>🇩🇪 慕尼黑（6/24）｜⭐ 買團體日票，省約 €13</b>\n6/23 晚上從車站走路到飯店（250 公尺），不需要交通票。6/24 一早搭 S8 去機場：\n・單程 M–5 票約 <b>€15.10 × 3 人 = €45.30</b>\n・<b>Airport-City-Day-Ticket 團體票（M–5 區）€32.60</b>，最多 5 名成人，有效到隔天早上 6 點\n<b>→ 買團體票，省約 €12.70</b>，而且當天其他移動都含在內。現場售票機買就好。",
    url: "https://www.suedtirol.info/en/en/information/mobility/mobilcard" },

  { id: "bk-trains-it", cat: "火車", title: "義大利高鐵三段（6/5 拿坡里→羅馬、6/7 羅馬→佛羅倫斯、6/9 佛羅倫斯→波爾扎諾）", opens: "2027-02-05",
    note: "Trenitalia／Italo 約出發前 4 個月開賣，Super Economy 早鳥票便宜非常多。兩家是不同公司，罷工時互為備案，可以刻意分開訂。",
    url: "https://www.trenitalia.com/" },

  { id: "bk-uffizi", cat: "門票", title: "烏菲茲 ＋ 學院美術館（6/9，09:00 大衛像／11:00 烏菲茲）", opens: "2027-03-09",
    note: "官方 b-ticket 系統約 3 個月前開賣。當天下午要趕火車北上，時段一定要卡準。",
    url: "https://www.b-ticket.com/" },

  { id: "bk-vatican", cat: "門票", title: "梵蒂岡博物館 08:00 早場（6/7 週一）", opens: "2027-04-08",
    note: "官網約 60 天前開賣，早場名額秒殺。西斯汀禮拜堂人潮在 10 點後爆炸，一定要搶 08:00。",
    url: "https://tickets.museivaticani.va/" },

  { id: "bk-seceda", cat: "纜車", title: "Seceda 纜車時段預約（6/20）", opens: "2027-04-01",
    note: "2026 起新規需線上預約時段。Tre Cime 接駁（6/17）也要在 trecime.it 預約。",
    url: "https://www.seceda.it/" },

  { id: "tk-trevi", cat: "門票", title: "特拉維噴泉：2026 年起池畔要收 €2（但有免費時段）", opens: null,
    note: "<b>2026/2/2 起，下池畔近距離觀賞要 €2／人</b>，時段約 09:00–22:00（週一、週五較晚開始），人數上限約 400 人。\n<b>⭐ 這兩個時段免費：22:00 之後、09:00 之前。</b>而且廣場與上方階梯的視角<b>任何時間都免費</b>。\n你們飯店走過去 8 分鐘，<b>排在晚餐後回程順路，或 6/7 梵蒂岡出發前的清晨</b>——免費、打燈、人少，比白天付費擠進去好。\n⚠️ 來源對「要不要預約時段」說法不一：有的說 15 分鐘時段制、每梯約 40 人，有的說不綁時段、現場刷卡或掃 QR 就能進。<b>要白天下去的話，出發前查 Roma Capitale 官網。</b>",
    url: "https://www.comune.roma.it/" },

  { id: "bk-colosseo", cat: "門票", title: "羅馬競技場：6/6 免費日，不用買票（但有代價）", opens: null,
    who: "3 人",
    note: "<b>6/6 是每月第一個週日（Domenica al Museo），競技場＋古羅馬廣場＋帕拉提諾山三點全部免費。</b>省下 3 × €18 = <b>€54</b>，萬神廟那天也免費（省約 €15–21）。\n\n<b>✅ 免費票開放的範圍＝標準票的範圍：一樓與二樓看台</b>＋古羅馬廣場＋帕拉提諾山。<b>二樓看台（標準參觀的最高處）有開</b>，可以從上面俯瞰整個競技場。\n<b>❌ 進不去：競技場地板、地下層（Hypogeum）、Belvedere 頂層。</b>這三個平日就要另外買 Full Experience 票，<b>免費日一律關閉，而且當天不販售任何付費票</b>——沒有花錢換進場的選項。行程表原本寫「改買付費導覽團快速通關」是錯的，已更正。（Belvedere 到底涵蓋第幾層，各來源說法從「3–5 層」到「4–5 層」不一；但「免費日關閉」是一致的。）\n\n<b>⚠️ 進場方式：現場排隊領票，先到先給，額滿為止。</b>不是取號制，<b>沒有來源支持「先領票、逛別處再回來」</b>——這點我查不到確切規則。\n<b>戰術：07:45 前到場。</b>另有來源指出<b>古羅馬廣場在 Via dei Fori Imperiali 的售票口也發免費票</b>，通常比競技場正門短很多。\n<b>想先逛別處再回來的話</b>：可以在廣場售票口領票後先走古羅馬廣場與帕拉提諾山（同一張票、容量大、不會額滿），晚點再進競技場。<b>但有風險——競技場有人數上限，晚進可能更難或已滿</b>，所以這是備案不是建議。\n\n⚠️ 有一個來源說 ticketing.colosseo.it <b>有時會開放免費時段的線上預約</b>，能直接跳過排隊；其他來源說免費日不開放預約。<b>出發前幾天上官網查一次</b>，有的話整個問題就解決了。\n\n<b>━━ 如果只搶到 6/5 或 6/7 的票 ━━</b>\n<b>六月開放時間 08:30–19:15，最後入場 18:15</b>（古羅馬廣場與帕拉提諾山 09:00 開，同時間關）。\n<b>⭐ 真的要付錢的話，就買 Full Experience（約 €24）而不是標準票（€18）</b>——標準票的內容 6/6 本來就免費，多花 €54 等於沒換到東西；加 €6 才拿得到<b>地下層與競技場地板</b>，那正是免費日給不了的，網站裡那 6 個地下層解說點也才用得上。\n\n<b>方案 A：搶到 6/5（推薦）</b>\n龐貝 08:30 進場，<b>13:00 前離開</b> → Circumvesuviana 回拿坡里 → 高鐵約 15:00 發車 → Termini 約 16:10 → 走回飯店放行李 → <b>競技場 17:00 場次</b>（最後入場 18:15，很充裕）。\n好處：17:00 人潮已散、光線最好；6/7 梵蒂岡那天維持原樣不用動；6/6 整天空出來，而且古羅馬廣場與帕拉提諾山<b>當天照樣免費</b>，等於沒損失。\n代價：龐貝少逛約 1 小時。風險是 Circumvesuviana 誤點——高鐵訂 15:00 而不是 14:30，留緩衝。\n\n<b>方案 B：搶到 6/7</b>\n梵蒂岡 08:00–11:30 → 回飯店 → <b>競技場 13:00 場次</b> → 15:30 出來 → 拿行李 → Termini。\n<b>⚠️ 高鐵必須改訂 17:00 以後</b>（佛羅倫斯約 18:40 到）。訂票時就直接訂晚班次，不要訂了再改。\n代價：梵蒂岡 3–4 小時後接競技場，同一天很累；佛羅倫斯到得晚。\n\n<b>兩案共通：6/6 變成輕鬆的一天</b>——古羅馬廣場＋帕拉提諾山（免費）、萬神廟（免費）、納沃納、花田廣場、越台伯河區，晚上特拉維噴泉。",
    url: "https://colosseo.it/" },

  { id: "bk-pisa", cat: "門票", title: "比薩斜塔登塔時段票（6/8）", opens: "2027-05-19",
    note: "opapisa.it 約 20 天前開賣。不登塔就不用訂，現場買主教座堂＋洗禮堂聯票即可。",
    url: "https://www.opapisa.it/" },

  { id: "bk-pompeii", cat: "門票", title: "龐貝古城門票（6/5 週六）", opens: null,
    note: "pompeiisites.org 隨時可買。週六人多，先買好從海門直接進場。",
    url: "https://pompeiisites.org/" },

  { id: "bk-gear", cat: "裝備", title: "AV1 裝備：睡袋內襯、頭燈、登山杖、現金", opens: null,
    note: "山屋提供寢具但一律要自備睡袋內襯。Lagazuoi 一戰隧道下山必須有頭燈。多數山屋不收卡——每人帶 €250–300 現金上山。" },

  { id: "bk-insurance", cat: "保險", title: "旅遊平安險＋高山健行不便險", opens: null,
    note: "AV1 有鐵索路段，確認保單涵蓋 via ferrata／高山健行，以及直升機救援。" }
];

/* ---------- 交通規劃與罷工備案 ---------- */
var LEGS = [
  { id: "lg-tpe", date: "6/2–6/3", leg: "台北 TPE → 巴黎 CDG → 1 區旅館", mode: "✈️", risk: "low",
    plan: "已訂。08:05 抵達，出關後到官方 Taxi 排班處，<b>計程車政府定額右岸 €56／車</b>（含行李，三人分攤每人約 €19），約 45–60 分到 39 Rue des Bourdonnais。\n剛下長途飛機又撞上早上尖峰，不建議拖三人行李擠 RER B。三人＋大行李可請調度員安排大車（van）。",
    fallback: "班機延誤就把 Day 1 的凱旋門／小皇宮壓縮，直接傍晚去鐵塔——鐵塔整點閃燈到晚上，晚到也看得到。" },

  { id: "lg-orly14", date: "6/4 上午", leg: "1 區旅館 → Orly 機場（地鐵 14 號線）", mode: "🚇", risk: "low",
    plan: "<b>最晚 09:20 出門</b>（12:10 起飛，行李託運約 11:30 關櫃）。旅館步行 3 分到 Châtelet，<b>14 號線直達 Orly，約 27 分、零轉乘</b>（2024 年 6 月通車）。往機場方向是逆尖峰，不會塞。",
    fallback: "<b>這段刻意不搭計程車</b>：地鐵不受路況影響，時間可預測。\n14 號線若故障，改 RER B 到 Antony 轉 Orlyval，或在 Châtelet 叫車（右岸定額 €44／車）。\n抓 2 小時到機場，比正常多留 30 分緩衝。" },

  { id: "lg-orly", date: "6/4 中午", leg: "巴黎 Orly 12:10 → 拿坡里 NAP 14:25", mode: "✈️", risk: "high",
    plan: "起飛前 2 小時到機場。中午班機比傍晚班機好：萬一取消，當天還有時間改簽。",
    fallback: "⚠️ 全程風險最高的一段：法國空管（ATC）罷工頻繁，且屬 EC261「特殊情況」不理賠。\n① 買可改期票種，別買最低價不可改的。\n② 手機先存好隔天早班替代航班。\n③ 真的取消：改飛羅馬（班次多很多）當晚住羅馬，6/5 改從羅馬南下龐貝當天來回（高鐵 1h10 到拿坡里），行程照走只是順序倒過來。\n④ 出發前一週查法國罷工公告。" },

  { id: "lg-circum", date: "6/5 上午", leg: "拿坡里 → 龐貝（Circumvesuviana）", mode: "🚆", risk: "high",
    plan: "Napoli Garibaldi 搭 EAV 私鐵到 Pompei Scavi，約 35 分。",
    fallback: "⚠️ EAV 是義大利最常罷工的路線之一。\n<b>最有用的備案：改搭 Trenitalia</b>——國鐵是完全不同的公司，Napoli Centrale → Pompei 站約 40 分，下車走到遺址東門 Porta Nocera 約 10 分鐘，一樣能進場。\n再不行就計程車／Uber，約 €50–60、30 分鐘，三人分攤划算。" },

  { id: "lg-rome", date: "6/5 下午", leg: "拿坡里 → 羅馬（高鐵）", mode: "🚄", risk: "med",
    plan: "Frecciarossa／Italo，1 小時 10 分。",
    fallback: "Trenitalia 與 Italo 是不同公司，罷工常只影響一家——另一家照跑。\n義大利鐵路罷工有「保障班次」（treni garantiti）：平日 06:00–09:00 與 18:00–21:00 一定有車，把票改到這兩個時段。\n最後手段：Flixbus 拿坡里→羅馬約 3 小時。" },

  { id: "lg-florence", date: "6/7 下午", leg: "羅馬 → 佛羅倫斯（高鐵）", mode: "🚄", risk: "med",
    plan: "Termini → SMN，1 小時 32 分，建議訂 15:00 或 16:00。",
    fallback: "同上：Italo ↔ Trenitalia 互為備案，或改到保障班次時段。Flixbus 約 3.5 小時。\n真的卡住就當晚住羅馬、隔天一早北上，把比薩那半天讓出來。" },

  { id: "lg-bolzano", date: "6/9 下午", leg: "佛羅倫斯 → 波爾扎諾", mode: "🚄", risk: "med",
    plan: "經 Bologna 轉 EC／RV 直上 Bolzano，約 3.5 小時。",
    fallback: "替代路線：Firenze → Verona → Bolzano（Verona 轉車班次多）。\n這段在義大利國鐵網內，罷工時走保障班次時段。\nFlixbus 有 Firenze→Bolzano 直達班次可備著。" },

  { id: "lg-braies", date: "6/10", leg: "波爾扎諾 → Dobbiaco → 布萊耶斯湖", mode: "🚌", risk: "med",
    plan: "普斯特里亞線火車到 Dobbiaco（約 2h，Fortezza 轉車）→ 442 號巴士到湖畔（約 20 分）。",
    fallback: "南蒂羅爾區域交通（SAD／STA）罷工時，租車一天最實際：波爾扎諾車站有 Europcar／Hertz，開到 Braies 約 2 小時。\n⚠️ 6–9 月 09:30–16:00 管制自駕上湖，但<b>住湖畔旅館的房客可通行</b>，訂房確認信要印出來備查。" },

  { id: "lg-av1", date: "6/11–6/14", leg: "AV1 四天步行段", mode: "🥾", risk: "low",
    plan: "Braies → Sennes → Fanes → Lagazuoi → Falzarego，全程走路，不受罷工影響。",
    fallback: "這四天唯一的風險是天氣與殘雪，不是罷工。\n逃生點：Pederü（6/12 中途，有產業道路可叫車下山）、Lagazuoi 纜車（6/13–14 可直接下 Falzarego）。\n6/13 Forcella del Lago 若積雪過深，可從 Fanes 走 Pederü 下撤搭車到 Cortina，犧牲 Lagazuoi 但安全。" },

  { id: "lg-cortina", date: "6/17 上午", leg: "Cortina → Dobbiaco", mode: "🚌", risk: "med",
    plan: "Cortina Express 或 445 號巴士，約 1 小時。Cortina 沒有火車站，北上 Dobbiaco 接鐵路是唯一出口。",
    fallback: "Cortina Express 與 Dolomitibus 是不同業者，一家停另一家常還在跑。\n計程車 Cortina→Dobbiaco 約 €80–100，三人分攤可接受。" },

  { id: "lg-ortisei", date: "6/19", leg: "Dobbiaco → Bressanone → Ortisei", mode: "🚆", risk: "med",
    plan: "火車到 Bressanone（1.5h）→ 350 號巴士上 Val Gardena（1.5h）。中途順道 Val di Funes。",
    fallback: "轉乘多，罷工影響大。備案是全程巴士（SAD 有 Dobbiaco→Brunico→Bressanone 路線）或直接放棄 Funes、拉計程車接駁。\n這天行程彈性大，晚到 Ortisei 只是少逛小鎮，不影響隔天纜車。" },

  { id: "lg-munich", date: "6/23", leg: "Ortisei → 慕尼黑", mode: "🚄", risk: "high",
    plan: "350 號巴士到 Ponte Gardena（35 分）→ EC 直達慕尼黑（約 4.5 小時）。08:00 前出發。",
    fallback: "⚠️ <b>這是最不能失敗的一段：隔天中午就是回台北的班機，只有一晚緩衝。</b>\n① 德國（GDL／EVG）與奧地利鐵路都可能罷工，出發前 3 天開始每天查。\n② 備案：Flixbus 波爾扎諾 → 慕尼黑直達約 5 小時，和鐵路完全不同系統。\n③ 真的全停擺：Innsbruck 是中繼點，從 Ortisei 拉車到 Innsbruck 再想辦法進慕尼黑。\n④ <b>最保險的作法：如果出發前看到 6/23 有公告罷工，就把 6/22 的 Sassolungo 砍掉，提早一天移動到慕尼黑。</b>" },

  { id: "lg-home", date: "6/24 中午", leg: "慕尼黑 → 台北", mode: "✈️", risk: "low",
    plan: "已訂。München Hbf 搭 S8 到機場約 40 分，最晚 08:45 上車。",
    fallback: "住中央車站旁就是為了這段。S8 罷工時改搭 S1（走機場北側，慢 10 分鐘）或計程車約 €70。早上不要排任何行程。" }
];

/* ---------- 罷工應變總則 ---------- */
var STRIKE_TIPS = [
  { t: "去哪裡查", d: "義大利交通部官方罷工日曆 <b>scioperi.mit.gov.it</b>，可以查未來已公告的罷工日期，出發前一個月就能先看。法國看 <b>vols.dgac.fr</b>（空管罷工預告），德國看 DB 官網公告。" },
  { t: "提前多久公告", d: "義大利法律規定全國性罷工須提前公告，通常提早 10 天以上。也就是說：出發前查一次、旅途中每 2–3 天查一次，幾乎都來得及應變。" },
  { t: "保障班次", d: "義大利鐵路罷工一定保留「treni garantiti」：平日 06:00–09:00 與 18:00–21:00。把長途移動盡量排在這兩個時段，罷工日也走得掉。" },
  { t: "罷工多長", d: "多半是 24 小時或更短（常見 8 小時、21:00 到隔天 21:00），而且週五最多。很少連續兩天。" },
  { t: "分散風險", d: "同一段路刻意訂不同公司（Italo vs Trenitalia、Cortina Express vs Dolomitibus），一家罷工另一家通常照跑。" },
  { t: "退改規則", d: "罷工造成的取消，義大利鐵路可全額退款或免費改期。航空的 ATC 罷工屬「特殊情況」，只退票不賠償——所以機票要買可改期的。" },
  { t: "現金", d: "罷工日計程車需求暴增、有時只收現金。身上永遠留 €100 以上的緩衝。" }
];
