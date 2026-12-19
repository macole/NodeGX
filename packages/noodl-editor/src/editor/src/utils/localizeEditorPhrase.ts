/**
 * Japanese for editor sentences that tests still read in English.
 * The generators keep the English; the screen translates at display time.
 */
import { getUiLocale, t } from '@noodl-core-ui/i18n';

export function localizeEditorPhrase(text: string): string {
  if (getUiLocale() !== 'ja' || !text) return text;
  const exact = t(text);
  if (exact !== text) return exact;

  let match = text.match(/^(SHOWING|EDITING|INSIDE) (.+)$/);
  if (match) {
    const word = match[1] === 'SHOWING' ? '表示中' : match[1] === 'EDITING' ? '編集中' : '内側';
    return `${word} ${match[2]}`;
  }

  match = text.match(/^\+ (\d+) logic nodes? on the canvas — not on screen, so not in Layers$/);
  if (match) return `+ キャンバス上のロジックノード ${match[1]} — 画面に出ていないので、レイヤーには出ません`;
  match = text.match(/^\+ (\d+) nodes? on the canvas that nothing draws — not on screen, so not in Layers$/);
  if (match) return `+ キャンバス上の、何も描かないノード ${match[1]} — 画面に出ていないので、レイヤーには出ません`;

  match = text.match(/^(.+) is the screen the preview is showing\.$/);
  if (match) return `${match[1]} は、プレビューが表示している画面です。`;
  match = text.match(/^(.+) is on this screen\.$/);
  if (match) return `${match[1]} は、この画面にあります。`;
  match = text.match(/^(.+) is on (.+) — once per item\.$/);
  if (match) return `${match[1]} は ${match[2]} にあります。項目ごとに一つです。`;
  match = text.match(/^(.+) is on (.+)\.$/);
  if (match) return `${match[1]} は ${match[2]} にあります。`;
  if (text === 'The preview is showing that screen.') return 'プレビューは、その画面を表示しています。';

  match = text.match(/^(.+) is logic — it draws nothing\.$/);
  if (match) return `${match[1]} はロジックです。何も描きません。`;
  if (text === 'It runs on this screen.') return 'この画面で動きます。';
  match = text.match(/^It runs on (.+)\.$/);
  if (match) return `${localizePageList(match[1])} で動きます。`;
  if (text === 'Nothing in the app runs it yet.') return 'アプリの中で、まだ何もこれを動かしていません。';

  match = text.match(
    /^Units: (.+)\. A wire carries the number only, so a plain 300 lands here as 300(.+)\. A text value like "300px" is not the same thing and is dropped silently\.$/
  );
  if (match) {
    return `単位は ${match[1]} です。線は数値だけを運ぶので、ただの 300 はここでは 300${match[2]} になります。"300px" のような文字は別物で、黙って捨てられます。`;
  }
  match = text.match(
    /^Units: (.+)\. A wire carries the number only — the unit comes from this port, not from the wire\. A text value like "300px" is not the same thing and is dropped silently\.$/
  );
  if (match) {
    return `単位は ${match[1]} です。線は数値だけを運び、単位はこのポートから来ます。線からは来ません。"300px" のような文字は別物で、黙って捨てられます。`;
  }
  match = text.match(
    /^A wire carries the number only, so a plain 300 lands here as 300(.+)\. A text value like "300px" is not the same thing and is dropped silently\.$/
  );
  if (match) {
    return `線は数値だけを運ぶので、ただの 300 はここでは 300${match[1]} になります。"300px" のような文字は別物で、黙って捨てられます。`;
  }
  if (
    text ===
    'A wire carries the number only — the unit comes from this port, not from the wire. A text value like "300px" is not the same thing and is dropped silently.'
  ) {
    return '線は数値だけを運び、単位はこのポートから来ます。線からは来ません。"300px" のような文字は別物で、黙って捨てられます。';
  }

  match = text.match(/^(.+) isn't on any page yet$/);
  if (match) return `${match[1]} は、まだどのページにもありません`;
  match = text.match(/^— it's only inside (.+), which no page shows\.$/);
  if (match) return `— ${localizePageList(match[1])} の中にだけあり、どのページもそれを表示しません。`;
  if (text === '— nothing in the app places it.') return '— アプリの中で、どこにも置かれていません。';

  match = text.match(/^(.+) isn't on (.+)\.$/);
  if (match) return `${match[1]} は ${match[2]} にありません。`;
  match = text.match(/^(.+) isn't on this screen\.$/);
  if (match) return `${match[1]} は、この画面にありません。`;
  match = text.match(/^It's on (.+)\.$/);
  if (match) return `${localizePageList(match[1])} にあります。`;
  match = text.match(/^Go to (.+)$/);
  if (match) return `${match[1]} へ移動`;

  match = text.match(/^New in (.+)$/);
  if (match) return `${t(match[1])} に新規作成`;

  match = text.match(
    /^Code export is in alpha\. All (\d+) nodes you can place export today\. Explore the code and build on it, but do not ship a production app from it yet\.$/
  );
  if (match) {
    return `コードの書き出しはアルファ版です。置けるノード ${match[1]} 個は、いま書き出せます。コードを見て組み立てて構いませんが、本番のアプリにはまだ使わないでください。`;
  }
  match = text.match(
    /^Code export is in alpha\. (\d+) of the (\d+) nodes you can place export today \((\d+)%\); the rest are left out by name\. Explore the code and build on it, but do not ship a production app from it yet\.$/
  );
  if (match) {
    return `コードの書き出しはアルファ版です。置けるノード ${match[2]} 個のうち ${match[1]} 個（${match[3]}%）は、いま書き出せます。残りは名前付きで除外されます。コードを見て組み立てて構いませんが、本番のアプリにはまだ使わないでください。`;
  }

  if (text.includes(HONESTY_SENTENCE)) {
    text = text.split(HONESTY_SENTENCE).join(HONESTY_SENTENCE_JA);
  }

  match = text.match(/^Honesty: ([\s\S]+)$/);
  if (match) return `仕様の割合: ${localizeHonestyText(match[1])}`;

  return localizeHonestyText(text);
}

const HONESTY_SENTENCE =
  "The honesty number is the share of an app's nodes whose behaviour is specced and graded (known) against the nodes that " +
  'hold code nobody has checked: Function, Script, Expression and Visual Function nodes, and kit nodes with no spec ' +
  '(script). It is known ÷ (known + script), counted by node instance; component instances are counted inside their ' +
  'component, and a shipped node still waiting for its spec is reported apart as unspecced. It is not a quality score: a ' +
  'Function written on purpose is still script. It says how much of the app can be explained without reading code, and the ' +
  'script list says which parts cannot.';

const HONESTY_SENTENCE_JA =
  '仕様の割合は、動きが仕様として書かれ検査されているノード（仕様あり）と、誰も確かめていないコードを持つノードの割合です。後者は Function、Script、Expression、Visual Function のノードと、仕様のないキットのノード（スクリプト）です。計算は 仕様あり ÷（仕様あり + スクリプト）で、ノードの実体ごとに数えます。コンポーネントの実体は、そのコンポーネントの中で数えます。出荷済みでも仕様を待っているノードは、仕様待ちとして別に出します。品質の点数ではありません。意図して書いた Function もスクリプトです。コードを読まずに説明できる範囲と、説明できない部品の一覧を示します。';

function localizeHonestyText(text: string): string {
  let match = text.match(/^(\d+)% known$/);
  if (match) return `${match[1]}% ${t('known')}`;

  match = text.match(/^(\d+)% weighed by script lines \((\d+) lines\)\.$/);
  if (match) return `スクリプトの行数で重み付けすると ${match[1]}%（${match[2]} 行）です。`;

  if (text === 'No script nodes.') return 'スクリプトのノードはありません。';

  match = text.match(
    /^(.+) A component's number is on its row; a script node is marked on the canvas by the same bar\.$/
  );
  if (match) {
    return `${localizeHonestyText(match[1])} コンポーネントの数字は行に出ます。スクリプトのノードは、キャンバス上でも同じ印で示します。`;
  }

  match = text.match(/^(\d+) script · (.+)$/);
  if (match) return `スクリプト ${match[1]} · ${match[2]}`;

  match = text.match(/^(\d+) lines?$/);
  if (match) return `${match[1]} 行`;
  if (text === 'kit node, no spec') return 'キットのノード、仕様なし';

  match = text.match(/^\+(\d+) more script nodes?$/);
  if (match) return `ほかにスクリプトのノードが ${match[1]}`;

  match = text.match(/^(.+) — click to list the script parts$/);
  if (match) return `${localizeHonestyText(match[1])} — クリックするとスクリプトの部品を一覧します`;

  match = text.match(/^(\d+)% known \((\d+) known, (\d+) script(?:, (\d+) unspecced)?\)$/);
  if (match) {
    const extra = match[4] ? `、仕様待ち ${match[4]}` : '';
    return `${match[1]}% ${t('known')}（${t('known')} ${match[2]}、スクリプト ${match[3]}${extra}）`;
  }

  match = text.match(/^no known or script nodes \((\d+) unspecced\)$/);
  if (match) return `仕様ありもスクリプトもないノード（仕様待ち ${match[1]}）`;

  match = text.match(/^(.+); script: (.+)$/);
  if (match) {
    return `${localizeHonestyText(match[1])}。スクリプト: ${match[2].replace(/ \+(\d+) more$/, '、ほか $1')}`;
  }

  match = text.match(/^(.+)\. (No script nodes\.|.+ weighed by script lines.+)$/);
  if (match) return `${localizeHonestyText(match[1])}。${localizeHonestyText(match[2])}`;

  match = text.match(/^([\s\S]+)\n\n([\s\S]+)$/);
  if (match) return `${localizeHonestyText(match[1])}\n\n${localizeHonestyText(match[2])}`;

  return text;
}

function localizePageList(list: string): string {
  return list.replace(/ and (\d+) more$/, '、ほか $1').replace(/ and /, ' と ').replace(/, /g, '、');
}
