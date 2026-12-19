---
title: "Boolean"
---
インスタンスごとの true / false です。真偽値を手元に保持し、Set 信号まで新しい値を保留することもできます。

Boolean holds a single true/false value that belongs to this node instance alone — it is not named or shared (for an app-wide named value use Variable2). The `value` input sets it and `savedValue` (Value) reads it back. While the `saveValue` (Set) signal input is unconnected, values written to `value` apply immediately; once `saveValue` is connected the node latches: incoming values are held pending and only applied when Set fires. Incoming values are cast with JavaScript Boolean(). `changed` fires only when the stored value actually changes; `stored` fires after every Set trigger, changed or not.

## いつ使うか {#when-to-use-it}

Use it for a local flag inside one component — 'has clicked', 'panel expanded' — especially the latch shape (pin `value` to true, fire Set from a signal) that turns a momentary signal into a level. For state shared across components use Variable2 + Set Variable; for multi-state logic use States.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Variables |
| 型の名前 | `Boolean` |
| 動く場所 | browser, cloud |
| SSR との相性 | safe |
| 提供元 | `noodl-runtime` |
| 振る舞いの仕様 | version 2 ([内部の仕様](#under-the-hood)) |

## 入力 {#inputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `runOnChange-value` | Boolean | `true` | Whether a new value on Value re-runs this node. On by default; untick to make this input passive so only the control signal runs it |
| `treatEmptyAs` | Enum (`null`, `false`) | `null` | Back-compat for graphs written before Variables were nullable. `null` (default) keeps a cleared value distinguishable from a real false. Choosing another option restores the pre-NDA-003 coercion for authors who relied on it. |
| `treatUnchangedAs` | Enum (`unchanged`, `done`) | `unchanged` | What this node reports when the action was valid and there was nothing to do. Unchanged (the default) keeps it a third outcome of its own. Done suits a project whose chains should carry on either way. Completed fires whatever this is set to. |
| `value` | Boolean | `false` | The empty-value contract (dev-docs/reference/EMPTY-VALUE-CONTRACT.md): `undefined` abstains and leaves the Variable's stored value untouched. `null` is a real value — it clears the Variable, is stored, and fires Changed. What "cleared" is stored as is controlled by `Treat empty as` (null by default). |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `saveValue` | Signal | — | Stores the latest value now. This is additional to Value storing on change; untick Value under Run On Value Change to stop that |

### 各入力の動き {#what-each-input-does}

**Value** (`value`)

- undefined: ignored → Changed stays silent
- the same as the last one, or Run On Value Change unticked: held for the next Set → Changed stays silent
- a new value that converts to what is already stored: held, nothing changes → Changed stays silent
- a new value, with Run On Value Change ticked: stored straight away (an empty one as Treat Empty As says) → Changed

**Set** (`saveValue`)

- always: at the end of the frame the last Value is stored — Changed and Done if that changed it, otherwise Unchanged (or what Treat Unchanged As says)

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `savedValue` | Boolean | — | Can be `null` — a cleared Variable (see `value`'s description) stores and emits null by default, not this type's zero value, unless `Treat empty as` says otherwise. |

### 信号 {#signals}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `changed` | Signal | — | Fires whenever the stored value actually changed, however it was reached — including Value writing straight through under Run On Value Change. It is a value-level event, not the outcome of a Set |
| `completed` | Signal | — | Fires after every invocation, whatever the outcome — wire this to carry on regardless. Failure still fires and still carries its reason, so this cannot hide an error |
| `done` | Signal | — | Fires when a Set stored a value the Variable was not already holding |
| `unchanged` | Signal | — | Fires when a Set stored the value it already held, so nothing changed. ⚠️ With Value left ticked under Run On Value Change this is the common case, because Value has already stored by the time Set fires |

## よくある組み方 {#patterns}

- Latch a signal into a level: set `value` to true in parameters, wire the signal to `saveValue`, and read `savedValue` — a sticky 'this has happened' flag.
- `savedValue` → Condition `condition` to branch signal flow on the stored flag.

## 注意 {#watch-out-for}

- Using two Boolean nodes in different components to 'share' a flag — each instance has its own value and they never sync. Use Variable2 for shared state.

## 例 {#examples}

**Click counter with a latched Number and a Boolean flag**

The canonical per-instance counter: a Number node's savedValue feeds an Expression (count + 1) whose result loops back into the Number's value input. The Number's Value box (Run On Value Change) is unticked (`runOnChange-value: false`), so the incremented value is only committed when the Button's onClick fires its Set — the latch is what makes the feedback loop safe. 🔴 Leave that box unset and the node reads it ticked: Set is additive, Value stores every arrival, the Expression feeds the Number its own count + 1, and the runtime stops the loop ("Cyclic loop detected"). The count renders directly in a Text (number casts to string on delivery). A Boolean node shows the latch-a-signal-into-a-level shape: its value is pinned to true in parameters with its Value box unticked too, the same click fires its Set, and its savedValue permanently reveals the hint text — a level, unlike the momentary click signal.

## 関連するノード {#related-nodes}

[Number](./number.md), [String](./string.md), [Color](./color.md), [Variable](../data/variable2.md), [Condition](../logic/condition.md), [Switch](../logic/switch.md), [States](../animation/states.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.

## 内部の仕様 {#under-the-hood}

This node's behaviour is written down as an executable spec in `@nodegx/node-spec`, version 2. The spec is the reference the conformance tests grade the runtime against. 各規則は、読み取ったランタイムの行を示します。仕様の全文はこのページの末尾です。

### What it depends on outside the node

Nothing. Its outputs depend only on its inputs and its own state.

### Starting state

```json
{
  "current": false,
  "hasBeenSet": false,
  "sets": 0
}
```

### 入力の変換 {#how-inputs-are-converted}

ここにない入力は、送られたまま届きます。

| 入力 | 変換 | すること |
|---|---|---|
| Value (`runOnChange-value`) | `not-false` | only an explicit `false` turns it off; no value, `0` and `""` leave it on |

### How actions report back

Each time Set is triggered, the node reports exactly one of **Done** or **Unchanged**.

### The code it replaces

What you would write by hand instead:

- a boolean held in state, set from elsewhere: `const [done, setDone] = useState(false)`

## 仕様の全文 {#spec-source}

文書を生成したときの仕様のソースです。取り込む補助は `packages/nodegx-node-spec/src` にあります。

```ts title="packages/nodegx-node-spec/src/nodes/boolean.ts"
/**
 * Boolean — read from `packages/noodl-runtime/src/nodes/std-library/variables/boolean.ts` on
 * 2026-09-30 (NSP-011). The family's rules are in variable-base.ts; this file is the four lines
 * boolean.ts supplies.
 */

import { defineNode } from '../spec';
import { afterSets, CHANGED, onSet, onValue, SAVED_VALUE_DESCRIPTION, VARIABLE_OUTCOMES, variableInputs, variableState, type VariableArgs } from './variable-base';

/** :7-23 — startValue false (:10); `cast` is `Boolean(value)` (:16-18); empty options null / false (:19-22) */
export const BOOLEAN: VariableArgs & { type: 'boolean' } = {
  type: 'boolean',
  startValue: false,
  cast: (value) => Boolean(value),
  emptyOptions: [
    { value: 'null', label: 'Null (default)', coerce: null },
    { value: 'false', label: 'False', coerce: false }
  ]
};

export const BooleanVariable = defineNode({
  type: 'Boolean',
  // v2 (P109 ISL-027, row C5 ruled "Start with no remembered value"): a first Value of 0 is stored and fires
  // Changed like any other value, and a Set before any Value reports Unchanged. v1 ignored a first 0 (it equalled
  // a hidden seed of 0) and a Set before any Value stored that seed and reported Done.
  version: 2,
  source: 'packages/noodl-runtime/src/nodes/std-library/variables/boolean.ts',
  // NSP-018 — the hand-written code this node replaces (read by nothing yet; `spec-ledger` counts it)
  idioms: [
    { says: 'a boolean held in state, set from elsewhere', example: 'const [done, setDone] = useState(false)' }
  ],
  state: variableState(BOOLEAN),
  inspect: (s) => String(s.current),
  outcomes: VARIABLE_OUTCOMES,
  inputs: variableInputs(BOOLEAN),
  outputs: {
    savedValue: { type: 'boolean', from: (s) => s.current, displayName: 'Value', group: 'Values', description: SAVED_VALUE_DESCRIPTION },
    changed: CHANGED
  }
}).on(
  { value: (s, v, i) => onValue(BOOLEAN, s, v, i), saveValue: onSet },
  { afterInputs: (s, i) => afterSets(BOOLEAN, s, i) }
);
```


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
