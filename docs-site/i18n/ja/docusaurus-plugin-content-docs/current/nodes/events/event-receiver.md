---
title: "Receive Event"
---
同じチャネルの Send Event が届くと発火し、そのペイロードを出力にします。

Event Receiver listens on `channelName` and fires its `eventReceived` signal each time an Event Sender sends on that channel, from anywhere in the app. Payload values declared by the sender appear as value outputs holding the payload of the most recent event. `enabled` mutes the receiver; `consume` controls whether this receiver swallows the event or lets other receivers on the channel also fire.

## いつ使うか {#when-to-use-it}

The reacting end of decoupled notifications: refresh triggers, toasts, logout cleanup. For parent↔child flow use Component Inputs/Outputs; for continuously-shared state use Variables/Objects.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Events |
| 型の名前 | `Event Receiver` |
| 動く場所 | browser |
| SSR との相性 | safe |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | まだ書かれていない |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `channelName` | String (EventChannelName id) | — | Name to listen on, which must match a Send Event exactly; nothing reports a name no sender uses |
| `consume` | Enum (`never`, `always`) | `never` | Whether receiving an event stops it reaching other receivers on the same channel. Applies to Parent, Children and Siblings events; a Global event reaches every receiver |
| `enabled` | Boolean | `true` | Whether events on this channel are acted on; while off they are ignored and not passed to another receiver either |

## 出力 {#outputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `eventReceived` | Signal | — | Fires when an event arrives on Channel, once the payload outputs carry that event's values |

## Dynamic ports

_This node's port list changes at runtime (runtime-discovered); the tables above may be incomplete for a given instance._

Payload output ports mirror the payload schema of the channel selected via the "channelName" parameter (as defined by matching Event Sender nodes).

## 実行時のポート {#ports-at-runtime}

Payload value outputs are runtime-registered from the channel's payload declaration on the sending side; only `eventReceived` is static. A tool authoring a receiver should mirror the sender's payload names.

## よくある組み方 {#patterns}

- `eventReceived` → a query's fetch input: app-wide refresh without wiring panels together.

## 注意 {#watch-out-for}

- Reading payload outputs outside the moment of the event as if they were state — they hold only the last event's values; use a Variable/Object for state.

## 例 {#examples}

**Decoupled communication with Send Event / Receive Event**

Events carry a signal (and optional payload values) between components with no wire between them: every Receive Event listening on the same `channelName` fires when a Send Event on that channel sends. Here a toolbar button broadcasts 'RefreshRequested', and a separate component re-runs its data fetch when it receives the event. Use events when the sender must not know who reacts; for parent↔child data flow prefer Component Inputs/Outputs.

## 関連するノード {#related-nodes}

[Send Event](./event-sender.md), [Component Outputs](../component-utilities/component-outputs.md), [Variable](../data/variable2.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
