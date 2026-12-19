---
title: 自分のノードを書く
sidebar_position: 4
---

*NodeGX 0.1.7 を説明しています。*

Noodl の `create-react-lib` の案内から来て、途中であきらめたなら、この段落を読んでから続けるか決めてください。

あの案内は、SDK を入れ、webpack を設定し、束を作るよう求めていました。できた束には **React の二番目のコピー** が入っていました。React が二つあると、内部のフックの振り分けも二つになり、コンポーネントがフックを使った瞬間に `Invalid hook call` になります。二つ目のコピーは、道具が作らせた成果物に焼き込まれているので、プロジェクトの中からは直せません。週末を費やして、自分のコンポーネントは手の届かないものだと結論した人がたくさんいます。

手の届かないものではありません。道具の鎖もありません。NodeGX の自分のノードは、**プロジェクトのフォルダにある、手で書いた `.js` ファイル一つ** です。SDK も、バンドラも、`npm install` も、ビルドも要りません。このあとに書くのが、仕組みの全部です。

:::note ノードは二種類。どちらもここにあります
このページのほとんどは、何かを描く **見た目のノード** です。NodeGX には描かない半分もあります。値を受け、何かをし、描かずに値を出す **論理ノード** です。終わり近くの [論理ノード](#logic-nodes-no-react-no-dom) にあります。

このページのすべては、最初から最後まで動かしてあります。動かないと分かっていることは、[粗いところ](#the-rough-edges) に名前を書いてあります。
:::

## 動くいちばん小さいノード {#the-smallest-node-that-works}

完全に動く自分のノードです。プロジェクトの `noodl_modules/my-kit/index.js` として、`manifest.json` と並べて保存すると、ノードピッカーに出ます。

```js title="noodl_modules/my-kit/index.js"
(function () {
  var h = React.createElement;

  var Badge = {
    name: 'my-kit.Badge',
    displayNodeName: 'Badge',
    noodlNodeAsProp: true,

    getReactComponent: function () {
      return function BadgeComponent(props) {
        var el = React.useRef(null);
        React.useEffect(function () {
          props.noodlNode && props.noodlNode.setDOMElement(el.current);
        }, []);

        return h('div', { ref: el, style: props.style }, props.label);
      };
    },

    defaultCss: { display: 'inline-flex' },

    inputProps: {
      label: { type: 'string', displayName: 'Label', group: 'Content', default: 'New' }
    }
  };

  Noodl.defineModule({ reactNodes: [Badge] });
})();
```

二十八行で、ノードが *何を見せるか* を書いているのはポートだけです。このページの主張なので、このあとはその展開であり、その前提ではありません。

隣の `manifest.json` は四行です。

```json title="noodl_modules/my-kit/manifest.json"
{
  "name": "My Kit",
  "main": "index.js"
}
```

そのファイルで、飛ばしやすく、効いていることが二つあります。

- **`noodlNodeAsProp: true` と `setDOMElement` の受け渡し。** エディタがキャンバス上でノードを強調し、共有の枠の出力が測るためのものです。フックとして書いてあるのは意図です。ページに二番目の React がもしあれば、静かに誤るのではなく、その行が大きく投げます。
- **`name` はプロジェクト全体で一意。** キットのフォルダ名を接頭辞にする（`my-kit.Badge`）のが慣例で、ノードピッカーがノードをキット名の下にまとめられる理由です。
- **`React` は裸で、`window.React` にはしない。** ランタイムが React をグローバルとして入れるので、ほどくものはありません。二つは入れ替えられません。SSR または SSG でデプロイしたプロジェクトは、Node の中で先にノードを描きます。そこには `window` がありません。`var React = window.React;` で始まるキットは、読み込み時に投げ、サーバが描いた HTML から欠け、ブラウザが水和すると現れます。水和の不一致で、探さないと静かです。`window` 向けにすでに書いてあるキットは、まだ読み込まれます。サーバ描画は `React` だけを載せた当て物を前に置きます。当て物にはほかは何もなく、`document` とブラウザの残りは、意図して不在です。

## 古い道が動かなかったとき、なぜこれが動くか {#why-it-works-when-the-old-path-did-not}

ランタイムは、どのモジュールのスクリプトよりも **前** に、普通の `<script>` タグから React を読み、グローバルとして出します。ファイルはそのグローバルを名前で読みます。ブラウザでもサーバ描画でも動きます。ページに React はちょうど一つです。入れるスクリプトタグがちょうど一つだからです。

これを丈夫にしている部分は、こちらの側です。React 18 は、この形のための出来合いの UMD ビルドを出していました。React 19 はそれを外しました。なので NodeGX は、npm パッケージから自分のグローバル React の束を作り、ビルドが `react-dom` 内部の `require('react')` を、React のスクリプトタグがすでに入れた `window.React` へ別名します（`packages/noodl-viewer-react/scripts/build-react-globals.js`）。その別名が、このページと古い案内の全部の差です。二番目の振り分けが存在できない理由です。

功績を正確に言うと、`Noodl.defineModule({ reactNodes })` は **ここで発明したものではなく、Noodl から受け継いだもの** です。こちらのものは、React 19 が UMD ビルドを外したあとも、その契約を生かしておくことです。小さい主張で、より本当の主張です。

ノードは `createNodeFromReactComponent` を通ります。NodeGX の組み込みの見た目のノードがすべて通る、同じ橋です。機能を減らしたプラグインの脇道ではありません。組み込みノードにあって、自分のノードが届かない能力はありません。

### React の二つの版、ファイルは一つ {#both-react-versions-one-file}

ランタイムは、**同じファイル名** で React の組を二つ同梱します。ランタイムフォルダの根に React 18.3.1、`react19/` の下に React 19.0.0 です。プロジェクトは `runtimeVersion: 'react19'` で入り、変わるのはどのディレクトリをコピーするかだけです（`packages/noodl-editor/src/editor/src/utils/compilation/build/deploy-index.ts`）。

ファイル名が同じなので、**キットは再コンパイルなしで両方で動きます。** 書いている相手は、版ではなくグローバルの React です。

:::info 今どちらにいるか
今の NodeGX で **作った** プロジェクトは `runtimeVersion: 'react19'` です。入りを選ぶ前のプロジェクトは `runtimeVersion` を持たず、18.3.1 の組で動きます。古いプロジェクトの振る舞いが下で変わらないよう、この欄は意図して自動では既定にしません。混乱する前に知っておく一つのいぼがあります。型の中の古い値は `'react17'` と綴りますが、選ぶファイルは React **18.3.1** です。
:::

## 製品はポート {#ports-are-the-product}

このページの残りが、この規則の周りに並んでいます。人が作れるノードと、自分だけが使えるノードを分ける一つのことです。

> **アプリを作る人が決められるべき判断は、すべてポートです。JavaScript は逃げ道であり、判断の住む場所ではありません。**

色、間隔、半径、文字の大きさ — そしてほとんど全員が間違えるもの、**すべての閾値**。

試しは単純です。グラフから変えたくなりそうなら、それは判断で、ポートに置きます。ノードを箱たらしめるもの — `display: flex`、`flexDirection` — は構造で、`defaultCss` に置きます。

:::caution `defaultCss` はインラインスタイル
`defaultCss` と `inputCss` は、根へ `props.style` として届きます。**インラインスタイル** です。インラインは、キット自身のスタイルシートのどの規則にも勝ちます。一つのプロパティは一か所に置き、両方には置かないでください。`.world` クラスの `display: grid` は、`defaultCss` の `display: block` に静かに負け、グリッドの各セルは大きさゼロで描かれます。同じオブジェクトが、エディタのキャンバス、デプロイしたページ、書き出したアプリに掛かるので、そこに置いたものがどこでも描かれます。
:::

同じ考えをコードで。このノードは、何が予算超過かを **決めません**。

```js title="the threshold is not in here"
// Wrong — the rule is trapped in the file.
color: props.amount > 5000 ? 'red' : 'black'

// Right — the graph decided, and sent the answer in.
color: props.overBudget ? props.alertColor : props.textColor
```

`overBudget` は、在庫の `Expression` ノードから届きます。閾値はキャンバスに見え、変えるのに JavaScript ファイルを開く必要はありません。

### ポートをどこに置くか {#where-a-port-goes}

場所は三つあり、間違えるのが初期のいちばん多い誤りです。

| 宣言する場所 | 用途 | コンポーネントへ届く形 |
|---|---|---|
| `inputProps` | コンポーネントが描く値 — 内側の文字色、ラベル、数 | `props.<name>` |
| `inputCss` | **このノード自身の外枠** のスタイル — 背景、余白、枠 | `props.style`。こちらが掛ける |
| `outputProps` | ノードがグラフへ返す信号と値 | `props.<name>` の関数 |

`inputCss` がスタイルするのは、ノード自身の要素だけです。コンポーネントの *内側* の文字の色は `inputProps` です。その文字を描くのは自分のコンポーネントだからです。

### 既定は hex ではなくデザイントークン {#default-to-design-tokens-not-to-hex}

色と間隔のポートの既定には、デザイントークンを付けます。

```js title="port defaults"
inputCss: {
  backgroundColor: { type: 'color', displayName: 'Background', group: 'Style', default: 'var(--surface-raised)' },
  padding: {
    type: { name: 'number', units: ['px'], defaultUnit: 'px' },
    displayName: 'Padding',
    group: 'Style',
    default: 'var(--space-4)'
  }
}
```

既定がトークンのノードは、プロジェクトのデザインシステムを受け継ぎ、逆らわなくなります。トークンを一度変えると、すべてのノードがついてきます。これを *強制* するものはありません。ブランドの色や、データの可視化のパレットは、直書きする正当な理由です。ただ、足場が出し、最初に手を伸ばすべきなのはトークンです。例外は一つです。コンポーネントが CSS ではないものへ渡す色 — キャンバス、WebGL、ライブラリのテーマオブジェクト。`var(--surface-raised)` はそこでは意味がないので、先に色を調べます（[調べ方](#a-theme-colour-has-to-be-looked-up-before-a-library-can-use-it)）。ポートの既定はトークンのままです。

それでも直書きするときに知っておくこと。`color` 型のポートは単位を持たないので、`var(--token)` の文字列はそのまま通ります。**単位付きの** ポート（上の `padding` のような）は別の道で、ランタイムに明示して教える必要がありました。

### 大きさのポートは、コンポーネントへ文字列を渡す {#a-size-port-hands-your-component-a-string}

単位付きの `inputProps` ポートは、コンポーネントへ数を渡しません。線で入った 40 も、打った 40 も、`"40px"` として届きます。トークンの既定は `"var(--space-4)"` として届きます。見たことがある `{ value, unit }` オブジェクトは、ポートの setter が受けるものです。コンポーネントはそれを見ません。

プロパティをそのまま `style` へ渡すなら、文字列はすでに正しい CSS なので、ほかは要りません。計算は要ります。`Number("40px")` は `NaN` なので、大きさをその読み方で読むノードは、何がつながっていても予備を描きます。大きさは、足場が `index.js` に書く `readPx` で読みます。

```js title="reading a size"
var size = readPx(props.size); // "40px" reads 40
if (size === undefined) size = 64; // a token, a percentage, or nothing set: your call
```

`readPx` が読むのは `"<number>px"` だけです。ほかは `undefined` なので、読めない大きさが何を意味するかは、推測せずノードが決めます。

### 信号のポートは、コンポーネントへ数を渡す {#a-signal-port-hands-your-component-a-count}

プロパティは出来事を持てないので、`inputProps` で宣言した信号は数として届きます。`0` から始まり、信号が発火するたびに一つ増え、ノードは描き直されます。Button の **Click** をつなぎ、数が変わったときに反応します。

```js title="noodl_modules/burst-kit/index.js"
// @ts-check
(function () {
  var h = React.createElement;

  /** @type {import('./types/node-kit').ReactNodeDefinition} */
  var Burst = {
    name: 'burst-kit.Burst',
    displayNodeName: 'Burst',
    noodlNodeAsProp: true,

    getReactComponent: function () {
      return function BurstComponent(props) {
        var el = React.useRef(null);
        var shown = React.useState(false);
        React.useEffect(function () {
          props.noodlNode && props.noodlNode.setDOMElement(el.current);
        }, []);

        React.useEffect(function () {
          if (!props.play) return; // 0: the signal has not fired yet
          shown[1](true);
          var timer = setTimeout(function () { shown[1](false); }, 600);
          return function () { clearTimeout(timer); };
        }, [props.play]);

        return h('div', { ref: el, style: props.style }, shown[0] ? 'Boom' : '');
      };
    },

    inputProps: {
      play: { type: 'signal', displayName: 'Play', group: 'Actions' }
    }
  };

  Noodl.defineModule({ reactNodes: [Burst] });
})();
```

信号は、切から入への変化で発火するので、同じフレームの二つの脈は一つに数えられることがあります。描き直しに加えてコードも走らせたいなら、同じポートの `valueChangedToTrue` が、数が増えた直後にまだ走ります。

### キットノードの大きさ: Group に入れる {#sizing-a-kit-node-put-it-in-a-group}

キットノードには Width も Height の入力もありません。見えている **Width** と **Height** は出力です。配置のあと、実際になった大きさです。プロパティパネルで人が大きさを決められるようにするには、Group の中に置き、Group の大きさを決め、コンポーネントがそれを満たすようにします（根の要素に `width: '100%'`、`height: '100%'`）。Group の Width と Height は、ほかの Group と同じく `px`、`%`、`vw`、`vh` を受けます。

行数のような数が大きさを決めるなら、代わりに `inputProps` で大きさのポートを宣言し、上と同じく `readPx` で読みます。

## 頼まなくても付いてくるもの {#what-you-get-without-asking}

どの見た目のキットノードも、橋からポートの組を受け継ぎます。これらは宣言しません。

| ポート | 向き | 何か |
|---|---|---|
| **Width**、**Height** | 出力 | 配置のあと、この要素が *実際に* なった大きさ。ピクセル |
| **Screen Position X / Y** | 出力 | ウィンドウの左または上の縁から、この要素の縁までの距離 |
| **Did Mount** | 出力（信号） | 要素がページに乗り、測れるようになったとき、一度発火する |
| **Will Unmount** | 出力（信号） | 外す直前、要素がまだあるあいだに発火する |
| **This** | 出力 | ノード自身への参照。値ではなくノードを受けるポート用 |

既定が二つ付きます。どちらも、そう言わない限り `true` です。

- **`allowChildren`** — ノードはほかの見た目のノードを含められます。
- **`useVariants`** — ノードはスタイルのバリアントと見た目の状態に参加します。

枠の出力は、必要になってから見ます。何かがつながったときに観察が付き、最後の接続が外れると外れます。宣言しただけでは、使うまで何もかかりません。

規模の感覚として、キットの足場の例のノードはポートを **15** 宣言し、エディタでは **28** として出ます。

## 実例: キャッシュフローのキット {#a-worked-example-the-cashflow-kit}

ノード一つの例は仕組みを見せられますが、規則は見せられません。組み合わせるものがなく、置き違えるほど大きい判断がないからです。キャッシュフローのキットは、それができる例です。

見た目のノードが五つ — レーン、ドラッグできるピル、残高の帯、日の軸、安全のバナー — で、対話できるキャッシュフローの時間軸を作ります。読む価値があるのは、仕事の分け方です。

- **JavaScript がするのは、ノードグラフが本当にできない二つのこと** です。DOM を測ることと、フレームレートでポインタを追うこと。それだけです。
- **ほかはすべてポートです。** およそ六十。閾値、色、半径、吸着の刻み、日付の形式、通貨記号、小数の桁。
- **残高の規則 — 実際の業務の論理 — は、グラフの中の在庫の `Function` ノードに住みます。** キットの中ではありません。キットは残高を描きます。決めません。
- **組み込みと組み合わせます。** `Static Data` と `For Each` が行を出し、`Object` と `Set Object Properties` が編集を運び、`Array Changed` が再計算を起こします。

ピルのノードがいちばんはっきりした一つの例です。フレームレートでポインタのドラッグを扱い、日へ吸着します。本当に命令的な仕事です。そして結果を `Day (dropped)` 出力としてグラフへ返します。どこにも書きません。ドロップが *何を意味するか* は、グラフの業務です。

色は、既定がトークンのポートです。

```js title="cashflow-kit/index.js — the pill's style ports"
positiveColor: { type: 'color', displayName: 'Positive Color', group: 'Style', default: 'var(--green-600)' },
negativeColor: { type: 'color', displayName: 'Negative Color', group: 'Style', default: 'var(--red-600)' },
textColor: { type: 'color', displayName: 'Text Color', group: 'Style', default: 'var(--primary-foreground)' }
```

コンポーネントはそれをそのまま読みます。

```js title="no second copy of the decision"
background: positive ? props.positiveColor : props.negativeColor,
color: props.textColor,
```

最後の断片は、以前は `props.positiveColor || '#1F8A4C'` と読んでいました。予備は無害に見え、無害ではありませんでした。宣言した `default` は、ノードが初期化するときに props へ入ります。なので `||` の側は、**同じ判断の二番目のコピー** で、JavaScript の中に座り、隠しているポートからずれられました。すでに `default` のあるポートの隣に予備を書いているなら、答えはポートで、予備は将来のバグです。

:::tip 状態の色
NodeGX の意味のあるトークンには `--destructive` はありますが、`--success` も `--warning` もありません。三つの状態の帯を持つキットは、三つともパレットの目盛り — `--green-600`、`--amber-600`、`--red-600` — から読むほうがよいです。一つの意味トークンと二つのパレットを混ぜず、一つの系に留まります。
:::

## 関係があるときだけ出るポート {#ports-that-appear-only-when-they-are-relevant}

ポートの一覧が固定のノードは、部品です。自分の設定にポートが依存するノードは、部品の材料です。**条件付きのポートグループ** を宣言すると、条件が変わるにつれてエディタがそのポートを出したり隠したりします。

```js title="a port that appears only in list mode"
var Panel = {
  name: 'mykit.Panel',

  inputProps: {
    mode: {
      type: { name: 'enum', enums: [{ label: 'List', value: 'list' }, { label: 'Grid', value: 'grid' }] },
      displayName: 'Mode',
      group: 'Layout',
      default: 'list'
    },
    itemCount: { type: 'number', displayName: 'Item Count', group: 'Layout', default: 3 }
  },

  dynamicports: [{ condition: 'mode = list', inputs: ['itemCount'] }]
};
```

`Item Count` は、**Mode** が *List* のとき現れ、*Grid* のとき消えます。可逆です。ずっと本物のポートです。接続のポップアップからつなげ、プロジェクトへ保存し、実行時に値を運びます。

:::caution `channelPort` は拒否され、エディタが知らせる
`dynamicports` は、Noodl から二番目の形 — `channelPort` — を受け継いでいます。このビルドは **実装していません**。それが名指しするポートは、どこにも出ません。プロパティパネルにも、Ports タブにも、接続のポップアップにも、実行時にも出ません。静かに消える代わりに、それを宣言したキットは、キットとノードと仕組みを名指しするエラーで報告されます。上のような条件付きグループを使ってください。最初から最後まで動きます。
:::

## ノードが何のためかを人に伝える {#telling-people-what-your-node-is-for}

欄は二つあり、入れ替えられません。

```js title="both are optional, and both are read"
var Chip = {
  name: 'mykit.Chip',

  docs: 'Shows a short status label with a coloured background.',

  docsUrl: 'https://example.com/docs/mykit/chip'
};
```

ほかに何も書かなくても、`docs` は書いてください。ないと、ノードはプロパティパネルへ — そしてプロジェクトに対して書くすべてのエージェントへ — 名前だけで、何のためかの文なしで届きます。

:::tip
`docs` に URL を置かないでください。NodeGX 自身の組み込みノードでは、その欄がたまたま文書へのリンクを持っています。だからここでは二つを分けています。文はテキストとして描かれ、そこに URL を置くと、動くリンクではなく、壊れたリンクのように読める段落になります。
:::

## 論理ノード: React も DOM もなし {#logic-nodes-no-react-no-dom}

キットは何かを描かなくてよいです。定義を `reactNodes` ではなく `nodes` に置くと、値を受け、何かをし、値を出すノードになります。

```js title="noodl_modules/tally-kit/index.js"
/** @type {import('./types/nodegx-node-kit').LogicNodeDefinition} */
var Accumulator = {
  name: 'tally.kit.Accumulator',
  category: 'Math',
  displayNodeName: 'Tally Accumulator',
  docs: 'Adds Step to a running total each time Add fires.',

  initialize: function () {
    this._internal.total = 0;
  },

  inputs: {
    step: { type: 'number', displayName: 'Step', default: 1, set: function (v) { this._internal.step = Number(v); } },
    add: {
      type: 'signal',
      displayName: 'Add',
      valueChangedToTrue: function () {
        this._internal.total += this._internal.step;
        this.flagOutputDirty('total');
      }
    }
  },

  outputs: {
    total: { type: 'number', displayName: 'Total', getter: function () { return this._internal.total; } }
  }
};

Noodl.defineModule({ nodes: [Accumulator] });
```

これは仮定ではなく、測ったことです。組み込みノードの信号がキットの論理ノードの信号入力へ届き、ノードは呼び出しをまたいで状態を持ち、`flagOutputDirty` で公開し、キットノード自身の `sendSignalOnOutput` は **別のキットノード** の信号入力へ届きます。キットからキットへの信号の辺は動きます。

:::caution `runOnValueChange` はポートを宣言する。線は引かない
`runOnValueChange` を宣言すると、ランタイムが名前付きの入力ごとに `Run On Change` のチェックを合成します。setter がそれを尊重するようには **しません**。支配する各入力の自分の `set` が、先に尋ねる必要があります。

```js
set: function (value) {
  this._internal.reading = Number(value);
  if (!this.shouldRunOnValueChange('reading')) return;
  this.doTheWork();
}
```

忘れると、チェックは描かれ、切り替えられ、何も変えません。この型に対して最初に書かれたキットは、ここで間違えました。
:::

## ライブラリを包む {#wrapping-a-library}

キットの用途の多くは、ほかの人が書いたライブラリです。ブロックエディタ、グラフ、地図、3D の場面。そのようなライブラリは自分の DOM 要素を欲し、自分のスタイルシートを持ち、計算できる色を欲しがります。それぞれが、理解する前に気づくやり方で、最初に失敗します。

### ページが描き直されると、編集が消える {#edits-vanish-when-the-page-re-renders}

**気づくこと:** 人がノードの中で打ったりドラッグしたりしたあと、ページのほかが変わり、したことが消える。

ライブラリは、描き込む要素を自分で持ちます。React は、どのプロパティが変わってもコンポーネントを描き直します。色、大きさ、親。描き直しのたびにグラフの値をライブラリへ渡すと、まだグラフの *古い* 値を持っている描き直しが、人の編集の上に戻します。ノード自身の出力を入力へ戻した線も、少しあとで同じことをします。

規則: ライブラリは一度だけ作り、React が中へ描かない要素へ入れ、ref に保ちます。値を読み込むのは、グラフが新しい値を送ったときだけで、自分の出力が戻ってきたときは読み込みません。

```js title="noodl_modules/note-kit/index.js"
// @ts-check
(function () {
  var h = React.createElement;

  function createEditor(host, onEdit) {
    var area = document.createElement('textarea');
    area.addEventListener('input', function () { onEdit(area.value); });
    host.appendChild(area);
    return {
      load: function (text) { area.value = text; },
      destroy: function () { host.removeChild(area); }
    };
  }

  /** @type {import('./types/node-kit').ReactNodeDefinition} */
  var Note = {
    name: 'note-kit.Note',
    displayNodeName: 'Note',

    getReactComponent: function () {
      return function NoteComponent(props) {
        var host = React.useRef(null);
        var editor = React.useRef(null);
        var seen = React.useRef({ incoming: undefined, emitted: undefined });
        var onChange = React.useRef(props.onChange);
        onChange.current = props.onChange;

        React.useEffect(function () {
          editor.current = createEditor(host.current, function (text) {
            seen.current.emitted = text;
            if (onChange.current) onChange.current(text);
          });
          return function () { editor.current.destroy(); };
        }, []);

        React.useEffect(function () {
          var text = props.text || '';
          if (!editor.current || text === seen.current.incoming) return;
          seen.current.incoming = text;
          if (text !== seen.current.emitted) editor.current.load(text);
        });

        return h('div', { ref: host, style: props.style });
      };
    },

    inputProps: {
      text: { type: 'string', displayName: 'Text', group: 'Content' }
    },
    outputProps: {
      onChange: { type: 'string', displayName: 'Text Changed', group: 'Content' }
    }
  };

  Noodl.defineModule({ reactNodes: [Note] });
})();
```

`seen` は、規則が要る二つのものを持ちます。グラフが最後に送った値（`incoming`）と、ノードが最後に送ったテキスト（`emitted`）です。グラフの値が変わっていない描き直しは何も読み込まず、ノードが今送った値と同じ値は自分の反響なので、それも読み込みません。

### ライブラリの CSS がページ全体へ届く {#the-librarys-css-reaches-the-whole-page}

**気づくこと:** ノードがページにあると、アプリのほかのボタンや文字の見た目が変わる。

多くのライブラリはグローバルなスタイルシートを注入し、ライブラリを飾り直すために書く規則も、範囲を狭めない限り同じようにグローバルです。ノードがあるページ全体へ届き、ほかのキットのノードにも届きます。エディタへは届きません。キャンバスは、エディタのパネルとは別の文書の中にアプリを描きます。自分の規則はすべて、ノードの根のクラスの下に置いてください（`.toolbar` ではなく `.note-kit .toolbar`）。試すときは、ノードの *外* の要素を見てください。中を見る検査は、自分の規則しか読みません。

### テーマの色は、ライブラリが使える前に調べる {#a-theme-colour-has-to-be-looked-up-before-a-library-can-use-it}

**気づくこと:** ポートは `var(--primary)` と言っているのに、ライブラリは予備の色、多くは黒か灰色で描く。

上のとおり、色のポートの既定はトークンです。それは変わりません。ただし、CSS ではないもの（キャンバス、WebGL、グラフのパレット、ライブラリのテーマオブジェクト）へ渡す色は、色そのものでなければなりません。スタイルシートの外では `var(--primary)` は意味がないからです。自分の要素の上で調べます。

```js title="a token, looked up for a library"
function colourOf(value, el) {
  var probe = document.createElement('span');
  probe.style.color = value;
  el.appendChild(probe);
  var rgb = getComputedStyle(probe).color;
  el.removeChild(probe);
  return rgb;
}
```

要素がページに乗ってから、effect の中で呼んでください。トークンが値を持つのはそこだけです。テーマが変わってもポートの値は変わりません（まだ `var(--primary)` です）。一度ではなく、ライブラリへ色を渡すたびに調べてください。CSS が読めない値は、エラーではなく、要素が受け継ぐ色として戻ります。

### ライブラリがモダンなモジュールとしてしか出ない {#a-library-ships-only-as-modern-modules}

**気づくこと:** ライブラリの案内が `import * as THREE from 'three'` と言う。そのファイルを `manifest.dependencies` に書く。ページが *Cannot use import statement outside a module* と記録する。ノードは何も描かない。

NodeGX は、`dependencies` の各ファイルを、キット自身のファイルより前に、一つずつ普通のスクリプトとして読みます。`import` と `export` で書いたファイルは、そのやり方では読めません。今は多くのライブラリが、その形のファイルだけを出します。three.js もその一つです。

自分のマシンで、一度、ライブラリを普通のスクリプト一つにします。道具は esbuild です。

1. 空のフォルダで `npm install three esbuild` を走らせます。
2. キットが要るものを取り、一つのグローバル名へ置く入口ファイルを書きます。

```js title="entry.js"
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
window.THREE = Object.assign({}, T, { OrbitControls });
```

3. キットのフォルダへ束ねます。

```bash
npx esbuild entry.js --bundle --format=iife --minify --outfile=noodl_modules/cube-kit/three.bundle.js
```

4. 結果を `manifest.json` に書きます。`"dependencies": ["three.bundle.js"]`。

ライブラリの新しい版へ移るときは、手順 3 をもう一度走らせます。カメラ操作付きの Three.js は、およそ 760 KB になります。NodeGX のライブラリのほとんどのキットは、すでにこのやり方でライブラリを出しています。

**グローバルは、ファイルを読むときではなく、ノードが載ったときに読んでください。** プロジェクトで働く AI は、依存なしに自分のファイルだけを読んでキットを見ます。サーバ描画には、描き込むページがありません。どちらでも、ファイルが走る時点では `THREE` はまだありません。先頭の `var THREE = window.THREE` のような行は、それを永久に未定義にします。effect の中で調べてください。

```js title="noodl_modules/cube-kit/index.js"
// @ts-check
(function () {
  var h = React.createElement;

  /** @type {import('./types/node-kit').ReactNodeDefinition} */
  var Cube = {
    name: 'cube-kit.Cube',
    displayNodeName: 'Cube',

    getReactComponent: function () {
      return function CubeComponent(props) {
        var host = React.useRef(null);

        React.useEffect(function () {
          var THREE = /** @type {any} */ (window).THREE;
          var el = /** @type {HTMLElement} */ (host.current);
          var renderer = new THREE.WebGLRenderer({ antialias: true });
          renderer.setSize(el.clientWidth || 300, el.clientHeight || 300);
          el.appendChild(renderer.domElement);

          var scene = new THREE.Scene();
          var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
          camera.position.set(2, 2, 3);
          var controls = new THREE.OrbitControls(camera, renderer.domElement);
          scene.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial()));

          var frame = 0;
          function draw() {
            controls.update();
            renderer.render(scene, camera);
            frame = requestAnimationFrame(draw);
          }
          draw();

          return function () {
            cancelAnimationFrame(frame);
            controls.dispose();
            renderer.dispose();
            el.removeChild(renderer.domElement);
          };
        }, []);

        return h('div', { ref: host, style: props.style });
      };
    }
  };

  Noodl.defineModule({ reactNodes: [Cube] });
})();
```

NodeGX は、あとでモダンなファイルを直接読むかもしれません。今は束ねてください。

## キットがどこで動くか {#where-your-kit-runs}

キットは `<script>` タグなので、ブラウザが既定で、宣言は要りません。残りは `manifest.json` の `runtimes` が決めます。

| `runtimes` | キットを読むもの |
|---|---|
| *省略* | ブラウザ。どの見た目のキットにも合う |
| `["browser"]` | 同じことを、声に出して言う |
| `["browser", "cloud"]` | ブラウザ **と** クラウド関数 |
| `["cloud"]` | クラウド関数 **だけ** — ブラウザの注入は飛ばす |

`cloud` に手を伸ばす前に知っておくことが二つあります。

- **論理ノードだけを運びます。** クラウド関数には、描き込む DOM がありません。
- **`require` はできません。** デプロイしたバックエンドは、`node_modules` のない、先に作った一つの束です。npm パッケージの着地場所がありません。手を伸ばすと、裸の `require is not defined` ではなく、そう言うメッセージで失敗します。

:::note `"ssr"` はなく、要りません
サーバ側の描画は、サーバで描かれる *ブラウザ* のアプリなので、キットがサーバ描画へ届くのは **`browser`** を宣言したときです。`"ssr"` だけを宣言したキットは、どのページにもなく、どこでも動きません。

本物の限界が一つあります。`manifest.dependencies` が `http(s)` の URL を指すキットは、サーバ描画のあいだに取れないので、そこでは飛ばされ、ノードはブラウザでページが水和したあとだけ現れます。避けるには、依存をキットのフォルダへ同梱します。
:::

## 別のキットを読むキット {#a-kit-that-reads-another-kit}

二つのキットが、同じものを要ることがあります。一つの世界の平面の眺めと 3D の眺めが、同じ地図を解析する。グラフのキットとその凡例のキットが、色の目盛りを共有する。共有のコードを一つのキットに置き、もう一つのキットに読ませます。

共有するキットは、`exports` で共有するものに名前を付けます。

```js
// noodl_modules/garden-kit/index.js
Noodl.defineModule({
  reactNodes: [Garden],
  exports: { parseMap: parseMap, legend: LEGEND }
});
```

読むキットは、自分の `manifest.json` の `requires` に、もう一つのキットを書きます。それから、そのキットのフォルダか、manifest の `name` で尋ねます。

```json
{ "name": "Garden 3D Kit", "main": "index.js", "requires": ["garden-kit"] }
```

```js
// noodl_modules/garden-3d-kit/index.js
var garden = Noodl.getModule('garden-kit');
var world = garden.parseMap(rows);
Noodl.defineModule({ reactNodes: [Garden3D] });
```

これを安全にするのが `requires` です。そこに名前のあるキットは、フォルダの名前が何であれ、自分より前に読み込まれます。ブラウザでも、サーバ描画でも、クラウド関数でも、MCP サーバのノード種類の一覧でも、そうなります。なので `getModule` は、描画の中だけでなく、ファイルの先頭でも呼べます。その欄がないと、キットはフォルダ名のアルファベット順で読み込まれます。そのとき自分のキットがもう一方を見つけるかは、名前次第です。

必要とするキットが入っていないと、自分のキットはまったく読み込まれません。ブラウザのコンソール、サーバのログ、`get_project_info` が、必要だったキットの名前を出します。自分のキットを単独で動かしたいなら、要るものの自分のコピーを持ち、`requires` は省いてください。

:::caution `window.__noodl_modules` を歩かない
それはランタイム自身の一覧です。順番は読み込み順で、それを保証するのは `requires` だけです。MCP サーバの読み手には、そのような一覧がありません。`Noodl.getModule` を使ってください。
:::

## ビルドなしの補完 {#autocomplete-without-a-build-step}

NodeGX は、定義の形を TypeScript の宣言ファイルとして出します。TypeScript を話すどのエディタでも、`npm install` も `tsconfig` もなく、完全な補完が得られます。

仕組みは、**相対パス** を指す JSDoc の注釈です。このページの先頭の Badge に、補完を入れる二行 — `// @ts-check` と `@type` — を足したものです。

```js title="noodl_modules/my-kit/index.js — the same node, typed"
// @ts-check
(function () {
  var h = React.createElement;

  /** @type {import('./types/node-kit').ReactNodeDefinition} */
  var Badge = {
    name: 'my-kit.Badge',
    displayNodeName: 'Badge',
    noodlNodeAsProp: true,

    getReactComponent: function () {
      return function BadgeComponent(props) {
        var el = React.useRef(null);
        React.useEffect(function () {
          props.noodlNode && props.noodlNode.setDOMElement(el.current);
        }, []);

        return h('div', { ref: el, style: props.style }, props.label);
      };
    },

    defaultCss: { display: 'inline-flex' },

    inputProps: {
      label: { type: 'string', displayName: 'Label', group: 'Content', default: 'New' }
    }
  };

  Noodl.defineModule({ reactNodes: [Badge] });
})();
```

すべての欄、ポートの型、コールバックの署名が型付きになり、綴りの誤りは打ちながら報告されます。

相対パスが大事です。裸のパッケージ指定（`import('@nodegx/node-kit-types')`）は、パッケージが実際に入っているときだけ解決します。キットのフォルダには `node_modules` がありません。解決できない指定は、役に立たないどころか、何もないより悪いです。エディタは、すべての DOM のグローバルを出すところへ落ちます。なので型は、**キットのフォルダの中の `.d.ts` のコピー** として届きます。足場が書いてくれるものです。

ファイルの先頭に `// @ts-check` を足すと、エディタは打ちながら検査もします。

## 足場から始める {#start-from-the-scaffold}

これを最初から打つ必要はありません。エディタの **Project Settings → New node kit** が、動く完全なキット — `manifest.json`、例のノード一つと注釈付きの `index.js`、型のコピー、README — を書き、`index.js` を開きます。

NodeGX の MCP サーバを通して働くエージェントも、`create_node_kit` ツールとして同じ足場を持ちます。頼まれるまで一覧には出ません。グループ `project` で `find_tools` を呼んでください。手で書いたキットも動きます。サーバは、ファイルが変わるたびにキットのファイルを読み直します。ただ、足場の README は [ライブラリを包む](#wrapping-a-library) の罠も運んでいます。

それが書く例のノードは、読むために作ってあります。三つのグループすべてにまたがる 15 のポートを宣言し、色と間隔のポートの既定をすべてデザイントークンにし、上の規則を見せるための `Highlighted` 真偽入力を持ちます。ノードが強調を描き、いつかを決めるのはグラフです。

## 粗いところ {#the-rough-edges}

一時間以内にこれらに当たります。書いてあることのほうが、きれいに見えるページより価値があります。

- **キットノードは、コンポーネントの唯一の見た目のノードになれます。** 古いキットやメモには、描くためにキットノードは Group の中にいなければならない、と書いてあることがあります。それはもう本当ではありません。唯一の見た目のノードが自分のキットのノードであるコンポーネントは、デプロイしたページでもエディタのキャンバスでも描きます。Group の大きさのポートが欲しいときだけ、Group で包んでください（[キットノードの大きさ](#sizing-a-kit-node-put-it-in-a-group)）。
- **キットのファイルを編集しても、ホットリロードはしません。** 保存し、プレビューを手で読み直してください。ランタイムには、両端が死んでいる更新の道があり、エディタが自分でせず、読み直しを言う理由です。その読み直しのあとで効くのは、エディタが追いつくことです。足したノードはピッカーに出て、名前を変えたポートは新しい名前を見せ、再起動は要りません。
- **キットは、ページへ完全に届く任意の JavaScript です。** 自分のプロジェクトで書いたキットは自由に走ります。意図です。自分のコードを門で止めると、足場が役に立たなくなります。ほかの人のキットは別の問いです。入れるときの検証は、まだ終わっていません。動かす前に、第三者のキットを読んでください。
- **キットをまたいだ `name` の衝突は、最後が勝ちます。** 同じノード型の名前を登録する二つのキットは、今日は大きく警告しません。キットのフォルダ名を接頭辞にしてください。
- **トークンの名前は何も検証しません。** `var(--surace-raised)` の綴り間違いは何にもならず、スタイルは静かに掛かりません。
- **デザインシステムに `--success` も `--warning` のトークンもありません。** `--destructive` はあります。三つの状態の帯を持つノードは、そのうち二つをパレットの目盛り（`--green-600`、`--amber-600`）へ手を伸ばす必要があります。キャッシュフローのキットがしていることで、キットの誤りではなく、トークンの組の隙間です。
- **壊れたキットが失うのは、自分のノードだけで、ほかは失いません。** 解析に失敗しても、ノードの登録中に投げても、キット全体が飛ばされます。そのノードは一つも出ず、アプリの残りは普通に走ります。失敗は、コンソール（キットとファイル）と **Settings → Kits** に名前が出ます。直したあと、プレビューを一度読み直すとキットは戻ります。⚠️ 意図して、キットの *全部* です。悪い定義のあとが欠けたまま、あるように見える半登録のキットは、はっきり不在のものより診断が難しいからです。
- **SSR / SSG では、キットはブラウザより前に Node で走ります。** そこには `document` も DOM もありません。読み込み時にどちらへ触れても投げ、コンソールがキットの名前と結果を言います。ノードはサーバが描いた HTML から欠け、水和のあとだけ現れます。ブラウザの仕事は、サーバでは走らない `React.useEffect` の後ろに置いてください。
- **開いているプロパティパネルは、キットを編集しても自分では更新しません。** ノードライブラリはします。ピッカーとポートは、プレビューを一度読み直すと更新されます。すでに開いていたパネルは、別のノードをクリックして戻るまで、前の版を見せ続けます。

## 次へ {#where-to-go-next}

- [ノード、ポート、線](./concepts/node-port-wire.md) — 上の言葉が初めてなら
- [信号と値](./concepts/signal-vs-value.md) — 最初の `signal` 出力を宣言する前に
- [ノード参照](./nodes/index.md) — キットが組み合わせる組み込み
