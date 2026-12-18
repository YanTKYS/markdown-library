# 変更履歴

Markdown Library（旧称：プロンプトライブラリ）の、アプリ自体の主な変更を記録します。
現行の使い方・保守の入口は [README](README.md) を参照してください。

## この文書の方針

- **バージョン管理はしていません。** Git のタグ・GitHub Releases・バージョン表記はいずれもありません。
  そのため、版番号は付けず、PR のマージ日（UTC）ごとに記録します。
- 根拠は、マージ済み PR（`#番号`）とコミット履歴です。PR を伴わない変更はコミットで示します。
- 個々のエントリ（`entries/` の Markdown）の追加・更新は、原則として記録しません。
- 軽微な修正や全コミットの列挙はしません。記載が PR の説明に基づく箇所は、実コードでの再確認までは行っていません。
- 更新ルール：画面・エディタ・データ形式・配信方法・デザイン・主要な文書構成を変える PR をマージするときに、
  最新の日付を先頭に追記します。

---

## 2026-12-18

- 文書：AI が作業するときのリポジトリ固有ルールをまとめた `AGENTS.md` を新設（Issue #20）。
  アプリ・データ・配信設定・README は変更していない。`AGENTS.md` は開発用で、配備対象ではない。

## 2026-12-13

- デザイン：糸満意匠室「海ぶどうの房」を一覧画面の検索条件に検証適用（Issue #18）。キーワード・カテゴリ・タグを
  開閉できる「房」にまとめ（閉じても見出しに要約を残す）、選んだ条件を「項目名＋値」の「粒」として「器」に集めた。
  粒の本体で該当の房を開いて選び直し、×で1つだけ解除できる（同名のキーワード・タグも区別）。解除後はフォーカスを残す。
  検索仕様・詳細 URL・本文・エディタ・`manifest.json`・データ形式、ミーカガンの表示調整は従来どおり。
  配色は既存のミーカガン（青緑）に合わせた。新規 `css/umibudo.css`、変更 `index.html`・`js/app.js`、
  不要になった旧「絞り込み中」用の CSS を整理。比較スクリーンショットは `docs/issue-18/`。

## 2026-11-29

- 文書：README を、利用・配置・追加手順と開発再開時の入口に絞って整理。エントリ作成・管理の詳細を
  [`docs/entry-guide.md`](docs/entry-guide.md) に集約した。古かった `tags.json` の例を削除。
  （[#13](https://github.com/YanTKYS/markdown-library/pull/13)、Issue #12）
- 文書：この `CHANGELOG.md` を新設（Issue #14）。

## 2026-11-20

- デザイン：「糸の交点」（宮古上布に着想した独自デザイン）を一覧・詳細・エディタに適用。濃藍の地、格子帯、
  章の二重罫、項目名と値の軸、詳細・プレビューの生成りの本文面。狭い幅では項目を縦積みにした。
  デザイン Skill を `.agents/skills/okinawa-thread-ui/` に、配信用トークンと模様を `css/assets/` に同梱。
  JavaScript・データ・Markdown 入出力形式・相対 URL は従来どおり。比較スクリーンショットは `docs/issue-10/`。
  （[#11](https://github.com/YanTKYS/markdown-library/pull/11)、Issue #10）

## 2026-10-12

- デザイン：装飾を抑えた、行政系の実用サイト向けの見た目に刷新。カードグリッドを罫線区切りの一覧へ、
  色・余白・文字サイズ・角丸を CSS 変数に集約、focus-visible の統一、エディタの項目構成（ラベル・補足・入力欄・エラー）の整理。
  機能・情報設計・JavaScript の動作は維持。デジタル庁デザインシステムは設計思想のみ参考にした。
  この見た目は 2026-11-20 の「糸の交点」の適用で置き換わっている。
  （[#9](https://github.com/YanTKYS/markdown-library/pull/9)）

## 2026-09-23

- 改善：チップ描画の共通化、再描画後のキーボードフォーカス復元、IME 変換中の `Esc` で検索語を消さない対応。
  `needsQuote()` が先頭の `[` を判定しない不具合と、Clipboard API が拒否されたときの従来方式への切り替えを修正。
  （[#8](https://github.com/YanTKYS/markdown-library/pull/8)）
- **名称・構成の変更**：「プロンプトライブラリ」を汎用の **Markdown Library** に一般化。
  （[#7](https://github.com/YanTKYS/markdown-library/pull/7)）
  - 互換性に関わる変更：`prompts/` → `entries/`、`data/manifest.json` のキー `prompts` → `entries`、
    `prompt-parser.js` → `entry-parser.js`（`PromptParser` → `EntryParser`）。
  - エントリ形式：「使い方」「プロンプト」の固定セクションをやめ、front matter（`title`・`category`・`tags`・`description`）＋
    自由な Markdown 本文とした。
  - 本文表示（`js/markdown.js`）を作り直し：見出し、入れ子のリスト、区切り線、太字・インラインコード、
    言語名付きコードブロックに対応。
  - コピー：詳細画面に「Markdownをコピー」とコードブロックごとの「コピー」。共通部品 `js/clipboard.js` を追加し、
    HTTP 配信などで Clipboard API が使えない環境の従来方式にも対応。
  - エディタを「Markdownエディタ」に変更、README を更新。

## 2026-09-14

- 配信：GitHub Pages 用に `.nojekyll` を追加。（[#2](https://github.com/YanTKYS/markdown-library/pull/2)）
- エディタ：`editor.html`（プロンプトエディタ）を追加。カテゴリ・タグは `tags.json` の定義済みの値だけを選択式にした。
  （[#3](https://github.com/YanTKYS/markdown-library/pull/3)）
- エディタ：保存ファイル名を日本語対応にし、Windows・IIS で安全な名前だけを許可する検査に変更
  （禁止文字、制御文字、予約名、末尾のピリオド・空白、150文字超、NFC 正規化）。
  （[#4](https://github.com/YanTKYS/markdown-library/pull/4)）
- 導線：一覧のヘッダーに「＋ プロンプトを共有」ボタン（現在は「＋ Markdownを追加」）を追加。詳細画面から `editor.html?file=` で既存エントリを編集できるようにした。
  読み込みは `entries/` 直下のファイル名1つに限定。（[#5](https://github.com/YanTKYS/markdown-library/pull/5)）
  - 当時の呼称・パスは `prompts/`。2026-09-23 に `entries/` へ改称。
- 不具合修正：（[#6](https://github.com/YanTKYS/markdown-library/pull/6)）
  - front matter の値の書き忘れや、`#` を含むファイル名、`manifest.json` に載せたファイルの欠落、
    `tags.json` の書き間違いで、一覧全体が表示できなくなる不具合。読めなかったファイルは読み飛ばして画面に表示するようにした。
  - エディタで引用符つきの値が読み戻し時に失われる不具合、「新規作成」後に `?file=` が残る不具合、
    連続コピー時のボタン表示の戻り忘れ。

## 2026-09-13

- 初期版：静的なプロンプトライブラリを追加（コミット `f51a779`、PR を経ない直接のコミット）。
  `prompts/` の Markdown を `manifest.json` で一覧化し、検索、カテゴリ・タグの絞り込み、コピーを備える。
  データベース・サーバ処理・外部通信・ビルドなし。IIS 用の `web.config` を同梱。
- コピー対象を「`## プロンプト` 以降、ファイル末尾まで」に変更。
  （[#1](https://github.com/YanTKYS/markdown-library/pull/1)）
  - 2026-09-23 のエントリ形式の変更（固定セクションの廃止）で置き換わっている。
