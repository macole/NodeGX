---
title: Drop Zone — 落とす場所
sidebar_position: 9
---

Group、Text、Image、Circle、Video のどれでも **Accept Drops** を入れると、[Drag Source](./drag-source.md) をそこへ落とせます。かんばんの列がよくある例です。カードを持つ一覧がゾーンで、各カードが元です。

ポートは、プロパティパネルの *Advanced CSS* の下、**Drop Zone** グループにあります。

## 人に見えるもの {#what-a-person-sees}

- **Drag Over** は、ゾーンが受け取るものが上に乗っているあいだ true になります。枠や背景へつなぐと、ゾーンが光ります。
- **Make Room が入っていると**（既定）、ゾーンは子をずらして、落ちる場所を見せます。ゾーンに沿って動かすと隙間も動き、離れると閉じます。ゾーンは隙間の分だけ伸びるので、中身ははみ出しません。子は描き直されず動かされるので、誰かがホバーしているあいだ、グラフは何も走りません。
- 項目がすでにいる場所の上では隙間は開きません。薄くなった元が、すでにそこに立っているからです。

## 入力 {#inputs}

| ポート | すること |
|---|---|
| Accept Drops | これを入れます。既定は切です |
| Accept Kind | このゾーンが受け取る Drag Kind。カンマ区切り。空なら何でも受けます |
| Make Room | 落ちる場所に隙間を開けます。切なら子は動かず、**Drop Index** だけが報告されます |
| Zone Name | キーボードでものを動かしているあいだ、スクリーンリーダーがこのゾーンを呼ぶ名前。「Thursday」など |

## 出力 {#outputs}

| ポート | いつ |
|---|---|
| Dropped | ここに何かが落ちた。下の二つの出力が最新になったあとに発火します。データはここで動かします |
| Dropped Value | 元の **Drag Value** |
| Drop Index | このゾーンの子のあいだで、どこに着いたか。0 から数えます |
| Drag Over | このゾーンが受け取るものが上に乗っているあいだ true |

## Drop Index は、落とした項目を数に入れない {#drop-index-leaves-the-dropped-item-out}

**Drop Index** は、ドラッグしているものをすでに外したかのように、ほかの子だけを数えます。なので、古い場所から項目を外したあと、入れるインデックスです。同じ Function が、一覧のあいだの移動と、一つの一覧の中の並べ替えの両方を扱います。

```js
var card = Noodl.Objects[Inputs.id];
Noodl.Arrays[card.get('list')].remove(card);
card.set('list', Inputs.list);
Noodl.Arrays[Inputs.list].addAtIndex(card, Inputs.index);
```

## ゾーンの中のゾーン {#zones-inside-zones}

ポインタの下で、項目を受け取るいちばん内側のゾーンがドロップを受け、周りのゾーンは何も受けません。**Accept Kind** が合わないゾーンは飛ばされるので、その周りの、合うゾーンがまだドロップを受けられます。

**Drop Index** は、ゾーンの *直接の* 子を数えます。**Accept Drops** は、子がカードである要素に付けてください。列の中の一覧などです。周りの列には付けません。列の題が、枠として数えられてしまいます。
