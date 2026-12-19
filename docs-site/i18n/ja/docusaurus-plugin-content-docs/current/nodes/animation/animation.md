---
title: "Animation"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止されたキーフレーム再生です。新しいグラフでは、トランジション付きの States か Animate To Value を使います。

The legacy Animation node plays an editor-authored keyframe animation over its target values, with play/jump/replay signal controls in both directions. It is deprecated and hidden from the node picker; States covers state-shaped animation and Animate To Value covers single-value tweens.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use States or net.noodl.animatetovalue instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Animation |
| 型の名前 | `Animation` |
| 動く場所 | browser |
| SSR との相性 | partial — The scheduler clock is frozen during server render; animations do not run or complete there. |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `cubicBezierP1X` | Number | — | First control point along the time axis, clamped between 0 and 1; used only when Easing Curve is Cubic Bezier |
| `cubicBezierP1Y` | Number | — | First control point along the value axis, where beyond 0 and 1 overshoots; used only when Easing Curve is Cubic Bezier |
| `cubicBezierP2X` | Number | — | Second control point along the time axis, clamped between 0 and 1; used only when Easing Curve is Cubic Bezier |
| `cubicBezierP2Y` | Number | — | Second control point along the value axis, where beyond 0 and 1 overshoots; used only when Easing Curve is Cubic Bezier |
| `duration` | Number | `300` | How long a play takes, in milliseconds |
| `easingCurve` | Enum (`easeOut`, `easeIn`, `linear`, `easeInOut`, `cubicBezier`) | `easeOut` | Shape of the movement between each value's start and end |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `jumpToEnd` | Signal | — | Sets every value to its end value with no animation |
| `jumpToStart` | Signal | — | Sets every value to its start value with no animation |
| `playToEnd` | Signal | — | Animates every value from where it is now to its end value |
| `playToStart` | Signal | — | Animates every value from where it is now to its start value |
| `replayToEnd` | Signal | — | Animates every value from its start value to its end value, wherever it is now |
| `replayToStart` | Signal | — | Animates every value from its end value to its start value, wherever it is now |
| `stop` | Signal | — | Abandons the play in progress, leaving every animated output unset |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `hasReachedEnd` | Signal | — | Fires when a play towards the end values has finished |
| `hasReachedStart` | Signal | — | Fires when a play towards the start values has finished |

## Dynamic ports

_This node's port list changes at runtime (declared-port-groups, runtime-discovered); the tables above may be incomplete for a given instance._

Declares conditional/expandable port groups whose visibility depends on parameter values (see declaredPortGroups). Some ports are discovered at runtime from user code, parameters or connected components, and are pushed to the editor per instance; the static port list below is incomplete for such instances.

| 条件 | 出る入力 | 出る出力 |
|---|---|---|
| easingCurve = cubicBezier | `cubicBezierP1X`, `cubicBezierP1Y`, `cubicBezierP2X`, `cubicBezierP2Y` | — |
| — | — | — |
| '{{portname}}.startMode' = explicit | — | — |

## 実行時のポート {#ports-at-runtime}

Animated value outputs are runtime-registered from the keyframe tracks authored on the node instance; easing ports swap by curve type (declared-port-groups).

## 関連するノード {#related-nodes}

[States](./states.md), [Animate To Value](./net-noodl-animatetovalue.md), [Color Blend](../interpolation/color-blend.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
