---
title: "Undo / Redo"
---
ストアを、State History が記録した履歴の中で、後ろへ、前へ、または特定の地点へ動かします。

Drives the history that a State History node on the same store is recording; it records nothing itself, so a store with no State History node has nothing to undo and says so on Error rather than failing quietly. Undo and Redo step one entry; Jump To moves straight to `targetIndex`, which is what a timeline UI needs. Each move is an ordinary store commit, so subscribers and bindings update exactly as they do for any other change. After every move, `fullyRestorable` and `byReferenceKeys` describe *the restore that just happened* — not the whole history — so an author can tell the user when a particular step could not be fully reversed instead of leaving them to notice.

## いつ使うか {#when-to-use-it}

Wire it to Undo and Redo buttons, a keyboard shortcut, or a timeline UI. One node can serve all three: Undo, Redo and Jump To are separate signals on the same node. Take the buttons' enabled state from the State History node's `canUndo`/`canRedo` rather than from here.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Data |
| 型の名前 | `net.noodl.StateHistory.Undo` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `storeName` | String | `app` | Names the store to step through; a State History node must already be tracking it |
| `targetIndex` | Number | `0` | Entry to move to when Jump To is signalled, counting from zero; ignored by Undo and Redo |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `jumpTo` | Signal | — | Moves the store to the entry named by Target Index |
| `redo` | Signal | — | Steps the store forward one entry, or fires Unchanged when it is already at the end |
| `undo` | Signal | — | Steps the store back one entry, or fires Unchanged when it is already at the beginning |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `byReferenceKeys` | String | — | Comma-separated keys the restored entry put back as the same live object rather than as a copy |
| `fullyRestorable` | Boolean | — | False when the entry just restored held live objects a snapshot could only keep by reference |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `completed` | Signal | — | Fires after every invocation, whatever the outcome — wire this to carry on regardless. Failure still fires and still carries its reason, so this cannot hide an error |
| `done` | Signal | — | Fires when the step actually moved the store |
| `jumped` | Signal | — | Fires once the store holds the entry Target Index named |
| `redone` | Signal | — | Fires when a step forward actually happened, and not when the history was already at its end |
| `unchanged` | Signal | — | Fires when the history had nowhere to go — an Undo at the beginning or a Redo at the end. Not a failure: this is an ordinary end-stop, and it used to be silent |
| `undone` | Signal | — | Fires when a step back actually happened, and not when the history was already at its beginning |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Why the last step failed; blank once one succeeds |
| `failure` | Signal | — | Fires when the step could not be made, because nothing is tracking the store or Target Index is outside the history |

## よくある組み方 {#patterns}

- State History `canUndo` → the Undo button's enabled state, and this node's `undo` → its click. The recording node owns the availability; this one owns the action.
- `jumpTo` with `targetIndex` from a Repeater index, for a clickable timeline.
- Show `byReferenceKeys` after a move where `fullyRestorable` is false, rather than leaving the user to discover the gap.

## 注意 {#watch-out-for}

- Expecting it to work without a State History node on the same store — it drives a history, it does not keep one.
- Wiring Undo to a button whose enabled state ignores `canUndo`: the button then does nothing at the end of the history.
- Treating a failed move as impossible. Read `error` — out-of-range jumps and truncated redo tails are both normal.

## 例 {#examples}

**Shared state: one store read by two unrelated components**

Two components that are not parent and child, sharing state through a named store instead of prop drilling or a Send/Receive Event pair. Sign In writes `user` with Set Global Store; Header declares the same store by name and reads `user` from it — no wiring runs between the two components, because naming the store is what connects them. Header subscribes to just the `user` key, so a write to any other key does not wake it, and puts the value into its greeting through a String Format whose `{user}` tag is the input the wire lands on. The store persists under its storage key, so the greeting survives a reload.

## 関連するノード {#related-nodes}

[State History](./net-noodl-state-history.md), [State Snapshot](./net-noodl-state-snapshot.md), [Global Store](./net-noodl-global-store.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
