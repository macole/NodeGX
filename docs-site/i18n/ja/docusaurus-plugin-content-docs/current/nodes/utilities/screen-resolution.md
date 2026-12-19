---
title: "Screen Resolution"
---
ブラウザの表示領域の幅、高さ、縦横比を出します。ウィンドウの大きさが変わるたびに更新されます。

Screen Resolution reports the size of the browser viewport — despite the name it reads window.innerWidth/innerHeight, not the physical screen. `width` and `height` are levels in CSS pixels, `aspectRatio` is width divided by height, and all three update automatically whenever the window resizes (including device rotation). The node has no inputs.

## いつ使うか {#when-to-use-it}

Use it to drive responsive logic in the graph: feed `width` into an Expression or Condition to produce breakpoint booleans ('narrow layout?') that control visibility or layout inputs. For purely visual responsiveness, prefer the built-in sizing/variants of visual nodes; reach for this node when logic must know the viewport size.

## 概要 {#at-a-glance}

| | |
|---|---|
| 分類 | Utilities |
| 型の名前 | `Screen Resolution` |
| 動く場所 | browser |
| SSR との相性 | client-only — The viewport size is unknowable server-side; width/height stay unset until the browser runs. |
| 提供元 | `noodl-viewer-react` |
| 振る舞いの仕様 | version 1 ([内部の仕様](#under-the-hood)) |

## 出力 {#outputs}

### 値 {#values}

| 名前 | 型 | 既定 | 説明 |
|---|---|---|---|
| `aspectRatio` | Number | — | Width divided by Height, so anything wider than it is tall is greater than one |
| `height` | Number | — | Height of the browser viewport, in pixels |
| `width` | Number | — | Width of the browser viewport, in pixels |

## よくある組み方 {#patterns}

- `width` → Expression `width < 600` → a Group's or Text's `visible`: show compact-layout elements only on narrow viewports.

## 例 {#examples}

**File picker with a shared accent color and a viewport-aware hint**

Three utility shapes in one small screen. A Color node is the single source of truth for the accent: it holds the design token `var(--primary)` — a colour port takes a token as readily as a hex, and the token survives the node — and its savedValue fans out to the title's text color and the button's background, so one edit restyles both. The Button's onClick fires Open File Picker's open — the dialog must come from a user gesture — and after a pick the file's name flows into a Text while `done` latches a Boolean (value pinned true, its Value box unticked so only `done` stores it) that reveals the result row as a level; closing the dialog with nothing chosen reports `unchanged` instead. Screen Resolution's width feeds an Expression (width < 600) whose boolean drives the compact hint's visibility, updating live as the window resizes.

## 関連するノード {#related-nodes}

[Expression](../custom-code/expression.md), [Condition](../logic/condition.md), [States](../animation/states.md), [Group](../visual/group.md)

## Code export

Exports to React. A project that uses it exports this node as React code.

[How export works](../../how-export-works.md) shows what an export writes, with a worked example.

## 内部の仕様 {#under-the-hood}

This node's behaviour is written down as an executable spec in `@nodegx/node-spec`, version 1. The spec is the reference the conformance tests grade the runtime against. 各規則は、読み取ったランタイムの行を示します。仕様の全文はこのページの末尾です。

### What it depends on outside the node

- the browser window's size (`viewport`)

### Starting state

```json
{}
```

## 仕様の全文 {#spec-source}

文書を生成したときの仕様のソースです。取り込む補助は `packages/nodegx-node-spec/src` にあります。

```ts title="packages/nodegx-node-spec/src/nodes/screen-resolution.ts"
/**
 * Screen Resolution — read from `packages/noodl-viewer-react/src/nodes/std-library/screenresolution.ts`
 * on 2026-10-01 (NSP-013 s13).
 *
 * R3 (a): the runtime wins by default. Every rule below cites the line it was read from.
 *
 * THE RULE, before the citations: with NO window (a server render — world.ts VIEWPORT, a play with
 * no viewport) the node does nothing at all (:21): Width and Height are never set, so nothing is sent
 * on them, and Aspect Ratio reads `undefined / undefined` — NaN, which IS a value (:68). With a window
 * it subscribes to `resize` and reads `innerWidth` / `innerHeight` at once (:30-38, :73-77), and again
 * at every resize; each read flags all three outputs (:76). Aspect Ratio is Width / Height, so a
 * window of height 0 is Infinity and of 0 × 0 is NaN (:67-69). No inputs.
 */

import { defineNode } from '../spec';

type State = {
  width: number | undefined;
  height: number | undefined;
}

export const ScreenResolution = defineNode({
  type: 'Screen Resolution',
  version: 1,
  source: 'packages/noodl-viewer-react/src/nodes/std-library/screenresolution.ts',
  needs: ['viewport'],
  worldPool: { advances: [1, 99, 100, 101, 1000, 30000] },

  state: { width: undefined, height: undefined } as State,
  // :40-42
  inspect: (s) => s.width + ' x ' + s.height,

  // :19-39 initialize — no window: nothing (:21); a window: subscribe (:30-36), then read (:38)
  init: (world) => {
    const v = world.viewport();
    if (!v) return {};
    world.listen('resize');
    return { width: v.width, height: v.height };
  },

  inputs: {},

  outputs: {
    // :44-52
    width: { type: 'number', from: (s) => s.width, displayName: 'Width', group: 'Values', description: 'Width of the browser viewport, in pixels' },
    // :53-61
    height: { type: 'number', from: (s) => s.height, displayName: 'Height', group: 'Values', description: 'Height of the browser viewport, in pixels' },
    // :62-70 — `width / height`, read even when neither was ever set
    aspectRatio: {
      type: 'number',
      from: (s) => (s.width as number) / (s.height as number),
      displayName: 'Aspect Ratio',
      group: 'Values',
      description: 'Width divided by Height, so anything wider than it is tall is greater than one'
    }
  }
}).on(
  {},
  {
    world: {
      // :30-32 → :73-77 `_viewportSizeChanged`: read the window, flag every output
      resize: (_s, _i, w) => {
        const v = w.viewport()!;
        return { set: { width: v.width, height: v.height }, send: ['width', 'height', 'aspectRatio'] };
      }
    }
  }
);
```


:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::
