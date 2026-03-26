# HTML / CSS / JavaScript 文法・概念まとめ

このプロジェクトで使用した技術要素を解説します。

---

## 1. HTML の基本構造

### DOCTYPE 宣言

```html
<!DOCTYPE html>
```

HTML5 文書であることをブラウザに伝える宣言。全ての HTML ファイルの先頭に記述する。

### html, head, body

```html
<html lang="ja">
<head>
  <!-- メタ情報・CSS読み込み -->
</head>
<body>
  <!-- 表示されるコンテンツ -->
</body>
</html>
```

- `<html lang="ja">` — 文書全体のルート要素。`lang` 属性で言語を指定
- `<head>` — ページのメタ情報（タイトル、文字コード、CSS リンクなど）
- `<body>` — ブラウザに表示される実際のコンテンツ

### meta タグ

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `charset="UTF-8"` — 文字エンコーディング。日本語を正しく表示するために必須
- `viewport` — スマホ表示用。画面幅に合わせてレイアウトを調整する

### セマンティック要素

```html
<header class="header">...</header>
<nav class="tab-nav">...</nav>
<div class="section">...</div>
```

- `<header>` — ページやセクションのヘッダー
- `<nav>` — ナビゲーション（リンクの集まり）
- `<div>` — 汎用のブロック要素（意味を持たないグルーピング）

### フォーム要素

```html
<select class="form-select" id="productSelect">
  <option value="">商品を選択</option>
  <option value="1">商品A</option>
</select>

<input type="text" id="searchInput" placeholder="検索">

<button class="btn" id="confirmBtn">確定</button>
```

- `<select>` / `<option>` — ドロップダウン選択
- `<input>` — テキスト入力。`placeholder` で未入力時のヒントを表示
- `<button>` — クリック可能なボタン

### リンクと属性

```html
<a href="inventory.html" class="active">在庫</a>
<link rel="stylesheet" href="css/style.css">
<script src="js/app.js"></script>
```

- `<a href="...">` — ハイパーリンク。別ページへの遷移
- `<link>` — 外部 CSS ファイルの読み込み
- `<script src="...">` — 外部 JS ファイルの読み込み。`<body>` の末尾に配置するとページ表示を妨げない

### id と class

```html
<div class="summary-card" id="summaryCards">
```

- `id` — ページ内で一意の識別子。JS から `getElementById` で取得
- `class` — CSS スタイルの適用やグルーピング。複数の要素に同じ class を付けられる

---

## 2. CSS の基本

### セレクタ

```css
/* 要素セレクタ */
body { ... }

/* クラスセレクタ */
.header { ... }

/* IDセレクタ */
#alertList { ... }

/* 子孫セレクタ */
.item-card .item-name { ... }

/* 疑似クラス */
.item-card:active { ... }
.history-item:last-child { ... }
```

- 要素名、`.クラス名`、`#ID名` でスタイルの適用先を指定
- スペースで区切ると「子孫要素」を対象にできる
- `:active` — タップ/クリック中の状態
- `:last-child` — 最後の子要素

### ボックスモデル

```css
* {
  margin: 0;         /* 外側の余白 */
  padding: 0;        /* 内側の余白 */
  box-sizing: border-box;  /* padding/border を幅に含める */
}
```

全ての要素は margin → border → padding → content の層で構成される。`border-box` を指定すると width/height が padding と border を含んだ値になり、計算が楽になる。

### Flexbox レイアウト

```css
.summary-cards {
  display: flex;      /* 子要素を横並びにする */
  gap: 8px;          /* 子要素間の隙間 */
}

.summary-card {
  flex: 1;           /* 均等に幅を分配 */
}

.tab-nav {
  display: flex;
  justify-content: space-around;  /* 均等間隔で配置 */
  align-items: flex-end;          /* 下揃え */
}
```

- `display: flex` — 子要素をフレキシブルに配置
- `flex: 1` — 残りのスペースを均等に分割
- `justify-content` — 主軸（横方向）の配置
- `align-items` — 交差軸（縦方向）の配置
- `gap` — 要素間のスペース

### position（位置指定）

```css
.header {
  position: sticky;   /* スクロールしても画面上部に固定 */
  top: 0;
}

.tab-nav {
  position: fixed;    /* 常に画面下部に固定 */
  bottom: 0;
}

.scan-line {
  position: absolute; /* 親要素を基準に自由配置 */
  left: 10%;
}
```

- `sticky` — スクロール位置に応じて fixed/static を切り替え
- `fixed` — ビューポート（画面）を基準に固定
- `absolute` — `position: relative` な親要素を基準に配置

### アニメーション

```css
@keyframes scanMove {
  0%, 100% { top: 10%; }
  50% { top: 85%; }
}

.scan-line {
  animation: scanMove 2s ease-in-out infinite;
}
```

- `@keyframes` — アニメーションの動きを定義
- `animation` — アニメーション名、時間、イージング、繰り返し回数を指定
- `ease-in-out` — 開始と終了がゆっくりで中間が速い動き
- `infinite` — 無限に繰り返す

### トランジション

```css
.chip {
  transition: all 0.2s;
}
```

プロパティの変化に滑らかなアニメーション効果を付ける。`all` は全プロパティ、`0.2s` は持続時間。

### メディア対応とスマホ最適化

```css
body {
  max-width: 480px;     /* スマホ画面幅の上限 */
  margin: 0 auto;       /* 中央寄せ */
  padding-bottom: 60px; /* タブナビの高さ分の余白 */
}

/* スクロールバー非表示（横スクロール） */
.filter-chips::-webkit-scrollbar {
  display: none;
}
```

### カスタムスタイルの select

```css
.form-select {
  appearance: none;              /* デフォルトの矢印を消す */
  -webkit-appearance: none;      /* Safari対応 */
  background-image: url("data:image/svg+xml,...");  /* SVGで矢印を描画 */
}
```

`appearance: none` でブラウザ標準の UI を消し、独自のデザインを適用する手法。

---

## 3. JavaScript の基本

### "use strict"

```js
"use strict";
```

厳格モード。変数の宣言漏れや危険な書き方をエラーにしてくれる。ファイルの先頭に記述。

### 即時実行関数（IIFE）

```js
(function () {
  // この中の変数はグローバルを汚染しない
  var qty = 1;
})();
```

関数を定義すると同時に実行するパターン。変数のスコープをファイル内に閉じ込め、他のファイルとの名前衝突を防ぐ。

### DOM 操作

```js
// 要素の取得
var el = document.getElementById("alertList");

// HTML の書き換え
el.innerHTML = '<div class="alert-item">...</div>';

// テキストの書き換え
el.textContent = "入荷完了";

// 要素の動的生成
var opt = document.createElement("option");
opt.value = "1";
opt.textContent = "商品A";
select.appendChild(opt);
```

- `getElementById` — id で要素を1つ取得
- `querySelectorAll` — CSS セレクタで複数の要素を取得
- `innerHTML` — HTML 文字列で内容を書き換え（XSSに注意）
- `textContent` — テキストのみ書き換え（安全）
- `createElement` / `appendChild` — 要素を動的に作成・追加

### イベント処理

```js
document.getElementById("confirmBtn").addEventListener("click", function () {
  // クリック時の処理
});

document.getElementById("searchInput").addEventListener("input", function () {
  // 入力内容が変わるたびに実行
});
```

- `addEventListener` — イベント（click, input 等）にハンドラを登録
- `click` — クリック/タップ
- `input` — テキスト入力の変化

### localStorage（ブラウザ内データ保存）

```js
// 保存
localStorage.setItem("wms_data", JSON.stringify(data));

// 読み込み
var raw = localStorage.getItem("wms_data");
var data = JSON.parse(raw);

// 削除
localStorage.removeItem("wms_data");
```

- ブラウザに key-value 形式でデータを永続保存
- 文字列しか保存できないため `JSON.stringify` / `JSON.parse` で変換
- サーバー不要でデータを保持できる（モックに最適）

### オブジェクトリテラル（名前空間パターン）

```js
var Store = {
  KEY: "wms_data",

  load: function () { ... },
  save: function (data) { ... },
  getProduct: function (id) { ... }
};

// 使用
var data = Store.load();
Store.save(data);
```

関連する関数とデータをオブジェクトにまとめる。グローバル変数を減らし、コードを整理するパターン。

### 文字列連結による HTML 生成

```js
var html = "";
for (var i = 0; i < items.length; i++) {
  html += '<div class="item">' + items[i].name + '</div>';
}
el.innerHTML = html;
```

ループで HTML 文字列を組み立てて `innerHTML` で一括挿入するパターン。モックではシンプルで効率的。

### URLSearchParams（URL パラメータ）

```js
var params = new URLSearchParams(window.location.search);
var productId = params.get("product");
```

`?product=3` のような URL パラメータを取得する API。ページ間のデータ受け渡しに使用。

### classList（CSS クラスの操作）

```js
element.classList.add("show");     // クラスを追加
element.classList.remove("show");  // クラスを削除
element.classList.toggle("active"); // 追加/削除を切り替え
```

要素の CSS クラスを動的に追加・削除して、表示/非表示やスタイル変更を行う。

### タイマー

```js
setTimeout(function () {
  toast.classList.remove("show");
}, 2000);
```

`setTimeout` は指定ミリ秒後に関数を1回実行する。トースト通知の自動非表示などに使用。

---

## 4. 設計パターン

### マルチファイル構成

```
index.html          ← 各ページが独立した HTML
css/style.css       ← 共通スタイル（1ファイルに集約）
js/app.js           ← 共通ロジック（データ管理・ユーティリティ）
js/dashboard.js     ← ページ固有のロジック
```

- 共通部分（CSS, データ管理）を分離し、各ページから参照
- ページ固有の JS は IIFE で囲んでスコープを分離
- `<script>` の読み込み順序: 共通（app.js）→ ページ固有の順

### データ管理パターン

```
localStorage
  ↓ JSON.parse
Store オブジェクト（読み書きを一元管理）
  ↓ メソッド呼び出し
各画面の JS
```

- データアクセスを `Store` オブジェクトに集約
- 読み込み時にデフォルトデータで初期化
- 画面間のデータ共有は localStorage 経由

### モバイルUI パターン

- **固定タブナビゲーション** — `position: fixed` で画面下部に常時表示
- **カードレイアウト** — 情報をカード型のブロックで表示
- **モーダル** — 詳細情報をオーバーレイ表示、背景タップで閉じる
- **トースト通知** — 操作結果を一時的に画面上部に表示
- **フィルタチップ** — 横スクロール可能なタグ型フィルタ

---

## 5. 動作確認方法

ローカルファイルの CORS 制約を回避するため、簡易 HTTP サーバーを使用:

```bash
# Python 3
cd html-sample
python3 -m http.server 8000

# ブラウザで http://localhost:8000 を開く
```

スマホ表示は Chrome DevTools のデバイスモード（F12 → モバイルアイコン）で確認できる。
