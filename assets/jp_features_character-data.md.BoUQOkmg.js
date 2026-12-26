import{_ as s,a as n}from"./chunks/character_develop.Cg745TVi.js";import{_ as p,c as l,ak as e,o as i}from"./chunks/framework.OFSJkM2j.js";const f=JSON.parse('{"title":"私のキャラクター","description":"Snap Hutaoの「私のキャラクター」機能は、原神アカウントのキャラクター詳細データを読み取り、レベル、命ノ星座、天賦、聖遺物などの属性を含む分析を提供します。","frontmatter":{"headerDepth":2,"category":["機能","チュートリアル"],"tag":["データ統計","キャラクターショーケース"],"order":8,"comment":false,"description":"Snap Hutaoの「私のキャラクター」機能は、原神アカウントのキャラクター詳細データを読み取り、レベル、命ノ星座、天賦、聖遺物などの属性を含む分析を提供します。"},"headers":[],"relativePath":"jp/features/character-data.md","filePath":"jp/features/character-data.md","lastUpdated":1768058161000}'),t={name:"jp/features/character-data.md"};function c(o,a,r,d,h,m){return i(),l("div",null,[...a[0]||(a[0]=[e('<h1 id="私のキャラクター" tabindex="-1">私のキャラクター <a class="header-anchor" href="#私のキャラクター" aria-label="Permalink to &quot;私のキャラクター&quot;">​</a></h1><div class="important custom-block"><p class="custom-block-title" data-i18n="important"></p><p>このドキュメントはGoogle Geminiモデルによって翻訳されたものであり、PRによる修正を歓迎します。</p></div><div class="info custom-block"><p class="custom-block-title">前提条件</p><p>この機能を使用するには、miHoYo BBSまたはHoYoLABアカウントにログインする必要があります。具体的なログイン方法については、<a href="./mhy-account-switch#miHoYo-BBS多アカウント切り替え">miHoYo BBS多アカウント切り替え</a>を参照してください。</p></div><p>「私のキャラクター」機能は、ユーザーの現在のアカウントにあるすべてのキャラクターの詳細データを読み取ることができ、レベル、命ノ星座、武器、天賦、聖遺物などの内容が含まれており、プレイヤーがキャラクターの育成と管理を最適化するのに役立ちます。</p><p><img src="'+s+'" alt="グリッドビューの概略図"></p><h2 id="キャラクター情報の同期" tabindex="-1">キャラクター情報の同期 <a class="header-anchor" href="#キャラクター情報の同期" aria-label="Permalink to &quot;キャラクター情報の同期&quot;">​</a></h2><p>右上にある「キャラクター情報を同期」ボタンをクリックすると、以下のデータが更新されます。</p><ul><li>キャラクターレベルとキャラクター命ノ星座</li><li>好感度</li><li>武器レベルと精錬ランク</li><li>天賦レベル</li><li>衣装情報</li><li>聖遺物とその詳細属性</li></ul><h2 id="現在選択中のキャラクターを育成計算に追加する" tabindex="-1">現在選択中のキャラクターを育成計算に追加する <a class="header-anchor" href="#現在選択中のキャラクターを育成計算に追加する" aria-label="Permalink to &quot;現在選択中のキャラクターを育成計算に追加する&quot;">​</a></h2><ol><li>キャラクターデータが同期されていることを確認してください。</li><li>「私のキャラクター」機能ページで、育成計算に追加するキャラクターを選択します。</li><li>右上にある「育成計算 - 現在のキャラクターと武器」ボタンをクリックします。</li></ol><ul><li>システムは、同期されたキャラクターレベル、天賦レベル、武器レベルを自動的に事前入力します。ユーザーは目標レベルを自由に修正できます。</li></ul><p><img src="'+n+`" alt="育成例の画像"></p><p>追加が完了すると、「育成計画」機能ページで設定された育成目標を確認できます。</p><p>詳細な機能説明については、<a href="./develop-plan#育成計画">育成計画</a>ドキュメントを参照してください。</p><h2 id="キャラクター詳細をクリップボードにエクスポートする" tabindex="-1">キャラクター詳細をクリップボードにエクスポートする <a class="header-anchor" href="#キャラクター詳細をクリップボードにエクスポートする" aria-label="Permalink to &quot;キャラクター詳細をクリップボードにエクスポートする&quot;">​</a></h2><p>「私のキャラクター」ページでは、キャラクターデータをテキスト形式でエクスポートできます。</p><ul><li>対象のキャラクターを選択後、右上にある「テキストをクリップボードにエクスポート」ボタンをクリックします。</li><li>エクスポートされたデータはシステムクリップボードに保存され、直接貼り付けて共有できます。</li><li>テキストスタイルの例は以下のとおりです。</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// =====================</span></span>
<span class="line"><span>// 神里綾華 [Lv.90, ☆5, C6] [Lv.10, Lv.13 (10 +3), Lv.13 (10 +3)]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 霧切の廻光 [Lv.90, ☆5, R1]</span></span>
<span class="line"><span>// [基礎攻撃力: 674] [会心ダメージ: 44.1%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// [HP: 12858]</span></span>
<span class="line"><span>// [攻撃力: 1016]</span></span>
<span class="line"><span>// [防御力: 784]</span></span>
<span class="line"><span>// [元素熟知: 16]</span></span>
<span class="line"><span>// [会心率: 40.4%]</span></span>
<span class="line"><span>// [会心ダメージ: 262.3%]</span></span>
<span class="line"><span>// [与える治療効果: 0.0%]</span></span>
<span class="line"><span>// [受ける治療効果: 0.0%]</span></span>
<span class="line"><span>// [元素チャージ効率: 105.2%]</span></span>
<span class="line"><span>// [氷元素ダメージバフ: 61.6%]</span></span>
<span class="line"><span>// ---------------------</span></span>
<span class="line"><span>// 🌷 HP: 4780 [☆5 +20 氷風をまとう勇士]</span></span>
<span class="line"><span>// [会心率: 7.0%][会心ダメージ: 13.2%][攻撃力: 14.6%][元素チャージ効率: 5.2%]</span></span>
<span class="line"><span>// 🪶 攻撃力: 311 [☆5 +20 氷風をまとう勇士]</span></span>
<span class="line"><span>// [会心ダメージ: 25.6%][会心率: 6.6%][HP: 269][HP: 5.3%]</span></span>
<span class="line"><span>// ⏳ 攻撃力: 46.6% [☆5 +20 氷風をまとう勇士]</span></span>
<span class="line"><span>// [防御力: 21][会心ダメージ: 15.5%][HP: 11.1%][会心率: 14.4%]</span></span>
<span class="line"><span>// 🍷 氷元素ダメージバフ: 46.6% [☆5 +20 金メッキの夢]</span></span>
<span class="line"><span>// [元素熟知: 16][攻撃力: 49][攻撃力: 15.2%][会心ダメージ: 13.2%]</span></span>
<span class="line"><span>// 👑 会心ダメージ: 62.2% [☆5 +20 氷風をまとう勇士]</span></span>
<span class="line"><span>// [攻撃力: 15.2%][攻撃力: 33][会心率: 7.4%][HP: 299]</span></span>
<span class="line"><span>// =====================</span></span></code></pre></div>`,18)])])}const b=p(t,[["render",c]]);export{f as __pageData,b as default};
