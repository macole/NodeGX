/**
 * Main-process menu and native-dialog copy.
 *
 * English strings stay in main.js so source assertions can still find them.
 * This module rewrites those strings when the UI locale is Japanese.
 * The renderer has its own table (`noodl-core-ui/src/i18n`) and the same
 * default: Japanese, unless NOODL_UI_LOCALE or a saved choice says English.
 * The main process cannot read that saved choice, so the native menu follows
 * NOODL_UI_LOCALE, or Japanese when the variable is unset.
 */

const JA = {
  'About NodeGX': 'NodeGX について',
  'Privacy Policy': 'プライバシーポリシー',
  'Alpha Terms': 'アルファ版の条件',
  Quit: '終了',
  Application: 'アプリケーション',
  Edit: '編集',
  Undo: '元に戻す',
  Redo: 'やり直す',
  Cut: 'カット',
  Copy: 'コピー',
  Paste: 'ペースト',
  'Select All': 'すべてを選択',
  Dev: '開発',
  'Open Editor Devtools': 'エディタの開発者ツールを開く',
  Help: 'ヘルプ',
  'Report a problem…': '問題を報告…',
  'Open log folder': 'ログフォルダを開く',
  'Open crash report folder': 'クラッシュレポートのフォルダを開く',
  Preview: 'プレビュー',
  'Share preview on this network\u2026': 'このネットワークでプレビューを共有…',
  'Welcome to NodeGX': 'NodeGX へようこそ',
  'NodeGX is alpha software.': 'NodeGX はアルファ版のソフトウェアです。',
  'Expect bugs, and keep your work backed up — the project format will change between alpha versions.':
    '不具合は想定してください。作業はバックアップを残してください。プロジェクトの形式はアルファ版のあいだに変わります。',
  'Nothing about your projects leaves this machine unless you turn on the AI features and supply your own API key. NodeGX has no account and no analytics server.':
    'AI 機能をオンにして自分の API キーを入れない限り、プロジェクトの内容はこのマシンの外へ出ません。NodeGX にアカウントはなく、分析用のサーバもありません。',
  'Both documents are always available under the Help menu.':
    'どちらの文書も、ヘルプメニューからいつでも開けます。',
  'Get started': 'はじめる',
  'Read the privacy policy': 'プライバシーポリシーを読む',
  'Read the alpha terms': 'アルファ版の条件を読む',
  'GPL-3.0. Forked from Noodl, © Future Platforms AB.':
    'GPL-3.0。Noodl からフォーク。© Future Platforms AB。',
  Build: 'ビルド',
  'Oh No! Noodl has crashed :( Click OK to restart':
    'Noodl がクラッシュしました。OK で再起動します。',
  'Preview sharing': 'プレビューの共有',
  'The preview server has not started yet.': 'プレビューサーバはまだ起動していません。',
  'Try again in a moment.': '少し待ってからもう一度試してください。',
  'Share preview on this network': 'このネットワークでプレビューを共有',
  'Put the preview of this project on your local network?':
    'このプロジェクトのプレビューをローカルネットワークに出しますか？',
  'Right now the preview is only reachable from this computer.':
    'いまプレビューに届くのは、このコンピュータだけです。',
  'Sharing makes it reachable from other devices on the same network — a phone, a tablet, a colleague’s laptop. Anyone on this network who opens the link can see and interact with the app you are building, and can see changes as you make them.':
    '共有すると、同じネットワーク上の別の機器（電話、タブレット、同僚のノート）から届くようになります。このネットワーク上でリンクを開いた人は、作っているアプリを見て操作でき、変更もその場で見えます。',
  'The link contains a token, so the link is the credential: anyone you send it to can open it, and anyone they forward it to can too. It stops working when you stop sharing or quit NodeGX.':
    'リンクにはトークンが入っています。リンクそのものが資格情報です。送った相手も、その相手が転送した人も開けます。共有を止めるか NodeGX を終了すると、リンクは使えなくなります。',
  'The preview will reload once while it switches over.':
    '切り替えのあいだ、プレビューは一度読み込まれ直します。',
  'Share on this network': 'このネットワークで共有',
  Cancel: 'キャンセル',
  'The preview could not be shared.': 'プレビューを共有できませんでした。',
  'The preview is shared, but this computer has no network address to hand out.':
    'プレビューは共有されていますが、このコンピュータには渡せるネットワークアドレスがありません。',
  'It looks like there is no network connection. Connect to a network and open this again.':
    'ネットワークに接続されていないようです。接続してから、もう一度開いてください。',
  'Stop sharing': '共有を止める',
  Close: '閉じる',
  'The preview is shared on this network.': 'プレビューをこのネットワークで共有しています。',
  'Send the whole link — the part after `?t=` is the token, and without it the address answers nothing.':
    'リンクは全部送ってください。`?t=` より後ろがトークンで、それがないアドレスは何も開けません。',
  'Anyone on this network who has the link can open the app. Sharing stops when you choose Stop sharing below, or when you quit NodeGX.':
    'このネットワーク上でリンクを持っている人は、アプリを開けます。下の「共有を止める」を選ぶか、NodeGX を終了すると共有は終わります。',
  'Copy link': 'リンクをコピー',
  'Sharing stopped.': '共有を止めました。',
  'The preview is reachable from this computer only. The link no longer works.':
    'プレビューに届くのはこのコンピュータだけです。リンクはもう使えません。'
};

function resolveMainLocale() {
  const value = process.env.NOODL_UI_LOCALE;
  if (value === 'en' || value === 'ja') return value;
  return 'ja';
}

function t(source) {
  if (resolveMainLocale() !== 'ja') return source;
  return Object.prototype.hasOwnProperty.call(JA, source) ? JA[source] : source;
}

const englishLabels = new WeakMap();

function localizeMenu(template) {
  if (!Array.isArray(template)) return template;
  const japanese = resolveMainLocale() === 'ja';
  for (const item of template) {
    if (item && typeof item.label === 'string') {
      if (!englishLabels.has(item)) englishLabels.set(item, item.label);
      const source = englishLabels.get(item);
      item.label = japanese && Object.prototype.hasOwnProperty.call(JA, source) ? JA[source] : source;
    }
    if (item && Array.isArray(item.submenu)) localizeMenu(item.submenu);
  }
  return template;
}

module.exports = { t, localizeMenu, resolveMainLocale };
