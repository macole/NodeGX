---
title: "Unique Id"
---
ランダムな英数字 10 文字の id を出します。信号で、新しいものを作れます。

Unique Id holds a randomly generated id string — 10 characters of A–Z, a–z, 0–9, the same generator the runtime uses for model ids — on its `guid` (Id) string value output. One id is generated when the node initializes, so `guid` is usable immediately; triggering the `new` (New) signal input replaces it with a fresh id and pushes the change downstream. The ids are random, not sequential, and are not standard UUIDs.

## いつ使うか {#when-to-use-it}

Use it when client-side logic needs a throwaway identifier: keying a locally created list item, tagging a request or draft before it is persisted. Cloud records get real ids from the database on creation — do not use this to fabricate record ids.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | String Manipulation |
| 型の名前 | `Unique Id` |
| 動く場所 | browser, cloud |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | version 1 ([内部の仕様](#under-the-hood)) |

## 入力 {#inputs}

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `new` | Signal | — | Generates a fresh id, replacing the one on Id |

### 各入力の動き {#what-each-input-does}

**New** (`new`)

- always: a fresh ten-character id replaces the one on Id — never the one it held, and it cannot fail → Done

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `guid` | String | — | A short random id — 10 characters, from Math.random(). Good for keying a list. For a record id, an idempotency key or anything that must be unguessable, use the UUID node instead |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `completed` | Signal | — | Fires after every invocation. This node has no other outcome — no Unchanged and no Failure — so it always fires together with Done, and wiring either one does the same thing. It is here on every action so that reaching for it is never a per-node decision |
| `done` | Signal | — | Fires once a new id is available on Id |

## よくある組み方 {#patterns}

- The signal that creates a local item also triggers `new`, and `guid` is stored with the item: every item gets its own key.

## 例 {#examples}

**Debounced autosave with timestamped status**

The debounce idiom: every keystroke fires Value Changed, whose signal restarts a 1.5-second Timer — the save only runs when the user pauses. The save Function stamps the moment; Date To String formats it, Unique Id issues a save id shortened by Substring, and String Format assembles the status line. Signals sequence the flow; values shape the display.

## 関連するノード {#related-nodes}

[Substring](./substring.md), [String Format](./string-format.md), [Function](../custom-code/java-script-function.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.

## 内部の仕様 {#under-the-hood}

This node's behaviour is written down as an executable spec in `@nodegx/node-spec`, version 1. The spec is the reference the conformance tests grade the runtime against. 各規則は、読み取ったランタイムの行を示します。仕様の全文はこのページの末尾です。

### What it depends on outside the node

- random numbers (`random`)

### Starting state

```json
{
  "guid": ""
}
```

### How actions report back

Each time New is triggered, the node reports exactly one of **Done**.

## 仕様の全文 {#spec-source}

文書を生成したときの仕様のソースです。取り込む補助は `packages/nodegx-node-spec/src` にあります。

```ts title="packages/nodegx-node-spec/src/nodes/unique-id.ts"
/**
 * Unique Id — read from `packages/noodl-runtime/src/nodes/std-library/uniqueid.ts` and
 * `packages/noodl-runtime/src/model.ts` (`Model.guid`, :297-311) on 2026-10-01 (NSP-013).
 *
 * R3 (a): the runtime wins by default. Every rule below cites the line it was read from.
 *
 * THE RULE, before the citations: the node holds one ten-character id drawn from `Math.random`
 * ONCE AT CREATION (:22-25) and again on every `New` (:34-45), which reports `done` and nothing
 * else (:69-72: the draw cannot fail and cannot repeat the id it holds). The draw is
 * `Model.guid()` — the registry's own formula (registry.ts `guid`: ten draws from the world's
 * random source), so under a world the first id is the world's first ten draws and a `New` the
 * next ten, exactly as an anonymous record's id is minted. `Id` is a list key, not a credential
 * (:52-60): for anything unguessable the description points at UUID.
 */

import { defineNode } from '../spec';

export const UniqueId = defineNode({
  type: 'Unique Id',
  version: 1,
  source: 'packages/noodl-runtime/src/nodes/std-library/uniqueid.ts; packages/noodl-runtime/src/model.ts',
  needs: ['random'],

  // :22-25 initialize → Model.guid()
  state: { guid: '' },
  init: (w) => ({ guid: w.registry.guid() }),
  // :26-28
  inspect: (s) => s.guid,
  // :69-72 outcomeOutputs({ done })
  outcomes: ['done'],

  inputs: {
    // :30-46
    new: { type: 'signal', outcome: true, displayName: 'New', group: 'Actions', description: 'Generates a fresh id, replacing the one on Id' }
  },

  outputs: {
    // :48-66
    guid: {
      type: 'string',
      from: (s) => s.guid,
      displayName: 'Id',
      group: 'Values',
      description:
        'A short random id — 10 characters, from Math.random(). Good for keying a list. For a record ' +
        'id, an idempotency key or anything that must be unguessable, use the UUID node instead'
    }
  }
}).on({
  // :34-45 — a fresh draw, flagged, `done`
  new: (_s, _i, w) => ({ says: 'always: a fresh ten-character id replaces the one on Id — never the one it held, and it cannot fail', set: { guid: w.registry.guid() }, outcome: 'done' })
});
```


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
