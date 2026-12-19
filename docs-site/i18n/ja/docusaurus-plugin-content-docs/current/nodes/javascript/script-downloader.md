---
title: "Script Downloader"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

外部スクリプトの URL を読む、廃止されたノードです。プロジェクトのモジュールか、script タグを挿す Function を使います。

The legacy Script Downloader fetches the JavaScript files listed on its numbered inputs and fires `loaded` when they are available. Deprecated and hidden from the picker.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — prefer bundled project modules; where a runtime script tag is unavoidable, inject it from a Function node and gate downstream work on its load event.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Javascript |
| 型の名前 | `Script Downloader` |
| 動く場所 | browser |
| SSR との相性 | client-only — Scripts are injected into the browser DOM; they load after hydration. |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `startLoad` | Boolean | `true` | Whether the scripts are fetched as soon as the node appears, rather than waiting for Load |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `load` | Signal | — | Fetches every script that is not already in the page |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `loaded` | Signal | — | Fires once every script has finished loading; a script that fails to load reports nothing and this never fires |

## Dynamic ports

_This node's port list changes at runtime (numbered-inputs); the tables above may be incomplete for a given instance._

Accepts an unbounded numbered series of inputs (see numberedInputs); ports are named "&lt;base> &lt;N>" counting from 0.

## 実行時のポート {#ports-at-runtime}

Script-URL inputs are generated from the configured count (numbered-inputs mechanism).

## 関連するノード {#related-nodes}

[Function](../custom-code/java-script-function.md), [Script](../custom-code/javascript2.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
