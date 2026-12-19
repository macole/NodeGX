---
title: "Number Blend"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止された、番号入力の数の補間です。新しいグラフでは Number Remapper か Animate To Value を使います。

The legacy Number Blend interpolates across its numbered `value-N` inputs as `blendValue` moves 0→1, with optional clamping — the numeric sibling of Color Blend. Deprecated: Number Remapper covers range mapping and Animate To Value covers animated values.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use Number Remapper (range mapping) or net.noodl.animatetovalue (tweening) instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Interpolation |
| 型の名前 | `Number Blend` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `blendValue` | Number | `0` | Position along the number list, where 1 is exactly Number 1 and 1.5 is halfway to Number 2 |
| `clamp` | Boolean | `false` | Holds Blend Value inside the list rather than extrapolating past either end |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `result` | Number | — | The interpolated number |

## Dynamic ports

_This node's port list changes at runtime (numbered-inputs); the tables above may be incomplete for a given instance._

Accepts an unbounded numbered series of inputs (see numberedInputs); ports are named "&lt;base> &lt;N>" counting from 0.

## 実行時のポート {#ports-at-runtime}

The `value-N` inputs are generated from the configured count (numbered-inputs mechanism).

## 関連するノード {#related-nodes}

[Number Remapper](../math/number-remapper.md), [Animate To Value](../animation/net-noodl-animatetovalue.md), [Color Blend](./color-blend.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
