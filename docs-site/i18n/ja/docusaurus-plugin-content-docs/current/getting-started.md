---
title: はじめに
sidebar_position: 1
---

*NodeGX 0.1.0 を説明しています。* このページは NodeGX エディタの話です。NodeGX の使い方の一つです（[NodeGX の使い方](./three-ways.md)）。アプリを一度も作ったことがなければ、先に [learn.nodegx.io](https://learn.nodegx.io/) を見てください。

日本語版のエディタは、[GitHub のリリース](https://github.com/macole/NodeGX/releases/latest) から入れられます。画面は起動時に日本語です。入れ方は次のとおりです。

- macOS Apple Silicon: [NodeGX-0.4.7-mac-arm64.dmg](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-mac-arm64.dmg)
- macOS Intel: [NodeGX-0.4.7-mac-x64.dmg](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-mac-x64.dmg)
- Windows: [NodeGX-0.4.7-win-x64.exe](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-win-x64.exe)
- Linux: [AppImage](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-x86_64.AppImage)、[.deb](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-amd64.deb)、[.rpm](https://github.com/macole/NodeGX/releases/latest/download/NodeGX-0.4.7-linux-x86_64.rpm)

このフォークの配布物は未署名です。macOS では Applications に入れたあと `xattr -dr com.apple.quarantine /Applications/NodeGX.app` を実行します。Windows では SmartScreen が出たら「詳細情報」から実行します。

エディタだけで、データ付きの二ページのアプリを、実際に動くところまで作ります。コードは要りません。あとから足すこともできます。NodeGX が入って開いていることだけを前提にします。まだなら、先に [概念](./concepts/index.md) を読んでください。とくに [信号と値](./concepts/signal-vs-value.md) です。信号と値が具体的になると、下の配線が分かりやすくなります。

終わるころには、**Home** ページと **About** ページ、ページを移るボタン、Array から描いた小さな一覧があります。

## 1. プロジェクトを作る

ランチャーで **Quick Start** を選び、プロジェクト名を付け、フォルダを決めます。NodeGX は既定の場所を決めません。覚えやすい場所を選ぶか作ってください。決める前に詳しく知りたいときは [プロジェクトはディスクのどこにあるか](./troubleshooting.md#where-projects-live-on-disk) を見てください。

空のグラフではなく、NodeGX の出発点から作られます。**App** コンポーネント（中に **Router**）と **Home** ページがすでに配線され、Home のキャンバスには「Hello World!」と読む Text があります。

## 2. 見てから、プレビューする

**Components** パネル（最初から見えているはずです）を開くと、**App** と **Home** が並びます。**Home** をクリックしてキャンバスを開くと、**Page** ノードとその子の **Text** があります。これから動かす「Hello World!」です。

上部バーを **Design** から **Preview** に切り替えます。作り直しではありません。開いているグラフそのもののライブ表示で、変えるとその場で更新されます。確かめたいときは Preview のままにし、作り続けるときは Design に戻します。変えたのに出ないときは [プレビューが更新されないとき](./troubleshooting.md#when-the-preview-doesnt-update) を見てください。

## 3. 二枚目のページを足す

Design に戻り、Components パネルの作成メニュー（**+**）から **Page Component** を選び、名前を **About** にします。NodeGX が App の Router に新しいルートとして登録します。Router を自分で触る必要はありません。

新しい **About** ページのキャンバスを開き、ノードピッカーから **Text** を置き、「About this app」のように自分の文字を入れます。

## 4. 画面の移動をつなぐ

**Home** ページに戻ります。**Button** を置き、ラベルを「About」のようにします。**Navigate** も置きます。Router を別のページへ動かすノードです。選んで、プロパティパネルで **Target Page** を About に、**Router** を App コンポーネントの Router にします（一つしかないので、すぐ分かります）。

つなぎます。Button の **Click** 出力から、Navigate の **Navigate** 入力へ線を引きます。Click は *信号* です。ボタンが押された瞬間に発火します。Navigate の入力も信号なので、[信号と値](./concepts/signal-vs-value.md#a-signal-is-an-event-that-happens) にある「動詞を動詞につなぐ」形そのものです。

プレビューします。ボタンを押すと About ページへ移るはずです。

## 5. 本物のデータを足す

ここが「データ付き」です。Home ページに **Array** を置きます。動いているアプリの中に一覧を持ちます。プロパティパネルで項目をいくつか直接足します（それぞれが、付けたプロパティを持つ Object になります。たとえば `title` プロパティに「Buy milk」「Write docs」「Ship it」）。

**Repeater** を置き、Array の出力を Repeater の **Items** 入力へつなぎます。Repeater は、Items に入った一覧の項目ごとに、*テンプレートのコンポーネント* を一つ描きます。

そのテンプレート用に小さなコンポーネントを作ります。Group の中に Text があれば足ります。そのキャンバスに **Object** を置き、プロパティパネルで **Id Source** を **From Repeater** にします。Repeater が今描いている項目に、その Object を結びます。Array の項目と同じ `title` プロパティを Object に付け、そのプロパティを Text の **Text** 入力へつなぎます。Home に戻り、Repeater の **Template** をこの新しいコンポーネントにします。

Home をもう一度プレビューします。Array の題を一行ずつ描いた一覧が見えるはずです。Array のプロパティパネルで題を変えると、すぐ更新されます。[信号と値](./concepts/signal-vs-value.md) が言う反応の約束です。

## できたもの

ボタンで移れる二ページのアプリと、Array が動かす本物の一覧です。コードは一行も書いていません。次は、Array に手で書いた項目を、バックエンドの Record に替えることです（[データ: 配列、オブジェクト、変数、レコード](./concepts/data.md)）。秘密の鍵で API を呼ぶなら、つなぐ前に [ブラウザで動くものと、バックエンドで動くもの](./concepts/frontend-vs-backend.md) を読んでください。
