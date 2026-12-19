---
title: "Set Component Object Properties"
---
store が発火すると、宣言した値を、このコンポーネントのインスタンス自身のオブジェクトへ書きます。

The writing half of Component Object: property values set on this node's declared inputs are committed to the enclosing component instance's object when `store` fires, and every Component Object / Parent Component Object reader of that instance sees the change immediately. `done` confirms the write, and `completed` follows it on every invocation.

## いつ使うか {#when-to-use-it}

Mutating instance-scoped state: resetting a wizard, recording a selection local to this instance. For state shared across instances or screens use Objects (Model2) or Variables instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Component Utilities |
| 型の名前 | `net.noodl.SetComponentObjectProperties` |
| 動く場所 | browser, cloud |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `properties` | Stringlist | — | Names of the values this node writes, each becoming an input to supply it |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `store` | Signal | — | Writes every supplied property value into the component object |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `completed` | Signal | — | Fires after every invocation. This node has no other outcome — no Unchanged and no Failure — so it always fires together with Done, and wiring either one does the same thing. It is here on every action so that reaching for it is never a per-node decision |
| `done` | Signal | — | Fires once every property has been written |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Property input ports follow the "properties" parameter.

## 実行時のポート {#ports-at-runtime}

Property inputs are generated from the per-instance `properties` list (runtime-discovered).

## 例 {#examples}

**Wizard step state shared via Component Object**

Component Object is per-component-instance shared state: every node in the same component instance — and, via the Parent variants, in its child components — reads and writes the same object without wires between them. The wizard holds `step` in its Component Object; the embedded controls component advances it with Set Parent Component Object Properties and reads it with Parent Component Object. Two wizard instances on one page would each have their own independent `step`, which is exactly what plain shared Objects would not give you.

## 関連するノード {#related-nodes}

[Component Object](./net-noodl-component-object.md), [Set Parent Component Object Properties](./net-noodl-set-parent-component-object-properties.md), [Set Object Properties](../data/set-model-properties.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
