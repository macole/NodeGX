---
title: "Globals"
---
:::warning 廃止
このノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。
:::

利用者が名前を付けるポートを持った、廃止されたグローバル値です。後継は Variable2 / Set Variable で、オブジェクトなら Model2 です。

Globals exposed an open-ended set of user-named, untyped ports where every Globals node in the project shared one value per port name: setting an input on any instance updated the same-named output on all instances. It is deprecated; Variable2 and Set Variable provide the same app-wide shared values with clearer naming, and Model2 covers shared structured objects.

## いつ使うか {#when-to-use-it}

Do not use in new graphs — use Variable2 and Set Variable instead (Model2 for shared objects).

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Utilities |
| 型の名前 | `Globals` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Some ports are discovered at runtime from user code, parameters or connected components, and are pushed to the editor per instance; the static port list below is incomplete for such instances.

## 実行時のポート {#ports-at-runtime}

All ports are user-defined per instance through the editor's port editor: any name can be added as an untyped input or output, and the runtime registers them on demand. No static port list exists.

## 関連するノード {#related-nodes}

[Variable](../data/variable2.md), [Set Variable](../data/set-variable.md), [Object](../data/model2.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — the type is deprecated in the catalog, so nobody building today is offered one. A project that still holds one exports it as a named deferral, which is the right answer for a node its own editor has retired.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
