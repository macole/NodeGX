---
title: "Model"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

読み書きと削除が一つに混ざった、廃止されたクラウドのレコードです。後継は DbModel2 と専用の書き込みノードです。

DbModel (Model) is the original cloud-record node: one node that fetched, created, saved and deleted a database record via `fetch`, `new`, `insert`, `save` and `delete` signal inputs. It is deprecated and hidden from the node picker. Reading a record is now done with DbModel2 (Record); writing is split into NewDbModelProperties (Create Record), SetDbModelProperties (Update Record) and DeleteDbModelProperties (Delete Record), which are simpler to reason about because each node performs exactly one operation.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use DbModel2 (Record) for reading and Create Record / Update Record / Delete Record for writing instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Cloud Services |
| 型の名前 | `DbModel` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `modelId` | String | — | Id of the record to read and write |
| `properties` | Stringlist | — | Names of the record properties to expose, each of which becomes an input and an output port |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `delete` | Signal | — | Deletes the record from the backend |
| `fetch` | Signal | — | Re-reads the record from the backend, replacing the copy held in memory |
| `insert` | Signal | — | Creates the record in the backend from the property inputs |
| `new` | Signal | — | Creates a record in memory from the property inputs, without saving it |
| `save` | Signal | — | Writes the record's current values to the backend |
| `store` | Signal | — | Copies the property inputs onto the record held in memory without saving it |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `id` | String | — | Id of the record this node is bound to, whether or not it has been read yet |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | Fires when a property of the bound record changes, including a change another node made |
| `created` | Signal | — | Fires once a new record has been created in the backend |
| `deleted` | Signal | — | Fires once the record has been deleted from the backend |
| `fetched` | Signal | — | Fires once the record has been read and the property outputs are up to date |
| `saved` | Signal | — | Fires once the record has been written to the backend |
| `stored` | Signal | — | Fires once the property inputs have been copied onto the record held in memory |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Why the last action failed; empty until one does |
| `failure` | Signal | — | Fires when the last action could not be completed, after the reason has been reported on the error channel |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Some ports are discovered at runtime from user code, parameters or connected components, and are pushed to the editor per instance; the static port list below is incomplete for such instances.

## 実行時のポート {#ports-at-runtime}

Ports are runtime-determined: property inputs/outputs were generated per instance from the selected cloud database class schema and pushed to the editor. An authoring tool should not place this node at all; the static port list is incomplete by design.

## 関連するノード {#related-nodes}

[Record](./db-model2.md), [Create Record](../data/new-db-model-properties.md), [Update Record](../data/set-db-model-properties.md), [Delete Record](../data/delete-db-model-properties.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
