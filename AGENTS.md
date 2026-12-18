# AGENTS.md

AI が作業するときに守る、このリポジトリ固有のルールです。詳細・手順は文書を正本とし、ここでは繰り返しません。
先に [README.md](README.md)（特に「開発再開時の入口」「変更時に守ること」）を読んでください。

## 守ること

- **静的・ビルド不要・外部通信なし。** CDN・外部API・外部フォント・ビルド工程・依存パッケージを持ち込まない。
  認証・DB・サーバ側処理は、指示がない限り追加しない。
- **パスは相対で解決する。** 先頭 `/` の絶対パスにせず、サブディレクトリ配備でも動くようにする。
- **コンテンツとアプリの変更を混ぜない。** エントリ（`entries/*.md`）の追加・更新と、画面・JS・CSS の変更は別の作業として扱う。
- **エントリの登録・更新は既存方式のまま。** 追加・削除は `entries/` と `data/manifest.json` の両方を直す。
  カテゴリ・タグは `data/tags.json`。規則は [エントリ作成・管理ガイド](docs/entry-guide.md) に従う。
  `manifest.json`・`tags.json`・front matter の形式は変えない。実在の個人情報・機密情報は書かない。
- **配信設定を守る。** `web.config`（`.md` / `.json` の MIME）と `.nojekyll` は削除・変更しない。
- **共通部品は両画面で確認する。** `js/entry-parser.js`・`js/markdown.js`・`js/clipboard.js` を変えたら `index.html` と `editor.html` の両方を見る。
- **見た目を変えるときは先にデザイン Skill を読む。** [`.agents/skills/okinawa-thread-ui/SKILL.md`](.agents/skills/okinawa-thread-ui/SKILL.md)。

## 作業の進め方

- Issue の範囲だけを実装する。範囲外の再設計・追加ルール・過剰なテストを足さない。
- 自動テスト・CI はない。README「動作確認」の手動確認（簡易サーバ、1280px・375px）を行い、確認できなかった点は PR に書く。
- 主な変更は [CHANGELOG.md](CHANGELOG.md) の方針に従って追記する。
- PR は作成してよいが、マージせずレビューを待つ。

## 配備

`AGENTS.md` は AI 向けの開発用文書であり、配備物ではない。利用者向けの案内（README・ガイド）にも載せない。
