---
title: "Repeater Item"
---
リピーターの項目コンポーネントの中で、その行の item id と、追加・削除の寿命を出します。

Repeater Item gives an item component access to its own position in the enclosing Repeater. `itemId` outputs the id of the object this instance renders — the key that lets row-level actions target row-level data. `added` fires when the instance enters the list; `tryRemove` initiates this row's removal, with `removeCompleted` letting an exit animation finish before the instance is destroyed.

## いつ使うか {#when-to-use-it}

Any per-row behaviour in a repeated component: writing back to the row's object, removal buttons, staggered entrance/exit animation. Outside a repeater item component the node has nothing to bind to.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Data |
| 型の名前 | `For Each Actions` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `removeCompleted` | Signal | — | Tells the Repeater the exit work is finished and this item may now be destroyed; needed only when Try Remove is connected |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `itemId` | String | — | Id of the record this repeated item was created for |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `added` | Signal | — | Fires once this repeated item has been created and Item Id is available |
| `completed` | Signal | — | Fires after every invocation, whatever the outcome — wire this to carry on regardless. Failure still fires and still carries its reason, so this cannot hide an error |
| `done` | Signal | — | Fires when a removal really was waiting on this handshake and has now been released |
| `tryRemove` | Signal | — | Fires before the Repeater destroys this item, and holds the removal until Remove Completed is pulsed — connect it only if something must run first |
| `unchanged` | Signal | — | Fires when no removal was waiting — Try Remove had not been raised, or this handshake was already completed |

## よくある組み方 {#patterns}

- `itemId` → Set Object Properties `modelId`: row edits write to exactly this row (27 occurrences in the real-project corpus).

## 例 {#examples}

**Repeater item writes back to its own record object**

Inside a Repeater item component, Repeater Item (For Each Actions) exposes `itemId` — the id of this row's object. Wiring it into Set Object Properties (SetModelProperties) `modelId` makes the write target exactly this row: toggling the checkbox stores `done` on the row's object, and every other node bound to that object updates. The row never needs to know which list it belongs to. The title rides the checkbox's own `label` port (`useLabel` on) rather than a sibling Text, so the words are a real click target that toggles the box.

## 関連するノード {#related-nodes}

[Repeater](../visual/for-each.md), [Object](./model2.md), [Set Object Properties](./set-model-properties.md), [Remove Object From Array](./collection-remove.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
