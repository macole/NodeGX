# NodeGX（日本語フォーク）

このリポジトリは、[The-Low-Code-Foundation/NodeGX](https://github.com/The-Low-Code-Foundation/NodeGX) を日本語で使えるようにしたフォークです。エディタの画面と、このリポジトリの説明・ガイドを日本語にしています。本家の更新は取り込み続けます。日本語の説明は `docs-ja/`、`docs-site/i18n/ja/`、訳の表に置き、本家の英語ファイルは書き換えません。

元の英語の説明は、次にあります。

- このリポジトリの英語版: [README.en.md](README.en.md)
- 本家のリポジトリ: [The-Low-Code-Foundation/NodeGX](https://github.com/The-Low-Code-Foundation/NodeGX)
- 本家の英語 README: [上流の README](https://github.com/The-Low-Code-Foundation/NodeGX/blob/cline-dev/README.md)

NodeGX 自体は [Noodl](https://noodl.net)（GPL-3.0）のフォークです。元のプロジェクトが配布を止めたあと、The Low Code Foundation が開発を続けています。

[![PR](https://github.com/The-Low-Code-Foundation/NodeGX/actions/workflows/pr.yml/badge.svg?branch=cline-dev)](https://github.com/The-Low-Code-Foundation/NodeGX/actions/workflows/pr.yml)

## NodeGX とは

AI のコーディング支援は、アプリ全体を作れます。どのアプリにも、その裏で動くバックエンドがあります。記録を残し、ログインを扱い、前日にリマインドのメールを送る部分です。AI は、その選択を見せないまま決めてしまうことがあります。

NodeGX は、見て直せるバックエンドです。バックオフィスも付いています。注文を確認し、問い合わせに答え、価格を変える場所です。自分の Cloudflare アカウントへ、無料で公開できます。

このリポジトリには、NodeGX のアプリが動くバックエンド、AI がアプリを作るためのサーバー `@nodegx/mcp`、ランタイム、ビジュアルエディタが入っています。

いまは **アルファ** です。粗いところがあります。本家の不具合や要望は、[Issue を開いて](https://github.com/The-Low-Code-Foundation/NodeGX/issues/new/choose) 報告してください。この段階では、報告が届いて直る流れを作ることも目的の一つです。このフォークの日本語化についての話は、[macole/NodeGX](https://github.com/macole/NodeGX) で扱います。

製品説明の正本は英語です。下の英文は、その正本を一字一句そのまま引用しています。意味は、上の日本語と同じです。

<!-- canon: What NodeGX is for -->
Your AI coder can already build you a whole app. Every app has a backend behind it. That's the part that keeps the
records, signs people in and sends the reminder email the night before. Your AI coder often chooses one for you without
showing it to you.

<!-- canon: What NodeGX is for -->
NodeGX is a backend you can see and change. It comes with a back office. That's where you check orders, answer requests
and change prices. It goes online free, on your own Cloudflare account.

## 日本語で読む

- [日本語ガイド](docs-ja/README.md) — 入れ方、概要、構成、起動、画面、日本語化の範囲、はじめての使い方、MQTT、フォルダ構成
- ドキュメントサイトの日本語版は `/ja/` です。このフォークの GitHub Pages では [https://macole.github.io/NodeGX/ja/](https://macole.github.io/NodeGX/ja/) になります。
- 本家の英語ドキュメント: [https://the-low-code-foundation.github.io/NodeGX/](https://the-low-code-foundation.github.io/NodeGX/)

**[新しいエディタの紹介動画](https://youtu.be/fqmHH36ndc0)** — Richard による、変更点の案内です。

## NodeGX を入れる

日本語版のエディタは、このフォークの **[最新リリース](https://github.com/macole/NodeGX/releases/latest)** から入れます。画面は起動時に日本語です。使っている OS のファイルを選んでください。

- **macOS Apple Silicon**: [NodeGX-0.4.7-mac-arm64.dmg](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-mac-arm64.dmg)
- **macOS Intel**: [NodeGX-0.4.7-mac-x64.dmg](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-mac-x64.dmg)
- **Windows**: [NodeGX-0.4.7-win-x64.exe](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-win-x64.exe)
- **Linux**: [AppImage](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-x86_64.AppImage)、[`.deb`](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-amd64.deb)、[`.rpm`](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-x86_64.rpm)

このフォークの配布物は未署名です。

- **macOS**: 初回起動で Gatekeeper が警告します。アプリを Applications に入れたあと、`xattr -dr com.apple.quarantine /Applications/NodeGX.app` を実行してください。
- **Windows**: SmartScreen が出たら「Windows によって PC が保護されました」→「詳細情報」→「実行」。手順は [`INSTALLING-UNSIGNED-BUILDS.md`](dev-docs/guidelines/INSTALLING-UNSIGNED-BUILDS.md) にあります。
- **Linux**: AppImage、`.deb`、`.rpm` です。署名はありません（Linux のデスクトップ配布では普通です）。AppImage が起動しないときは、下の [Linux の注意](#linux-の注意) を見てください。

本家の英語版は [The-Low-Code-Foundation/NodeGX のリリース](https://github.com/The-Low-Code-Foundation/NodeGX/releases/latest) です。

### Linux の注意

Linux 向けには 3 種類あります。**AppImage**（インストール不要でどこでも動く）、**`.deb`**（Debian、Ubuntu、Mint）、**`.rpm`**（Fedora、RHEL、openSUSE）です。AppImage は、実行する前に実行権限を付けます。`chmod +x NodeGX-*.AppImage`

**FUSE.** AppImage は自分自身をマウントします。古い AppImage ランタイムは **FUSE 2** を必要とし、いまのディストリビューションはそれを同梱していません。起動時に `dlopen(): error loading libfuse.so.2` と出るのがその症状です。NodeGX は **静的な AppImage ランタイム** でビルドしており、FUSE は不要なので、通常は起きません。古いビルドで起きた場合は、`./NodeGX-*.AppImage --appimage-extract-and-run` で回避できます。

**Wayland.** Xwayland のない Wayland セッションには `$DISPLAY` がなく、Chromium の既定のバックエンドは X11 です。以前は、起動時に *"Unable to open X display"* で終了し、ターミナルから起動したときだけ見えました。NodeGX はその場合に `--ozone-platform-hint=auto` を自動で付けるので、コンポジタがあれば Wayland、なければ X11 を選びます。X11 または Xwayland のセッションでは、これまでと変わりません。

**サンドボックス.** NodeGX は **Chromium のサンドボックスを有効** にして動きます。以前の AppImage ビルドは、`.desktop` に `--no-sandbox` を付けていました。それは古い AppImage ランタイムの既定で、意図した選択ではありません。いまのランタイムは付けません。古いカーネルや厳しい AppArmor プロファイルで起動しないときは、`--no-sandbox` で動くかどうかで、原因がサンドボックスかを切り分けられます。原因がサンドボックスなら、外したままにせず [Issue を開いて](https://github.com/The-Low-Code-Foundation/NodeGX/issues/new/choose) ください。

## ドキュメント

**[ドキュメントサイト](https://macole.github.io/NodeGX/ja/)** — このフォークの日本語版です。概念、はじめ方、ライブラリの各ノードの参照ページがあります。

**[本家のドキュメントサイト](https://the-low-code-foundation.github.io/NodeGX/)** — 英語の正本です。

**[変更履歴](https://nodegx.io/changelog/)** — 各リリースの変更を、新しい順に並べています（[ソース](CHANGELOG.md)）。

**[ロードマップ](CHANGELOG-COMMUNITY.md)** — 復活以降の経緯と、これからやることです。

## コミュニティ

質問、感想、一般的な議論は **[Discord](https://discord.gg/dZw4w5pKf9)** です。不具合と機能の要望は、追跡されて振り分けられる唯一の場所なので、[Issue を開いて](https://github.com/The-Low-Code-Foundation/NodeGX/issues/new/choose) ください。

## バックエンド

NodeGX は、自前のバックエンド（`nodegx-backend`）を同梱しています。別に用意する外部サービスではなく、単独で動く Node のサービスです。アプリに次を渡します。

- **クラウド関数** — プロジェクト内のコンポーネントです。ノードと線で書き、ほかの NodeGX と同じ作り方です。サーバー側で動き、一度に 1 つのリクエストに答えます。
- **ワークフロー** — 分岐、再試行、待機、変換などの手順です。Webhook、スケジュール、レコードの変更で始まり、作業のためにクラウド関数を呼べます。

要するに、ワークフローが段取りをし、クラウド関数が計算し、必要なときにワークフローがクラウド関数を呼びます。データの保存、認証、ファイルの保存は組み込みです。始めるために、別に立てるものはありません。

## ソースからビルドする

```bash
# 依存関係をすべて入れる
npm install

# エディタを起動し、クラウドと React のランタイムを本番用にビルドする
# （ソースから NodeGX を動かしつつ、本番へデプロイするときに使う）
npm start

# エディタを起動し、ランタイムの変更を監視する
# 開発用のビルドで、本番向けではない（大きく、ソースマップ付き）
npm run dev

# エディタのテストを実行する
npm run test:editor
```

このリポジトリで開発用に起動する手順は、[日本語ガイドの起動と確認](docs-ja/03-起動と確認.md) にもあります。

## 貢献

貢献を歓迎します。手順は次のとおりです。

1. **リポジトリをフォーク** し、機能用のブランチを作る（`git checkout -b feature/my-feature`）。
2. **変更する。** 既存のコードの書き方に合わせる。
3. **手元でテストする。**
4. **コミットする**（`git commit -am 'Add new feature'`）。
5. **ブランチをプッシュする**（`git push origin feature/my-feature`）。
6. **プルリクエストを開き**、変更内容を書く。

詳細は [CONTRIBUTING.md](CONTRIBUTING.md) にあります。質問は [Discord](https://discord.gg/dZw4w5pKf9) でもできます。本家へ出す変更は、本家のリポジトリへ向けてください。

## ライセンス

このリポジトリには、部分ごとに 2 種類のライセンスがあります。

- **エディタ** に関する部分（NodeGX のプロジェクトを作る道具）は **GPL-3.0** です。
- **完成したアプリ** に関する部分（NodeGX がデプロイするもの）は **MIT** です。プロジェクト固有のランタイム変更を、再配布せずに行えます。

MIT のパッケージ:

- `noodl-runtime`
- `noodl-viewer-cloud`
- `noodl-viewer-react`
- `nodegx-backend`
- `nodegx-backend-contract`

それぞれに `LICENSE` ファイルがあります。リポジトリの残りは GPL-3.0 です。

## 本家への追従

本家は [The-Low-Code-Foundation/NodeGX](https://github.com/The-Low-Code-Foundation/NodeGX) です。英語の README 原文は [README.en.md](README.en.md) に、本家からそのまま置いています。取り込みの手順は [docs-ja/09-本家への追従.md](docs-ja/09-本家への追従.md) にあります。
