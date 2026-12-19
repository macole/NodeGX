---
title: "Parent Component Object"
---
子コンポーネントの中から、囲んでいる親コンポーネントの、インスタンス用オブジェクトを読みます。

Parent Component Object opens the same per-instance store as the parent's Component Object, from within a child. Properties declared on the node become value outputs that update reactively as anything writes the parent's object; `changed` fires per write. This is how reusable child components (controls, toolbars, wizard steps) participate in their host's state without dedicated ports for every value.

## いつ使うか {#when-to-use-it}

Child components that are conceptually part of their parent and share its state — wizard controls, list toolbars. For unrelated components use Objects by id or events; for one-off values a Component Input is more explicit.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Component Utilities |
| 型の名前 | `net.noodl.ParentComponentObject` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `properties` | Stringlist | — | Names of the parent values to expose, each becoming a matching input and output |
| `runOnChange-object` | Boolean | `true` | Whether a new value on Parent object re-runs this node. On by default; untick to make this input passive so only the control signal runs it |
| `targetComponent` | Component | — | Which ancestor to read from; leave blank for the nearest one that has a Component Object |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `fetch` | Signal | — | Republishes every property from the parent now. This is additional to the outputs updating on their own; untick Parent object under Run On Value Change to stop that |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | Fires when a property on the resolved parent is written, unless Fetch is connected |
| `completed` | Signal | — | Fires after every invocation, whatever the outcome — wire this to carry on regardless. Failure still fires and still carries its reason, so this cannot hide an error |
| `done` | Signal | — | Fires once a Fetch you triggered has republished every property, after Fetched |
| `fetched` | Signal | — | Fires whenever every property is republished, whether by Fetch or by the parent being re-resolved |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Which ancestor was looked for and why it was not found |
| `failure` | Signal | — | Fires when no parent Component Object could be found, so there is nothing to read |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Property ports mirror the parent component object's property schema.

## 実行時のポート {#ports-at-runtime}

Property ports are generated from the per-instance `properties` list (runtime-discovered). Resolution walks up to the nearest ancestor component instance — the node is inert at the app root.

## 例 {#examples}

**Wizard step state shared via Component Object**

Component Object is per-component-instance shared state: every node in the same component instance — and, via the Parent variants, in its child components — reads and writes the same object without wires between them. The wizard holds `step` in its Component Object; the embedded controls component advances it with Set Parent Component Object Properties and reads it with Parent Component Object. Two wizard instances on one page would each have their own independent `step`, which is exactly what plain shared Objects would not give you.

## 関連するノード {#related-nodes}

[Component Object](./net-noodl-component-object.md), [Set Parent Component Object Properties](./net-noodl-set-parent-component-object-properties.md), [Component Inputs](./component-inputs.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
