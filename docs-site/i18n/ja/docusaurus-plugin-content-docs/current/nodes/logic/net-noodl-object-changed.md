---
title: "Object Changed"
---
:::note
このノードは、ノードピッカーには直接出ません。
:::

Object の中で何が変わったかを報告します。追加または編集されたキーと、新しい値、古い値です。

Object Changed watches one Noodl Object and reports its changes as they happen, rather than only noticing that a different Object arrived. `keyAdded` (Key Added) fires when a key that did not exist now does; `keyChanged` (Key Changed) fires when an existing key is given a different value; `objectReplaced` (Object Replaced) fires when a different Object arrives on the input, including the very first one. Each signal is accompanied by `key` (Key), `value` (Value) and `previousValue` (Previous Value), written before the signal is sent so a downstream node reading them on the signal sees the change the signal is about. Writing a key the value it already holds reports nothing — the runtime itself suppresses it. Only Noodl Objects broadcast their edits; a plain JavaScript object is accepted but only its replacement can be reported, and an Array is declined outright because Array Changed is the node for it.

## いつ使うか {#when-to-use-it}

Use it when a graph must react to *what* changed inside an Object rather than merely that it changed — logging an audit trail, saving only the field that was edited, or driving a different branch for a newly added key than for an edited one. Value Changed is the right node when only the fact of a change matters, or when the input is not an Object: it compares identity, so an Object edited in place is not a change there. Reach for Array Changed when the input is an Array.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Logic |
| 型の名前 | `net.noodl.ObjectChanged` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `object` | Object | — | The Object to watch. Changes to its keys are reported as they happen; sending a different Object reports Object Replaced. A plain JavaScript object that is not a Noodl Object cannot be watched key-by-key — only its replacement is reported |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `key` | String | — | The key the last Key Added or Key Changed was about; empty after Object Replaced, which is about no single key |
| `previousValue` | * | — | The value that key held before — empty when the key has just been added — or, after Object Replaced, the Object that was being watched before |
| `value` | * | — | The new value of that key — or, after Object Replaced, the Object that just arrived |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `keyAdded` | Signal | — | Fires when a key that did not exist on the watched Object now does |
| `keyChanged` | Signal | — | Fires when a key that already existed on the watched Object is given a different value |
| `objectReplaced` | Signal | — | Fires when a different Object arrives on the input, including the first one and including an explicit clear; Key is empty and Value / Previous Value carry the Objects themselves |

## よくある組み方 {#patterns}

- An Object's `keyChanged` → a Function's `do`, with `key` and `value` wired in: react to one edited field without re-reading the whole Object.
- `keyAdded` and `keyChanged` into separate branches: treat a first-time value differently from a correction.

## 注意 {#watch-out-for}

- Wiring an Array to Object. The node declines it, because an array's change event carries no key; use Array Changed.
- Expecting it to report edits to a plain JavaScript object. Only Noodl Objects broadcast their writes — build the value as an Object node if you need per-key reporting.

## 関連するノード {#related-nodes}

[Value Changed](./value-changed.md), [Array Changed](./net-noodl-array-changed.md), [Object](../data/model2.md), [Set Object Properties](../data/set-model-properties.md)

## Code export

Does not export to React yet. A project that uses it exports with this node named in the export report.

Why: deliberately out of scope — not offered in the node picker, so it cannot be placed. It exists for graphs that already have one, and those export as named deferrals.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
