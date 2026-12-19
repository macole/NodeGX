---
title: "Transition"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止された、一つの値の補間です。新しいグラフでは Animate To Value（net.noodl.animatetovalue）を使います。

The legacy Transition node tweens `currentValue` toward `targetValue` with duration/delay/easing — the same contract Animate To Value now provides, plus an override-current-value pair for jumping mid-flight. Deprecated and hidden from the picker.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use net.noodl.animatetovalue instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Animation |
| 型の名前 | `Transition` |
| 動く場所 | browser |
| SSR との相性 | partial — The scheduler clock is frozen during server render; the transition does not animate or complete there. |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `delay` | Number | `0` | How long to wait before the move begins, in milliseconds |
| `duration` | Number | `300` | How long the move takes, in milliseconds |
| `easingCurve` | Enum (`easeOut`, `easeIn`, `linear`, `easeInOut`) | `easeOut` | Shape of the movement between where the value is and Target Value |
| `overrideCurrentValue.value` | Number | — | Value to jump straight to when Do fires, without animating |
| `targetValue` | Number | — | Value to move towards; the first one to arrive is adopted outright rather than animated to |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `overrideCurrentValue.do` | Signal | — | Jumps Current Value to Override Value and carries on towards Target Value from there |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `currentValue` | Number | — | Where the move has got to, updated every frame while it runs |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `atTargetValue` | Signal | — | Fires when the value settles on Target Value, and not at all if a new target interrupted it |

## 関連するノード {#related-nodes}

[Animate To Value](./net-noodl-animatetovalue.md), [States](./states.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
