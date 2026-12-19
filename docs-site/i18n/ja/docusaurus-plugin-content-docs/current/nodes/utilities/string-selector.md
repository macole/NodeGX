---
title: "Index To String"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止された引きです。数のインデックスで、作者が並べた文字列の一つを出します。

String Selector (shown as 'Index To String') holds a numbered series of author-entered strings and outputs the one at the current `index` on `currentValue`, firing `indexChanged` when the index changes. It is deprecated; a States node (mapping each state to arbitrary values) or an Expression covers the same need with more flexibility.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use States or an Expression instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Utilities |
| 型の名前 | `String Selector` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `index` | Number | `0` | Which of the numbered strings to publish, counting from zero and truncated to a whole number |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `currentValue` | String | — | The numbered string sitting at Index, or nothing when there is none |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `indexChanged` | Signal | — | Fires when Index changes, after Current Value has been updated |

## Dynamic ports

_This node's port list changes at runtime (numbered-inputs); the tables above may be incomplete for a given instance._

Accepts an unbounded numbered series of inputs (see numberedInputs); ports are named "&lt;base> &lt;N>" counting from 0.

## 実行時のポート {#ports-at-runtime}

Inputs are a numbered series: ports named 'input 0', 'input 1', … (displayed 'String for N') are added by the editor as each is used; there is no static bound on the count.

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
