---
title: "Device Orientation"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

回転 X/Y/Z を出す、廃止されたセンサです。直接の後継はありません。DeviceOrientation API を Function から使います。

The legacy Device Orientation node streams the device's rotation on three number outputs. It is deprecated and hidden from the picker; modern browsers gate the underlying API behind permission prompts the node predates.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — read the DeviceOrientation API from a Function node, handling the permission request explicitly.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Sensors |
| 型の名前 | `Gyroscope` |
| 動く場所 | browser |
| SSR との相性 | client-only — Device sensors only exist in the browser. |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `rotationX` | Number | — | Front-to-back tilt in degrees; it never updates on iOS, which requires a permission this node does not request |
| `rotationY` | Number | — | Left-to-right tilt in degrees; it never updates on iOS, which requires a permission this node does not request |
| `rotationZ` | Number | — | Compass heading in degrees; it never updates on iOS, which requires a permission this node does not request |

## 関連するノード {#related-nodes}

[Function](../custom-code/java-script-function.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
