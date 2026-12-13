# Markdown Library

庁内で再利用できる Markdown 形式のナレッジを共有するための静的サイトです。
生成AIのプロンプト、PlantUML・Mermaid のコード、Markdown テンプレート、定型文、
手順・ノウハウ、各種コードやスニペットなどを、登録・検索・閲覧・コピーできます。

- 利用者・更新者（管理担当者）は、このファイルから始めてください。
- 開発を再開する人・AI は、「[開発再開時の入口](#開発再開時の入口)」から読んでください。

## 目次

- [特徴と設計方針](#特徴と設計方針)
- [主な機能](#主な機能)
- [利用開始（動作環境・ローカル起動）](#利用開始動作環境ローカル起動)
- [配置（IIS・GitHub Pages）](#配置iisgithub-pages)
- [エントリの追加・更新・削除](#エントリの追加更新削除)
- [開発再開時の入口](#開発再開時の入口)
- [動作確認](#動作確認)
- [画面デザイン](#画面デザイン)

---

## 特徴と設計方針

- **静的サイト**です。データベース、サーバサイド処理、外部API、CDN、ビルド工程は使用していません。
  閉域ネットワークでも、外部通信なしで動作します。
- 検索・絞り込み・表示・コピーはすべてブラウザ内で動作します。
- **原本は `entries/` 配下の Markdown ファイル**です（1ファイル＝1エントリ）。
  一覧に出すには `data/manifest.json` への登録も必要です（静的配信ではフォルダ内のファイルを自動列挙できないため）。

### このサイトで行わないこと

- PlantUML・Mermaid などを図に変換・描画することはしません。コードとして表示し、コピーできるだけです。
  図への変換は、それぞれに対応した別のツールで行ってください。
- サーバへの直接登録、承認・審査、履歴管理、ユーザー認証は行いません。
  登録・更新は、管理担当者がファイルを配置して行います。

## 主な機能

- キーワード検索（タイトル・説明・カテゴリ・タグ・本文が対象。空白区切りで AND 検索）
- カテゴリ（1つ選択）・タグ（複数選択）による絞り込みと、条件の個別解除・一括解除
- 詳細画面での本文表示、「Markdownをコピー」、コードブロックごとの「コピー」
- Markdown エディタ（`editor.html`）による、エントリの作成・編集支援
- キーボード操作：`/` で検索欄へ、`Esc` で一覧に戻る／絞り込み解除

詳細画面の URL は `index.html#<ファイル名から .md を除いたもの>` の形式です
（例：`index.html#meeting-minutes`）。特定のエントリを案内するときは、この URL をそのまま共有できます。

## 利用開始（動作環境・ローカル起動）

Microsoft Edge、Google Chrome、Firefox の現行版で動作します。Internet Explorer には対応していません。

**Web サーバ経由で開く必要があります。**
`index.html` をダブルクリックして開くと、ブラウザの制限により Markdown を読み込めません。
動作確認だけなら、フォルダ内で簡易サーバを起動するのが手軽です。

```powershell
# Python が入っている場合
python -m http.server 8000
# → ブラウザで http://localhost:8000/ を開く
```

## 配置（IIS・GitHub Pages）

### IIS（閉域・庁内サーバ）

1. このフォルダ一式を、IIS の公開ディレクトリへコピーします。
   （例：`C:\inetpub\wwwroot\markdown-library\`）
2. IIS マネージャーで、そのフォルダを**アプリケーション**または**仮想ディレクトリ**として設定します。
3. ブラウザで `http://<サーバ名>/markdown-library/` を開きます。

注意点：

- **`web.config` を必ず一緒に配置してください。** IIS は既定で `.md` を配信せず、
  無いと Markdown が 404 になります。`web.config` が使えない環境では、
  IIS マネージャーの「MIME の種類」で `.md` → `text/markdown` を手動追加してください。
- サブディレクトリ配置に対応しています。パスはすべて相対で解決するため、
  `/` 直下でも `/tools/markdown-library/` でも設定変更なしで動作します。
- 日本語のファイル名もそのまま配信できます。読み込み時にファイル名を URL エンコードして取得します。
- 更新が反映されない場合はブラウザのキャッシュを削除してください
  （Markdown と JSON は `no-cache` で取得しますが、`css`・`js` はキャッシュされます）。

### GitHub Pages

リポジトリの設定で GitHub Pages を有効にすれば、そのまま公開できます（ビルド不要）。
`.nojekyll` は Jekyll による変換を止め、`.md` を元のまま配信させるためのファイルです。削除しないでください。

## エントリの追加・更新・削除

### 追加（最小手順）

1. **Markdown ファイルを作る**：`entries/` に UTF-8 の `.md` ファイルを作成します。
   先頭に front matter（`title` / `category` / `tags` / `description`）を書き、続けて本文を書きます。
   手書きの代わりに、`editor.html` で生成・ダウンロードしたファイルを使うこともできます。
   ```yaml
   ---
   title: 会議メモから議事録を作成
   category: 文書作成
   tags:
     - プロンプト
     - 会議
   description: 箇条書きの会議メモを、共有可能な議事録形式に整理します。
   ---
   ```
2. **`data/manifest.json` に登録する**：`entries` 配列にファイル名を1行追加します。
   **登録を忘れると画面に出ません。**
3. **ブラウザで確認する**：一覧に出ること、詳細が開くこと、「Markdownをコピー」と
   コードブロックの「コピー」が意図した内容をコピーすることを確認します。

### 更新・削除

- **更新**：Markdown ファイルを直すだけで完了します（`manifest.json` の変更は不要）。
- **削除**：Markdown ファイルと、`manifest.json` の該当行の両方を消します。
- `manifest.json` は末尾の要素にカンマを付けないでください（JSON の構文エラーになります）。

### 詳しい規則

ファイル名の規則、front matter の項目、本文で使える書式、コピーの仕組み、
Markdown エディタの操作、カテゴリ・タグ（`data/tags.json`）の追加・変更・名称変更は、
**[エントリ作成・管理ガイド](docs/entry-guide.md)** にまとめています。

実在の個人情報・機密情報は、エントリに書かないでください。

## 開発再開時の入口

### 構成

```text
/
├─ index.html          画面（一覧・検索・詳細表示）
├─ editor.html         Markdown エディタ（作成・編集支援）
├─ CHANGELOG.md        変更履歴（主な変更を PR・日付単位で記録）
├─ web.config          IIS 用の MIME 設定（.md / .json）と既定ドキュメント
├─ .nojekyll           GitHub Pages で Jekyll 処理を無効にするための空ファイル
├─ entries/            エントリ本体（Markdown）。原本
├─ data/
│  ├─ manifest.json    読み込む Markdown の一覧（登録が必要）
│  └─ tags.json        カテゴリとタグの定義
├─ css/
│  ├─ style.css        画面共通スタイル（デザイントークン・部品・一覧・詳細）
│  ├─ editor.css       エディタ専用スタイル
│  ├─ miikagan.css     ミーカガン（検証適用・Issue #16）。index.html だけが読み込む。文字拡大・高コントラスト
│  ├─ umibudo.css      海ぶどうの房（検証適用・Issue #18）。index.html だけが読み込む。検索条件の房・器・粒
│  └─ assets/          配信用のデザイントークン（tokens.css）と見出し模様（thread-pattern.svg）
├─ js/
│  ├─ entry-parser.js  エントリの解析・生成（EntryParser。app.js・editor.js 共通）
│  ├─ markdown.js      本文の Markdown 表示（MiniMarkdown。app.js・editor.js 共通）
│  ├─ clipboard.js     クリップボードへのコピー（CopyHelper。app.js・editor.js 共通）
│  ├─ app.js           一覧・検索・詳細表示
│  ├─ view-settings.js 表示の調整（文字拡大・高コントラストの切替。index.html のみ。保存しない）
│  └─ editor.js        Markdown エディタの動作
├─ docs/
│  ├─ entry-guide.md   エントリ作成・管理ガイド
│  ├─ issue-10/        デザイン適用時（Issue #10）の画面確認用スクリーンショット（1280px・375px）
│  ├─ issue-16/        ミーカガン検証適用（Issue #16）の適用前後スクリーンショット（4状態 × 1280px・375px）
│  └─ issue-18/        海ぶどうの房検証適用（Issue #18）の適用前後スクリーンショット（1280px・375px）
└─ .agents/skills/okinawa-thread-ui/   導入したデザイン Skill（出典・規則・パターン）
```

### 変更したいときの入口

| やりたいこと | 見る場所 |
| --- | --- |
| エントリを追加・修正・削除する | `entries/`、`data/manifest.json`（[ガイド](docs/entry-guide.md)） |
| カテゴリ・タグを増減・改名する | `data/tags.json`（[ガイド](docs/entry-guide.md#カテゴリタグの管理)） |
| 一覧・検索・詳細表示の動作を変える | `index.html`、`js/app.js` |
| 本文の表示書式を変える | `js/markdown.js`（エディタのプレビューにも反映される） |
| front matter の解析・生成を変える | `js/entry-parser.js`（`app.js`・`editor.js` の両方に影響） |
| エディタの入力検査・ダウンロードを変える | `editor.html`、`js/editor.js`、`css/editor.css` |
| コピー動作を変える | `js/clipboard.js` |
| 見た目を変える | `css/style.css`、`css/editor.css`、`css/assets/`（[画面デザイン](#画面デザイン)） |
| IIS の配信設定を変える | `web.config` |

### 変更時に守ること

- 静的・閉域・外部通信不要という設計を保ちます（CDN・外部API・ビルド工程を持ち込まない）。
- パスはすべて相対で解決します（サブディレクトリ配置のため）。
- `entry-parser.js`・`markdown.js`・`clipboard.js` は一覧画面とエディタの共通部品です。
  変更後は両方の画面で確認してください。
- 既存エントリのデータ形式（front matter ＋ 本文）と、`manifest.json`・`tags.json` の形式は変えません。
- 画面・エディタ・データ形式・配信方法・デザインなどの主な変更は、[変更履歴（CHANGELOG.md）](CHANGELOG.md) に追記します。
  過去の経緯（名称変更の `prompts/` → `entries/` など）もそちらを参照してください。

## 動作確認

このリポジトリには自動テストや CI はありません。確認は、簡易サーバ（[利用開始](#利用開始動作環境ローカル起動)）で
次の点をブラウザで見る手動確認です。

- 一覧に `manifest.json` の全エントリが並び、「読み込めませんでした」の表示が出ない
- 検索・カテゴリ／タグの絞り込みが動き、詳細（`index.html#<識別子>`）が開く
- 「Markdownをコピー」とコードブロックの「コピー」が意図した内容をコピーする
- `editor.html` が開き、「このMarkdownを編集」で既存エントリが読み込まれる
- 幅 1280px 前後と 375px 前後の両方で、表示が崩れず横にはみ出さない
- 追加・変更した Markdown の `category`・`tags` が `data/tags.json` に定義されている
  （未定義でも表示は壊れませんが、絞り込みの末尾に追加表示されます）

## 画面デザイン

宮古上布に着想した独自のデザイン「糸の交点」（仮称）を使っています。
宮古上布の公式な意匠や伝統工芸の再現ではありません。

- 規則・パターン・出典は [`.agents/skills/okinawa-thread-ui/SKILL.md`](.agents/skills/okinawa-thread-ui/SKILL.md)
  と、その `references/`（`design-principles.md`・`patterns.md`）にあります。デザインを変更するときはここを先に読んでください。
- 配信に使う色・書体のトークンと見出し模様は `css/assets/` にあります
  （`.agents/skills/okinawa-thread-ui/assets/` の同名ファイルと内容が同じです）。
- 画面の確認例は `docs/issue-10/` のスクリーンショットにあります。
- 端末の日本語書体を使い、外部フォントは読み込みません。
