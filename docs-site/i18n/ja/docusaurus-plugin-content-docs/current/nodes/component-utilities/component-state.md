---
title: "Component Object"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止された、インスタンスごとの状態です。Component Object（net.noodl.ComponentObject）を使います。

The legacy Component State node held named values scoped to the component instance — the role now filled by Component Object, which shares the same instance-scoped store semantics with a clearer read/write split. Deprecated and hidden from the picker.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use net.noodl.ComponentObject (with Set Component Object Properties) instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Component Utilities |
| 型の名前 | `Component State` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `properties` | Stringlist | — | Names of the values this component keeps, each becoming a matching input and output |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `fetch` | Signal | — | Republishes every property; connecting this stops the outputs updating on their own |
| `store` | Signal | — | Writes the supplied property values into the component object |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | Fires when any property is written, unless Fetch is connected |
| `fetched` | Signal | — | Fires once Fetch has republished every property |
| `stored` | Signal | — | Fires once Set has written every property |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Some ports are discovered at runtime from user code, parameters or connected components, and are pushed to the editor per instance; the static port list below is incomplete for such instances.

## 実行時のポート {#ports-at-runtime}

Property ports are generated from the per-instance `properties` list (runtime-discovered).

## 関連するノード {#related-nodes}

[Component Object](./net-noodl-component-object.md), [Set Component Object Properties](./net-noodl-set-component-object-properties.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
