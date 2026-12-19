/**
 * Japanese for the connection popup's explanations.
 *
 * `portCopy.ts` stays English: its tests grade the wording, and the tutor
 * glossary quotes `SIGNAL_SENTENCE` verbatim. This module only rewrites what
 * the popup draws, and only after the locale is Japanese.
 */
import { getUiLocale, t } from '@noodl-core-ui/i18n';

const EXACT: Record<string, string> = {
  'Signal — a moment, not a value.': 'Signal — 値ではなく、一瞬です。',
  'It runs something on the node it points at. Value connections carry their data on their own, so you usually don\'t need a signal to set a value — reach for one when you want to control <em>when</em> something happens.':
    '指しているノードで、何かを実行します。値の接続はデータを自分で運ぶので、値を入れるために信号はたいてい要りません。何かが起きる<em>とき</em>を決めたいときに使います。',
  'Value — live.': 'Value — 生きた値です。',
  'Updates whenever the source changes. No trigger needed.': '元が変わると更新されます。きっかけの信号は要りません。',
  'Whatever you connect this to updates whenever it changes. No trigger needed.':
    'つないだ先は、これが変わるたびに更新されます。きっかけの信号は要りません。',
  'Already connected.': 'すでに接続されています。',
  'This port is switched off by another setting.': 'このポートは、別の設定でオフになっています。',
  'Signal inputs are moments, not values.': '信号の入力は、値ではなく一瞬です。',
  "This wire can't reach this port.": 'この線は、このポートへ届きません。',
  'Can only connect signal output to signal input': '信号の出力は、信号の入力にだけつなげます',
  'These ports are already connected in this direction': 'これらのポートは、この向きですでに接続されています',
  "Can't find any outputs": '出力が見つかりません',
  "Can't find any inputs": '入力が見つかりません',
  'No <strong>Set</strong> on this node — value inputs update on their own. To control <em>when</em> a value lands, use a <strong>Variable</strong> and its <strong>Set</strong>, or untick the port under <strong>Run On Value Change</strong>.':
    'このノードに <strong>Set</strong> はありません。値の入力は自分で更新されます。値が入る<em>とき</em>を決めるには、<strong>Variable</strong> とその <strong>Set</strong> を使うか、<strong>Run On Value Change</strong> の下でそのポートのチェックを外します。'
};

function translateExact(source: string): string {
  return EXACT[source] ?? t(source);
}

export function localizePopupCopy(source: string | undefined): string | undefined {
  if (!source || getUiLocale() !== 'ja') return source;

  const exact = translateExact(source);
  if (exact !== source) return exact;

  let out = source;

  const typeSentence = out.match(/^<strong>(Signal — a moment, not a value\.|Value — live\.)<\/strong> (.*)$/);
  if (typeSentence) {
    return `<strong>${translateExact(typeSentence[1])}</strong> ${translateExact(typeSentence[2])}`;
  }

  const takes = out.match(/^<strong>Takes ([^<]*)<\/strong> (.*)$/);
  if (takes) {
    return `<strong>${takes[1]} を受け取ります</strong> ${takes[2]}`;
  }

  const mismatch = out.match(
    /^A <strong>([^<]*)<\/strong> output cannot drive a <strong>([^<]*)<\/strong> input\.$/
  );
  if (mismatch) {
    return `<strong>${mismatch[1]}</strong> の出力は、<strong>${mismatch[2]}</strong> の入力へはつなげません。`;
  }

  const typeMismatch = out.match(
    /^Type mismatch a source port of type <strong>([^<]*)<\/strong> cannot be connected to a target port with type <strong>([^<]*)<\/strong>\.?$/
  );
  if (typeMismatch) {
    return `型が合いません。型 <strong>${typeMismatch[1]}</strong> の出力は、型 <strong>${typeMismatch[2]}</strong> の入力へつなげません。`;
  }

  const nothingTakes = out.match(/^Nothing on this node takes a <strong>([^<]*)<\/strong>\.$/);
  if (nothingTakes) {
    return `このノードに、<strong>${nothingTakes[1]}</strong> を受け取るポートはありません。`;
  }

  const alreadyLivePick = out.match(
    /^<strong>([^<]*)<\/strong> is already live — pick a value input below and it updates by itself\.$/
  );
  if (alreadyLivePick) {
    return `<strong>${alreadyLivePick[1]}</strong> はすでに生きた値です。下の値の入力を選ぶと、自分で更新されます。`;
  }

  const momentPick = out.match(
    /^<strong>([^<]*)<\/strong> is a moment — pick a signal input below to run something when it fires\.$/
  );
  if (momentPick) {
    return `<strong>${momentPick[1]}</strong> は一瞬です。発火したときに何かを実行するには、下の信号の入力を選んでください。`;
  }

  const alreadyLiveConnect = out.match(
    /^<strong>([^<]*)<\/strong> is already live — connect it to <strong>([^<]*)<\/strong> instead, and it updates by itself\.$/
  );
  if (alreadyLiveConnect) {
    return `<strong>${alreadyLiveConnect[1]}</strong> はすでに生きた値です。<strong>${alreadyLiveConnect[2]}</strong> へつなぐと、自分で更新されます。`;
  }

  const momentConnect = out.match(
    /^<strong>([^<]*)<\/strong> is a moment — connect it to <strong>([^<]*)<\/strong> to run something when it fires\.$/
  );
  if (momentConnect) {
    return `<strong>${momentConnect[1]}</strong> は一瞬です。<strong>${momentConnect[2]}</strong> へつなぐと、発火したときに何かを実行します。`;
  }

  const alreadyConnected = out.match(/^(\d+) already connected$/);
  if (alreadyConnected) return `${alreadyConnected[1]} 件はすでに接続済み`;

  const gated = out.match(/^(\d+) ports? switched off by a setting$/);
  if (gated) return `${gated[1]} 件のポートが設定でオフ`;

  const signalInputs = out.match(/^(\d+) signal inputs? · a moment, not a value$/);
  if (signalInputs) return `${signalInputs[1]} 件の信号入力 · 値ではなく一瞬`;

  const valueInputs = out.match(/^(\d+) value inputs? · a signal is a moment, not a value$/);
  if (valueInputs) return `${valueInputs[1]} 件の値の入力 · 信号は値ではなく一瞬`;

  const cantReach = out.match(/^(\d+) ports? this wire can't reach$/);
  if (cantReach) return `${cantReach[1]} 件のポートへ、この線は届きません`;

  return out;
}
