#!/usr/bin/env node
/**
 * Copy generated English docs-site pages into the Japanese locale and translate
 * the chrome: titles, headings, notices, glance labels, and node summaries.
 *
 * Authored Japanese pages (getting started, concepts, troubleshooting, custom
 * nodes, deploy, three-ways) are left untouched. Node type names, port names
 * and code stay English, matching the editor.
 *
 *   node scripts/docs/localize-docs-ja.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'docs-site/docs');
const DEST = path.join(ROOT, 'docs-site/i18n/ja/docusaurus-plugin-content-docs/current');
const NODE_HELP_PATH = path.join(ROOT, 'packages/noodl-editor/src/editor/src/utils/nodeHelpJa.ts');

const AUTHORED = new Set([
  'getting-started.md',
  'three-ways.md',
  'troubleshooting.md',
  'custom-nodes.md',
  'concepts',
  'deploy'
]);

const GENERATED_FILES = ['coming-from-bubble.md', 'bubble-dictionary.md', 'how-export-works.md'];
const GENERATED_DIRS = ['nodes', 'library'];

const CATEGORY_JA = {
  Animation: 'アニメーション',
  Cloud: 'クラウド',
  'Cloud Services': 'クラウドサービス',
  'Component Utilities': 'コンポーネント補助',
  CustomCode: 'カスタムコード',
  Data: 'データ',
  Events: 'イベント',
  Interpolation: '補間',
  Javascript: 'JavaScript',
  JavaScript: 'JavaScript',
  Logic: '論理',
  Math: '数学',
  Navigation: 'ナビゲーション',
  Sensors: 'センサ',
  'String Manipulation': '文字列',
  Utilities: 'ユーティリティ',
  Variables: '変数',
  Visual: '見た目',
  Library: 'ライブラリ',
  Modules: 'モジュール',
  Prefabs: 'プレハブ',
  'Node reference': 'ノード参照',
  Concepts: '概念',
  guides: 'ガイド',
  nodes: 'ノード',
  components: 'コンポーネント',
  v1: 'v1'
};

const HEADING_JA = [
  ['## When to use it', '## いつ使うか {#when-to-use-it}'],
  ['## At a glance', '## 概要 {#at-a-glance}'],
  ['## Inputs', '## 入力 {#inputs}'],
  ['## Outputs', '## 出力 {#outputs}'],
  ['## Ports at runtime', '## 実行時のポート {#ports-at-runtime}'],
  ['## Patterns', '## よくある組み方 {#patterns}'],
  ['## Watch out for', '## 注意 {#watch-out-for}'],
  ['## Examples', '## 例 {#examples}'],
  ['## Related nodes', '## 関連するノード {#related-nodes}'],
  ['## Under the hood', '## 内部の仕様 {#under-the-hood}'],
  ['## The full spec {#spec-source}', '## 仕様の全文 {#spec-source}'],
  ['### Values', '### 値 {#values}'],
  ['### Signals', '### 信号 {#signals}'],
  ['### What each input does', '### 各入力の動き {#what-each-input-does}'],
  ['### How inputs are converted', '### 入力の変換 {#how-inputs-are-converted}'],
  ['### Dynamic ports', '### 動的ポート {#dynamic-ports}']
];

const PHRASE_JA = [
  [
    ':::warning Deprecated\nThis node is deprecated and kept only so existing projects keep working. It is not offered in the node picker for new use.\n:::',
    ':::warning 廃止\nこのノードは廃止されています。既存のプロジェクトが動き続けるためだけに残しています。新しい用途ではノードピッカーに出ません。\n:::'
  ],
  [
    ':::note\nThis node is not offered directly in the node picker.\n:::',
    ':::note\nこのノードは、ノードピッカーには直接出ません。\n:::'
  ],
  ['| Category |', '| 分類 |'],
  ['| Type name |', '| 型の名前 |'],
  ['| Available in |', '| 動く場所 |'],
  ['| SSR compatibility |', '| SSR との相性 |'],
  ['| Provided by |', '| 提供元 |'],
  ['| Behaviour spec |', '| 振る舞いの仕様 |'],
  ['| Name | Type | Default | Description |', '| 名前 | 型 | 既定 | 説明 |'],
  ['| Condition | Inputs shown | Outputs shown |', '| 条件 | 出る入力 | 出る出力 |'],
  ['| Input | Conversion | What it does |', '| 入力 | 変換 | すること |'],
  ['not written yet', 'まだ書かれていない'],
  ['([under the hood](#under-the-hood))', '([内部の仕様](#under-the-hood))'],
  [' _(deprecated)_', ' _(廃止)_'],
  [
    'This page is generated from `node-catalog-enriched.json`, the node\'s spec in `packages/nodegx-node-spec` and the export ledger. Do not edit it by hand — run `npm run docs:nodes` to regenerate, and fix the source instead.',
    'このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。'
  ],
  [':::info Generated', ':::info 生成ページ'],
  [
    'Every rule in it cites the line of the runtime it was read from. The full spec is at the bottom of this page.\n',
    '各規則は、読み取ったランタイムの行を示します。仕様の全文はこのページの末尾です。\n'
  ],
  [
    "The spec's source, as the docs were generated. Helpers it imports live beside it in `packages/nodegx-node-spec/src`.\n",
    '文書を生成したときの仕様のソースです。取り込む補助は `packages/nodegx-node-spec/src` にあります。\n'
  ],
  [
    'This node is in the worked example on [How export works](../../how-export-works.md): see [what it became](../../how-export-works.md#what-each-node-became) in the generated React.',
    'このノードは [書き出しの仕組み](../../how-export-works.md) の実例に出ます。生成された React で [何になったか](../../how-export-works.md#what-each-node-became) を見てください。'
  ],
  ['Inputs not listed arrive as sent.', 'ここにない入力は、送られたまま届きます。']
];

function loadNodeHelpJa() {
  const src = fs.readFileSync(NODE_HELP_PATH, 'utf8');
  const map = {};
  const re = /^\s+"((?:\\.|[^"\\])*)":\s+"((?:\\.|[^"\\])*)"/gm;
  let m;
  while ((m = re.exec(src))) {
    map[JSON.parse(`"${m[1]}"`)] = JSON.parse(`"${m[2]}"`);
  }
  return map;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyTree(from, to) {
  ensureDir(to);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const srcPath = path.join(from, entry.name);
    const destPath = path.join(to, entry.name);
    if (entry.isDirectory()) copyTree(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function translateCategoryJson(filePath) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (data.label && CATEGORY_JA[data.label]) data.label = CATEGORY_JA[data.label];
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
}

function applyPhrases(text) {
  let out = text;
  for (const [en, ja] of HEADING_JA) out = out.split(en).join(ja);
  for (const [en, ja] of PHRASE_JA) out = out.split(en).join(ja);
  return out;
}

function translateNodeMarkdown(text, help) {
  let out = applyPhrases(text);
  const lines = out.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || line.startsWith('#') || line.startsWith('|') || line.startsWith(':') || line.startsWith('-') || line.startsWith('`')) {
      continue;
    }
    if (help[line]) {
      lines[i] = help[line];
      break;
    }
  }
  return lines.join('\n');
}

function translateNodeIndex(text) {
  let out = text.replace('title: Node reference', 'title: ノード参照');
  out = out.replace(
    /Every node in the catalog — (\d+) in total — generated from the same\nenriched catalog the editor reads for its own in-editor help\. Grouped by picker category\./,
    'カタログにあるすべてのノード — 全部で $1 — を、エディタが自分のヘルプで読むのと同じ充実カタログから生成しています。ピッカーの分類で並べています。'
  );
  out = out.replace(
    /(\d+) of them also have an executable behaviour spec,\nshown on the node's page under \*\*Under the hood\*\*: what it depends on, its starting state, how it\nconverts its inputs, its version history and the full spec source\. Every page also says whether the node\nexports to React\./,
    'そのうち $1 には、実行できる振る舞いの仕様もあります。ノードのページの **内部の仕様** に、依存するもの、開始時の状態、入力の変換、版の履歴、仕様の全文が出ます。各ページは、そのノードが React へ書き出せるかも書きます。'
  );
  out = applyPhrases(out);
  for (const [en, ja] of Object.entries(CATEGORY_JA)) {
    out = out.split(`## ${en}`).join(`## ${ja}`);
  }
  return out;
}

function translateLibraryIndex(text) {
  return `---
title: "ライブラリ"
---

ノードピッカーからプロジェクトへ入れられる、モジュールとプレハブです。

ここにはモジュールとプレハブの説明があります。件数は英語の生成ページと同じです。

## 入れたものを外す

**プレハブ**は、普通のコンポーネントとしてプロジェクトへコピーされます。外すには、Components パネルで一番上のコンポーネントを右クリックし、**Delete** を選びます。中のコンポーネントも一緒に消えます。一度の取り消しで、すべて戻ります。その行で Delete が何もしないなら、エディタがその修正より古いです。中のコンポーネントを先に消し、それから一番上を消してください。プレハブが足したスタイルと色は、Styles パネルに残ります。

**モジュール**は、プロジェクトフォルダの \`noodl_modules/<module name>/\` にあります。エディタには、まだ外すボタンがありません。外すには、プロジェクトを閉じ、そのフォルダを消し、プロジェクトを開き直します。そのノードはノードピッカーから消えます。コンポーネントに残っているそのノードは消してください。未知のノード種類として出るからです。
`;
}

function translateHowExport(text) {
  let out = text;
  out = out.replace('title: How export works', 'title: 書き出しの仕組み');
  out = out.replace(
    'description: How a NodeGX project becomes a React app you own, node by node, and where other frameworks stand.',
    'description: NodeGX のプロジェクトが、ノードごとに、自分の React アプリになる仕組みと、ほかのフレームワークの位置。'
  );
  out = out.replace(
    /A NodeGX project can be exported as an ordinary React app: React 19, Vite and TypeScript, with no NodeGX runtime inside it\. You can read it, change it, build it and host it anywhere\. The editor's \*\*Export React code\*\* command and the `@nodegx\/export` package run the same code, so what this page shows is what you get from either\./,
    'NodeGX のプロジェクトは、普通の React アプリとして書き出せます。React 19、Vite、TypeScript で、中に NodeGX のランタイムはありません。読んで、変えて、ビルドして、どこへでも置けます。エディタの **Export React code** と `@nodegx/export` パッケージは同じコードを走らせるので、このページが見せるものが、どちらからでも得られます。'
  );
  out = out.replace('## The pipeline {#pipeline}', '## 流れ {#pipeline}');
  out = out.replace('## A worked example {#example}', '## 実例 {#example}');
  out = out.replace('### The graph', '### グラフ');
  out = out.replace('### What the export wrote', '### 書き出しが書いたもの');
  out = out.replace('### What each node became {#what-each-node-became}', '### 各ノードが何になったか {#what-each-node-became}');
  out = out.replace('### What each node became', '### 各ノードが何になったか {#what-each-node-became}');
  out = out.replace('### What the export claims', '### 書き出しが主張すること');
  out = out.replace('## Data and the backend {#backend}', '## データとバックエンド {#backend}');
  out = out.replace('## Known limits {#limits}', '## 分かっている限界 {#limits}');
  out = out.replace('## Other frameworks {#other-frameworks}', '## ほかのフレームワーク {#other-frameworks}');
  out = out.replace('## Every node, and whether it exports {#nodes}', '## すべてのノードと、書き出せるか {#nodes}');
  out = out.replace('### Exports to React', '### React へ書き出す');
  out = out.replace('### Not exported yet', '### まだ書き出さない');
  out = out.replace('### Backend only', '### バックエンド専用');
  out = out.replace('| From | Output | To | Input |', '| から | 出力 | へ | 入力 |');
  out = out.replace('| Node | In the React app |', '| ノード | React アプリでは |');
  out = out.replace('| Category | Nodes |', '| 分類 | ノード |');
  out = out.replace('| Node | Why |', '| ノード | 理由 |');
  return out;
}

function translateBubblePhrasebook(text) {
  let out = text;
  out = out.replace('title: Coming from Bubble', 'title: Bubble から来る人へ');
  out = out.replace(
    'description: Every Bubble operator, and what it is in NodeGX — written in Bubble\'s vocabulary.',
    'description: Bubble の演算子それぞれが、NodeGX では何か。Bubble の言葉で書いています。'
  );
  out = out.replace(
    /If you have built in Bubble, you already know what you want to do — you just do not know what it is called here\. This page is a phrasebook: \*\*94 Bubble operators\*\*, written the way Bubble writes them, each with the NodeGX answer beside it\. Search this page for the thing you would have typed in Bubble\./,
    'Bubble で作ったことがあるなら、やりたいことはすでに分かっています。ここで何と呼ぶかが分からないだけです。このページは会話帳です。**94 の Bubble 演算子**を、Bubble が書くとおりに並べ、それぞれに NodeGX の答えを添えています。Bubble で打っていたものを、このページで探してください。'
  );
  out = out.replace('## What this is not {#what-this-is-not}', '## これは何か、ではない {#what-this-is-not}');
  out = out.replace('## Where this came from {#where-this-came-from}', '## どこから来たか {#where-this-came-from}');
  out = out.replace(
    '## One thing to know before you paste anything {#expression-comments}',
    '## 貼る前に知っておく一つのこと {#expression-comments}'
  );
  return out;
}

function translateBubbleDictionary(text) {
  let out = text;
  out = out.replace('title: Bubble to NodeGX dictionary', 'title: Bubble から NodeGX への辞典');
  out = out.replace(
    'description: What each Bubble element, style and workflow looks like in a Bubble export, and what it is in NodeGX.',
    'description: Bubble の書き出しで、各要素、スタイル、ワークフローがどう見え、NodeGX では何か。'
  );
  out = out.replace('## Elements, one example each {#examples}', '## 要素を、一つずつ例で {#examples}');
  out = out.replace('## A workflow {#workflow}', '## ワークフロー {#workflow}');
  out = out.replace('## The rules {#rules}', '## 規則 {#rules}');
  return out;
}

function walkFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(p, acc);
    else acc.push(p);
  }
  return acc;
}

function main() {
  ensureDir(DEST);
  const help = loadNodeHelpJa();

  for (const dir of GENERATED_DIRS) {
    const from = path.join(SRC, dir);
    const to = path.join(DEST, dir);
    if (fs.existsSync(to)) fs.rmSync(to, { recursive: true, force: true });
    copyTree(from, to);
  }

  for (const file of GENERATED_FILES) {
    fs.copyFileSync(path.join(SRC, file), path.join(DEST, file));
  }

  for (const file of walkFiles(path.join(DEST, 'nodes'))) {
    if (file.endsWith('_category_.json')) {
      translateCategoryJson(file);
      continue;
    }
    if (!file.endsWith('.md')) continue;
    const rel = path.relative(path.join(DEST, 'nodes'), file);
    let text = fs.readFileSync(file, 'utf8');
    text = rel === 'index.md' ? translateNodeIndex(text) : translateNodeMarkdown(text, help);
    fs.writeFileSync(file, text);
  }

  const nodesCat = path.join(DEST, 'nodes/_category_.json');
  if (fs.existsSync(nodesCat)) translateCategoryJson(nodesCat);

  for (const file of walkFiles(path.join(DEST, 'library'))) {
    if (file.endsWith('_category_.json')) {
      translateCategoryJson(file);
      continue;
    }
    if (!file.endsWith('.md')) continue;
    const rel = path.relative(path.join(DEST, 'library'), file);
    if (rel === 'index.md') {
      fs.writeFileSync(file, translateLibraryIndex(fs.readFileSync(file, 'utf8')));
    }
  }

  const libraryCat = path.join(DEST, 'library/_category_.json');
  if (fs.existsSync(libraryCat)) translateCategoryJson(libraryCat);

  fs.writeFileSync(
    path.join(DEST, 'how-export-works.md'),
    translateHowExport(fs.readFileSync(path.join(DEST, 'how-export-works.md'), 'utf8'))
  );
  fs.writeFileSync(
    path.join(DEST, 'coming-from-bubble.md'),
    translateBubblePhrasebook(fs.readFileSync(path.join(DEST, 'coming-from-bubble.md'), 'utf8'))
  );
  fs.writeFileSync(
    path.join(DEST, 'bubble-dictionary.md'),
    translateBubbleDictionary(fs.readFileSync(path.join(DEST, 'bubble-dictionary.md'), 'utf8'))
  );

  const missingAuthored = [...AUTHORED].filter((name) => !fs.existsSync(path.join(DEST, name)));
  if (missingAuthored.length) {
    console.error('Missing authored Japanese pages:', missingAuthored.join(', '));
    process.exit(1);
  }

  console.log('Japanese generated docs written to', path.relative(ROOT, DEST));
}

main();
