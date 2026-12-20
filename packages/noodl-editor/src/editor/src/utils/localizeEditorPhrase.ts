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

  const generated = localizeGenerated(text);
  if (generated !== text) return generated;

  return localizeHonestyText(text);
}

function localizeGenerated(text: string): string {
  let match = text.match(/^This node’s CSS Style sets this to (.+)\.$/);
  if (match) return `このノードの CSS Style が、これを ${match[1]} にしています。`;
  match = text.match(/^Your CSS overrides this with !important: (.+), from (.+)\.$/);
  if (match) return `あなたの CSS が !important でこれを上書きしています: ${match[1]}。出どころは ${localizeCssWhere(match[2])} です。`;
  match = text.match(/^Your CSS sets this to (.+), from (.+)\.$/);
  if (match) return `あなたの CSS が、これを ${match[1]} にしています。出どころは ${localizeCssWhere(match[2])} です。`;

  if (text === 'A connection is delivering a value to this port, and it is being ignored.') {
    return '接続がこのポートへ値を届けていますが、その値は使われていません。';
  }
  match = text.match(/^(.+) says (.+)$/);
  if (match) return `${match[1]} の値は ${match[2]} です`;
  match = text.match(/^Overrides (.+)$/);
  if (match) return `${match[1]} を上書きしています`;
  match = text.match(/^Use (.+)'s values for all (\d+)$/);
  if (match) return `${match[1]} の値を ${match[2]} 件すべてに使う`;
  match = text.match(/^Use (.+)'s value$/);
  if (match) return `${match[1]} の値を使う`;
  match = text.match(/^Put back (.+)$/);
  if (match) return `${match[1]} を戻す`;
  match = text.match(/^(.+) differs from (.+)$/);
  if (match) return `${match[1]} は ${match[2]} と違います`;
  match = text.match(/^(.+) differ from (.+)$/);
  if (match) return `${match[1]} は ${match[2]} と違います`;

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
  match = text.match(/^"(.+)" \((.+)\): ([\s\S]+)$/);
  if (match) return `「${match[1]}」（${match[2]}）: ${localizeGenerated(match[3])}`;

  match = text.match(/^The app goes in its own folder, "(.+)", inside the folder you choose\.$/);
  if (match) return `アプリは、選んだフォルダの中の、専用フォルダ「${match[1]}」に入ります。`;
  match = text.match(/^Runtime: (.+) — change it under Project Settings → Runtime\.$/);
  if (match) return `ランタイム: ${match[1]}。変えるときは、プロジェクト設定 → ランタイム です。`;
  match = text.match(/^Connected cloud services: (.+)$/);
  if (match) return `つながっているクラウドサービス: ${match[1]}`;
  match = text.match(/^(\d+) project files? will be deployed; none excluded\. ([\s\S]+)$/);
  if (match) return `プロジェクトのファイル ${match[1]} 件をデプロイします。除外はありません。${localizeGenerated(match[2])}`;
  match = text.match(/^(\d+) project files? will be deployed\. (\d+) will not: (.+)\. ([\s\S]+)$/);
  if (match) return `プロジェクトのファイル ${match[1]} 件をデプロイします。${match[2]} 件は出しません: ${match[3]}。${localizeGenerated(match[4])}`;
  match = text.match(/^Rules come from the defaults plus your (.+)\.$/);
  if (match) return `規則は、既定に加えてあなたの ${match[1]} から来ます。`;
  match = text.match(/^No (.+) in this project — default rules only\. Add one to exclude more, or a "!" line to re-include a default\.$/);
  if (match) return `このプロジェクトに ${match[1]} はありません。既定の規則だけです。除外を増やすならファイルを足し、既定を戻すなら "!" の行を書いてください。`;
  match = text.match(/^Could not create the folder "(.+)" there: ([\s\S]+)$/);
  if (match) return `そこにフォルダ「${match[1]}」を作れませんでした: ${match[2]}`;
  match = text.match(/^Deployed to "(.+)"\.(.*)$/);
  if (match) return `「${match[1]}」へデプロイしました。${match[2] ? localizeGenerated(match[2].trim()) : ''}`;
  if (text === 'DEPLOY.md there says how to run it.') return '動かし方は、そこにある DEPLOY.md に書いてあります。';
  match = text.match(/^(\d+) project files? excluded — see the console for the list\.$/);
  if (match) return `プロジェクトのファイル ${match[1]} 件を除外しました。一覧はコンソールを見てください。`;

  match = text.match(/^(\d+) characters go out with every build, in every project\.(.*)$/);
  if (match) {
    const extra = match[2].trim();
    return `どのプロジェクトでも、ビルドのたびに ${match[1]} 文字が送られます。${extra ? ` ${localizeGenerated(extra)}` : ''}`;
  }
  match = text.match(/^Only the first (\d+) are sent — the rest of the file is ignored\.$/);
  if (match) return `送るのは先頭の ${match[1]} 文字だけで、残りのファイルは使いません。`;
  match = text.match(/^Could not open it: ([\s\S]+)$/);
  if (match) return `開けませんでした: ${match[1]}`;

  match = text.match(
    /^This project deploys as (.+)\. "(.+)" attaches to window, which does not exist during server rendering — any page that reads window\.(.+) during its first render will fail server-side\. Guard the reference \(check typeof window !== 'undefined'\) or keep this library's use to client-only interactions\.$/
  );
  if (match) {
    return `このプロジェクトは ${match[1]} としてデプロイします。「${match[2]}」は window に付きますが、サーバ描画のあいだ window はありません。最初の描画で window.${match[3]} を読むページは、サーバ側で失敗します。参照を守るか（typeof window !== 'undefined' を確かめる）、このライブラリはクライアントだけの操作に留めてください。`;
  }

  match = text.match(/^"(.+)" is not used anywhere in this project yet\.$/);
  if (match) return `「${match[1]}」は、このプロジェクトのどこでもまだ使われていません。`;
  match = text.match(/^"(.+)" is used in (.+) — (.+)\.$/);
  if (match) return `「${match[1]}」は ${localizeLibraryCount(match[2])} で使われています — ${match[3]}。`;
  match = text.match(/^(.+) You can edit it freely\.$/);
  if (match) return `${localizeGenerated(match[1])} 自由に編集できます。`;
  match = text.match(/^(.+) Editing it changes all of them\.$/);
  if (match) return `${localizeGenerated(match[1])} 編集すると、そのすべてが変わります。`;
  if (text === 'Not used yet') return 'まだ使われていません';
  match = text.match(/^(\d+) nodes? in (\d+) components?$/);
  if (match) return `${match[2]} 個のコンポーネントにあるノード ${match[1]}`;
  match = text.match(/^(\d+) nodes?$/);
  if (match) return `ノード ${match[1]}`;
  match = text.match(/^(\d+) saved blocks?$/);
  if (match) return `保存したブロック ${match[1]}`;
  match = text.match(/^Checked (\d+) minutes? ago\.$/);
  if (match) return `${match[1]} 分前に確認しました。`;
  if (text === 'Checked just now.') return 'たったいま確認しました。';

  match = text.match(/^(.+) \((\d+) results?\)$/);
  if (match) return `${match[1]}（${match[2]} 件）`;

  match = text.match(/^(once|\d+ times) \((.+)\)$/);
  if (match) {
    const times = match[1] === 'once' ? '1 回' : `${match[1].replace(' times', '')} 回`;
    const parts = match[2].split(', ').map((part) => {
      const bit = part.match(/^(\d+) (.+)$/);
      return bit ? `${localizeStatus(bit[2])} ${bit[1]}` : part;
    });
    return `${times}（${parts.join('、')}）`;
  }

  match = text.match(/^On (.+)\. It starts at (.+)\.$/);
  if (match) return `${match[1]} の上です。始まりは ${match[2]} です。`;
  match = text.match(/^On (.+)\.$/);
  if (match) return `${match[1]} の上です。`;
  match = text.match(/^Delete it from (.+)\?$/);
  if (match) return `${match[1]} から削除しますか？`;
  match = text.match(/^(\d+) steps?$/);
  if (match) return `${match[1]} ステップ`;
  match = text.match(/^ · starts on (.+)$/);
  if (match) return ` · 始まりは ${match[1]}`;
  match = text.match(/^Ran as (.+), but its record could not be read back\.$/);
  if (match) return `${match[1]} として実行しましたが、記録を読み戻せませんでした。`;
  match = text.match(/^Ran as (.+) — pinned to the canvas\.$/);
  if (match) return `${match[1]} として実行し、キャンバスに留めました。`;
  match = text.match(/^Deleted from the backend and from (.+)\.$/);
  if (match) return `バックエンドと ${match[1]} から削除しました。`;
  match = text.match(/^Deleted from the backend only(?:: (.+))?\.$/);
  if (match) return match[1] ? `バックエンドからだけ削除しました: ${match[1]}。` : 'バックエンドからだけ削除しました。';
  match = text.match(/^(.+) is not what the project's file says\.$/);
  if (match) return `${match[1]} は、プロジェクトのファイルと違います。`;
  match = text.match(/^Could not read workflows from (.+)\.$/);
  if (match) return `${match[1]} からワークフローを読めませんでした。`;
  match = text.match(/^Proposed for (.+) — (\d+) awaiting review$/);
  if (match) return `${match[1]} への提案 — 確認待ち ${match[2]} 件`;
  match = text.match(/^From (.+)\. Nothing is written until you accept\.$/);
  if (match) return `${match[1]} から。受け入れるまで、何も書きません。`;

  match = text.match(/^Proposed change to (.+) — from (.+)$/);
  if (match) return `${match[1]} への変更案 — ${match[2]} から`;
  match = text.match(
    /^Sent with every build in this project — about (\d+) tokens per turn to start, and more as you write\.$/
  );
  if (match) return `このプロジェクトでは、ビルドのたびに送ります。始めは一回あたり約 ${match[1]} トークンで、書くほど増えます。`;
  if (text === '— not created yet') return '— まだ作っていません';
  match = text.match(/^— sent with every build, about (\d+) tokens per turn$/);
  if (match) return `— ビルドのたびに送ります。一回あたり約 ${match[1]} トークン`;
  if (text === '— fetched when relevant') return '— 関係があるときに取ります';

  match = text.match(/^Nothing selected — will explain all of (.+)\.$/);
  if (match) return `何も選んでいません。${match[1]} 全体を説明します。`;
  match = text.match(/^(\d+) nodes? in (.+)\.$/);
  if (match) return `${match[2]} のノード ${match[1]}`;

  match = text.match(/^Pull (\d+) remote commits?$/);
  if (match) return `リモートのコミット ${match[1]} 件を取得`;
  match = text.match(/^Push (\d+) local commits?$/);
  if (match) return `手元のコミット ${match[1]} 件を送信`;
  match = text.match(/^Push (.+) branch$/);
  if (match) return `${match[1]} ブランチを送信`;
  match = text.match(/^Local Changes \((\d+)\)$/);
  if (match) return `手元の変更（${match[1]}）`;
  match = text.match(/^History \((\d+)\)$/);
  if (match) return `履歴（${match[1]}）`;

  match = text.match(/^Editing "(.+)"$/);
  if (match) return `「${match[1]}」を編集`;
  match = text.match(/^Delete "(.+)"\?$/);
  if (match) return `「${match[1]}」を削除しますか？`;
  match = text.match(/^Delete "(.+)" from your backpack\?$/);
  if (match) return `バックパックから「${match[1]}」を削除しますか？`;
  match = text.match(/^"(.+)" is still in use$/);
  if (match) return `「${match[1]}」は、まだ使われています`;
  match = text.match(/^Deleted "(.+)"\.$/);
  if (match) return `「${match[1]}」を削除しました。`;
  match = text.match(/^Saved "(.+)"\.$/);
  if (match) return `「${match[1]}」を保存しました。`;
  match = text.match(/^Could not read your recent projects: ([\s\S]+)$/);
  if (match) return `最近のプロジェクトを読めませんでした: ${match[1]}`;
  match = text.match(/^Could not copy "(.+)": ([\s\S]+)$/);
  if (match) return `「${match[1]}」をコピーできませんでした: ${match[2]}`;
  match = text.match(/^"(.+)" is used in (.+) — (.+)\.$/);
  if (match) return `「${match[1]}」は ${localizeLibraryCount(match[2])} で使われています — ${match[3]}。`;
  match = text.match(
    /^"(.+)" is still used in (.+)\. Deleting it would leave (that call block|those call blocks) pointing at nothing\.$/
  );
  if (match) {
    const leave = match[3] === 'that call block' ? 'その呼び出しブロック' : 'それらの呼び出しブロック';
    return `「${match[1]}」は、まだ ${localizeLibraryCount(match[2])} で使われています。削除すると、${leave} が何も指さなくなります。`;
  }
  match = text.match(
    /^You can paste the blocks in instead: every call to "(.+)" is replaced by a copy of its blocks, and then "(.+)" is removed from the shelf\. The (.+) above generate exactly what they generate now — they just stop sharing\.$/
  );
  if (match) {
    return `代わりにブロックを貼れます。「${match[1]}」への呼び出しは、そのブロックの写しに置き換わり、そのあと「${match[2]}」は棚から外れます。上の ${match[3]} は、いま出しているものをそのまま出します。共有しなくなるだけです。`;
  }
  match = text.match(/^"(.+)" was removed\. Nothing was using it\.$/);
  if (match) return `「${match[1]}」を外しました。使っているものはありませんでした。`;
  match = text.match(/^"(.+)" was pasted into (.+) and removed from the shelf\.$/);
  if (match) return `「${match[1]}」を ${match[2]} へ貼り、棚から外しました。`;
  if (
    text ===
    'Each Visual Function that uses it picks the change up the next time its own blocks are edited — nothing here rewrites their generated code for them.'
  ) {
    return '使っている Visual Function は、自分のブロックを次に編集したときに変更を取り込みます。ここでは、生成済みのコードは書き換えません。';
  }
  match = text.match(/^"(.+)" is not on either shelf any more, so there was nothing to copy\.$/);
  if (match) return `「${match[1]}」は、どちらの棚にももう無いので、コピーするものがありませんでした。`;
  match = text.match(/^Copied "(.+)" to the clipboard\.$/);
  if (match) return `「${match[1]}」をクリップボードへコピーしました。`;
  match = text.match(/^Copied "(.+)" and the (.+) it depends on to the clipboard\.$/);
  if (match) return `「${match[1]}」と、それが頼る ${match[2]} をクリップボードへコピーしました。`;
  if (text === 'That file contained no saved blocks.') return 'そのファイルに、保存したブロックはありませんでした。';
  match = text.match(/^Nothing was imported into (your backpack|this project)\.$/);
  if (match) return `${match[1] === 'your backpack' ? 'バックパック' : 'このプロジェクト'} へは、何も読み込みませんでした。`;
  match = text.match(/^Imported (.+) into (your backpack|this project)\.$/);
  if (match) return `${match[2] === 'your backpack' ? 'バックパック' : 'このプロジェクト'} へ ${match[1]} を読み込みました。`;
  match = text.match(/^(.+) in the file could not be read and (was|were) skipped\.$/);
  if (match) return `ファイルの ${match[1]} は読めず、飛ばしました。`;
  match = text.match(/^Where "(.+)" is used has not been checked\. The launcher reads your recent projects on demand rather than every time this list is shown\.$/);
  if (match) {
    return `「${match[1]}」がどこで使われているかは、まだ確認していません。ランチャーは、この一覧を出すたびではなく、求めたときに最近のプロジェクトを読みます。`;
  }
  match = text.match(/^"(.+)" was not found in any of the projects checked\.$/);
  if (match) return `確認したプロジェクトのどこにも、「${match[1]}」は見つかりませんでした。`;
  match = text.match(/^"(.+)" is used in (.+) across (.+)\.$/);
  if (match) return `「${match[1]}」は ${match[3]} にわたる ${match[2]} で使われています。`;
  if (text === 'No projects were checked.') return '確認したプロジェクトはありません。';
  match = text.match(/^(\d+) recent projects? (was|were) checked: (.+)\.$/);
  if (match) return `最近のプロジェクト ${match[1]} 件を確認しました: ${match[3]}。`;
  match = text.match(/^(\d+) projects? in your list could not be read and (was|were) not counted: (.+)\.$/);
  if (match) return `一覧のプロジェクト ${match[1]} 件は読めず、数えていません: ${match[3]}。`;
  if (text === 'It may be used in projects not listed here, and in projects on other machines.') {
    return 'ここに無いプロジェクトや、ほかのマシンのプロジェクトでも使われているかもしれません。';
  }
  if (text === 'Changes apply everywhere this block is used.') return '変更は、このブロックを使うすべての場所に届きます。';
  match = text.match(
    /^"(.+)" is still used in (.+) across (.+) — (.+)\. Deleting it from your backpack would leave (that call block|those call blocks) pointing at nothing\. (.+)$/
  );
  if (match) {
    const leave = match[5] === 'that call block' ? 'その呼び出しブロック' : 'それらの呼び出しブロック';
    return `「${match[1]}」は、まだ ${match[3]} にわたる ${match[2]} で使われています — ${match[4]}。バックパックから削除すると、${leave} が何も指さなくなります。${localizeGenerated(match[6])}`;
  }
  match = text.match(/^▣ (.+) \(saved block\)$/);
  if (match) return `▣ ${match[1]}（保存したブロック）`;
  match = text.match(/^Checked (\d+) minutes? ago\.$/);
  if (match) return `${match[1]} 分前に確認しました。`;

  match = text.match(
    /^Registers it as (.+) for your user account, so it works from any directory\. It is not tied to a project, so one registration is all you need\.$/
  );
  if (match) {
    return `${match[1]} として、あなたのユーザーアカウントへ登録します。どのディレクトリからでも使えます。プロジェクトには結び付かないので、登録は一度で足ります。`;
  }
  match = text.match(
    /^Registers it as (.+) in this project's own \.mcp\.json, so an agent working here gets this project and no other\. Run it in (.+) — the project scope is resolved against the directory you paste into, so anywhere else writes the registration into the wrong folder\. The first time you start an agent here it will ask you to approve this project's \.mcp\.json; until you do, `claude mcp list` shows the server as pending approval rather than connected\. If you registered (.+) for your user account before, remove it with `claude mcp remove --scope user (.+)`: a user-scope entry of the same name hides this one without saying so\.$/
  );
  if (match) {
    return `${match[1]} として、このプロジェクト自身の .mcp.json へ登録します。ここで動くエージェントは、このプロジェクトだけを得ます。${match[2]} で実行してください。プロジェクトの範囲は、貼り付けたディレクトリで決まるので、ほかの場所では登録が違うフォルダへ書かれます。ここで初めてエージェントを起動すると、このプロジェクトの .mcp.json を承認するか聞かれます。承認するまで、\`claude mcp list\` は接続ではなく承認待ちと出します。以前 ${match[3]} をユーザーアカウントへ登録していたなら、\`claude mcp remove --scope user ${match[4]}\` で外してください。同じ名前のユーザー範囲の項目は、何も言わずにこちらを隠します。`;
  }
  if (
    text ===
    'No Node runtime was found on this machine, so this command runs the server with NodeGX’s own bundled one instead. It works the same way. Install Node and use “Check again” if you would rather have the shorter `node …` command.'
  ) {
    return 'このマシンに Node が見つからないので、このコマンドは NodeGX に同梱の Node でサーバを動かします。動きは同じです。短い `node …` のコマンドがよければ、Node を入れて「もう一度確認」を使ってください。';
  }
  match = text.match(
    /^This build of NodeGX does not contain the (.+) server \((.+)\.cjs\)\. Reinstalling NodeGX should restore it\. Looked in:$/
  );
  if (match) return `この NodeGX のビルドには、${match[1]} サーバ（${match[2]}.cjs）が入っていません。NodeGX を入れ直すと戻るはずです。探した場所:`;
  match = text.match(
    /^The (.+) server has not been built\. Run `npm run build:sidecars` in the repo root, then use “Check again” below\. Looked in:$/
  );
  if (match) {
    return `${match[1]} サーバは、まだビルドされていません。リポジトリの根で \`npm run build:sidecars\` を実行し、下の「もう一度確認」を使ってください。探した場所:`;
  }

  return text;
}

function localizeCssWhere(rule: string): string {
  return rule
    .replace(/ in the CSS Definition “(.+)” \((.+)\)$/, '、CSS Definition「$1」（$2）')
    .replace(/ in the CSS Definition “(.+)”$/, '、CSS Definition「$1」')
    .replace(/ in a CSS Definition$/, '、CSS Definition')
    .replace(/ in the stylesheet (.+)$/, '、スタイルシート $1')
    .replace(/ in the project’s head code$/, '、プロジェクトの head code');
}

function localizeLibraryCount(text: string): string {
  return text.replace(/(\d+) places?/, '$1 箇所');
}

function localizeStatus(status: string): string {
  if (status === 'fixed') return '修正済み';
  if (status === 'open') return '未解決';
  if (status === 'wontfix') return '修正しない';
  if (status === 'needs-ruling') return '裁定待ち';
  if (status === 'scheduled') return '予定';
  if (status === 'duplicate') return '重複';
  return status;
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

  match = text.match(/^Author plan \((\d+)\)$/);
  if (match) return `計画を作る（${match[1]}）`;
  match = text.match(/^Show activity \((\d+)\)$/);
  if (match) return `作業を出す（${match[1]}）`;
  match = text.match(/^Write the documentation \((\d+)\)$/);
  if (match) return `文書を書く（${match[1]}）`;
  match = text.match(/^Retry "(.+)"$/);
  if (match) return `「${match[1]}」をもう一度`;
  match = text.match(/^Built-in • Port (\d+)$/);
  if (match) return `組み込み • ポート ${match[1]}`;
  match = text.match(/^(\d+) points$/);
  if (match) return `${match[1]} ポイント`;
  match = text.match(/^Backend "(.+)" created successfully$/);
  if (match) return `バックエンド「${match[1]}」を作りました`;
  match = text.match(/^Last sync: (.+)$/);
  if (match) return `最後の同期: ${match[1]}`;

  return text;
}

function localizePageList(list: string): string {
  return list.replace(/ and (\d+) more$/, '、ほか $1').replace(/ and /, ' と ').replace(/, /g, '、');
}
