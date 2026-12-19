---
title: NodeGX の使い方
sidebar_position: 2
---

# NodeGX の使い方

NodeGX のアプリを見て変えるやり方は四つあります。このページは短い版です。アプリを一度も作ったことがない人向けの手順は [learn.nodegx.io](https://learn.nodegx.io/ways/three-ways) にあります。

どのやり方も、同じフォルダと同じバックエンドを開きます。

| | 何か | いつ |
|---|---|---|
| **あなた専用のエディタ** | AI がこのアプリのために作るページ。確認、変更、承認するものだけがある | 毎日 |
| **NodeGX Studio** | ページ、要素、ワークフロー、データのためのオープンソースのエディタ | アプリ全体を一か所で見たいとき、自分で変えたいとき |
| **NodeGX エディタ** | すべてのノードとすべての線を見せる、無料のダウンロード | 全部を変えたいとき |
| **ファイル** | フォルダとしてのプロジェクト | 開発者が git に入れ、VS Code で開く |

## 今日使えるもの {#which-is-available-today}

| | 状態 | 場所 |
|---|---|---|
| 自分専用のエディタ | AI に頼む。キットは npm にある | [nodegx.io/your-own-editor](https://nodegx.io/your-own-editor/) |
| チャットの中の部品と、チャットの中の Studio | 近日: Claude Desktop のワンクリック拡張 | [nodegx.io/start](https://nodegx.io/start/) |
| 単独アプリとしての NodeGX Studio | ダウンロードは近日。Node 22 でソースから動く | [github.com/The-Low-Code-Foundation/nodegx-studio](https://github.com/The-Low-Code-Foundation/nodegx-studio) |
| NodeGX エディタ | 利用できる、0.4.3 | [nodegx.io/start#download](https://nodegx.io/start/#download) |

## 下にある配線 {#the-wiring-underneath}

AI が作るものの一部は、Studio が編集しない部品です。スクリプト、自分の状態を持つ論理ノード、関数の中身。Studio はそれらを隠しません。その部品が出す値を見せ、部品の名前を出します。そこから、下にある配線を見られます。ページの本当の姿、すべてのノードと線、読み取り専用です。そこで見えたものを変えたいなら、その部品用のエディタを AI に頼むか、NodeGX エディタをダウンロードしてください。制限のない版で、学ぶ曲線があります。中のレッスンが、キャンバスを一歩ずつ案内します。

この文書の残りは NodeGX エディタを説明します。[はじめに](./getting-started.md) で二ページのアプリを作り、[ノード参照](./nodes/index.md) が描けるノードをすべて並べます。

## どの AI か {#which-ai-coder}

NodeGX は、すでに使っている AI の中で動きます。Claude、Cline、Mistral Vibe などです。検査はプロンプトではなく NodeGX のサーバにあるので、どれでも効きます。Claude Desktop は、チャットの中に NodeGX Studio を出せます。Claude Code と Cline は、チャットの横のブラウザ窓で Studio を開きます。

つなぐには、`npm create nodegx my-apps` が Claude Code、Cline、Vibe 用のフォルダを用意します。NodeGX エディタでは、スタート画面の **Connect Claude Code** が Claude Code 向けに同じことをします。Studio のヘッダーにも同じボタンがあります。
