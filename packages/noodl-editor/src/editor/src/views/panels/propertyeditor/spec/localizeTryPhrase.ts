/**
 * Japanese for the *Try it* column. The player (`tryNodeModel`) keeps writing
 * English, because the unit tests read those sentences. This file translates
 * them only when the editor is showing Japanese.
 */
import { getUiLocale, t } from '@noodl-core-ui/i18n';

import { nodeRulesJa } from '../../../../utils/nodeRulesJa';

const JA: Record<string, string> = {
  'At load': '読み込み時',
  'nothing happens': '何も起きない',
  'nothing moves': '何も動かない',
  'nothing to start with': '最初に動くものはない',
  sent: '送った',
  fired: '発火',
  Warning: '警告',
  Fixed: '解消',
  'the frame ends': 'フレームが終わる',
  'the warning goes': '警告が消える',
  nothing: 'なし'
};

export function localizeTryPhrase(text: string): string {
  if (getUiLocale() !== 'ja' || text.length === 0) return text;
  if (JA[text]) return JA[text];
  if (nodeRulesJa[text]) return nodeRulesJa[text];
  const translated = t(text);
  if (translated !== text) return translated;

  let match = text.match(/^(.+) starts at (.+)$/);
  if (match) return `${match[1]} は ${match[2]} から始まる`;
  match = text.match(/^(.+) fires$/);
  if (match) return `${match[1]} が発火`;
  match = text.match(/^Time moves (\d+) ms$/);
  if (match) return `時間が ${match[1]} ms 進む`;
  match = text.match(/^(.+) (on|off)$/);
  if (match) return `${match[1]} ${match[2] === 'on' ? 'オン' : 'オフ'}`;
  match = text.match(/^A person does (.+)$/);
  if (match) return `人が ${match[1]} する`;
  match = text.match(/^No longer: (.+)$/);
  if (match) return `解消: ${localizeTryPhrase(match[1])}`;
  match = text.match(/^The spec refused that: (.+)$/);
  if (match) return `仕様が拒否しました: ${match[1]}`;
  match = text.match(/^Min Value (.+) is above Max Value (.+)\. With Limits Enabled on, the count gets stuck\.$/);
  if (match) return `Min Value ${match[1]} が Max Value ${match[2]} より大きい。Limits Enabled がオンだと、カウントが止まる。`;
  match = text.match(/^Max (.+) is below Min (.+), so the handle stays at Min and cannot be moved\.$/);
  if (match) return `Max ${match[1]} が Min ${match[2]} より小さいので、つまみは Min に留まり、動かせません。`;
  match = text.match(/^Unit (.+) is not one of (.+), so it is counted as days\.$/);
  if (match) return `Unit ${match[1]} は ${match[2]} のどれでもないので、日として数えます。`;
  match = text.match(
    /^(.+) expects an icon, received (.+)\. Nothing will be drawn — pick the glyph with the icon picker, or wire an object of the shape \{class, code\} \(for example \{"class":"material-icons","code":"search"\}\); the class comes from the installed icon set, so a bare name cannot be turned into one\.$/
  );
  if (match) {
    return `${match[1]} はアイコンを受け取りますが、届いたのは ${match[2]} です。何も描きません。アイコンピッカーで図形を選ぶか、{class, code} の形のオブジェクト（例: {"class":"material-icons","code":"search"}）をつないでください。class は入れているアイコンセットから来るので、名前だけでは図形になりません。`;
  }
  match = text.match(/^Warning: (.+)$/);
  if (match) return `警告: ${localizeTryPhrase(match[1])}`;
  match = text.match(/^(.+) → nothing$/);
  if (match) return `${match[1]} → なし`;

  if (text.includes(' · ')) {
    return text
      .split(' · ')
      .map((part) => localizeTryPhrase(part))
      .join(' · ');
  }
  return text;
}
