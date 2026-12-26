import{_ as s,a as n}from"./chunks/character_develop.Cg745TVi.js";import{_ as p,c as l,ak as e,o as i}from"./chunks/framework.OFSJkM2j.js";const f=JSON.parse('{"title":"我的角色","description":"胡桃工具箱的“我的角色”功能可讀取原神賬號下角色的詳細數據並提供分析，包括等級、命之座、天賦、聖遺物屬性等。","frontmatter":{"headerDepth":2,"category":["功能","教程"],"tag":["數據統計","角色櫥窗"],"order":8,"comment":false,"description":"胡桃工具箱的“我的角色”功能可讀取原神賬號下角色的詳細數據並提供分析，包括等級、命之座、天賦、聖遺物屬性等。"},"headers":[],"relativePath":"tw/features/character-data.md","filePath":"tw/features/character-data.md","lastUpdated":1768228117000}'),t={name:"tw/features/character-data.md"};function c(r,a,o,d,h,u){return i(),l("div",null,[...a[0]||(a[0]=[e('<h1 id="我的角色" tabindex="-1">我的角色 <a class="header-anchor" href="#我的角色" aria-label="Permalink to &quot;我的角色&quot;">​</a></h1><div class="info custom-block"><p class="custom-block-title">前置要求</p><p>使用此功能需登錄米遊社或 HoYoLAB 賬號，具體登錄方法請參見<a href="./mhy-account-switch#米遊社多賬號切換">米遊社多賬號切換</a>。</p></div><p>“我的角色”功能能夠讀取用戶當前賬號中所有角色的詳細數據，包括等級、命之座、武器、天賦、聖遺物等內容，助力玩家優化角色培養與管理。</p><p><img src="'+s+'" alt="網格視圖示意圖"></p><h2 id="同步角色信息" tabindex="-1">同步角色信息 <a class="header-anchor" href="#同步角色信息" aria-label="Permalink to &quot;同步角色信息&quot;">​</a></h2><p>點擊右上角的“同步角色信息”按鈕即可更新以下數據：</p><ul><li>角色等級與角色命座</li><li>好感度</li><li>武器等級與精煉度</li><li>天賦等級</li><li>衣裝信息</li><li>聖遺物及其詳細屬性</li></ul><h2 id="將當前選定角色加入養成計算" tabindex="-1">將當前選定角色加入養成計算 <a class="header-anchor" href="#將當前選定角色加入養成計算" aria-label="Permalink to &quot;將當前選定角色加入養成計算&quot;">​</a></h2><ol><li>確保已同步角色數據。</li><li>在“我的角色”功能頁面選擇需要加入養成計算的角色。</li><li>點擊右上方的“養成計算-當前角色與武器”按鈕。</li></ol><ul><li>系統會自動預填同步過的角色等級、天賦等級及武器等級，用戶可自由修改目標等級。</li></ul><p><img src="'+n+`" alt="培養示例圖片"></p><p>完成添加後，可在“養成計劃”功能頁面查看已設定的養成目標。</p><p>詳細功能說明請參閱<a href="./develop-plan#養成計劃">養成計劃</a>文檔。</p><h2 id="導出角色詳情至剪貼板" tabindex="-1">導出角色詳情至剪貼板 <a class="header-anchor" href="#導出角色詳情至剪貼板" aria-label="Permalink to &quot;導出角色詳情至剪貼板&quot;">​</a></h2><p>“我的角色”頁面支持將角色數據以文本形式導出：</p><ul><li>選擇目標角色後，點擊右上角的“導出文本到剪貼板”按鈕。</li><li>導出的數據存儲於系統剪貼板，可直接粘貼分享。</li><li>文本樣式示例如下：</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// =====================</span></span>
<span class="line"><span>// 神裡綾華 [Lv.90, ☆5, C6] [Lv.10, Lv.13 (10 +3), Lv.13 (10 +3)]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 霧切之回光 [Lv.90, ☆5, R1]</span></span>
<span class="line"><span>// [基礎攻擊力: 674] [暴擊傷害: 44.1%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// [生命值: 12858]</span></span>
<span class="line"><span>// [攻擊力: 1016]</span></span>
<span class="line"><span>// [防禦力: 784]</span></span>
<span class="line"><span>// [元素精通: 16]</span></span>
<span class="line"><span>// [暴擊率: 40.4%]</span></span>
<span class="line"><span>// [暴擊傷害: 262.3%]</span></span>
<span class="line"><span>// [治療加成: 0.0%]</span></span>
<span class="line"><span>// [受治療加成: 0.0%]</span></span>
<span class="line"><span>// [元素充能效率: 105.2%]</span></span>
<span class="line"><span>// [冰元素傷害加成: 61.6%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 🌷 生命值: 4780 [☆5 +20 冰風迷途的勇士]</span></span>
<span class="line"><span>// [暴擊率: 7.0%][暴擊傷害: 13.2%][攻擊力: 14.6%][元素充能效率: 5.2%]</span></span>
<span class="line"><span>// 🪶 攻擊力: 311 [☆5 +20 冰風迷途的勇士]</span></span>
<span class="line"><span>// [暴擊傷害: 25.6%][暴擊率: 6.6%][生命值: 269][生命值: 5.3%]</span></span>
<span class="line"><span>// ⏳ 攻擊力: 46.6% [☆5 +20 冰風迷途的勇士]</span></span>
<span class="line"><span>// [防禦力: 21][暴擊傷害: 15.5%][生命值: 11.1%][暴擊率: 14.4%]</span></span>
<span class="line"><span>// 🍷 冰元素傷害加成: 46.6% [☆5 +20 飾金之夢]</span></span>
<span class="line"><span>// [元素精通: 16][攻擊力: 49][攻擊力: 15.2%][暴擊傷害: 13.2%]</span></span>
<span class="line"><span>// 👑 暴擊傷害: 62.2% [☆5 +20 冰風迷途的勇士]</span></span>
<span class="line"><span>// [攻擊力: 15.2%][攻擊力: 33][暴擊率: 7.4%][生命值: 299]</span></span>
<span class="line"><span>// =====================</span></span></code></pre></div>`,17)])])}const b=p(t,[["render",c]]);export{f as __pageData,b as default};
