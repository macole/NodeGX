---
title: "REST"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

スクリプトで組むリクエストとレスポンスです。リクエスト側が呼び出しを形作り、レスポンス側が中身を出力ポートへ写します。

The REST node wraps one HTTP endpoint in two small scripts. The request script assembles method, resource and body from the node's script-declared `Inputs`; the response script reads `Response.content`/`Response.status` and assigns `Outputs`, and those script-declared names are the node's ports. `fetch` runs the request, `success`/`failure` report the outcome, `cancel` aborts in flight.

## いつ使うか {#when-to-use-it}

Recurring API endpoints that deserve a typed port surface — the mapping lives in the node, the graph sees clean ports. For a quick GET with no mapping, HTTP Request is lighter; for secrets or server-side work, call a cloud function instead of embedding keys client-side.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Data |
| 型の名前 | `REST2` |
| 動く場所 | browser, cloud |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `method` | Enum (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | `GET` | — |
| `requestScript` | String | `//Add custom code to setup the request object before the request
//is made.
//
//*Request.resource     contains the resource path of the request.
//*Request.method       contains the method, GET, POST, PUT or DELETE.
//*Request.headers      is a map where you can add additional headers.
//*Request.parameters   is a map the parameters that will be appended
//                      to the url.
//*Request.content      contains the content of the request as a javascript
//                      object.
//
` | — |
| `resource` | String | `/` | — |
| `responseScript` | String | `// Add custom code to convert the response content to outputs
//
//*Response.status    The status code of the response
//*Response.content   The content of the response as a javascript
//                    object.
//*Response.request   The request object that resulted in the response.
//
//*Inputs and *Outputs contain the inputs and outputs of the node.
` | — |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `cancel` | Signal | — | — |
| `fetch` | Signal | — | — |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `canceled` | Signal | — | — |
| `success` | Signal | — | — |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `failure` | Signal | — | — |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Input and output ports are parsed from the request/response scripts in the node parameters (custom headers, query parameters and response mappings become ports).

## 実行時のポート {#ports-at-runtime}

All data ports are runtime-discovered from the two scripts' Inputs./Outputs. references, exactly like a Function node — write the scripts first, then wire to the names they declare.

## 注意 {#watch-out-for}

- Embedding API secrets in the request script — anything client-side ships to the browser; put secrets behind a cloud function.

## 例 {#examples}

**REST node feeding a repeater**

The REST node is retired: the editor no longer offers it, and HTTP Request replaces it in new work. This example is here for the projects that still have one. It wraps a request/response pair in two scripts: the request script assembles the call from the node's script-declared inputs, and the response script maps the payload onto script-declared outputs — here an `items` array. Ports come from those scripts (that is its dynamism). `fetch` on mount loads the list; `success`/`failure` sequence what follows. For a one-off GET without mapping scripts, HTTP Request is the lighter tool.

## 関連するノード {#related-nodes}

[HTTP Request](./net-noodl-http.md), [Function](../custom-code/java-script-function.md), [Cloud Function](../cloud-services/cloud-function2.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
