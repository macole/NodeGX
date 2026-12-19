---
title: Cloudflare、一歩ずつ
sidebar_position: 1
---

`npx @nodegx/backend deploy cloudflare` は、NodeGX のアプリを自分の Cloudflare アカウントへ載せます。アプリのページ、バックエンド、クラウド関数は、一つの Cloudflare Worker に乗り、住所は `https://<app name>.<your subdomain>.workers.dev` です。無料の Cloudflare アカウントで足ります。

コマンドは、番号の付いた手順を一つずつ出します。各手順の行の終わりに、下の節へのリンクがあります。手順が止まったときは、理由の下にそのリンクをもう一度出します。

Node.js 20 以上が要ります。コマンドはすべてターミナルで実行します。Mac なら Terminal、Windows ならコマンドプロンプトか PowerShell です。

## Cloudflare にサインインする {#sign-in}

```sh
npx @nodegx/backend sign-in cloudflare
```

ブラウザで Cloudflare のページが開きます。サインインするか、無料のアカウントを作り、**Allow** を押します。サインインはこのコンピュータに残ります。どのアカウントでサインインしているかを見るには:

```sh
npx @nodegx/backend whoami cloudflare
```

そのあと、アプリのフォルダを渡してデプロイします。

```sh
npx @nodegx/backend deploy cloudflare ./my-app --no-bucket
```

`--no-bucket` はファイル置き場を省きます。アプリで人がファイルを上げるときは、付けないでください。そのときデプロイはファイル用の Cloudflare R2 バケットを作り、先に Cloudflare のダッシュボードで R2 を入れる必要があります。

## 1. クラウド関数 {#cloud-functions}

デプロイは、アプリのクラウド関数を束ねます。関数を束ねられないと、ここで止まります。関数の中のコードノードが Cloudflare で動けないときも止まります。理由は、関数とノードの名前を出します。エディタでそのノードを直し、もう一度デプロイしてください。

## 2. サイト {#the-site}

デプロイは、NodeGX の本番エンジンでアプリのページを作ります。壊れたノードなど、プロジェクトにエラーがあると止まり、ページとノードの名前を出します。エディタで直し、保存し、もう一度デプロイします。サイトが空白になるときも止まります。アプリにホームのページがあり、エディタのプレビューで開くことを確かめてください。

## 3. Worker {#the-worker}

デプロイは、サイト、バックエンド、関数のコードを、Cloudflare 用の一つのフォルダに入れます。ファイル数とメガバイトを出します。この手順が止まることはまれです。

## 4. 上げるものに秘密を入れない {#nothing-private}

何かを上げる前に、デプロイはすべてのファイルから、二種類の秘密の値を読みます。一つはバックエンドの管理者の資格情報。もう一つは、アプリの `.env` ファイルにある値です。どちらかがファイルにあれば、デプロイは止まり、ファイルの名前を出します。そのファイルから値を外し、もう一度デプロイしてください。`.env` ファイル自身は上げません。

## 5. Cloudflare へ上げる {#upload}

デプロイはすべてをアカウントへ上げ、アプリの住所を出します。`--no-bucket` なしの最初のデプロイでは、R2 バケットも作ります。

- **"The bucket … could not be made"**: アカウントで R2 が入っていません。Cloudflare のダッシュボードで入れるか、`--no-bucket` でデプロイしてください。
- **"wrangler could not be started"**: デプロイは Cloudflare 自身のコマンド wrangler を動かしますが、起動できませんでした。Windows では、wrangler を一度入れ、デプロイに場所を教えてください。

  ```bat
  npm install -g wrangler@4
  set NODEGX_WRANGLER=%APPDATA%\npm\node_modules\wrangler\bin\wrangler.js
  ```

この手順が止まっても、バックエンドは何も変わっていないので、もう一度デプロイして大丈夫です。

## 6. プロジェクトをバックエンドへ載せる {#the-project-onto-the-backend}

デプロイは、動いているバックエンドへ、アプリのコレクション、規則、ロール、予定、クラウド関数を渡します。変更のあとにもう一度走らせると、新しいものが足されます。レコード、アカウント、ファイルは消しません。

- **"refused this machine's admin credential"**: バックエンドは別のコンピュータからデプロイされ、そのコンピュータが資格情報を持っています。そのコンピュータからデプロイするか、`--new-admin-credential` でデプロイしてください。古い資格情報は、そのあと使えなくなります。

## 秘密 {#secrets}

秘密は、クラウド関数が **Secret** ノードで読む値です。API キーやトークンなどです。秘密はデプロイと一緒には旅しません。自分のコンピュータ、バックエンドの Secrets ページ、アプリの `.env` ファイルで設定したものは、自分のコンピュータに残ります。Cloudflare 上のバックエンドは、何もない状態で始まります。

なので、最後の手順のあと、デプロイは関数が読む秘密を並べ、Cloudflare 上のバックエンドにないものを言います。設定するには:

1. バックエンドのダッシュボードを開きます。アプリの住所のあとに `/_admin` を付けます（[ダッシュボード](#the-dashboard) を見てください）。
2. **Settings → Secrets** へ行きます。
3. Secret ノードが使う名前とまったく同じ名前で秘密を足し、値を貼り、保存します。

関数は、次の実行からそれを読みます。再デプロイしても残ります。

秘密は、Cloudflare 自身のダッシュボードでは設定しません。そこにある Worker の **Variables and Secrets** ページは Worker 自身の設定で、Secret ノードはそれを読みません。

デプロイが並べられるのは、Secret ノードに打った名前だけです。ほかのノードから線で入る名前は、関数が走るときに初めて分かります。その秘密がないとき、Secret ノードの **Failure** が発火し、**Error** がその名前を出します。

## ダッシュボード {#the-dashboard}

どの NodeGX バックエンドにも、自分のダッシュボードがあります。住所は、アプリの住所のあとに `/_admin` です。アンダースコア付きです。

```
https://<app name>.<your subdomain>.workers.dev/_admin
```

アンダースコアのない `/admin` は、プログラム向けのバックエンド API です。

ダッシュボードは、バックエンドのコレクションとレコード、ユーザーとロール、予定と実行を見せます。設定もそこにあり、秘密もその中です。

最初は、バックエンドの **admin credential** でサインインします。デプロイのフォルダの `deployment.json` に、`adminToken` の値としてあります。

- Mac または Linux: `~/.nodegx/cloudflare/<app name>/deployment.json`
- Windows: `C:\Users\<you>\.nodegx\cloudflare\<app name>\deployment.json`
- または `--out` で渡したフォルダ

テキストエディタでファイルを開き、引用符のあいだの値をコピーします。上げられたことはなく、持っている人はバックエンドのすべてを変えられるので、自分だけが持ってください。

まだ管理者アカウントがないバックエンドでは、ダッシュボードがメールとパスワードで一つ作るよう求めます。そのあとは、それでサインインします。
