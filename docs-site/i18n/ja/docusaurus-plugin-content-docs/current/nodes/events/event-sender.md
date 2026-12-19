---
title: "Send Event"
---
名前付きのイベントと、任意のペイロードを、同じチャネルの Receive Event すべてへ送ります。

Event Sender fires an app-wide (or scoped) event when its `sendEvent` signal triggers. The event is identified by `channelName`; every Event Receiver with the same channel fires in response, wherever it lives in the component tree — no wires between them. Payload values are declared on the `payload` parameter (a list of names); each declared name becomes an input port whose current value travels with the event and appears as an output on the receivers. `propagation` narrows delivery (e.g. to parent components only) instead of broadcasting globally.

## いつ使うか {#when-to-use-it}

Cross-cutting notifications where sender and receivers must stay decoupled: 'refresh now', 'user logged out', toast requests. For parent↔child communication prefer Component Inputs/Outputs; for shared state prefer Variables/Objects — events are moments, not state.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Events |
| 型の名前 | `Event Sender` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `channelName` | String (EventChannelName id) | `` | Name every Receive Event must match to hear this; nothing reports a name no receiver listens on |
| `payload` | Stringlist | — | Names of the values to carry with the event; each becomes an input here and an output on every matching Receive Event |
| `propagation` | Enum (`global`, `parent`, `children`, `siblings`) | `global` | How far the event travels: the whole app, or only the receivers above, below or beside this node |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `sendEvent` | Signal | — | Sends one event on Channel Name, after every payload input has settled |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `completed` | Signal | — | Fires after every invocation, whatever the outcome — wire this to carry on regardless. Failure still fires and still carries its reason, so this cannot hide an error |
| `done` | Signal | — | Fires once the event has been dispatched to every matching receiver |

### Failure outputs

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `error` | String | — | Why the last send failed, empty when the last send succeeded |
| `failure` | Signal | — | Fires when the event could not be sent, which today means Channel Name was left empty |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Payload input ports are defined by the "ports" parameter (the payload schema of the channel being sent on).

## 実行時のポート {#ports-at-runtime}

Runtime-discovered inputs: each name listed in `payload` is registered as an input port on demand. The payload port set is defined entirely by that parameter and cannot be known without it.

## よくある組み方 {#patterns}

- Toolbar button → Send Event('RefreshRequested'); data panels each hold a Receive Event that re-runs their query.
- Payload-carrying events for 'open item X' style requests, received where the detail view lives.

## 注意 {#watch-out-for}

- Using events as a data bus for continuously-changing values — receivers only see values at event time; use a Variable/Object for state.
- Free-typing slightly different channel names at each end; channel matching is exact.

## 例 {#examples}

**Decoupled communication with Send Event / Receive Event**

Events carry a signal (and optional payload values) between components with no wire between them: every Receive Event listening on the same `channelName` fires when a Send Event on that channel sends. Here a toolbar button broadcasts 'RefreshRequested', and a separate component re-runs its data fetch when it receives the event. Use events when the sender must not know who reacts; for parent↔child data flow prefer Component Inputs/Outputs.

## 関連するノード {#related-nodes}

[Receive Event](./event-receiver.md), [Component Outputs](../component-utilities/component-outputs.md), [Variable](../data/variable2.md), [Object](../data/model2.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
