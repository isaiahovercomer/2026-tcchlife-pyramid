/* Interface translations; application data and identifiers remain unchanged. */
(() => {
  const phrases = {
    '2026年台中市召會聚會人數年度統計':'2026 Church in Taichung Attendance Statistics',
    '主日出席 ≥2 個相異週（同週多場算 1 週） · 身分全部（含福音朋友）':'Lord’s Day attendance in at least two distinct weeks (multiple meetings in one week count as one) · All categories, including gospel friends',
    '資料來源：召會生活人數統計（chlife-stat.org）報表 → 年齡結構匯出 · 製表 2026-10-26':'Source: Church Life Attendance Statistics (chlife-stat.org), age structure export · Compiled October 26, 2026',
    '特別年齡段以完整五歲區間加總，範圍彼此重疊；與下方帶進模擬的年齡定義不同。':'Special age groups sum complete five-year bands and overlap; their definitions differ from the simulation below.',
    '請輸入你的出生年':'Enter your birth year',
    '輸入西元出生年後，網頁會在金字塔上方顯示你在所選年份的年齡，並隨年份切換而改變。出生年只存在你的瀏覽器，不會傳送出去。':'Enter your birth year to show your age above the pyramid for the selected year. Your birth year stays in your browser and is not sent anywhere.',
    '請輸入 1900–2026 之間的西元年份。':'Enter a year between 1900 and 2026.',
    '預估方法與假設（2027、2030、2035、2040 為趨勢延續情境）':'Forecast methods and assumptions (2027, 2030, 2035 and 2040 continue recent trends)',
    '實際數據口徑與附註':'Actual data definitions and notes',
    '以匯出的 2026 男女年齡段（累計至今）為出發點；缺出生年欄位與年齡段的關係尚待確認。2026 年底結算後基數可能上修，預估值亦可能跟著上修。':'The forecast starts with the exported 2026 male and female age bands (year to date). The relationship between the missing-birth-year field and the age bands remains to be confirmed. The year-end base and forecasts may be revised upward.',
    '每年各段約 1/5 人口移入下一個年齡段（段內均勻假設），年齡自然增加；90+ 段累積，不再移出。':'Each year approximately one fifth of each band moves into the next, assuming an even distribution; the 90+ band accumulates.',
    '由 2023→2025 全年實際變化推估各段年變動因子，內含死亡、遷出、流失與留人等實際因素；小年齡段以整體趨勢加權收斂，並限制在 0.85–1.15 之間；因子隨時間每年向 1 收斂 5%，避免短期波動被無限外推。2026 為未完成年度，不計入趨勢。':'Annual factors are estimated from actual 2023–2025 changes and include deaths, migration, attrition and retention. Small bands are weighted toward the overall trend and factors are limited to 0.85–1.15. Each factor moves 5% toward 1 annually to avoid extrapolating short-term fluctuations indefinitely. The incomplete 2026 year is excluded.',
    '以台中市 2025 年粗出生率約 4.4‰（出生 12,706 人／年底人口 2,868,465 人，內政部戶政司）乘以當年總人數，並假設出生率每年下降 1.5%，反映少子化趨勢。':'The annual total is multiplied by Taichung’s 2025 crude birth rate of approximately 4.4‰ (12,706 births / year-end population 2,868,465; Ministry of the Interior). The rate is assumed to fall 1.5% per year.',
    '台中市 2025 年社會增加率 +5.53‰（內政部）為正，但召會實際遷入遷出與流失已包含在各段變化率中，不另加計，避免重複計算；城市數據僅作對照。':'Taichung’s 2025 net migration rate was +5.53‰ (Ministry of the Interior). Church migration and attrition are already included in the age-band factors and are not added again. City figures are for comparison only.',
    '平均年齡以段中點加權估算，中位數以段內均勻內插估算，青年占比為 35 歲以下（前 7 段＋35-39 段的 1/5）。':'Mean age is estimated using band midpoints; the median is interpolated assuming an even distribution. The youth share is ages 35 and under (the first seven bands plus one fifth of ages 35–39).',
    '本推估為「近期趨勢延續」情境，不是預言；傳福音、留人率、計數方式改變都會使實際結果偏離。對比增強顯示時，長條經指數強調（γ=1.5），實際人數以數字為準。':'This is a continuation of recent trends, not a prediction. Gospel preaching, retention and counting changes can affect actual results. Enhanced contrast uses an exponent (γ=1.5); refer to the numbers for actual counts.',
    '每個人以該年主日出席 ≥2 個相異週計入。圖表直接使用匯出的男女年齡段，缺出生年欄位與年齡段是否重疊尚待來源確認；各範圍的核對結果列於圖表下方。未填性別者計入原始總數，不列入兩側長條；照顧區及方位總數則由男女年齡段加總。':'People are counted after attending on the Lord’s Day in at least two distinct weeks. The chart uses exported male and female age bands; possible overlap with the missing-birth-year field remains unconfirmed. Reconciliation appears below the chart. Unspecified genders are included in the source total but not the bars. Care-district and regional totals sum the age bands.',
    '41 區加總的性別拆分與總數檔差 1 人（區加總男 2,429、女 3,512；總數檔男 2,428、女 3,513），總數一致，屬系統原始數據本身的差異，本頁各範圍皆照原始檔案呈現。':'The sum of 41 districts differs by one person in the gender split from the total file (districts: 2,429 male and 3,512 female; total file: 2,428 male and 3,513 female). The overall total agrees. These differences are in the source data and are presented as provided.',
    '2026 年為累計至今（製表 2026-10-26），年底結算會再增加，不宜直接與全年比較。':'2026 is year to date (compiled October 26, 2026); the year-end figure will increase and should not be compared directly with full years.',
    '照顧區合計為所屬大區數字加總；平均年齡、中位數為依年齡段估算，青年占比由年齡段推算（35 歲以下）。平均年齡、中位數、青年占比的系統值僅總數與大區有提供。':'Care-district totals sum their districts. Mean age, median and youth share (35 and under) are estimated from age bands. Source-system values for these measures are available only for the overall total and individual districts.',
    '綠燈（結構穩健）為青年占比 ≥45% 且 65 歲以上 ≤15% 且總數年減不超過 1%；紅燈（值得警示）為 65 歲以上 ≥30%，或 65 歲以上 ≥25% 且 0–14 歲 ≤10%；其餘為黃燈（需要留意）。燈號僅供參考，不代表對任何單位的評價。選取特別年齡段時，總結卡片改為該年齡層的動能分析，顏色按趨勢著色。':'Green means youth ≥45%, ages 65+ ≤15%, and annual decline no more than 1%. Red means ages 65+ ≥30%, or ages 65+ ≥25% and ages 0–14 ≤10%. Other cases are yellow. Indicators are for reference, not an assessment of any group. Selecting an age group shows its momentum, colored by trend.',
    '輪廓線描出目前顯示的長條外緣（依目前比例模式），大致形狀由底部（0–9 歲平均）、最寬段、頂端（85 歲以上平均）三者比較而得：底部最寬且頂端收尖為正三角，頂端最寬且底部收尖為倒三角，上下接近等寬為長方形，底部寬、頂端較窄為梯形，頂端寬、底部較窄為倒梯形，底部與頂端都窄、中段外凸為壺形；僅供直觀參考。':'The outline traces the displayed bars at the current scale. The approximate shape compares the base (average ages 0–9), widest band and top (average ages 85+): triangle, inverted triangle, rectangle, trapezoid, inverted trapezoid or urn. It is a visual reference only.',
    '先選要看的範圍：全召會總數、方位合計、十個照顧區合計，或任一個大區。':'Choose the whole church, a region, a care district or an individual district.',
    '2023–2026 年是實際統計，2027、2030、2035、2040 年是趨勢延續的預估情境。選的年份與範圍顯示在下方的「目前顯示」。':'2023–2026 are actual statistics; 2027, 2030, 2035 and 2040 are forecasts continuing recent trends. The selection appears below.',
    '輸入出生年後，這裏顯示你在所選年份是幾歲，顏色代表人生階段；點「更改出生年」可以改。':'Enter your birth year to see your age in the selected year. The color indicates your life stage; select Change birth year to edit it.',
    '金字塔是倒置的：0–4 歲在最下面，90 歲以上在最上面。點任一長條，下方會顯示那個年齡段的人數。':'The pyramid has ages 0–4 at the bottom and 90+ at the top. Select a bar to see its counts below.',
    '「真實比例」照實際人數畫；「對比增強」讓小數字也看得見。開「輪廓」描出金字塔外緣與大致形狀。':'True scale shows actual proportions; enhanced contrast makes smaller counts visible. Outline traces the pyramid and shows its approximate shape.',
    '點兒童、青少年、大專或青職，其他段會變淡，並用金框標出那個年齡層的範圍；再點一次取消。':'Choose children, teenagers, college or young working saints to highlight that range. Select it again to clear.',
    '選一個或多個年齡層，模擬自 2026 年起每年帶進人數，和「不行動、只老化」的對照比較。換年份或範圍不會清除，按「清除」才回復。':'Choose age groups to simulate bringing people in each year from 2026 and compare with aging alone. Changing the year or scope preserves the selection; select Clear to reset.',
    '「一鍵截圖」把目前畫面存成圖片；「一鍵投影」開成橫式 4:3 全螢幕，適合接投影幕播放。':'Save image captures the current view; Project opens a landscape 4:3 fullscreen view.',
    '燈號與形狀在這裏：綠燈結構穩健、黃燈需要留意、紅燈值得警示。選年齡段或做模擬時，總結會跟著換。':'The indicator and shape appear here: green is stable, yellow needs attention, and red is a warning. The summary changes with age groups and simulations.',
    '想再看一次教學，隨時點這裏「使用教學」。祝你使用愉快！':'Select Guide here whenever you want to see this tutorial again.',
    '收縮型，底部窄、老化快。':'Contracting: narrow base and rapid aging. ', '擴張型，底部寬、結構年輕。':'Expanding: wide base and younger population. ', '靜止型，各段分布均勻。':'Stationary: age groups are evenly distributed. ',
    '扶養與接續壓力沉重，宜正視新血來源。':'Support and succession pressures are substantial; consider how to bring in new people. ', '宜持續培育青年世代，鞏固年輕結構。':'Continue nurturing the younger generation. ', '若無新血，總數可能持續下滑，宜留意留人與福音工作。':'Without new people, attendance may continue to decline; give attention to retention and gospel work. ',
    '以此年為基期，後續再看變化。':'Use this year as a baseline for future changes. ', '人數與佔比同步上升，動能良好。':'Both count and share are rising; momentum is good. ', '人數與佔比同步下滑，動能轉弱。':'Both count and share are declining; momentum is weakening. ', '人數成長但佔比未升，動能跟著整體走。':'The count rose but its share did not, following the overall trend. ', '人數減少但佔比未降，相對抗跌。':'The count fell but its share did not. ', '人數大致持平，結構穩定。':'The count is largely unchanged and the structure is stable. ',
    '兒童是未來青少年與大專的來源，宜留意兒童工作的留人與銜接。':'Children are the future teenagers and college students; attend to their retention and transition. ', '青少年銜接大專與青職，宜留意升學與畢業後的留人。':'Attend to teenagers’ transition to college and working life and their retention after graduation. ', '大專階段流動快，畢業後能否銜接青職是關鍵。':'College students move frequently; their transition to working life after graduation is key. ', '青職是召會生活的中堅，宜留意工作與家庭階段的照顧，避免流失。':'Young working saints are central to church life; care for them through work and family transitions. ', '流失速度快，宜優先關心流失原因與留人。':'Attrition is rapid; prioritize its causes and retention. ', '宜鞏固現有培育與留人。':'Strengthen existing nurturing and retention. ',
    '對整體結構影響輕微。':'The effect on the overall structure is small. ', '結構朝年輕方向改善：':'The structure is becoming younger: ', '結構朝老化方向移動：':'The structure is aging: ', '持續每年帶進，可逐步改善金字塔結構。':'Continuing to bring people in each year can gradually improve the structure. ', '這樣的組合會使結構更老化，宜加重青年世代的帶進。':'This combination increases aging; consider bringing in more young people. ', '宜搭配其他年齡層的帶進，效果會更明顯。':'Bringing in other age groups as well could have a greater effect. ', '模擬只計年齡推移與帶進的人，不含死亡、流失與自然出生；重點是比較有帶進與無帶進的差異。':'The simulation includes aging and people brought in, but excludes deaths, attrition and births. It compares the outcomes with and without bringing people in.',
    '預估模組載入失敗，請重新整理頁面。':'Forecast module failed to load. Please refresh the page.', '數據載入失敗，請確認 pyramid-data.json 與本頁放在同一目錄。':'Data failed to load. Please check that pyramid-data.json is in the same directory as this page.', '數據載入失敗':'Data failed to load',
    '這是趨勢延續推估（方法見下方說明），不是預言；基期為 2026 年累計至今，年底結算後可能上修。':'This forecast continues recent trends (see methods below); it is not a prediction. The 2026 year-to-date base may increase at year end.', '提醒：2026 年為累計至今（製表 2026-10-26），年底結算會再增加，不宜直接與全年比較。':'Note: 2026 is year to date (compiled October 26, 2026) and should not be compared directly with full years.', '提醒：2024 年 41 區加總的性別拆分與總數檔差 1 人，總數一致，屬系統原始數據本身的差異。':'Note: the 2024 gender split differs by one person between the 41-district sum and the total file; the overall total agrees. This difference is in the source data.', '此為尋求突破模擬（自 2026 年起每年帶進），非趨勢推估；「不行動」為同樣只老化、不帶進人的對照。':'This is a breakthrough simulation (annual additions from 2026), not a trend forecast. The comparison ages the population without adding people.',
    '高齡占比':'older share', '一鍵截圖／投影':'Save image / Project', '2023 年為四年基期起點。':'2023 is the first year of the four-year baseline. ', '選擇範圍':'Choose scope', '台中市召會總數':'Church in Taichung total', '方位合計':'Region totals', '照顧區合計':'Care district totals', '照顧區—各大區':' care district — districts', '各照顧區':' region', '照顧區':' care district', '大區':' district',
    '南一':'South 1', '南二':'South 2', '南三':'South 3', '北一':'North 1', '北二':'North 2', '西一':'West 1', '西二':'West 2', '中一':'Central 1', '中二':'Central 2', '中三':'Central 3', '南':'South ', '北':'North ', '西':'West ', '中':'Central ',
    '← 弟兄人數':'← Brothers', '姊妹人數 →':'Sisters →', '弟兄（左）':'Brothers (left)', '姊妹（右）':'Sisters (right)', '點長條看年齡段明細':'Select a bar for age-group details', '真實比例':'True scale', '對比增強（非線性）':'Enhanced contrast (nonlinear)', '對比增強':'Enhanced contrast', '輪廓':'Outline', '使用教學':'Guide', '特別年齡段':'Special age groups', '兒童':'Children', '青少年':'Teenagers', '大專':'College students', '青職':'Young working saints', '青年人':'Young people', '其他年齡':'Other ages', '一鍵投影':'Project', '一鍵截圖':'Save image', '尋求突破':'Seeking a breakthrough', '清除':'Clear', '載入數據中…':'Loading data…', '總人數':'Total', '弟兄':'Brothers', '姊妹':'Sisters', '平均年齡':'Mean age', '中位數':'Median age', '青年占比':'Youth share', '先不輸入':'Skip for now', '確認':'Confirm', '西元出生年':'Birth year', '例如：1985':'For example: 1985', '跳過':'Skip', '上一步':'Previous', '下一步':'Next', '完成':'Done', '退出投影':'Exit projection',
    '選範圍':'Choose a scope', '選年份':'Choose a year', '你的年齡':'Your age', '點長條看明細':'Select a bar for details', '輪廓與比例':'Outline and scale', '總結卡片':'Summary', '隨時重看':'Review anytime',
    '實際數據口徑與附註':'Actual data definitions and notes', '基期':'Base year', '年齡推移':'Aging', '各段淨變動':'Net change by band', '出生':'Births', '遷移':'Migration', '衍生指標':'Derived measures', '提醒':'Note', '口徑':'Definition', '燈號說明':'Indicator', '輪廓說明':'Outline', '附註':'note',
    '值得警示':'Warning', '結構穩健':'Stable structure', '需要留意':'Needs attention', '動能良好':'Good momentum', '結構改善':'Improving structure', '結構老化':'Aging structure', '變化輕微':'Little change', '正三角':'Triangle', '倒三角':'Inverted triangle', '長方形':'Rectangle', '倒梯形':'Inverted trapezoid', '梯形':'Trapezoid', '壺形':'Urn', '大致輪廓':'Approximate shape',
    '銀髮族':'Senior', '年輕':'Young', '壯年':'Adult', '中年':'Middle age', '老年':'Older adult', '更改出生年':'Change birth year', '輸入出生年，看看你在所選年份是幾歲':'Enter your birth year to see your age in the selected year', '你尚未出生':'you were not yet born', '你 ':'you are ',
    '預估值，方法見網頁說明':'forecast; see methods on the page', '預估':'Forecast', '推估':'Forecast ', '累計至今':'year to date', '實際':'Actual', '目前顯示':'Showing', '範圍':'Scope', '尋求突破模擬':'Breakthrough simulation', '全部年齡段':'All ages', '合計':'total', '按涵蓋的 5 年段加總':'sum of included five-year bands', '按 5 年段加總':'sum of five-year bands', '佔該範圍總數':'of the selected total', '佔全部':'of total', '青年':'youth', '幼年':'children', '高齡':'ages 65+', '形狀':'shape', '不行動':'no action', '模擬至':'Simulated through', '自 2026 年起':'since 2026', '每年帶進':'Bring in annually: ', '各':' each ', '個百分點':' percentage points', '提升':'increase ', '下降':'decrease ', '多 ':'more ', '少 ':'fewer ', '增加約':'increase of about ', '減少約':'decrease of about ', '增加':'increase ', '減少':'decrease ', '變化':'change ', '近兩年（2023→2025）每年':'Annual change in 2023–2025: ', '近兩年每年':'annual change over the last two years: ', '變化尚無可比基期':'no comparable baseline', '較前一年':'Compared with the previous year: ', '較 2026 年':'compared with 2026: ', '高齡將升至':'ages 65+ will reach ', '為四年基期起點':'the first year of the four-year baseline',
    '平均年齡、中位數為依年齡段估算。':'Mean and median age are estimated from age bands. ', '青年占比由年齡段推算（35 歲以下）。':'Youth share (35 and under) is estimated from age bands. ', '長條已做對比強調（γ=1.5），實際人數以數字為準。':'Bars use enhanced contrast (γ=1.5); refer to the numbers for actual counts. ', '口徑核對':'Count reconciliation', '男女年齡段':'male and female age bands', '缺出生年':'missing birth year', '未填性別':'gender unspecified', '欄位是否重疊待確認':'possible field overlap remains unconfirmed', '數值相符，欄位是否重疊仍待確認':'counts agree; possible field overlap remains unconfirmed', '總數趨勢（實際）':'Total trend (actual)', '總數':'total', '差 ':'difference ', '歲以上':' and older', '歲':' years', '年約':' approximately ', '年為':' is ', '年，你':' , you', '年':'', '人':' people', '個':'', '、':', ', '，':', ', '；':'; ', '：':': ', '。':'. ', '（':' (', '）':')', '＋':' + ', '＝':' = ', '｜':' | '
  };
  const ordered = Object.keys(phrases).sort((a,b) => b.length-a.length);
  const pattern = new RegExp(ordered.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  const source = new WeakMap();
  let lang;
  try { lang = PyramidLanguage.selectLanguage(localStorage.getItem('lang'), navigator.languages, navigator.language); } catch (_) { lang = PyramidLanguage.selectLanguage(null, navigator.languages, navigator.language); }
  function translate(s) {
    if (lang !== 'en' || !/[\u3400-\u9fff]/.test(s)) return s;
    if (s.startsWith('模擬說明：')) {
      const count = (s.match(/目前每組每年 ([\d,]+) 人/) || [,''])[1];
      return 'Simulation: starting in 2026, the selected year is the target (2027, 2030, 2035 and 2040 are 1, 4, 9 and 14 years later). Actual years show actual data. Each year one fifth of each band ages into the next before additions; 90+ accumulates. Additions are half male and half female and distributed evenly within each age range. College means ages 19–22, young working saints 23–35, young people 0–35 and other ages 36+. Annual additions per group: 2 per district, 10 per care district, 10 per care district in a regional total, or 100 for the whole church (currently ' + count + ' per group). Deaths, attrition and births are excluded; the comparison shows the difference made by bringing people in.';
    }
    s = s.replace(/(\d{4})預估/g, '$1 forecast');
    s = s.replace(/(\d{4})年，你尚未出生/g, 'In $1, you were not yet born');
    s = s.replace(/(\d{4})年，你 /g, 'In $1, you are ');
    s = s.replace(/([一二三四五六七八九十]+)大區/g, (_, n) => {
      const digits = '一二三四五六七八九';
      const parts = n.split('十');
      const number = parts.length === 1 ? digits.indexOf(n) + 1 : (parts[0] ? digits.indexOf(parts[0]) + 1 : 1) * 10 + (parts[1] ? digits.indexOf(parts[1]) + 1 : 0);
      return 'District ' + number;
    });
    s = s.replace(/(兒童|青少年|大專|青職)（([^）]+)歲）(\d{4})年(推估 |累計至今 )?([\d,]+)/g, (_, group, range, year, status, count) => phrases[group] + ' (ages ' + range + '), ' + year + (status ? ' (' + (status.trim() === '推估' ? 'forecast' : 'year to date') + ')' : '') + ': ' + count);
    s = s.replace(/每年帶進([\d,]+)個(兒童|青少年|大專|青職|青年人|其他年齡)/g, (_, n, group) => 'Bring in ' + n + ' ' + phrases[group] + ' annually');
    return s.replace(pattern, key => phrases[key]);
  }
  function applyNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement || node.parentElement.id === 'langSwitch' || node.parentElement.closest('.site-version') || /^(SCRIPT|STYLE)$/.test(node.parentElement.tagName)) return;
      const current = node.nodeValue, saved = source.get(node);
      const original = saved && current === saved.output ? saved.original : current;
      const output = translate(original);
      source.set(node, { original, output });
      if (current !== output) node.nodeValue = output;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.id === 'langSwitch' || node.classList.contains('site-version')) return;
      for (const attr of ['aria-label','placeholder','title','label']) {
        if (!node.hasAttribute(attr)) continue;
        let map = source.get(node) || {}, saved = map[attr], current = node.getAttribute(attr);
        const original = saved && current === saved.output ? saved.original : current;
        const output = translate(original);
        map[attr] = { original, output }; source.set(node,map);
        if (output !== current) node.setAttribute(attr,output);
      }
      node.childNodes.forEach(applyNode);
    }
  }
  const fillText = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function(text, ...args) { return fillText.call(this, translate(String(text)), ...args); };
  function refresh() { document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'; applyNode(document.documentElement); }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('langSwitch');
    button.addEventListener('click', () => { lang = lang === 'zh' ? 'en' : 'zh'; try { localStorage.setItem('lang',lang); } catch (_) {} refresh(); });
    refresh();
    new MutationObserver(records => { for (const r of records) { if (r.type === 'characterData') applyNode(r.target); else if (r.type === 'attributes') applyNode(r.target); else r.addedNodes.forEach(applyNode); } }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title','label']});
  });
})();
