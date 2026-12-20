/**
 * Japanese for the disagreement ledger. The JSON snapshot stays English so
 * tests and the catalog keep one source of truth; the panel translates at
 * display time.
 */
import { getUiLocale } from '@noodl-core-ui/i18n';

const TITLES: Record<string, string> = {
  "And's description promises false when nothing is connected; it publishes nothing":
    'And の説明は、何もつながっていないとき false を約束していますが、何も出しません',
  'Boolean To String\'s Selector description says "not true counts as false"; any truthy value counts as true':
    'Boolean To String の Selector の説明は「true でないものは false」と言いますが、真とみなせる値はどれも true になります',
  'A Shape set to Custom SVG counts its own drawing as a child for Drop Index — a card dropped on it from the keyboard lands at 1, where every other shape says 0':
    'Custom SVG の Shape は、自分の描画を Drop Index の子として数えます。キーボードから落としたカードは 1 に着き、ほかの形はどれも 0 です',
  'A Shape set to Polygon or Star with a huge or infinite Points builds that many vertices, and the page runs out of memory':
    'Polygon または Star の Shape で Points が巨大または無限だと、その数だけ頂点を作り、ページのメモリが尽きます',
  'Cloud File\'s Name is the original file name only on NodeGX — on PocketBase it is the random suffix, on Directus a UUID, on Supabase the bucket path':
    'Cloud File の Name が元のファイル名になるのは NodeGX だけです。PocketBase では乱数の接尾辞、Directus では UUID、Supabase ではバケットのパスです',
  'Cloud Function — a success whose body is JSON null throws, and the Call is never answered':
    'Cloud Function — 本文が JSON の null の成功は例外になり、Call に答えが返りません',
  "Cloud Function — Error carries an object when the backend's error field is one":
    'Cloud Function — バックエンドの error 欄がオブジェクトだと、Error もオブジェクトを運びます',
  'Array\'s Changed description still names the rule from before the "Array contents" checkbox':
    'Array の Changed の説明は、「Array contents」チェックボックスより前の規則のままです',
  'Create New Array, Create New Object and Set Object Properties answer once for two Do presses in a frame':
    'Create New Array、Create New Object、Set Object Properties は、同じフレームで Do を二度押しても一度しか答えません',
  'Color Blend renders "#NaNNaNNaN" for a non-numeric Blend Value':
    'Color Blend は、数値でない Blend Value に対して "#NaNNaNNaN" を描きます',
  'Date To String: a timestamp or null is "Invalid Date" without a Timezone but renders with one':
    'Date To String: タイムスタンプや null は、Timezone が無いと "Invalid Date" ですが、あると描画されます',
  'A live Query Records with a Limit drops the wrong record when a new one arrives, unless it is sorted descending':
    'Limit 付きのライブ Query Records は、降順でないと、新しい記録が来たときに違う記録を落とします',
  'A live Query Records keeps a record in its old place when another node saves it with a different sort value':
    'ライブ Query Records は、別のノードが並びの値を変えて保存しても、記録を古い位置に残します',
  'Query Records — Realtime Status reads empty while the subscription is connecting; its description (and Subscribe To Changes) say "connecting"':
    'Query Records — 購読の接続中、Realtime Status は空です。説明（と Subscribe To Changes）は "connecting" と言います',
  'The Record node\'s "<field> Changed" signals have never fired':
    'Record ノードの「<field> Changed」信号は、一度も発火していません',
  'A Record\'s Fetch with a null Id asks the backend for the record "null"':
    'Id が null の Record の Fetch は、バックエンドへ記録 "null" を求めます',
  'Delete Record reports Failure for a delete that succeeded when its Id changes while the delete is out':
    'Delete Record は、削除の最中に Id が変わると、成功した削除を Failure と報告します',
  'A Drag locked to one Axis still reports movement on the other — Drag Y moves while the element stays put, then jumps back to 0 at the next drag':
    '片方の Axis に固定した Drag でも、もう片方の動きを報告します。要素は動かないのに Drag Y が動き、次のドラッグで 0 に戻ります',
  'A Snap To Position that waited for the Drag to mount starts from 0 — the element jumps to the edge, then animates':
    'Drag のマウントを待った Snap To Position は 0 から始まります。要素は端へ飛び、それから動きます',
  'A Start Drag X or Y of NaN blanks the page — the Drag\'s update compares NaN with itself and sets state until React gives up':
    'Start Drag X または Y が NaN だとページが空白になります。Drag の更新が NaN 同士を比べ、React が諦めるまで状態を書き換えます',
  'A Drag\'s Start Drag X (or Y) that arrives over a wire as text joins with the movement as text — a 10 px drag from "50" puts the element at "5010"':
    '線で文字として届いた Drag の Start Drag X（または Y）は、動きと文字としてつながります。"50" から 10 px 動かすと、要素は "5010" に来ます',
  'Drag — Enabled disables dragging only on exactly `false`: a wired `0` or the text "false" leaves the element draggable, while the description reads as "off"':
    'Drag — Enabled がドラッグを止めるのは、ちょうど `false` のときだけです。線の `0` や文字 "false" ではドラッグでき、説明は「オフ」と読めます',
  'An Expression\'s Error keeps the last failure after the expression works again — a wire on Error still shows "The expression threw …" beside a good Result':
    'Expression の Error は、式が再び動いても最後の失敗を残します。Error の線は、正しい Result の横に "The expression threw …" を出したままです',
  'An Expression that reads a name called run, expression or evaluateAtLoad never gets an input for it and always throws "run is not defined"':
    'run、expression、evaluateAtLoad という名前を読む Expression は、その入力を持たず、いつも "run is not defined" を投げます',
  'An Expression that reads an Array (`Arrays.cart.size()`) never re-runs when the array changes — its Result stays stale; a Variable or an Object read the same way does re-run':
    'Array を読む Expression（`Arrays.cart.size()`）は、配列が変わっても再実行しません。Result は古いままです。同じ読み方の Variable や Object は再実行します',
  'An Expression with a stray input, or whose text once read more ports, reads `Variables` / `Objects` / `Arrays` as nothing — the Noodl API is handed to the wrong parameter':
    '余分な入力がある Expression、または以前もっと多くのポートを読んでいた Expression は、`Variables` / `Objects` / `Arrays` を空として読みます。Noodl API が違う引数へ渡されます',
  'The spec format cannot say "this port is wired", so five runtime branches on it are graded on the unwired arm only':
    '仕様の形式は「このポートはつながっている」と言えないので、それに依る実行時の五つの分岐は、つながっていない側だけで採点されます',
  'Array Filter and Array Map crash in the setter when Items gets a number, boolean or plain object':
    'Array Filter と Array Map は、Items に数値、真偽値、ただのオブジェクトが来ると setter で落ちます',
  'Array Filter cannot filter a plain array of plain objects (what a Function outputs) — every filtered run fails with "Cannot read properties of undefined"':
    'Array Filter は、ただのオブジェクトのただの配列（Function が出すもの）を絞れません。絞る実行はどれも "Cannot read properties of undefined" で失敗します',
  'Filter Records never re-filters when another node saves a record, unless its Backend picker was written — and that picker is hidden when the project has one backend':
    'Filter Records は、Backend の選択が書かれていないと、別のノードが記録を保存しても絞り直しません。プロジェクトのバックエンドが一つだと、その選択は隠れます',
  'Filter Records never answers a Filter press when its Sorting meets rows that are not records — no Error, no Failure':
    'Filter Records は、Sorting が記録でない行に当たると、Filter の押しに答えません。Error も Failure もありません',
  'A Filter Records holding null on Items crashes inside another node\'s save of its Class — the saving node\'s Error gets the message, and a Query Records listening after it misses the save':
    'Items が null の Filter Records は、別のノードがその Class を保存する途中で落ちます。保存したノードの Error がその文言を受け、そのあとの Query Records は保存を見逃します',
  'A Repeater that meets something it cannot build stops for good — a Template the project does not have, or Items holding a null when it rebuilds — and no later Items, Template or Refresh is ever drawn or answered':
    '作れないものに当たった Repeater は、そこで止まります。プロジェクトに無い Template、または作り直しのときの Items の null です。そのあとの Items、Template、Refresh は描かれも答えられもしません',
  'A Repeater\'s Items Rendered fires after every run of its queue, including one that built nothing — at load with no Items bound, after a Refresh that failed, after a Dynamic rebuild with no Script':
    'Repeater の Items Rendered は、何も作らなかった実行のあとでも発火します。Items が無い読み込み時、失敗した Refresh のあと、Script の無い Dynamic の作り直しのあとです',
  'Items holding a null keep a Repeater\'s old rows on screen, and a Refresh, Template or Template Type change made after it in the same frame is lost — with every later Refresh, which is never answered again':
    'Items に null があると、Repeater の古い行が画面に残ります。同じフレームでそのあとにした Refresh、Template、Template Type の変更は失われ、そのあとの Refresh も二度と答えられません',
  'A list whose items repeat an id draws that item\'s row after the row that follows it, and every later copy of the same list (a Refresh) takes that row down and builds it again':
    '項目の id が重なる一覧は、その項目の行を次の行のあとに描きます。同じ一覧のそのあとの写し（Refresh）は、その行を外して作り直します',
  'A Repeater Script that sets `component` to something that is not text (a number, an object, `true`) stops the Repeater for good — no later Items, Template or Refresh is drawn or answered':
    '`component` を文字でないもの（数値、オブジェクト、`true`）にした Repeater Script は、Repeater を止めます。そのあとの Items、Template、Refresh は描かれも答えられもしません',
  'With Template Type Explicit and no Template, a Refresh reports Done (and draws nothing) once any Script has compiled — without one it fails `repeater/no-template`':
    'Template Type が Explicit で Template が無いとき、どれかの Script が一度でもコンパイルされていれば、Refresh は Done を報告し、何も描きません。Script が無ければ `repeater/no-template` で失敗します',
  'A Repeater Refresh pulsed while a rebuild is running is never answered — no Done, no Failure — although a rebuild runs for it':
    '作り直しの最中にパルスした Repeater の Refresh は、答えられません。Done も Failure もありません。作り直し自体は走ります',
  'A Repeater input mapping (Script under Input Mapping) that throws for a record stops the Repeater for good — that row and every later one is never drawn, and no Refresh is answered':
    '記録に対して例外を投げる Repeater の入力の対応（Input Mapping の Script）は、Repeater を止めます。その行とそのあとの行は描かれず、Refresh も答えられません',
  'A Repeater input mapping that throws when a record changes throws into whatever wrote the record — another node\'s Set, a backend\'s save, a Query — which fails there, though the fault is the Repeater\'s':
    '記録が変わったときに例外を投げる Repeater の入力の対応は、その記録を書いた側へ投げます。別のノードの Set、バックエンドの保存、Query です。失敗するのはそちらですが、誤りは Repeater のものです',
  'A Repeater reports the signals of several rows that fire in the same update as ONE — the last row\'s Item Id, the first row\'s outputs, the last row\'s signal — so every row\'s Added after the first is lost, and a row\'s Leaving is reported as another row\'s Added':
    '同じ更新で発火した複数行の信号を、Repeater は一つとして報告します。最後の行の Item Id、最初の行の出力、最後の行の信号です。最初の行よりあとの Added は失われ、ある行の Leaving が別の行の Added として報告されます',
  'A row a Repeater adds while another row is on its way out (its Try Remove waiting, or its removal not yet run) lands one place early and stays there; a Refresh moves the leaving row to the end':
    '別の行が出ていく途中（Try Remove の待ち、または削除がまだ）に Repeater が足した行は、一つ手前に着いてそこに残ります。Refresh は、出ていく行を末尾へ移します',
  'After a Group\'s Tag changes, a click on it counts as a click somewhere else — it fires Focus Lost instead of Focused, until the Group leaves the page and comes back':
    'Group の Tag が変わったあと、そこへのクリックは別の場所へのクリックになります。Focused ではなく Focus Lost が発火し、Group がページを出て戻るまで続きます',
  'A Group whose Tag arrives empty (or null, 0, false) throws while React draws it, and the page stops drawing':
    'Tag が空（または null、0、false）で届いた Group は、React が描く途中で例外を投げ、ページの描画が止まります',
  'A Group with Enable Scroll on and Native platform scroll off reports Drop Index as if it had one child — a card dropped from the keyboard lands at 0 or 1, whatever the Group holds':
    'Enable Scroll がオンで Native platform scroll がオフの Group は、子が一つしかないように Drop Index を報告します。キーボードから落としたカードは、中身に関係なく 0 か 1 に着きます',
  'Native platform scroll wired a truthy value that is not true (1, "false") starts the JavaScript scroller on children it never wrapped — Scroll To Index fails for every child, and clicks can be lost':
    'Native platform scroll に、true ではない真とみなせる値（1、"false"）が線で来ると、包んでいない子の上で JavaScript のスクロールが始まります。どの子でも Scroll To Index は失敗し、クリックが失われることがあります',
  'A Group with the JavaScript scroller (Enable Scroll on, Native platform scroll off) and Block Pointer Events on never fires Click — on itself or from a child':
    'JavaScript のスクロール（Enable Scroll オン、Native platform scroll オフ）で Block Pointer Events がオンの Group は、自分でも子からでも Click を発火しません',
  'A Focus on a Group that is not on the page reports Done and fires Focused — a field reports Unchanged there, and R16 rules the Group should too':
    'ページに無い Group への Focus は Done を報告し、Focused を発火します。同じ場所の欄は Unchanged を報告し、R16 は Group もそうすべきだと裁定しています',
  'Group\'s conformance is red at seed 20736 — a click beside it has a twin branch that no scenario tells apart (a swap-branch mutant survives)':
    'Group の適合は seed 20736 で赤です。隣へのクリックに、どのシナリオも見分けられない双子の分岐があります（分岐を入れ替えた変異が生き残ります）',
  'An Image placed with Source Set true fetches a picture called "true" — React 19 writes srcset="true" on the element it creates, and none when Source Set changes to true later':
    'Source Set を true にして置いた Image は、"true" という絵を取りに行きます。React 19 は作った要素に srcset="true" を書き、あとから Source Set を true にしたときは書きません',
  'A Function\'s Error keeps the last failure after a run that works — and a new Script empties it without sending it, so a wire on Error still shows the old message':
    'Function の Error は、うまくいった実行のあとも最後の失敗を残します。新しい Script は送らずに空にするので、Error の線は古い文言を出したままです',
  'A Function whose code throws null or undefined reports nothing — no Error, no Failure, and a Run is never answered':
    'コードが null や undefined を投げる Function は、何も報告しません。Error も Failure もなく、Run に答えが返りません',
  'A Script whose code throws null or undefined never runs that code again — a run, or that signal\'s function, is dead for the session':
    'コードが null や undefined を投げる Script は、そのコードを二度と実行しません。実行、またはその信号の関数は、そのセッションのあいだ死んだままです',
  'A Visual Function whose blocks send a signal named like one of its own (done, failure…) pulses Failure, then Success and Done, for the same Run — and Error is emptied in the same instant':
    '自分の信号と同じ名前（done、failure…）をブロックが送る Visual Function は、同じ Run に対して Failure のあと Success と Done をパルスします。Error も同じ瞬間に空になります',
  'Array Map cannot map a plain array of plain objects (what a Function outputs) — a property mapping fails with "model.get is not a function"':
    'Array Map は、ただのオブジェクトのただの配列（Function が出すもの）を写せません。プロパティの対応は "model.get is not a function" で失敗します',
  'The Object node\'s "<property> Changed" signals have never fired':
    'Object ノードの「<property> Changed」信号は、一度も発火していません',
  'A popup that failed to open keeps its place on the popup stack — the next popup reports Dismissed for it, and Escape stops working':
    '開けなかったポップアップは、ポップアップの積みに残ります。次のポップアップがその Dismissed を報告し、Escape が効かなくなります',
  'Boolean, Number, String and Color variables ignore a first Value of 0':
    'Boolean、Number、String、Color の変数は、最初の Value が 0 だと無視します',
  'Open File Picker — clearing Capture after an Open that used it still opens the camera':
    'Open File Picker — Capture を使った Open のあとで Capture を消しても、カメラが開きます',
  'Open File Picker — with Accepted file types never set, the dialog\'s accept attribute is the string "undefined"':
    'Open File Picker — Accepted file types を一度も設定しないと、ダイアログの accept 属性は文字 "undefined" です',
  'A push, replace or Reset to a page whose component the project does not have is never answered — the caller\'s Navigate hangs with no Done and no Failure':
    'プロジェクトに無いコンポーネントのページへの push、replace、Reset は答えられません。呼び出し側の Navigate は Done も Failure もなく止まります',
  'A push with a transition the stack does not know (a wired Transition such as "Fade") is never answered, and the page it built is dropped':
    '積み木が知らない transition の push（線の Transition、たとえば "Fade"）は答えられず、作ったページは捨てられます',
  'A Components value that is not a list blanks the stack and its Reset is never answered; a page looked up by its label whose component was never set throws the same way':
    '一覧でない Components の値は積み木を空白にし、Reset は答えられません。ラベルで探したページのコンポーネントが未設定でも、同じように例外になります',
  'A Reset during a back\'s animation empties the stack: the animation\'s end takes the new start page off it, and every push after is never answered':
    '戻るアニメーションの最中の Reset は積み木を空にします。アニメーションの終わりが新しい開始ページを外し、そのあとの push はどれも答えられません',
  'A Pop whose page below is no longer in the Components list throws: the pusher hears the results and the page below comes back, but the stack never pops':
    '下のページが Components の一覧に無い Pop は例外になります。押した側は結果を聞き、下のページは戻りますが、積み木はポップしません',
  'A reset that finds no components (or no start page) deletes every page but leaves Top Component Name and Stack Depth naming what was there':
    'コンポーネント（または開始ページ）が無い reset は、すべてのページを消しますが、Top Component Name と Stack Depth は以前の名前のままです',
  'Writing a Component Stack\'s Name — even the name it already has — rebuilds it at its start page, losing every page pushed':
    'Component Stack の Name を書くと、すでに持っている名前でも、開始ページから作り直し、積んだページはすべて失われます',
  'A Component Stack mounted again at a frame sends no Children Count in that frame — the page it builds is counted a frame late':
    'あるフレームで再びマウントした Component Stack は、そのフレームでは Children Count を送りません。作ったページは一フレーム遅れて数えられます',
  'The browser\'s Back or Forward sends every Component Stack on the page back to its start page, Use Routes or not':
    'ブラウザの戻る／進むは、Use Routes の有無にかかわらず、ページ上のすべての Component Stack を開始ページへ戻します',
  'With Use Routes, a Pop pushes the page below as a new history entry, so the browser\'s Back then shows the page just popped, as the only page, with a Pop that does nothing':
    'Use Routes では、Pop が下のページを新しい履歴として積みます。そのあとブラウザの戻るは、いまポップしたページだけを出し、Pop は何もしません',
  'With Use Routes in hash mode, pushing a page with no parameters keeps the previous page\'s query in the address, and a reload or Back hands it those parameters':
    'ハッシュ方式の Use Routes では、パラメータ無しのページを積むと、前のページのクエリが住所に残ります。再読み込みや戻るは、そのパラメータを渡します',
  'With Use Routes, a page\'s parameters go into the URL\'s query unencoded: a value with &, #, + or a space comes back different, and one with % empties the stack at the next reset':
    'Use Routes では、ページのパラメータが符号化されずに URL のクエリへ入ります。&、#、+、空白を含む値は違って戻り、% を含む値は次の reset で積み木を空にします',
  'With Use Routes, a page pushed (or started) by its label rather than its id gets no URL: the address becomes #, and a reload or Back shows the start page':
    'Use Routes では、id ではなくラベルで積んだ（または始めた）ページに URL が付きません。住所は # になり、再読み込みや戻るは開始ページを出します',
  'With Use Routes, a URL whose query or path parameter has a malformed escape (%zz) empties the Component Stack, and its Reset is never answered':
    'Use Routes では、クエリやパスのパラメータに壊れたエスケープ（%zz）がある URL が Component Stack を空にし、Reset は答えられません',
  'A Component Stack page whose Path is wired null empties the stack at every reset that reaches it':
    'Path に null が線で来た Component Stack のページは、そこへ届く reset のたびに積み木を空にします',
  'With Use Routes, a Component Stack\'s Reset (and a Components edit) rebuilds the page in the URL, not the start page its Reset port promises':
    'Use Routes では、Component Stack の Reset（と Components の編集）は、Reset ポートが約束する開始ページではなく、URL にあるページを作り直します',
  'A Component Stack turned off with Mounted and back on comes back at its start page — the pages pushed, and anything typed on them, are gone; ruled: keep them when an option is ticked':
    'Mounted でオフにして戻した Component Stack は、開始ページから戻ります。積んだページと、そこに入力した内容は消えます。裁定: 選択肢に印があるときは残す',
  'Push Component To Stack never answers a press when Mode is neither push nor replace':
    'Mode が push でも replace でもないとき、Push Component To Stack は押しに答えません',
  'Navigate To Path never answers a press when Path is not text (null, a number) — the frame-end callback throws':
    'Path が文字でない（null、数値）とき、Navigate To Path は押しに答えません。フレーム終わりの処理が例外を投げます',
  'Navigate To Path never answers a press when the browser refuses the push (a Path on another origin with the Path URL type)':
    'ブラウザが push を拒むとき（Path URL 型で別オリジンの Path）、Navigate To Path は押しに答えません',
  'Navigate To Path expands $&, $$ and friends inside a parameter value':
    'Navigate To Path は、パラメータの値の中の $&、$$ などを展開します',
  'Navigate To Path does not encode Query values — a value with & or # breaks the URL':
    'Navigate To Path は Query の値を符号化しません。& や # を含む値は URL を壊します',
  'A Radio Button Group\'s Value written back in the same frame as a person\'s pick leaves the picked button selected under a Value that names another — picking it again raises nothing, and picking the named one raises no Changed':
    '人が選んだのと同じフレームで Radio Button Group の Value を書き戻すと、選んだボタンは選ばれたまま、Value は別のものを指します。もう一度選んでも何も起きず、Value が指すものを選んでも Changed は起きません',
  'A link whose query has a malformed escape (`?q=%zz`, `?off=50%`) blanks every Page Router — nothing is shown, and its Reset is never answered':
    'クエリに壊れたエスケープ（`?q=%zz`、`?off=50%`）があるリンクは、すべての Page Router を空白にします。何も出ず、Reset も答えられません',
  'A Page Router whose Url path is null shows nothing and never answers a Reset; a Navigate to it shows the page but never pushes its URL or answers':
    'Url path が null の Page Router は何も出さず、Reset に答えません。そこへの Navigate はページを出しますが、URL を積まず、答えもしません',
  'After a Navigate, Back or Forward to the same page with other parameters keeps showing the old ones — the Page Router hands the new parameters to a page it already deleted':
    '同じページへ別のパラメータで Navigate、戻る、進むをしたあと、古いパラメータのままです。Page Router は、すでに消したページへ新しいパラメータを渡します',
  'A Navigate with no Router name, pressed while no Page Router is on the page, waits for good — a router registering as Main never takes it':
    'ページに Page Router が無いときに、Router 名なしの Navigate を押すと、ずっと待ちます。Main として登録したルータも受け取りません',
  'Update Record keeps its write on the record when the save fails — including when nothing was ever sent':
    'Update Record は、保存が失敗しても記録への書き込みを残します。何も送らなかったときも含みます',
  'An access rule set to Role with no Role named writes the ACL key `role:undefined`':
    'Role を指定せず Role にしたアクセス規則は、ACL のキー `role:undefined` を書きます',
  'After Sign File URL mints a link with no expiry (a public link), Expires At and TTL keep the PREVIOUS link\'s values downstream':
    'Sign File URL が期限なしのリンク（公開リンク）を作ったあと、Expires At と TTL は下流で前のリンクの値のままです',
  'States — a move that animates nothing, made while a move is still running, is overwritten by the old move':
    'States — 動きがまだ走っているあいだにした、何も動かさない移動は、古い動きに上書きされます',
  'States — a text or true/false value reads 0 in the starting state; a text a state leaves empty keeps the previous state\'s':
    'States — 文字や真偽の値は、開始状態で 0 と読まれます。ある状態が空にした文字は、前の状態の値を残します',
  'String Format dies for good when Format is not text (a wired number, null, an object)':
    'Format が文字でない（線の数値、null、オブジェクト）と、String Format はそこで止まります',
  'String Format: a placeholder used twice fills every time, though the description says only the first':
    'String Format: 同じ差し込みを二度使っても毎回埋まります。説明は最初だけと言っています',
  'String Format expands $&, $$ and friends inside a value':
    'String Format は、値の中の $&、$$ などを展開します',
  'Subscribe To Changes — writing a value an input already holds tears the subscription down and opens a new one':
    'Subscribe To Changes — 入力がすでに持っている値を書くと、購読を切って新しく開きます',
  'Substring and String Mapper crash in the setter when a wire sends null':
    'Substring と String Mapper は、線が null を送ると setter で落ちます',
  'Substring\'s End of -1 runs to the end only as a number, not the text "-1"':
    'Substring の End の -1 が末尾まで行くのは数値のときだけで、文字 "-1" では行きません',
  'Font Family wired a truthy value that is not text throws in its setter — the node\'s update dies there':
    'Font Family に、文字ではない真とみなせる値が線で来ると、setter で例外になり、ノードの更新がそこで止まります',
  'A units-typed style input wired null throws in the generated setter — margins, paddings, font size, min / max size, border widths and radii':
    '単位付きのスタイル入力に null が線で来ると、生成された setter で例外になります。余白、内側の余白、文字サイズ、最小／最大サイズ、枠の幅と角です',
  'A Placement input (Pos X / Pos Y / Rotation / Transform Origin X / Y) wired undefined throws in its setter':
    '配置の入力（Pos X / Pos Y / Rotation / Transform Origin X / Y）に undefined が線で来ると、setter で例外になります',
  'A Draggable element can no longer be picked up from the keyboard once its element is replaced — after Mounted goes off and on, after its Tag changes, or when it mounts more than about a second after Draggable was set':
    '要素が差し替わると、Draggable の要素はキーボードから持ち上げられなくなります。Mounted のオフとオンのあと、Tag が変わったあと、または Draggable を設定してから約一秒以上たってマウントしたときです',
  'An element that is both Draggable and a drop zone, picked up with the keyboard, starts inside itself — Enter drops it on itself (Dropped and Landed on the same node, its own Drag Value), which the pointer can never do':
    'Draggable でありドロップ先でもある要素をキーボードで持ち上げると、自分の中から始まります。Enter は自分の上へ落とします（同じノードで Dropped と Landed、自分の Drag Value）。ポインタではできません',
  'A Text at Opacity 0 catches clicks once Pointer Events Enabled or Pointer Events Mode is written after it was drawn — the style write goes straight to the DOM and the component\'s "opacity 0 takes no pointer" rule is never re-applied':
    '描いたあとに Pointer Events Enabled または Pointer Events Mode を書くと、Opacity 0 の Text がクリックを受けます。スタイルの書き込みは DOM へ直接行き、コンポーネントの「opacity 0 はポインタを受けない」規則は再び当たりません',
  'A file drop zone stays lit (Is Dragging Over true) after the drag has left, when its element was replaced under the drag or Accept File Drops was switched off during it':
    'ドラッグ中に要素が差し替わったとき、または途中で Accept File Drops をオフにしたとき、ファイルのドロップ先はドラッグが去ったあとも点いたまま（Is Dragging Over が true）です',
  'A file drop is lost with nothing said when Accepted file types holds a value that is not text (a wired number, an object) — the drop handler throws before File, Files Dropped or Files Rejected':
    'Accepted file types が文字でない値（線の数値、オブジェクト）を持つと、ファイルのドロップは何も言わずに失われます。ドロップの処理は File、Files Dropped、Files Rejected の前に例外を投げます',
  'A card carried from the keyboard is dropped into a drop zone that has left the page (Mounted off), and the zone stays lit while it is gone':
    'キーボードで運んだカードは、ページを出たドロップ先（Mounted オフ）へ落ち、その先が居ないあいだも点いたままです',
  'A drag dies at a drop zone whose Accept Kind holds a value that is not text (a wired number, a list) — a pointer drag never ends and blocks every later drag; a keyboard pick-up starts in no zone':
    'Accept Kind が文字でない値（線の数値、一覧）を持つドロップ先で、ドラッグが死にます。ポインタのドラッグは終わらず、そのあとのドラッグをすべて止めます。キーボードの持ち上げは、どの先でも始まりません',
  'A drop on a zone whose Zone Name holds a value that is not text fires Dropped and then never ends — the zone stays lit, the card stays lifted, and no other drag can start':
    'Zone Name が文字でない値を持つ先へのドロップは Dropped を発火し、終わりません。先は点いたまま、カードは持ち上がったまま、ほかのドラッグは始まりません',
  'Delay reports Unchanged for Stop on a countdown started in the same frame, yet stops it':
    '同じフレームで始めたカウントダウンへの Stop に、Delay は Unchanged を報告しますが、止めます',
  'Upload File and Sign File URL\'s Error Status Code is never the HTTP status — always 0 on Directus, Supabase and PocketBase, and the Parse error code (e.g. 119) on the NodeGX / Parse wire':
    'Upload File と Sign File URL の Error Status Code は、HTTP の状態ではありません。Directus、Supabase、PocketBase ではいつも 0、NodeGX / Parse の線では Parse のエラーコード（例: 119）です',
  'A number arriving on a port that once held a unit value ({ value, unit }) is merged into it':
    'かつて単位付きの値（{ value, unit }）を持っていたポートへ数値が来ると、その値へ混ぜられます',
  'Value Changed\'s "including the first time it arrives" is false for undefined':
    'Value Changed の「初めて届いたときも含む」は、undefined では成り立ちません',
  'A Video playing a file fires no Click, Hover, Pointer Down, Pointer Up or Pointer Enter, and takes no file dropped from the desktop':
    'ファイルを再生している Video は、Click、Hover、Pointer Down、Pointer Up、Pointer Enter を発火せず、デスクトップから落としたファイルも受けません',
  'Video — Restart and Reset seek to second 0, not Start Time: with a Start Time set, a Restart plays from before it, and the seek takes the End Time bound with it':
    'Video — Restart と Reset は Start Time ではなく 0 秒へ飛びます。Start Time があると、Restart はその手前から再生し、飛び先は End Time の制限も連れて行きます',
  'Play or Restart on a Video whose Source changed from a video file to a YouTube or Vimeo link throws, and the action reports neither Done nor Failure':
    'Source が動画ファイルから YouTube や Vimeo のリンクへ変わった Video で Play や Restart をすると例外になり、その操作は Done も Failure も報告しません',
  'A Video\'s Source Object wired anything that is not a stream (text, a number, an object) throws — before the first draw, inside React\'s commit':
    'Video の Source Object に、ストリームでないもの（文字、数値、オブジェクト）が線で来ると例外になります。最初の描画の前、React の確定の中です',
  'Date Add crashes and stays dead when Unit is a value it does not know':
    'Unit が知らない値だと、Date Add は落ちて死んだままです',
  'Date Difference counts an unknown Unit as years (Date Add crashes on the same value)':
    'Date Difference は、知らない Unit を年として数えます（同じ値で Date Add は落ちます）',
  'HTTP Request\'s authentication presets never send a credential':
    'HTTP Request の認証のひな形は、資格情報を送りません',
  'HTTP Request crashes inside the fetch on a non-text URL, Headers, Query or Body Fields, and loses the outcome':
    'HTTP Request は、文字でない URL、Headers、Query、Body Fields で fetch の中で落ち、結果を失います',
  'HTTP Request reports a JSON body that fails to parse as a network error':
    'HTTP Request は、解析に失敗した JSON の本文を、通信の誤りとして報告します',
  'HTTP Request: two overlapping requests share one abort controller, so Cancel can miss the live one':
    'HTTP Request: 重なった二つの要求が一つの中断を共有するので、Cancel がいまの要求を外すことがあります',
  'Parse Feed\'s dates depend on where it runs, and a CEST or BST date is published hours wrong':
    'Parse Feed の日付は、動く場所に依ります。CEST や BST の日付は、何時間もずれて出ます',
  'Parse Feed\'s Feed Updated keeps the previous feed\'s date when the next feed has none':
    '次のフィードに日付が無いと、Parse Feed の Feed Updated は前のフィードの日付を残します',
  'Parse Feed shows Count 2 and one item when a feed repeats a guid — and the item is the second one':
    'フィードが guid を繰り返すと、Parse Feed は Count 2 と項目一つを出します。その項目は二つ目です',
  'Parse XML and Parse Feed — "Max Bytes" counts characters, not bytes, and its description says "larger than this"':
    'Parse XML と Parse Feed — "Max Bytes" はバイトではなく文字を数え、説明は "larger than this" と言います',
  'Parse XML goes silent — no Result, no Failure — while Always Array holds anything but text':
    'Always Array が文字以外を持つあいだ、Parse XML は黙ります。Result も Failure もありません',
  'Server-Sent Events — Last Error, Retry Count and Duplicates Suppressed change without being sent, so the wire shows stale values':
    'Server-Sent Events — Last Error、Retry Count、Duplicates Suppressed は送られずに変わるので、線は古い値を出します',
  'Server-Sent Events — Event Types or Method wired a value that is not text throws when the stream connects':
    'Server-Sent Events — Event Types や Method に文字でない値が線で来ると、ストリームの接続時に例外になります',
  'Server-Sent Events — after a URL change with Auto Connect off, Connected stays true and Connection State "open" though the stream is gone':
    'Server-Sent Events — Auto Connect がオフのまま URL を変えたあと、ストリームは無いのに Connected は true、Connection State は "open" のままです',
  'WebSocket — Auto Connect does nothing once a connection object exists: a Send that lands before the first rebuild leaves its message queued forever, and turning Auto Connect on after a Disconnect or a failure never connects':
    'WebSocket — 接続のオブジェクトが一度できると、Auto Connect は何もしません。最初の作り直しより前の Send は、文言をずっと待ち行列に残します。Disconnect や失敗のあとで Auto Connect をオンにしても、接続しません',
  'Animate To Value waits forever when Delay arrives as text or is disconnected':
    'Delay が文字で届くか、つながっていないと、Animate To Value はずっと待ちます',
  'A disabled control still reports Pressed, Pointer Down and Pointer Up for a finger, and Hover for the pointer — Enabled promises it "ignores clicks, touches and typing"':
    '無効な操作部品でも、指には Pressed、Pointer Down、Pointer Up を、ポインタには Hover を報告します。Enabled は「クリック、タッチ、入力を無視する」と約束しています',
  'Focused (and Hover, Pressed) stay as they were after a control leaves the page with Mounted off — the element that comes back holds no keyboard while Focused still reads true':
    'Mounted オフで操作部品がページを出たあと、Focused（と Hover、Pressed）はそのままです。戻った要素はキーボードを持たないのに、Focused は true のままです',
  'A Checkbox whose Label is wired an object or an array crashes the page\'s render — "Objects are not valid as a React child"':
    'Label にオブジェクトや配列が線で来た Checkbox は、ページの描画を落とします。"Objects are not valid as a React child"',
  'A Checkbox loses its root element when Enable Label is turned off — Focus then reports Unchanged, Scroll Into View says it is not mounted, while the box is on the page':
    'Enable Label をオフにすると、Checkbox は根の要素を失います。箱はページにあるのに、Focus は Unchanged を報告し、Scroll Into View はマウントされていないと言います',
  'A Check or Uncheck that reverts a person\'s click in the same frame does not redraw the Checkbox — the box stays as the click left it and the next click reports the opposite of what the node holds':
    '人のクリックを同じフレームで戻す Check や Uncheck は、Checkbox を描き直しません。箱はクリックのまま残り、次のクリックはノードが持つ値の逆を報告します',
  'A Dropdown whose Items is wired a value that is not a list — the legacy string form included — or a list holding null crashes the page\'s render':
    'Items に一覧でない値（古い文字の形も含む）、または null を含む一覧が線で来た Dropdown は、ページの描画を落とします',
  'A Dropdown\'s Value written back to the value React last rendered, after a person\'s pick, changes the output but not the selection shown — picking the shown option again then raises nothing':
    '人が選んだあと、React が最後に描いた値へ Dropdown の Value を書き戻すと、出力は変わりますが、見えている選択は変わりません。見えている選択肢をもう一度選んでも、何も起きません',
  'A Dropdown fires Changed with nobody picking — a remount, or Items written again after a person\'s pick, takes the author\'s Value back and announces it as a change':
    '誰も選んでいないのに Dropdown が Changed を発火します。再マウント、または人が選んだあとに Items を書き直すと、作者の Value を戻し、それを変化として知らせます',
  'A list cannot be wired into a Dropdown\'s Items since Items became an `optionslist` — the canvas refuses the wire and the Problems panel and the agent server warn "Type mismatch" on the 30 that exist':
    'Items が `optionslist` になってから、一覧を Dropdown の Items へつなげません。キャンバスは線を拒み、Problems パネルとエージェントのサーバは、すでにある 30 本に "Type mismatch" と警告します',
  'A Radio Button fires Changed when its Checked moves for any reason while its group\'s last selection was a person\'s — a sibling carrying the same Value picked, its own Value written in the frame of a pick, a remount after a pick':
    'グループの最後の選択が人のものだったあいだ、理由を問わず Checked が動くと、Radio Button は Changed を発火します。同じ Value の兄弟が選ばれたとき、選んだフレームで自分の Value が書かれたとき、選んだあとの再マウントです',
  'A Slider\'s Value written from the graph after a person\'s slide does nothing when it equals the last Value the author wrote — the handle stays where the person put it':
    '人がスライドしたあと、グラフから書いた Slider の Value は、作者が最後に書いた Value と同じだと何もしません。つまみは、人が置いた場所に残ります',
  'A Slider\'s Value output disagrees with the handle — it keeps a slid value past a lowered Max, holds a graph value the browser rounds to the step, and Value Percent keeps its old figure when Min or Max moves':
    'Slider の Value 出力は、つまみと食い違います。下げた Max を越えたスライド値を残し、ブラウザが刻みへ丸めたグラフの値を持ち、Min や Max が動いても Value Percent は古い数字のままです',
  'A Slider with Min equal to Max reports Value Percent NaN, and every report fires Changed':
    'Min と Max が同じ Slider は Value Percent に NaN を報告し、報告のたびに Changed を発火します',
  'A Slider fires Changed with nobody sliding — a Value written from the graph, a Min or Max that clamps the value, a remount after a slide, and a slider placed with Min equal to Max':
    '誰もスライドしていないのに Slider が Changed を発火します。グラフから書いた Value、値を抑える Min や Max、スライド後の再マウント、Min と Max が同じで置いたスライダーです',
  'A mouse press on a Text Input fires no Pointer Down and never sets Pressed — the component\'s own onMouseDown replaces the control\'s; a Text Area, a finger and the release still report':
    'Text Input へのマウスの押しは Pointer Down を発火せず、Pressed も立てません。コンポーネント自身の onMouseDown が、操作部品のものを置き換えます。Text Area、指、離す操作は、いまも報告します',
  'Insert Text and Backspace read the field as React last drew it — one arriving in the same frame as a Value, Set, Clear or another edit works on stale text, and a Clear then a Backspace in one frame puts text back':
    'Insert Text と Backspace は、React が最後に描いた欄を読みます。Value、Set、Clear、ほかの編集と同じフレームで届くと、古い文字の上で動き、同じフレームの Clear のあとの Backspace は文字を戻します',
  'A Text Input\'s Clear, Backspace and frame-end writes convert with the Type, and measure room with the Max length, the component LAST RENDERED — a Type turned Number with a Clear in the same frame publishes \'\' where the next frame says null':
    'Text Input の Clear、Backspace、フレーム終わりの書き込みは、最後に描いたコンポーネントの Type で変換し、Max length で空きを測ります。同じフレームで Type を Number にして Clear すると、次のフレームが null と言う場所で \'\' を出します',
  'Turning Enable Label on or off while someone is typing in a Text Input takes the keyboard away from them, silently — React builds a new field under the label, and Focused still says true':
    'Text Input に入力しているあいだに Enable Label をオン／オフすると、黙ってキーボードを奪います。React はラベルの下に新しい欄を作り、Focused は true のままです',
  'Text Input\'s Set fires Value Changed and reports Done when the field already holds the Value — "Fires whenever the Value output changes" is not what it does':
    '欄がすでにその Value を持っているとき、Text Input の Set は Value Changed を発火し、Done を報告します。「Value 出力が変わるたびに発火する」は、実際の動きではありません',
  'A text-type Text Input given a number publishes \'5\' (text) while on the page and 5 (a number) while off it — the Value output\'s type depends on whether the field is mounted':
    '数値を渡した文字型の Text Input は、ページにあるあいだは \'5\'（文字）、無いあいだは 5（数値）を出します。Value 出力の型は、欄がマウントされているかに依ります',
  'Clear on a Number field reports Unchanged while it empties text the field was holding — it reads the author\'s Value and the output, not the field':
    'Number の欄の Clear は、欄が持っていた文字を空にしながら Unchanged を報告します。読むのは作者の Value と出力で、欄ではありません',
  'A Focus action counts as "a caret someone placed" — on a Text Area an Insert Text then writes at the START of the text, where the browser\'s resting cursor is, and a field whose Type moved from Email or Number to Text inserts at the start too':
    'Focus の操作は「人が置いたキャレット」として扱われます。Text Area では、そのあと Insert Text が文字の先頭へ書きます。ブラウザの止まっているカーソルの位置です。Type が Email や Number から Text へ移った欄も、先頭へ入れます',
  'Request Magic Link\'s Error says "empty until one does" fail and is cleared on a Done — but the clear never reaches a wire, so a label keeps the last failure after a success':
    'Request Magic Link の Error は「失敗するまで空」と言い、Done で消えます。しかしその消去は線へ届かないので、成功のあともラベルは最後の失敗を残します',
  'A sign-in cancelled (or refused) at the provider fires Sign In With\'s Failure twice on the page it returns to — and raises the error twice':
    '提供元で取り消した（または拒まれた）サインインは、戻ったページで Sign In With の Failure を二度発火し、誤りも二度上げます',
  'On a Directus / PocketBase project, a backend that fails the page-load session check (503, network down) fires Session Lost while the user stays signed in':
    'Directus / PocketBase のプロジェクトで、ページ読み込み時のセッション確認に失敗したバックエンド（503、通信断）は、利用者がサインインしたまま Session Lost を発火します',
  'A session the backend rejects at page load fires Session Lost twice on every User node':
    'ページ読み込み時にバックエンドが拒んだセッションは、すべての User ノードで Session Lost を二度発火します',
  'A User node\'s `<field> Changed` signals never fire — the editor offers them, nothing registers them (C11 / C37\'s twin)':
    'User ノードの `<field> Changed` 信号は発火しません。エディタは出しますが、登録するものがありません（C11 / C37 の双子）',
  'A signed-in user with Roles makes every User node pulse Changed on every session read — three times per Fetch — when nothing changed':
    'Roles を持つサインイン済みの利用者は、何も変わっていなくても、セッションを読むたびにすべての User ノードで Changed をパルスします。Fetch 一回につき三度です',
  'A number wired into a Columns\' Medium Below or Small Below is refused unless a size was typed into that port first, and a number after a var(--token) is refused on any size port':
    'Columns の Medium Below や Small Below へ線で来た数値は、そのポートへ先にサイズを打っていないと拒まれます。var(--token) のあとの数値は、どのサイズのポートでも拒まれます',
  'A Columns whose Medium Layout or Small Layout holds a number (or any value that is not a string) blanks the page when the container narrows into that band':
    'Medium Layout や Small Layout が数値（または文字でない値）を持つ Columns は、入れ物がその帯まで狭まるとページを空白にします',
  'A Columns on Auto Fit whose Min Column Width plus Horizontal Gap is 0 (Min 16, Gap −16) blanks the page — the column count divides by zero':
    'Auto Fit の Columns で、Min Column Width と Horizontal Gap の和が 0（Min 16、Gap −16）だと、ページが空白になります。列の数がゼロで割られます',
  'Aggregate Records asks for no aggregate on a project bound to the built-in backend: its class schema is cached as `columns`, which the node does not read':
    '組み込みバックエンドに結んだプロジェクトでは、Aggregate Records は集計を求めません。クラスのスキーマは `columns` として覚えられ、ノードはそれを読みません',
  'Aggregate Records drops a filter condition whose value is wired, and aggregates the whole class, saying Success':
    'Aggregate Records は、値が線で来た絞り込みの条件を落とし、クラス全体を集計して Success と言います',
  'An aggregate named in Aggregate Records\' list whose Property was never chosen makes the node do nothing at all — no request, no Success, no Failure':
    'Aggregate Records の一覧にある集計で Property が一度も選ばれていないと、ノードは何もしません。要求も Success も Failure もありません',
  'An aggregation that matches no record says Success and leaves the previous aggregation\'s totals on every output':
    'どの記録にも当たらない集計は Success と言い、前の集計の合計をすべての出力に残します',
  'Aggregate Records reports every backend failure as "Failed to aggregate." — the server\'s own words (a 400 naming its cause, a refusal) never reach Error':
    'Aggregate Records は、バックエンドの失敗をどれも "Failed to aggregate." と報告します。サーバ自身の言葉（原因を名指す 400、拒否）は Error へ届きません',
  'A cloud function whose caller lookup (/users/me) answers something that is not JSON, or JSON null, never answers — it waits for its timeout (a 504) and leaves an unhandled rejection in the backend process':
    '呼び出し元の照会（/users/me）が JSON でないもの、または JSON の null を返すクラウド関数は、答えません。タイムアウト（504）まで待ち、バックエンドのプロセスに未処理の拒否を残します'
};

const RULINGS: Record<string, string> = {
  "P107's rule R3 (a) — the runtime wins until Richard rules; each fix then ships alone, with the scenario's row mark and the known-row predicate (packages/noodl-runtime/test/node-spec/conformance.test.ts) dropped in the…":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。そのあと修正は一つずつ出し、シナリオの行の印と、既知の行の判定（packages/noodl-runtime/test/node-spec/conformance.test.ts）は…',
  'Ruled 2026-10-07 (P109 s28, asked in one batch of four), as recommended: "Don\'t count the drawing". The Shape marks its drawing box so the drag code skips it; Drop Index is 0 on every shape.':
    '2026-10-07 に裁定（P109 s28、四つまとめて尋ねた）、勧めどおり: 「描画は数えない」。Shape は描画の箱に印を付け、ドラッグのコードはそれを飛ばします。どの形でも Drop Index は 0 です。',
  'Ruled 2026-10-07 (P109 s28, asked in one batch of four), as recommended: "Cap at 500".':
    '2026-10-07 に裁定（P109 s28、四つまとめて尋ねた）、勧めどおり: 「500 で止める」。',
  'R3 (a) — the runtime wins until Richard rules.':
    'R3 (a) — Richard が裁定するまで、実行時が勝ちます。',
  "P107's rule R3 (a) — the runtime wins until Richard rules; the spec states it as it is.":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様は、いまのまま書いています。',
  'Richard, 2026-10-03: "Yes, say connecting". Fixed in s36: the proposed line at dbcollectionnode2.ts :714. Query Records spec v2; control red → treatment green on three seeds and at 10,000 (NSP-014 §6.46).':
    'Richard、2026-10-03: 「はい、connecting と言う」。s36 で修正: dbcollectionnode2.ts :714 の提案した行。Query Records の仕様 v2。対照は赤、処置は三つの seed と 10,000 で緑（NSP-014 §6.46）。',
  "P107's rule R3 (a) — the runtime wins until Richard rules.":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Read it as a number". The same as Animate To Value\'s Delay (P107-C20). When fixed, the scenario\'s behaviour moves with it (a Drag spec version).':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「数値として読む」。Animate To Value の Delay（P107-C20）と同じです。直すと、シナリオの動きもそれに合わせます（Drag の仕様の版）。',
  'Ruling needed (R1): (a) coerce — Drag.tsx reads disabled={!props.enabled} (or the port gains a set that writes !!value), the spec\'s :506 becomes !s.shown.enabled, version up with a changes entry naming this row, and the…':
    '裁定が必要（R1）: (a) 強制する — Drag.tsx は disabled={!props.enabled} を読む（またはポートに !!value を書く set を足す）。仕様の :506 は !s.shown.enabled になり、この行を名指す changes の項とともに版を上げ、…',
  'Ruled 2026-10-09 (P107 s65), as recommended: "Block the three names".':
    '2026-10-09 に裁定（P107 s65）、勧めどおり: 「三つの名前を止める」。',
  'Richard, 2026-10-03: "Yes, fix both" (C59 and C60 asked as one). Fixed in s36: a record is read as before, any other row as it is (the sorter\'s rule).':
    'Richard、2026-10-03: 「はい、両方直す」（C59 と C60 を一つとして尋ねた）。s36 で修正: 記録は以前どおり読み、ほかの行はそのまま（並べ替えの規則）。',
  "P107's rule R3 (a) — the runtime wins until Richard rules. The spec states the sensible reading (the filter's failure); the runtime's is the known row.":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様は筋の通った読み（絞り込みの失敗）を書き、実行時の側が既知の行です。',
  "P107's rule R3 (a) — the runtime wins until Richard rules. The spec reads null as holding nothing; the runtime's is the known row.":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様は null を「何も持たない」と読み、実行時の側が既知の行です。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Fire it only when rows were added or removed". A list cleared to empty still fires it, because rows were removed.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「行が増えたか減ったときだけ発火する」。空まで消した一覧でも発火します。行が減ったからです。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as leaned: "Skip the empty entry and report it once". Every other row is drawn.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、傾きどおり: 「空の項目は飛ばし、一度だけ報告する」。ほかの行はどれも描きます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "One row per id, at the first item\'s place, kept across a Refresh".':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「id ごとに一行、最初の項目の位置に置き、Refresh をまたいで残す」。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Skip that item and report an error". The same as a Script that throws.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「その項目は飛ばし、誤りを報告する」。例外を投げる Script と同じです。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Fail with "no template" whenever Explicit has no Template". The check reads only what Template Type uses.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「Explicit に Template が無いときは、いつも "no template" で失敗する」。確認は、Template Type が使うものだけを読みます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Answer it when its own rebuild finishes". What the code\'s comment says it meant: every Refresh gets exactly one answer, from the rebuild it asked for.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「自分の作り直しが終わったときに答える」。コードの注釈が言っていたとおり、Refresh はどれも、頼んだ作り直しからちょうど一つの答えを得ます。',
  'Ruled 2026-10-07 (P109 s28, asked in one batch of four), as recommended: "Count the cards".':
    '2026-10-07 に裁定（P109 s28、四つまとめて尋ねた）、勧めどおり: 「カードを数える」。',
  'Ruled 2026-10-07 (P109 s28, asked in one batch of four), as recommended: "Let the list\'s taps through".':
    '2026-10-07 に裁定（P109 s28、四つまとめて尋ねた）、勧めどおり: 「一覧のタップを通す」。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Give the place back". A failed popup leaves no trace, so later popups and Escape behave normally.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「場所を返す」。失敗したポップアップは跡を残さないので、そのあとのポップアップと Escape は普通に動きます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as leaned: "A Pop steps the browser\'s history back". The app\'s Back and the browser\'s Back then agree.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、傾きどおり: 「Pop はブラウザの履歴を一つ戻す」。アプリの戻るとブラウザの戻るが一致します。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as leaned: "Reset goes to the start page and writes its address". As the Reset input\'s description says. Loading the page and the browser\'s Back still read the address.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、傾きどおり: 「Reset は開始ページへ行き、その住所を書く」。Reset 入力の説明どおりです。ページの読み込みとブラウザの戻るは、いまも住所を読みます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), against the lean: "Keep them only when an option is ticked".':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、傾きに反して: 「選択肢に印があるときだけ残す」。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fail and name the value". The press fires Failure with an error such as "Unknown mode \'Push\'", so the author sees what their wire sent.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「失敗し、値を名指す」。押しは "Unknown mode \'Push\'" のような誤りとともに Failure を発火するので、作者は線が送ったものを見られます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Treat it as no path". Failure fires with \'No path to navigate to\', the same as a missing Path today. A one-line change.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「道が無いものとして扱う」。Failure は \'No path to navigate to\' とともに発火します。いま Path が無いときと同じです。一行の変更です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Report a clear failure".':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「はっきりした失敗を報告する」。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Insert values as written". Any value, dollar signs included, lands in the address unchanged. One line in one place, the same fix as String Format\'s.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「値は書いたまま入れる」。ドル記号も含め、どの値も変わらず住所へ入ります。一箇所の一行で、String Format と同じ直しです。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Encode, and skip null". Any text travels safely and arrives unchanged, because the router already decodes what it reads.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「符号化し、null は飛ばす」。ルータは読んだものをすでに復号するので、どの文字も安全に届き、変わらず着きます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Show what Value says". The buttons read the group\'s Value directly, so every write redraws them and the next pick fires Changed.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「Value が言うものを出す」。ボタンはグループの Value を直接読むので、書くたびに描き直し、次の選択で Changed が発火します。',
  "P107's rule R3 (a) — the runtime wins until Richard rules. The spec (update-record.ts) states the runtime's behaviour today; a ruled fix is a spec version.":
    'P107 の規則 R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様（update-record.ts）は、いまの実行時の動きを書いています。裁定された修正は、仕様の版です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Stop the running animation". A move that sets values at once now lands where it says, and Has Reached fires once.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「走っているアニメーションを止める」。値をすぐに置く移動は、言う場所へ着き、Has Reached は一度発火します。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Send empty text". Moving into A clears the label, as the empty box in the editor suggests. A small change in one place.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「空の文字を送る」。A へ移るとラベルが消えます。エディタの空の箱が示すとおりです。一箇所の小さな変更です。',
  "R3 (a) — the runtime wins until Richard rules. The spec states the runtime's reading.":
    'R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様は、実行時の読みを書いています。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Treat it as no family". The node falls back to its default font and the rest of the update applies. A one-line change in one shared place.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「書体なしとして扱う」。ノードは既定の書体へ戻り、残りの更新は当たります。共有の一箇所の一行です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Remove the style". Both kinds of empty value behave the same and the update carries on. A one-line change in one shared place.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「スタイルを外す」。二種類の空の値は同じように動き、更新は続きます。共有の一箇所の一行です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Use the default". Position and rotation go back to 0 and the origin to 50, both kinds of empty value included. One small guard in each of the five inputs.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「既定を使う」。位置と回転は 0 へ、原点は 50 へ戻ります。二種類の空の値も含みます。五つの入力それぞれに、小さな守りが一つです。',
  'Ruled 2026-10-07 (P109 s29), as recommended: "Zone tracks itself".':
    '2026-10-07 に裁定（P109 s29）、勧めどおり: 「先は自分で追う」。',
  'Ruling needed (R1): (a) Restart and Reset seek to Start Time when one is set (Video.tsx :187 / :200 become currentTime = startSeconds || 0, with the same fragmentSeconds clamp the spec uses at :689), which also keeps…':
    '裁定が必要（R1）: (a) Restart と Reset は、Start Time があるときはそこへ飛ぶ（Video.tsx :187 / :200 は currentTime = startSeconds || 0 になり、仕様が :689 で使う同じ fragmentSeconds の抑えも付き）、それにより…',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "UTC, and no date if unknown". A date with no timezone is read as UTC everywhere, and an unknown name such as CEST gives no date. A small change in one function.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「UTC、分からなければ日付なし」。時間帯の無い日付は、どこでも UTC として読み、CEST のような知らない名前は日付を出しません。一つの関数の小さな変更です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Send empty text". Feed Updated goes blank, as its siblings do. A one-line change.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「空の文字を送る」。Feed Updated は、兄弟と同じく空になります。一行の変更です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Match Count, describe sharing". Count says how many items Items really holds, and the Items description says each item is the shared record of its id.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「Count を合わせ、共有を説明する」。Count は Items が本当に持つ数を言い、Items の説明は、各項目がその id の共有の記録だと言います。',
  'Ruling needed (Richard): either measure bytes (new TextEncoder().encode(text).length, a cost on every parse of a large text, and the spec\'s cap changes with it — a version), or rename / re-describe the port ("Max…':
    '裁定が必要（Richard）: バイトを測るか（new TextEncoder().encode(text).length。大きな文字を解析するたびに費用がかかり、仕様の上限もそれに合わせて変わる — 版）、ポートの名前／説明を変えるか（"Max…',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Turn it into text". Parsing carries on, and a list of names wired in works as the person meant. A one-line change.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「文字にする」。解析は続き、線で来た名前の一覧は、人が意図したとおりに動きます。一行の変更です。',
  'R3 (a) — the runtime wins until Richard rules; the throw is a known row (conformance.test.ts sseNonText).':
    'R3 (a) — Richard が裁定するまで、実行時が勝ちます。例外は既知の行です（conformance.test.ts sseNonText）。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Read it as a number". "100" waits 100 ms and a missing Delay starts at once. A one-line change.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「数値として読む」。「100」は 100 ms 待ち、Delay が無ければすぐに始まります。一行の変更です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Ignore touches, keep hover". A finger on a disabled control reports nothing, exactly as the description promises.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「タッチは無視し、ホバーは残す」。無効な操作部品への指は、説明が約束するとおり、何も報告しません。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Reset and announce". The outputs describe the page, and logic waiting for Blurred runs. Small change in shared code, felt by every control.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「戻して知らせる」。出力はページを言い、Blurred を待つロジックが動きます。共有コードの小さな変更で、どの操作部品にも届きます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Turn them into text". The page keeps drawing and the label shows the object as text, for example \'[object Object]\'. That points the person to the mistake.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「文字にする」。ページは描き続け、ラベルはオブジェクトを文字で出します。たとえば \'[object Object]\'。それが、人を誤りへ導きます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fix it with the label work". Focus and Scroll Into View keep working whatever the label does.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「ラベルの作業と一緒に直す」。ラベルが何をしても、Focus と Scroll Into View は動き続けます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Draw the last word". The box always shows what the node holds, so an app can refuse or undo a tick and the person sees it.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「最後の言葉を描く」。箱はいつもノードが持つものを出すので、アプリは印を拒んだり戻したりでき、人はそれを見ます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Read old text, else no options". Text in the old format shows its options, other wrong values show an empty Dropdown, and the page keeps drawing.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「古い文字を読み、それ以外は選択肢なし」。古い形式の文字は選択肢を出し、ほかの誤った値は空の Dropdown を出し、ページは描き続けます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fix it now". Every Value from the app moves the selection, including one equal to an earlier write, so a Reset works after a pick.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「いま直す」。アプリからの Value はどれも選択を動かします。以前の書き込みと同じ値も含むので、選んだあとの Reset が効きます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fix it now". The pick survives hiding and a refreshed list, and Changed fires only for a person\'s pick. Small to medium change in the Dropdown\'s two files.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「いま直す」。選択は隠しても、一覧を更新しても残ります。Changed は人の選択のときだけ発火します。Dropdown の二つのファイルの、小から中の変更です。',
  'Ruled 2026-10-11 (R21, s88), as recommended: "Allow it, and fix bare labels".':
    '2026-10-11 に裁定（R21、s88）、勧めどおり: 「許し、裸のラベルを直す」。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fire from the click". Changed comes from the person\'s click, and a button that loses the selection to that click reports the deselect.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「クリックから発火する」。Changed は人のクリックから来て、そのクリックで選択を失ったボタンは、選択の解除を報告します。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fix it now". Every Value from the app moves the handle, so a Reset works after a slide.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「いま直す」。アプリからの Value はどれもつまみを動かすので、スライドのあとの Reset が効きます。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Follow the handle".':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「つまみに従う」。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Percent 0, defaults for blanks". Value Percent reads 0 when Min equals Max, where the browser draws the handle.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「パーセントは 0、空欄は既定」。Min と Max が同じとき、Value Percent は 0 を読みます。ブラウザがつまみを描く場所です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Fix it now". Writes from the app move the handle and report Value without Changed, and a hidden Slider keeps its place. Small to medium change in two files.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「いま直す」。アプリからの書き込みはつまみを動かし、Changed なしで Value を報告します。隠した Slider は場所を保ちます。二つのファイルの、小から中の変更です。',
  'Ruled 2026-10-05 (R12, NSP-023). Asked in plain words, Richard chose "keeps the keyboard": showing or hiding a label does not touch the field.':
    '2026-10-05 に裁定（R12、NSP-023）。平たい言葉で尋ね、Richard は「キーボードを保つ」を選びました。ラベルの表示や非表示は、欄に触れません。',
  'Ruled 2026-10-05 (Track F rulings page), against the recommendation ("Stay quiet, report Unchanged"): "Keep it, fix the description". Nothing changes in apps.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧め（「黙って Unchanged を報告する」）に反して: 「残し、説明を直す」。アプリは何も変わりません。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Always text". Value has one type whatever the field\'s visibility. One-word change on the hidden path.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「いつも文字」。欄が見えていてもいなくても、Value の型は一つです。隠れた道の、一語の変更です。',
  'Ruled 2026-10-05 (Track F rulings page), as recommended: "Check the field\'s text". Clear reports Done whenever it empties something. Small change in one file.':
    '2026-10-05 に裁定（Track F の裁定ページ）、勧めどおり: 「欄の文字を確かめる」。Clear は、何かを空にしたときはいつも Done を報告します。一つのファイルの小さな変更です。',
  'R3 (a) — the runtime wins until Richard rules. The world (world.ts AUTH, THE START-UP CHECK) plays the service as it is.':
    'R3 (a) — Richard が裁定するまで、実行時が勝ちます。世界（world.ts AUTH、THE START-UP CHECK）は、サービスをいまのまま演じます。',
  "R3 (a) — the runtime wins until Richard rules; the spec states the pulse, the runtime's silence is a known row.":
    'R3 (a) — Richard が裁定するまで、実行時が勝ちます。仕様はパルスを書き、実行時の沈黙は既知の行です。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Read the number as pixels". A bare number on a size input that holds no size, or last held a token, is read in the input\'s default unit.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「数値はピクセルとして読む」。サイズを持たない、または最後にトークンを持っていたサイズ入力のただの数値は、その入力の既定の単位で読みます。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Read a number as its text, and anything else as no layout". As Layout String already does.':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「数値はその文字として読み、それ以外はレイアウトなしとする」。Layout String がすでにしているとおりです。',
  'Ruled 2026-10-08 (P107 "Phase 107 Rulings" page), as recommended: "Treat it as one column, and never draw more columns than there are children".':
    '2026-10-08 に裁定（P107「Phase 107 Rulings」のページ）、勧めどおり: 「一列として扱い、子の数より多い列は描かない」。'
};

export function localizeDisagreementTitle(title: string): string {
  if (getUiLocale() !== 'ja' || !title) return title;
  return TITLES[title] ?? title;
}

export function localizeDisagreementRuling(ruling: string): string {
  if (getUiLocale() !== 'ja' || !ruling) return ruling;
  return RULINGS[ruling] ?? ruling;
}
