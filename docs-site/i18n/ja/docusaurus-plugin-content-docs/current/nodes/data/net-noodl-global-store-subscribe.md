---
title: "Subscribe to Store"
---
名前付きのグローバルストアの特定のキーを見張り、変わると信号を出します。新しい値と、前の値を一緒に出します。

Subscribes to a store and fires only for the keys named in Keys, so a component that cares about one field is not woken by every unrelated write. Leaving Keys empty watches the whole store. Both Value and Previous Value update before `changed` fires, so a handler can compare them. Notifications arrive once per commit in subscriber registration order; a write that sets a key to the value it already held is not a change and fires nothing. Changing Store Name or Keys moves the subscription rather than adding a second one, and deleting the node removes it — a disposed node leaves no subscriber behind, which matters because a store outlives the components that read it.

## いつ使うか {#when-to-use-it}

Reacting to shared state changing, rather than rendering it. To display a value, wire Global Store's `state` straight into the UI; use Subscribe when something must *happen* on a change — refetch, animate, navigate, log. Prefer naming Keys over watching everything, so unrelated writes do not trigger work.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Data |
| 型の名前 | `net.noodl.GlobalStore.Subscribe` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `keys` | String | — | Comma-separated keys to watch; leave blank to react to every change in the store |
| `storeName` | String | `app` | Names the store to watch; must match the Store Name of the Global Store node that owns it |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changedKeys` | String | — | Comma-separated keys that changed in the notification that fired Changed |
| `previousValue` | * | — | The same projection as Value, as it was immediately before the change that fired Changed |
| `value` | * | — | The watched value: one key gives that key, several give an object of just those keys, none gives the whole store |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | Fires when one of the watched keys changed, and not for a commit that touched only other keys |

## よくある組み方 {#patterns}

- Name the keys you care about instead of leaving Keys empty, so a busy store does not wake every component on every write.
- Compare `previousValue` with `value` to react to a specific transition — signed-out to signed-in — rather than to any change at all.
- Global Store `state` for rendering; Subscribe `changed` for side effects. Using Subscribe to drive display work is usually a sign the state should simply be wired in.

## 注意 {#watch-out-for}

- Watching the whole store to react to one key: every unrelated write then does that component's work again.
- Expecting one notification per key when several were written in a batch — a batch is one commit, and `changedKeys` names all of them.
- Holding `previousValue` as a history. It is only the value immediately before this change; the State History node keeps a real history.

## 例 {#examples}

**Shared state: one store read by two unrelated components**

Two components that are not parent and child, sharing state through a named store instead of prop drilling or a Send/Receive Event pair. Sign In writes `user` with Set Global Store; Header declares the same store by name and reads `user` from it — no wiring runs between the two components, because naming the store is what connects them. Header subscribes to just the `user` key, so a write to any other key does not wake it, and puts the value into its greeting through a String Format whose `{user}` tag is the input the wire lands on. The store persists under its storage key, so the greeting survives a reload.

## 関連するノード {#related-nodes}

[Global Store](./net-noodl-global-store.md), [Set Global Store](./net-noodl-global-store-set.md), [Variable](./variable2.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
