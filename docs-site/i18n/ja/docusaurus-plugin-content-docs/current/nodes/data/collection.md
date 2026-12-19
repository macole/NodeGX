---
title: "Array"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止された、何でも入る共有配列です。Collection2（Array）と、CollectionInsert / Remove / Clear / New を使います。

The legacy Collection node bundled the shared-list store and all its mutations (add/remove/clear/new/store/fetch) into one node. Its replacement splits reading (Array/Collection2) from the individual mutation nodes, keeping graphs legible. The underlying shared-by-id array store is the same, so legacy and current nodes interoperate on the same `collectionId`s.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use Collection2 with CollectionInsert/CollectionRemove/CollectionClear/CollectionNew instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Data |
| 型の名前 | `Collection` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `collectionId` | String (CollectionName id) | — | — |
| `items` | Array | — | — |
| `modifyId` | String | — | — |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `add` | Signal | — | — |
| `clear` | Signal | — | — |
| `fetch` | Signal | — | — |
| `new` | Signal | — | — |
| `remove` | Signal | — | — |
| `store` | Signal | — | — |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `count` | Number | — | — |
| `id` | String | — | — |
| `items` | Array | — | — |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | — |
| `created` | Signal | — | — |
| `fetched` | Signal | — | — |
| `modified` | Signal | — | — |
| `stored` | Signal | — | — |

## 関連するノード {#related-nodes}

[Array](./collection2.md), [Insert Object Into Array](./collection-insert.md), [Remove Object From Array](./collection-remove.md), [Clear Array](./collection-clear.md), [Create New Array](./collection-new.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
