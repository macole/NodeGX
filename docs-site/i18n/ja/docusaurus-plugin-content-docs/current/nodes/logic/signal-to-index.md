---
title: "Signal To Index"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止です。最後に発火した、番号付きの信号入力のインデックスを出します。

Signal To Index accepts a numbered series of signal inputs and outputs the index of the one that fired most recently on `index`, firing `signalTriggered` on every trigger. It is deprecated and hidden from the node picker: the States node covers the same need — mapping several triggers to one of a set of values — with named states and per-state values instead of bare indices.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use States instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Logic |
| 型の名前 | `Signal To Index` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `index` | Number | — | Number of the signal input that last fired, counting from zero |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `signalTriggered` | Signal | — | Fires when any signal input fires, once Index holds the number of the input that fired |

## Dynamic ports

_This node's port list changes at runtime (numbered-inputs); the tables above may be incomplete for a given instance._

Accepts an unbounded numbered series of inputs (see numberedInputs); ports are named "&lt;base> &lt;N>" counting from 0.

## 実行時のポート {#ports-at-runtime}

Inputs are numbered ports named "input 0", "input 1", … counting from 0 (displayed as "Signal 0", "Signal 1"); each is edge-triggered, and a per-port "Start Index" selector sets the initial index. Deprecated — an authoring tool should not create this node.

## 関連するノード {#related-nodes}

[States](../animation/states.md), [Switch](./switch.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
