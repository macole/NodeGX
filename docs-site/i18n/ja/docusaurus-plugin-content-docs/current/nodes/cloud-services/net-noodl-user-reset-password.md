---
title: "Reset Password"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

廃止です。メールされたトークンで、パスワードの再設定を終えます。後継はクラウド関数の流れです。

Reset Password submits `username`, `token` (from the reset email) and `newPassword` (string values) to the backend when `reset` (Do, signal) is triggered; `success`/`failure` (signals) and `error` (string value) report the outcome. It is marked deprecated in the runtime — the source directs new work to cloud functions, where the token verification and password update run server-side in a component called via CloudFunction2.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — implement password reset in a cloud function called via CloudFunction2 instead.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Cloud Services |
| 型の名前 | `net.noodl.user.ResetPassword` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `newPassword` | String | — | Password to set on the account |
| `token` | String | — | Reset token taken from the link in the email |
| `username` | String | — | Username the reset link was issued for |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `reset` | Signal | — | Sets the account password to New Password using the token from the reset email |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `success` | Signal | — | Fires once the password has been changed |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Why the last attempt failed; empty until one does |
| `failure` | Signal | — | Fires when the token was rejected or the request could not be made, after the reason has been reported on the error channel |

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
