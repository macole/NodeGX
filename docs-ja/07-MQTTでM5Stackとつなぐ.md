# MQTT で M5Stack とつなぐ

机の上の M5Stack が温度とボタンの状態を送り、パソコンの画面から短い文字を返すところまでを作ります。作るもの、直すもの、動かないときの見方をこの順で書きます。

エディタの基本操作（プロジェクト、線、プレビュー）は [06-はじめての使い方.md](06-はじめての使い方.md) です。まだ線を引いたことがなければ、先にそちらを一度やってください。

## 全体の形

M5Stack と NodeGX の画面は、お互いのアドレスを知りません。両方とも **ブローカー** につながり、ブローカーが伝言を届けます。

```
M5Stack                          パソコンで動いているプレビュー
（Wi-Fi、センサー、液晶）          （NodeGX のアプリ）

    |  MQTT                         |  WebSocket
    |  ポート 1883                  |  ポート 9001
    v                               v

              ブローカー（Mosquitto）
              トピックという宛名で届ける
```

宛名が **トピック** です。この手順では二つ使います。

| トピック | 誰が送るか | 中身 | 誰が受け取るか |
| --- | --- | --- | --- |
| `lab/m5/status` | M5Stack | 温度とボタン | 画面の文字 |
| `lab/m5/cmd` | 画面のボタン | 表示してほしい文字 | M5Stack の液晶 |

伝言の形は JSON です。

```json
{"temp":26.4,"button":"pressed"}
```

```json
{"text":"こんにちは"}
```

## なぜポートが二つあるか

プレビューはブラウザの中で動きます。ブラウザが話せるのは WebSocket です。MQTT モジュールは、Broker URL の `mqtt://` を `ws://` に、`mqtts://` を `wss://` に読み替えて接続します。

M5Stack の一般的な MQTT ライブラリ（PubSubClient）は、通常の MQTT をポート 1883 で話します。

一つの Mosquitto に、次の二つの入口を開けます。

| 入口 | プロトコル | つなぐ相手 |
| --- | --- | --- |
| 1883 | MQTT | M5Stack |
| 9001 | WebSocket | NodeGX のプレビュー |

Broker URL には **9001** を書きます。1883 を書いても、プレビューからはつながりません。

## このモジュールが持つノード

左のレールは日本語です。ノード名とポート名は英語です。

プロジェクトの設定に、モジュールが **Broker URL**（まとまり名は MQTT）を足します。プレビューの起動時に、ここへ接続します。クライアント ID は `NoodlMQTT_` にランダムな 6 文字が付きます。機器側では `m5stack-01` のように、別の ID を付けます。

### Send Message（送る）

| ポート / 項目 | 役割 |
| --- | --- |
| Topic | 宛名。例: `lab/m5/cmd` |
| Payload | 項目名の一覧。`text` と書くと、`text` という入力ポートが生える。カンマ区切りで複数。 |
| Format | `JSON` のままにする。項目名と値がセットで送られる。 |
| Send | ここに信号が来たとき、1 回送る。 |
| Send On Change | オンにすると、入力の値が変わっただけで送る。この手順ではオフ。 |

Topic に `{id}` のように波括弧を書くと、その名前の入力ポートが生まれ、送る直前に文字へ置き換わります。名前は英字で始まり、英字と数字だけです。`{device_id}` のアンダースコアはポートになりません。

Payload の `text` に `こんにちは` をつなぎ、Format が JSON だと、送られる文字列は `{"text":"こんにちは"}` です。

### Receive Message（受ける）

| ポート / 項目 | 役割 |
| --- | --- |
| Enabled | オンのときだけ、届いた値を外に出す。購読自体は Topic があると始まる。 |
| Topic | 購読する宛名。例: `lab/m5/status` |
| Payload | 取り出したい JSON のキー。`temp,button` と書くと、同名の出力ポートが生える。 |
| Received | メッセージが届いた合図。表示だけなら、値の出力を Text につなげば足ります。 |

届いた文字列は JSON として読まれます。JSON でなければ、そのままの文字列です。Payload に書いた名前と、JSON のキーが一致した出力だけが更新されます。

`lab/+id+/status` のように、プラスで名前を挟むと、その階層は何でも受信し、`id` という出力に実際の文字が入ります。`#`（複数階層のワイルドカード）には対応しません。階層の数は Topic と一致させます。

## 手順 A. ブローカーを起動する

パソコンは macOS を想定しています。Mosquitto の設定ファイルの中身は、Windows に Mosquitto を入れた場合も同じです。

家の中の練習用です。この設定のままインターネットへ公開しないでください。匿名で誰でも読み書きできます。

1. Mosquitto を入れる。

```bash
brew install mosquitto
```

2. 作業用のフォルダに `mosquitto.conf` を作る。中身は次だけです。

```conf
listener 1883
protocol mqtt

listener 9001
protocol websockets

allow_anonymous true
```

3. そのフォルダで、ログを出しながら起動する。

```bash
mosquitto -c mosquitto.conf -v
```

初回は macOS が着信を許可するか聞いてきます。許可します。このターミナルは開いたままにします。

4. 別のターミナルで、パソコンの Wi-Fi アドレスを見る。

```bash
ipconfig getifaddr en0
```

空なら、システム設定の Wi-Fi の詳細にある IP アドレスを使います。以降、このアドレスを `192.168.1.20` と書きます。自分のアドレスに読み替えてください。

5. 届くかを、ブローカー自身で確認する。受信役を一つ起動します。

```bash
mosquitto_sub -h 127.0.0.1 -p 1883 -t 'lab/m5/#' -v
```

もう一つターミナルで、試しに 1 通送ります。

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t lab/m5/status -m '{"temp":26.4,"button":"pressed"}'
```

`mosquitto_sub` の側に同じ行が出れば、ブローカーは動いています。`mosquitto_sub` は、このあとの確認でも開いたままにします。

## 手順 B. 画面のアプリを作る

### B-1. プロジェクトとモジュール

1. **新規プロジェクト** → **クイックスタート**。名前は `m5-desk`。
2. Home を開く。
3. **グラフにノードを追加** を押し、ピッカーの **Modules** タブで **MQTT Module** を探し、**Install** を押す。ボタンの文字は英語のままです。
4. 左の **設定** を開く。MQTT のまとまりに **Broker URL** が出ます。次を入れる。

```text
ws://192.168.1.20:9001/
```

先頭は `ws://` または `wss://` です。`mqtt://` と書いても、接続時に `ws://` へ読み替えられます。パスが無いときはモジュールが末尾に `/` を補います。ユーザとパスワードがあるブローカーでは `ws://ユーザ:パスワード@192.168.1.20:9001/` です。

URL を変えたあとは、プレビューを更新します。接続はプレビューの起動時に行われます。

### B-2. 画面に置くもの

Home の Page の中に Group を入れ、画面の部品はその Group の中に置きます。Group の Layout は Vertical のままにします。Send Message と Receive Message は画面の部品ではないので、Page の外に置きます。

Group の中は、上からこの順にします。

| ノード | プロパティ |
| --- | --- |
| Text | Text を `温度` |
| Text | このノードは温度の値用。プロパティの文字はそのままでよい |
| Text | Text を `ボタン` |
| Text | このノードはボタン状態用 |
| Text Input | Enable Label をオンにし、Label を `M5に出す文字` |
| Button | Label を `送る` |

レイヤーで親を確認します。六つとも Group の子です。

### B-3. 受信して表示する

1. Page の外に **Receive Message** を追加する。カテゴリは MQTT です。Modules を入れたあとに、ノード一覧から選べます。
2. プロパティを次にする。

| 項目 | 値 |
| --- | --- |
| Enabled | オン |
| Topic | `lab/m5/status` |
| Payload | `temp,button` |

Payload に書いた名前が、JSON のキーと一致する出力になります。確定すると、出力に `temp` と `button` が現れます。

3. 線を引く。

- Receive Message の `temp` → 温度の値用 Text の **Text**
- Receive Message の `button` → ボタン状態用 Text の **Text**

### B-4. ボタンで送る

1. Page の外に **Send Message** を追加する。
2. プロパティを次にする。

| 項目 | 値 |
| --- | --- |
| Topic | `lab/m5/cmd` |
| Payload | `text` |
| Format | JSON |
| Send On Change | オフ |

Payload を確定すると、入力に `text` が現れます。

3. 線を引く。

- Text Input の **Value** → Send Message の `text`
- Button の **Click** → Send Message の **Send**

Click は「押した」という信号です。Value は「いま入力欄にある文字」です。押した瞬間に、その文字が `{"text":"..."}` として `lab/m5/cmd` へ出ます。

### B-5. 機器の前に、コマンドで確かめる

1. 上のバーで **プレビュー** を開く。Broker URL を保存したあとなら、プレビューを一度更新する。
2. Mosquitto を `-v` で起動しているターミナルに、クライアントの接続が出る。
3. 手順 A の `mosquitto_pub` をもう一度実行する。プレビューの温度に `26.4`、ボタンに `pressed` が出る。
4. プレビューの入力欄に `こんにちは` と書き、**送る** を押す。`mosquitto_sub` に次が出る。

```text
lab/m5/cmd {"text":"こんにちは"}
```

ここまで来れば、アプリ側は完成です。M5Stack は、いまコマンドがやっている役を引き受けるだけです。

## 手順 C. M5Stack から同じトピックを話す

例は **M5Stack Core2** です。BtnA（画面下の左）と、M5Unified の液晶を使います。CoreS3 のように BtnA が無い機種では、ボタンの行を外して温度の送信だけにしてかまいません。温度は、センサーが無くても 25.0 から始まる仮の値です。ENV ユニットなどの実センサーへの置き換えは、手順 D にあります。

Arduino IDE で次を入れます。

- ボード: M5Stack の公式ボード定義（機種に合うもの）
- ライブラリ: **M5Unified** と **PubSubClient**

スケッチの先頭三つの定数を、自分の Wi-Fi と、手順 A で見たパソコンのアドレスに変えます。M5Stack とパソコンは同じ Wi-Fi にいます。

```cpp
#include <M5Unified.h>
#include <WiFi.h>
#include <PubSubClient.h>

const char* WIFI_SSID = "あなたのWi-Fi名";
const char* WIFI_PASSWORD = "あなたのWi-Fiパスワード";
const char* MQTT_HOST = "192.168.1.20";
const int MQTT_PORT = 1883;
const char* CLIENT_ID = "m5stack-01";

const char* TOPIC_STATUS = "lab/m5/status";
const char* TOPIC_CMD = "lab/m5/cmd";

WiFiClient wifi;
PubSubClient mqtt(wifi);
String lastCmd = "(まだ無い)";
float tempC = 25.0;

void drawScreen(const char* btn) {
  M5.Display.fillScreen(BLACK);
  M5.Display.setCursor(8, 8);
  M5.Display.setTextSize(2);
  M5.Display.println("M5 MQTT");
  M5.Display.printf("temp: %.1f\n", tempC);
  M5.Display.printf("btn: %s\n", btn);
  M5.Display.println("cmd:");
  M5.Display.println(lastCmd);
}

void onMessage(char* topic, byte* payload, unsigned int length) {
  lastCmd = "";
  for (unsigned int i = 0; i < length; i++) lastCmd += (char)payload[i];
  drawScreen(M5.BtnA.isPressed() ? "pressed" : "released");
}

void connectMqtt() {
  while (!mqtt.connected()) {
    M5.Display.fillScreen(BLACK);
    M5.Display.setCursor(8, 8);
    M5.Display.setTextSize(2);
    M5.Display.println("MQTT...");
    if (mqtt.connect(CLIENT_ID)) {
      mqtt.subscribe(TOPIC_CMD);
    } else {
      delay(2000);
    }
  }
}

void setup() {
  auto cfg = M5.config();
  M5.begin(cfg);
  M5.Display.setTextSize(2);
  M5.Display.println("Wi-Fi...");

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }

  mqtt.setServer(MQTT_HOST, MQTT_PORT);
  mqtt.setCallback(onMessage);
  connectMqtt();
  drawScreen("released");
}

void loop() {
  if (!mqtt.connected()) connectMqtt();
  mqtt.loop();
  M5.update();

  static uint32_t lastSend = 0;
  if (millis() - lastSend > 1000) {
    lastSend = millis();
    const char* btn = M5.BtnA.isPressed() ? "pressed" : "released";
    String body = String("{\"temp\":") + String(tempC, 1) +
                  ",\"button\":\"" + btn + "\"}";
    mqtt.publish(TOPIC_STATUS, body.c_str());
    drawScreen(btn);
  }
}
```

書き込んだあとの見え方は次です。

1. 液晶が `Wi-Fi...` から `MQTT...` を経て、`temp` と `btn` を出す。Wi-Fi のまま止まったときは、SSID とパスワード、そして M5 とパソコンが同じネットワークにいるかを見る。
2. Mosquitto のログと `mosquitto_sub` に、1 秒ごとに `lab/m5/status` が出る。
3. プレビューの温度が `25.0` になり、M5 の BtnA を押している間、ボタンの文字が `pressed` になる。
4. プレビューで文字を送ると、M5 の `cmd:` の下に `{"text":"..."}` が出る。同時に `mosquitto_sub` にも同じ行が出る。

クライアント ID `m5stack-01` は、この 1 台専用です。プレビュー側は `NoodlMQTT_` で始まる別の ID を使うので、ぶつかりません。

## 手順 D. アプリを直す

直すときは、トピックの文字列と JSON のキーを、画面と M5 の両方で同じにします。片方だけ変えると、ブローカーは動いていても相手に届きません。

### 表示のラベルだけ変える

温度の上にある Text のプロパティを `室温` に変えます。線もトピックもそのままです。プレビューを見れば反映されています。

### 宛名を自分用にする

教室や公開ブローカーでは `lab/m5/...` が他の人と重なります。三箇所を同じ新しい宛名にします。

| 場所 | 変えるもの | 例 |
| --- | --- | --- |
| Receive Message の Topic | 受信の宛名 | `lab/taro/m5/status` |
| Send Message の Topic | 送信の宛名 | `lab/taro/m5/cmd` |
| M5 のスケッチ | `TOPIC_STATUS` と `TOPIC_CMD` | 上と同じ二つの文字列 |

`mosquitto_sub` の `-t` も `lab/taro/m5/#` に変えます。プレビューを更新し、M5 を書き込み直します。

### 項目を一つ足す（湿度）

仮の湿度でも、ポートの増やし方は同じです。

1. Receive Message の Payload を `temp,button,humidity` にする。出力に `humidity` が増える。
2. Group の中に Text を二つ足す。一つはプロパティを `湿度`、もう一つに `humidity` の出力をつなぐ。
3. M5 の `body` を次の形にする。

```cpp
String body = String("{\"temp\":") + String(tempC, 1) +
              ",\"humidity\":40" +
              ",\"button\":\"" + btn + "\"}";
```

実センサーがあるときは、`40` の部分を読み取り値にします。キーの名前 `humidity` は、Payload に書いた名前と揃えます。ENV ユニットのライブラリは機種ごとに違うので、読み取りの 1 行だけを公式の例から持ってきて、この JSON に入れます。

### 2 台目を足す

1 台目のトピックを、機器の ID が入る形に変えます。

1. Receive Message の Topic を `lab/{id}/status` にする。入力に `id` が生えるので、そのポートの値に `m5-01` と書く。ポートに値が無いと、宛名のその階層が空になります。
2. Send Message の Topic を `lab/{id}/cmd` にし、同じ `m5-01` を、こちらの `id` にも書く。
3. 1 台目のスケッチは、トピックを `lab/m5-01/status` と `lab/m5-01/cmd` にし、`CLIENT_ID` は `m5stack-01` のままにする。
4. 2 台目はスケッチをコピーし、`CLIENT_ID` を `m5stack-02`、トピックを `lab/m5-02/status` と `lab/m5-02/cmd` にする。同じクライアント ID のままだと、ブローカーが片方を切断します。
5. 画面で 2 台目を見るときは、`id` に入っている文字を `m5-02` に変える。

`{id}` の名前に使えるのは英字と数字です。

届いた機器名も画面に出したいときは、Topic を `lab/+id+/status` にします。`+id+` は出力になり、実際に届いた階層（`m5-01` や `m5-02`）が入ります。この書き方は受信専用です。送信の置き換えは `{id}` のままにします。

### 値を変えたらすぐ送りたい

Button を外し、Send Message の **Send On Change** をオンにします。Text Input の Value を `text` につないだままにすると、入力のたびに `lab/.../cmd` へ出ます。M5 の液晶が 1 文字ごとに書き換わります。押しっぱなしのボタンで送る手順に戻すときは、Send On Change をオフに戻して Click を Send へつなぎます。

## 動かないとき

上から順に見ます。

| 見え方 | 見る場所 |
| --- | --- |
| `mosquitto_sub` に自分の `mosquitto_pub` も出ない | ブローカーのターミナルが生きているか。`-h` が `127.0.0.1`、`-p` が `1883` か。 |
| プレビューを開いても Mosquitto のログに接続が出ない | Broker URL が `ws://<パソコンのアドレス>:9001/` か。設定のあとにプレビューを更新したか。`http://` やポート 1883 になっていないか。 |
| コマンドでは温度が出る。M5 からは出ない | M5 の `MQTT_HOST` がパソコンのアドレスか。ポートは 1883 か。液晶が `MQTT...` で止まっていないか。macOS のファイアウォールが 1883 を止めていないか。 |
| M5 の液晶には届く。プレビューの文字が変わらない | Receive Message の Topic と、M5 の `TOPIC_STATUS` が一字違いでないか。Payload が `temp,button` か。JSON のキーが同じか。値の線が、ラベル用ではなく値用の Text に入っているか。 |
| 送るを押しても `mosquitto_sub` が黙っている | Click が Send につながっているか。Send On Change がオフでも Send に信号が来れば送る。Topic が `lab/m5/cmd` か。`mosquitto_sub` の購読が `lab/m5/#` か。 |
| 片方の M5 がすぐ切れる | 二台の `CLIENT_ID` が同じ。プレビューは `NoodlMQTT_` 付きなので、機器側を `m5stack-01` のように分ける。 |
| プレビューを閉じると全部止まる | 受信も送信もプレビューの中のクライアントが行う。確認のあいだはプレビューを開いておく。 |

プレビューの開発者ツールを開けるときは、コンソールの `MQTT Connected to ws://...` が接続できた印です。ログの行が無ければ、Broker URL の形から見直します。

## ブラウザの中の機器

MQTT は、パソコンの外にある機器向けです。このマシン自身のカメラやマイクは、別のモジュールです。入れ方は MQTT Module と同じで、**グラフにノードを追加** の Modules タブから Install します。

| モジュール | できること |
| --- | --- |
| Web Camera | このパソコンのカメラ映像を取る |
| QR Scanner | カメラまたは画像から QR コードを読む |
| Media Recorder | 音声または映像を録り、ファイルとして扱う |

Web Camera の映像出力は、Media Recorder に渡せます。すでに許可したカメラをもう一度許可ダイアログに出さずに録れます。これらはブローカーを使いません。

## 公開のブローカーで試す場合

同じ LAN に Mosquitto を置けないときだけ、公開の練習用ブローカーを使います。誰でも購読できるので、秘密にする値は流しません。サービス側の URL は変わることがあります。

- プレビューの Broker URL: `ws://broker.hivemq.com:8000/mqtt`
- M5 の `MQTT_HOST`: `broker.hivemq.com`、`MQTT_PORT`: `1883`
- トピックは `lab/taro/m5/status` のように、自分だけの階層を付ける

家の中で続けるときは、手順 A の自分の Mosquitto に戻します。外から届くブローカーにするときは、匿名をやめ、Broker URL を `ws://ユーザ:パスワード@ホスト:9001/` の形にします。モジュールはこのユーザとパスワードを接続に使います。
