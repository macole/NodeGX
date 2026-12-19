---
title: ノード参照
---

カタログにあるすべてのノード — 全部で 180 — を、エディタが自分のヘルプで読むのと同じ充実カタログから生成しています。ピッカーの分類で並べています。

そのうち 125 には、実行できる振る舞いの仕様もあります。ノードのページの **内部の仕様** に、依存するもの、開始時の状態、入力の変換、版の履歴、仕様の全文が出ます。各ページは、そのノードが React へ書き出せるかも書きます。

:::info 生成ページ
このページは `node-catalog-enriched.json`、`packages/nodegx-node-spec` のノード仕様、書き出し台帳から生成しています。手で直さず、`npm run docs:nodes` で作り直し、元を直してください。
:::


## アニメーション

- [Animate To Value](./animation/net-noodl-animatetovalue.md)
- [Animation](./animation/animation.md) _(廃止)_
- [States](./animation/states.md)
- [Transition](./animation/transition.md) _(廃止)_

## クラウド

- [Add User To Role](./cloud/noodl-cloud-addusertorole.md)
- [Create User](./cloud/noodl-cloud-createuser.md)
- [Delete User](./cloud/noodl-cloud-deleteuser.md)
- [Get User Roles](./cloud/noodl-cloud-getuserroles.md)
- [HMAC](./cloud/noodl-cloud-hmac.md)
- [JWT Sign](./cloud/noodl-cloud-jwtsign.md)
- [JWT Verify](./cloud/noodl-cloud-jwtverify.md)
- [List Users In Role](./cloud/noodl-cloud-listusersinrole.md)
- [Model Request](./cloud/noodl-cloud-modelrequest.md)
- [Remove User From Role](./cloud/noodl-cloud-removeuserfromrole.md)
- [Request](./cloud/noodl-cloud-request.md)
- [Response](./cloud/noodl-cloud-response.md)
- [Secret](./cloud/noodl-cloud-secret.md)
- [Send Email](./cloud/noodl-cloud-sendemail.md)
- [Update User](./cloud/noodl-cloud-updateuser.md)
- [Verify Session Token](./cloud/noodl-cloud-verifysessiontoken.md)

## クラウド Services

- [Aggregate Records](./cloud-services/noodl-cloud-aggregate.md)
- [Cloud File](./cloud-services/cloud-file.md)
- [Cloud Function](./cloud-services/cloud-function.md) _(廃止)_
- [Cloud Function](./cloud-services/cloud-function2.md)
- [Log In](./cloud-services/net-noodl-user-log-in.md)
- [Log Out](./cloud-services/net-noodl-user-log-out.md)
- [Model](./cloud-services/db-model.md) _(廃止)_
- [Query Collection](./cloud-services/db-collection.md) _(廃止)_
- [Query Records](./cloud-services/db-collection2.md)
- [Record](./cloud-services/db-model2.md)
- [Request Magic Link](./cloud-services/net-noodl-user-request-magic-link.md)
- [Request Password Reset](./cloud-services/net-noodl-user-request-password-reset.md) _(廃止)_
- [Reset Password](./cloud-services/net-noodl-user-reset-password.md) _(廃止)_
- [Send Email Verification](./cloud-services/net-noodl-user-send-email-verification.md) _(廃止)_
- [Set User Properties](./cloud-services/net-noodl-user-set-user-properties.md)
- [Sign File URL](./cloud-services/sign-file-url.md)
- [Sign In With](./cloud-services/net-noodl-user-sign-in-with.md)
- [Sign Up](./cloud-services/net-noodl-user-sign-up.md)
- [Subscribe To Changes](./cloud-services/subscribe-to-changes.md)
- [Upload File](./cloud-services/upload-file.md)
- [User](./cloud-services/net-noodl-user-user.md)
- [Verify Email](./cloud-services/net-noodl-user-verify-email.md) _(廃止)_

## コンポーネント補助

- [Component Inputs](./component-utilities/component-inputs.md)
- [Component Object](./component-utilities/component-state.md) _(廃止)_
- [Component Object](./component-utilities/net-noodl-component-object.md)
- [Component Outputs](./component-utilities/component-outputs.md)
- [Parent Component Object](./component-utilities/parent-component-state.md) _(廃止)_
- [Parent Component Object](./component-utilities/net-noodl-parent-component-object.md)
- [Set Component Object Properties](./component-utilities/net-noodl-set-component-object-properties.md)
- [Set Parent Component Object Properties](./component-utilities/net-noodl-set-parent-component-object-properties.md)

## カスタムコード

- [CSS Definition](./custom-code/css-definition.md)
- [Expression](./custom-code/expression.md)
- [Function](./custom-code/java-script-function.md)
- [Script](./custom-code/javascript2.md)
- [Visual Function](./custom-code/logic-builder.md)

## データ

- [Action Dispatcher](./data/net-noodl-action-dispatcher.md)
- [Action Handler](./data/net-noodl-action-handler.md)
- [Add Record Relation](./data/add-db-model-relation.md)
- [Array](./data/collection.md) _(廃止)_
- [Array](./data/collection2.md)
- [Array Filter](./data/filter-collection.md)
- [Array Map](./data/map-collection.md)
- [Clear Array](./data/collection-clear.md)
- [Create New Array](./data/collection-new.md)
- [Create New Object](./data/new-model.md)
- [Create Record](./data/new-db-model-properties.md)
- [Delete Record](./data/delete-db-model-properties.md)
- [Filter Records](./data/filter-dbmodels.md)
- [Global Store](./data/net-noodl-global-store.md)
- [HTTP Request](./data/net-noodl-http.md)
- [Insert Object Into Array](./data/collection-insert.md)
- [JSON Stream Parser](./data/net-noodl-jsonstream-parser.md)
- [Object](./data/model.md) _(廃止)_
- [Object](./data/model2.md)
- [Optimistic Update](./data/net-noodl-optimistic-update.md)
- [Parse CSV](./data/net-noodl-parse-csv.md)
- [Parse Feed](./data/net-noodl-parse-feed.md)
- [Parse XML](./data/net-noodl-parse-xml.md)
- [Pattern Extractor](./data/net-noodl-pattern-extractor.md)
- [Remove Object From Array](./data/collection-remove.md)
- [Remove Record Relation](./data/remove-db-model-relation.md)
- [Repeater Item](./data/for-each-actions.md)
- [REST](./data/rest2.md) _(廃止)_
- [Run Tasks](./data/run-tasks.md)
- [Server-Sent Events](./data/net-noodl-sse.md)
- [Set Global Store](./data/net-noodl-global-store-set.md)
- [Set Object Properties](./data/set-model-properties.md)
- [Set Variable](./data/set-variable.md)
- [State History](./data/net-noodl-state-history.md)
- [State Snapshot](./data/net-noodl-state-snapshot.md)
- [Static Array](./data/static-data.md)
- [Stream Buffer](./data/net-noodl-stream-buffer.md)
- [Subscribe to Store](./data/net-noodl-global-store-subscribe.md)
- [Text Accumulator](./data/net-noodl-text-accumulator.md)
- [To CSV](./data/net-noodl-to-csv.md)
- [Undo / Redo](./data/net-noodl-state-history-undo.md)
- [Update Record](./data/set-db-model-properties.md)
- [Variable](./data/variable.md) _(廃止)_
- [Variable](./data/variable2.md)
- [WebSocket](./data/net-noodl-web-socket.md)

## イベント

- [Receive Event](./events/event-receiver.md)
- [Send Event](./events/event-sender.md)

## 補間

- [Color Blend](./interpolation/color-blend.md)
- [Number Blend](./interpolation/number-blend.md) _(廃止)_

## JavaScript

- [Script Downloader](./javascript/script-downloader.md) _(廃止)_

## 論理

- [And](./logic/and.md)
- [Array Changed](./logic/net-noodl-array-changed.md)
- [Condition](./logic/condition.md)
- [Inverter](./logic/inverter.md)
- [Object Changed](./logic/net-noodl-object-changed.md)
- [Or](./logic/or.md)
- [Signal To Index](./logic/signal-to-index.md) _(廃止)_
- [Switch](./logic/switch.md)
- [Value Changed](./logic/value-changed.md)

## 数学

- [Counter](./math/counter.md)
- [Number Remapper](./math/number-remapper.md)

## ナビゲーション

- [Close Popup](./navigation/navigation-close-popup.md)
- [External Link](./navigation/net-noodl-externallink.md)
- [Navigate](./navigation/router-navigate.md)
- [Navigate To Path](./navigation/page-stack-navigate-to-path.md)
- [Page Inputs](./navigation/page-inputs.md)
- [Pop Component Stack](./navigation/page-stack-navigate-back.md)
- [Push Component To Stack](./navigation/page-stack-navigate.md)
- [Show Popup](./navigation/navigation-show-popup.md)

## センサ

- [Device Orientation](./sensors/gyroscope.md) _(廃止)_

## 文字列

- [String Format](./string-manipulation/string-format.md)
- [Substring](./string-manipulation/substring.md)
- [Unique Id](./string-manipulation/unique-id.md)

## ユーティリティ

- [Boolean To String](./utilities/boolean-to-string.md)
- [Date Add](./utilities/net-noodl-date-add.md)
- [Date Compare](./utilities/net-noodl-date-compare.md)
- [Date Difference](./utilities/net-noodl-date-difference.md)
- [Date Parts](./utilities/net-noodl-date-parts.md)
- [Date To String](./utilities/date-to-string.md)
- [Delay](./utilities/timer.md)
- [Globals](./utilities/globals.md) _(廃止)_
- [Hash](./utilities/net-noodl-hash.md)
- [Index To String](./utilities/string-selector.md) _(廃止)_
- [Log](./utilities/net-noodl-log.md)
- [Now](./utilities/net-noodl-now.md)
- [On App Error](./utilities/on-app-error.md)
- [Open File Picker](./utilities/open-file-picker.md)
- [Random Bytes](./utilities/net-noodl-random-bytes.md)
- [Repeat](./utilities/repeat.md)
- [Screen Resolution](./utilities/screen-resolution.md)
- [String Mapper](./utilities/string-mapper.md)
- [UUID](./utilities/net-noodl-uuid.md)

## 変数

- [Boolean](./variables/boolean.md)
- [Color](./variables/color.md)
- [Number](./variables/number.md)
- [String](./variables/string.md)

## 見た目

- [Button](./visual/button.md) _(廃止)_
- [Button](./visual/net-noodl-controls-button.md)
- [Checkbox](./visual/checkbox.md) _(廃止)_
- [Checkbox](./visual/net-noodl-controls-checkbox.md)
- [Columns](./visual/net-noodl-visual-columns.md)
- [Component Children](./visual/component-children.md)
- [Component Stack](./visual/page-stack.md)
- [Drag](./visual/drag.md)
- [Dropdown](./visual/net-noodl-controls-options.md)
- [Field Set](./visual/field-set.md) _(廃止)_
- [Form](./visual/form.md) _(廃止)_
- [Group](./visual/group.md)
- [Icon](./visual/net-noodl-visual-icon.md)
- [Image](./visual/image.md)
- [Label](./visual/label.md) _(廃止)_
- [Options](./visual/options.md) _(廃止)_
- [Page](./visual/page.md)
- [Page Router](./visual/router.md)
- [Radio Button](./visual/radio-button.md) _(廃止)_
- [Radio Button](./visual/net-noodl-controls-radiobutton.md)
- [Radio Button Group](./visual/radio-button-group.md)
- [Range](./visual/range.md) _(廃止)_
- [Repeater](./visual/for-each.md)
- [Shape](./visual/circle.md)
- [Slider](./visual/net-noodl-controls-range.md)
- [Text](./visual/text.md)
- [Text Input](./visual/text-input.md) _(廃止)_
- [Text Input](./visual/net-noodl-controls-textinput.md)
- [Video](./visual/video.md)
