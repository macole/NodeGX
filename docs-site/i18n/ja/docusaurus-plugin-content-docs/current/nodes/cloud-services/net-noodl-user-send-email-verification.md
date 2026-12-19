---
title: "Send Email Verification"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止です。確認のメールを送るよう頼みます。後継はクラウド関数の流れです。

Send Email Verification sends the `email` (string value) to the backend when `send` (Do, signal) is triggered, causing a verification email to be sent; `success`/`failure` (signals) and `error` (string value) report the outcome. It is marked deprecated in the runtime — the source directs new work to cloud functions, where a component called via CloudFunction2 controls the verification email and token server-side.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — implement email verification in a cloud function called via CloudFunction2 instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Cloud Services |
| 型の名前 | `net.noodl.user.SendEmailVerification` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `email` | String | — | Address to send the verification link to |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `send` | Signal | — | Asks the backend to email a verification link to Email |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `success` | Signal | — | Fires once the request has been accepted, which does not mean the address exists |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Why the last request failed; empty until one does |
| `failure` | Signal | — | Fires when the request could not be made, after the reason has been reported on the error channel |

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
