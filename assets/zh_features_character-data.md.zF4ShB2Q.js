import{_ as s,a as n}from"./chunks/character_develop.Cg745TVi.js";import{_ as p,c as l,ak as e,o as i}from"./chunks/framework.OFSJkM2j.js";const f=JSON.parse('{"title":"我的角色","description":"胡桃工具箱的“我的角色”功能可读取原神账号下角色的详细数据并提供分析，包括等级、命之座、天赋、圣遗物属性等。","frontmatter":{"headerDepth":2,"category":["功能","教程"],"tag":["数据统计","角色橱窗"],"order":8,"comment":false,"description":"胡桃工具箱的“我的角色”功能可读取原神账号下角色的详细数据并提供分析，包括等级、命之座、天赋、圣遗物属性等。"},"headers":[],"relativePath":"zh/features/character-data.md","filePath":"zh/features/character-data.md","lastUpdated":1768058161000}'),t={name:"zh/features/character-data.md"};function c(r,a,o,d,h,u){return i(),l("div",null,[...a[0]||(a[0]=[e('<h1 id="我的角色" tabindex="-1">我的角色 <a class="header-anchor" href="#我的角色" aria-label="Permalink to &quot;我的角色&quot;">​</a></h1><div class="info custom-block"><p class="custom-block-title">前置要求</p><p>使用此功能需登录米游社或 HoYoLAB 账号，具体登录方法请参见<a href="./mhy-account-switch#米游社多账号切换">米游社多账号切换</a>。</p></div><p>“我的角色”功能能够读取用户当前账号中所有角色的详细数据，包括等级、命之座、武器、天赋、圣遗物等内容，助力玩家优化角色培养与管理。</p><p><img src="'+s+'" alt="网格视图示意图"></p><h2 id="同步角色信息" tabindex="-1">同步角色信息 <a class="header-anchor" href="#同步角色信息" aria-label="Permalink to &quot;同步角色信息&quot;">​</a></h2><p>点击右上角的“同步角色信息”按钮即可更新以下数据：</p><ul><li>角色等级与角色命座</li><li>好感度</li><li>武器等级与精炼度</li><li>天赋等级</li><li>衣装信息</li><li>圣遗物及其详细属性</li></ul><h2 id="将当前选定角色加入养成计算" tabindex="-1">将当前选定角色加入养成计算 <a class="header-anchor" href="#将当前选定角色加入养成计算" aria-label="Permalink to &quot;将当前选定角色加入养成计算&quot;">​</a></h2><ol><li>确保已同步角色数据。</li><li>在“我的角色”功能页面选择需要加入养成计算的角色。</li><li>点击右上方的“养成计算-当前角色与武器”按钮。</li></ol><ul><li>系统会自动预填同步过的角色等级、天赋等级及武器等级，用户可自由修改目标等级。</li></ul><p><img src="'+n+`" alt="培养示例图片"></p><p>完成添加后，可在“养成计划”功能页面查看已设定的养成目标。</p><p>详细功能说明请参阅<a href="./develop-plan#养成计划">养成计划</a>文档。</p><h2 id="导出角色详情至剪贴板" tabindex="-1">导出角色详情至剪贴板 <a class="header-anchor" href="#导出角色详情至剪贴板" aria-label="Permalink to &quot;导出角色详情至剪贴板&quot;">​</a></h2><p>“我的角色”页面支持将角色数据以文本形式导出：</p><ul><li>选择目标角色后，点击右上角的“导出文本到剪贴板”按钮。</li><li>导出的数据存储于系统剪贴板，可直接粘贴分享。</li><li>文本样式示例如下：</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// =====================</span></span>
<span class="line"><span>// 神里绫华 [Lv.90, ☆5, C6] [Lv.10, Lv.13 (10 +3), Lv.13 (10 +3)]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 雾切之回光 [Lv.90, ☆5, R1]</span></span>
<span class="line"><span>// [基础攻击力: 674] [暴击伤害: 44.1%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// [生命值: 12858]</span></span>
<span class="line"><span>// [攻击力: 1016]</span></span>
<span class="line"><span>// [防御力: 784]</span></span>
<span class="line"><span>// [元素精通: 16]</span></span>
<span class="line"><span>// [暴击率: 40.4%]</span></span>
<span class="line"><span>// [暴击伤害: 262.3%]</span></span>
<span class="line"><span>// [治疗加成: 0.0%]</span></span>
<span class="line"><span>// [受治疗加成: 0.0%]</span></span>
<span class="line"><span>// [元素充能效率: 105.2%]</span></span>
<span class="line"><span>// [冰元素伤害加成: 61.6%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 🌷 生命值: 4780 [☆5 +20 冰风迷途的勇士]</span></span>
<span class="line"><span>// [暴击率: 7.0%][暴击伤害: 13.2%][攻击力: 14.6%][元素充能效率: 5.2%]</span></span>
<span class="line"><span>// 🪶 攻击力: 311 [☆5 +20 冰风迷途的勇士]</span></span>
<span class="line"><span>// [暴击伤害: 25.6%][暴击率: 6.6%][生命值: 269][生命值: 5.3%]</span></span>
<span class="line"><span>// ⏳ 攻击力: 46.6% [☆5 +20 冰风迷途的勇士]</span></span>
<span class="line"><span>// [防御力: 21][暴击伤害: 15.5%][生命值: 11.1%][暴击率: 14.4%]</span></span>
<span class="line"><span>// 🍷 冰元素伤害加成: 46.6% [☆5 +20 饰金之梦]</span></span>
<span class="line"><span>// [元素精通: 16][攻击力: 49][攻击力: 15.2%][暴击伤害: 13.2%]</span></span>
<span class="line"><span>// 👑 暴击伤害: 62.2% [☆5 +20 冰风迷途的勇士]</span></span>
<span class="line"><span>// [攻击力: 15.2%][攻击力: 33][暴击率: 7.4%][生命值: 299]</span></span>
<span class="line"><span>// =====================</span></span></code></pre></div>`,17)])])}const b=p(t,[["render",c]]);export{f as __pageData,b as default};
