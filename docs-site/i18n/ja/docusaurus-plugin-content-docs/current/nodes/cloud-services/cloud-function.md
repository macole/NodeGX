---
title: "Cloud Function"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

名前付きサーバ関数を呼ぶ、廃止された v1 です。後継は CloudFunction2（表示名も Cloud Function）です。

The original cloud-function caller: it POSTs the values of its `params` list to a server function addressed by the `functionName` string input and exposes the raw reply on `result`. It is deprecated and hidden from the node picker; CloudFunction2 supersedes it, targeting a cloud function component built with `noodl.cloud.request`/`noodl.cloud.response` and mirroring that component's declared parameters and results as typed ports instead of a free-form name and result blob.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use CloudFunction2 instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Cloud Services |
| 型の名前 | `Cloud Function` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `functionName` | String | — | Name of the cloud function to run |
| `params` | Stringlist | — | Names of the parameters to send, each of which becomes an input port |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `call` | Signal | — | Runs the named cloud function with the current parameter values |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `result` | * | — | Whatever the function returned, with records and arrays deserialised where they can be |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `success` | Signal | — | Fires once the function has returned and Result is up to date |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `failure` | Signal | — | Fires when the call failed, and also when it succeeded without returning a result; this node carries no reason for either |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Some ports are discovered at runtime from user code, parameters or connected components, and are pushed to the editor per instance; the static port list below is incomplete for such instances.

## 実行時のポート {#ports-at-runtime}

Each name in the `params` stringlist becomes a `pm-<name>` input; the reply is exposed on the static `result` output. Ports are runtime-discovered per instance; only existing projects should still contain this node.

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
