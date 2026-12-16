# 霧隱暗棋 2.0.2　手機觸控與動畫對照

[逐次觸控與幀間隔紀錄](measurements.jsonl) ／ [共用局面](../../tests/touch-fixture.mjs) ／ [量測程式](../../tests/performance.mjs)

## 使用相同局面比較 2.0.1 → 2.0.2

**四組放開到棋盤狀態更新的 P95 都縮短了。** Chromium 標準 3D 的動畫幀間隔 P95 從 33.3 降至 16.8 毫秒。WebKit 的標準 3D 和預渲染在重載後都沒有同樣的動畫改善，且亮框 P95 變慢。這是 Linux 瀏覽器引擎測試，無法據此判斷實機 iPhone Safari 和 Android Chrome 的螢幕反應、電力或溫控表現。

### 每次動作重載同一局

每版量了 143 次觸控。Chromium 156.0.8078.79 使用 640 × 360，WebKit 27.2 使用 844 × 390。下表的時間單位為毫秒，箭頭左側為舊版，右側為新版。

| 設定 | 每版觸控 | 放開 P50 | 放開 P95 | 亮框 P95 | 畫面回饋估計 P95 |
| --- | --- | --- | --- | --- | --- |
| Chromium 自動（預渲染） | 44 | 9.3 → 4.3 | 25.1 → 8.5 | 46.9 → 40 | 69.7 → 61.7 |
| Chromium 標準 3D | 33 | 12.5 → 4.9 | 18.2 → 9.6 | 85.5 → 82.9 | 131.6 → 117.1 |
| WebKit 自動（標準 3D） | 22 | 9 → 10 | 36 → 22 | 72 → 78 | 587 → 614 |
| WebKit 預渲染 | 44 | 11 → 7 | 24 → 14 | 44 → 67 | 532 → 528 |

| 設定 | 幀間隔 P95 | 超過 33 ms | 超過 33 ms 次數／總間隔 | 每次繪製的棋身數 |
| --- | --- | --- | --- | --- |
| Chromium 自動（預渲染） | 16.8 → 16.7 | 0.5% → 0.1% | 4/800 → 1/790 | 無 |
| Chromium 標準 3D | 33.3 → 16.8 | 6% → 2.2% | 33/552 → 13/579 | 6.3 → 3.2 |
| WebKit 自動（標準 3D） | 536 → 550 | 100% → 100% | 27/27 → 28/28 | 5.4 → 2.6 |
| WebKit 預渲染 | 541 → 546 | 80.2% → 75% | 69/86 → 63/84 | 無 |

兩版的閒置 WebGL 重畫次數都為 0。上述四組都未同時通過既有 60 Hz 測試目標，亦即亮框 P95 不超過 33 ms、畫面回饋估計 P95 不超過 90 ms、幀間隔 P95 不超過 20 ms、超過 33 ms 占比小於 2%，以及閒置不重畫。WebKit 重載組的幀間隔樣本尤其少，標準 3D 的回饋估計 P95 從 587 升至 614 ms。保留這些量測，不能據此宣稱全面提速。

### 同一盤連續操作

同一頁面連續選取 B1、再點一次取消。暖機一輪後量 12 輪，每版每個引擎 24 次觸控。這組沿用同一份音訊、電腦運算執行緒與棋盤，不計入重載組。WebKit 維持自動畫質，允許原本的動態調節。

| 設定 | 放開 P50 | 放開 P95 | 亮框 P95 | 畫面回饋估計 P95 | 幀間隔 P95 | 超過 33 ms |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium 標準 3D | 2.8 → 1.7 | 3.4 → 2.8 | 33 → 31 | 59.4 → 48.4 | 16.8 → 16.8 | 0.6% → 0.3% |
| WebKit 自動（標準 3D） | 3 → 2 | 6 → 5 | 14 → 14 | 122 → 111 | 101 → 90 | 32.7% → 29.1% |

WebKit 的連續操作比重載更快，但這組只有選棋與取消，無法分離頁面重載、音訊啟動和不同動作的影響。Chromium 連續操作兩版都通過既有 60 Hz 測試目標，WebKit 仍未達標。

## 測了什麼

基準為 [2.0.1 的 main](https://github.com/Lzxpan/mistveil-banqi/commit/a70d5f616592d39058e8e845a4b3fdbb53a8b247)。在同一台 Linux 雲端主機依序跑兩版的 Vite 正式建置，CPU 配額為 4 核心。兩個引擎均用 Playwright 行動觸控環境、橫向、DPR 3、翡翠棋、開啟動態、配樂及音效，關閉角色對話和自動全螢幕。Chromium 使用 Pixel 5 的使用者代理字串，WebKit 使用 iPhone 13 的使用者代理字串。兩組皆為軟體繪圖。WebKit 即使回報 Apple GPU，這台主機也沒有 iPhone 的 GPU。

每回合重載固定練習棋局，以原本電腦程式應手。依序翻 F3、B1 走 A1、B1 吃 B2 奪印、雙照 H1 和 A4、移形 B1 到 H4、踏風 B1 吃 A2。每輪有 6 個動作及 5 次選子，排除首輪暖機。逐一核對落子紀錄，吃 B2 後使用相同換印結果。每個動作均重新載入頁面，包含音訊首次啟動的成本。動畫觀測窗長 200 至 450 毫秒，可能包含較快的電腦回應。練習局不涉及正式存檔寫入或連線等待。

| 指標 | 起訖點 |
| --- | --- |
| 放開至更新 | 頁面捕獲 pointerup 至 MutationObserver 確認選棋或落子狀態。僅含主執行緒處理，尚未畫到面板 |
| 亮框 | pointerdown 的事件時間戳至首次可讀到按壓標記的 requestAnimationFrame 回呼 |
| 畫面回饋估計 | 同一時間戳至狀態變更後再經一次動畫回呼，讓瀏覽器有一次繪製機會 |
| 動畫幀間隔 | 更新後相鄰兩次 requestAnimationFrame 的時間差。超過 33 ms 的比例另列，無法由此得知實際送到面板的幀數 |
| 每次繪製的棋身數 | WebGL 玉棋網格實例數除以繪製次數，陰影另算 |

P50 為中位數，P95 為第 95 百分位，按排序後向上取整的順位計算。時間均以毫秒表示，越小越好。每個設定獨立比較，樣本量有限，背景負載、引擎排程與電腦回應均會造成波動。

## 操作與畫質檢查

- 棋格收到按壓先亮框，同格單指放開就處理。滑開、第二指介入、指標取消或畫面失焦時可取消。瀏覽器補送點擊不會重做一次。滑鼠、方向鍵、空白鍵與輔助點擊保留原操作。
- 只把位移及時間參數寫入動畫中的棋子。以 B1 吃 B2 為例，排除上一手、來源與目標後，其餘棋子收到的行內樣式異動由 84 次減至 0 次。預渲染的選子亮光改用位移與透明度掃過固定遮罩。
- 3D 棋身與陰影分別計算覆蓋範圍，在舊位置與新位置的聯集內重畫。標準畫質 844 × 390 的一次中央翻面首幀，繪製棋身從 9 顆降到 2 顆，裁切面積從 1.990 格降至 1.155 格。數值會隨姿態與像素取整而變動。翻面、選子與 B1 至 H4 移形後，局部繪製像素雜湊均與強制整盤繪製相同。
- 在 Chromium 844 × 390、DPR 3，固定背景裝飾與印記的循環動畫。預渲染、標準 3D 各比較待機與選子穩定後的棋盤，四對 1788 × 894 截圖的 RGB 差異皆為 0 像素。這項檢查只比較靜幀。材質、字體、抗鋸齒、棋格尺寸、畫質調節門檻與動作時長均保留。
- 初次發聲時，固定頻率分音以遞迴公式計算，保留音高、音量包絡、取樣率與配樂。取樣測試涵蓋 24、44.1、48、96 kHz，指定分音與原公式的最大絕對誤差小於 0.0000001。

## 重現方式

在已安裝相依套件的本機儲存庫根目錄準備兩版。下列指令僅建立本機測試目錄，兩版共用未改動的公開美術與字型。

```sh
mkdir -p scratch/perf202/before
git archive a70d5f616592d39058e8e845a4b3fdbb53a8b247 server src tests package.json tsconfig.json index.html | tar -x -C scratch/perf202/before
ln -s "$PWD/public" scratch/perf202/before/public
(cd scratch/perf202/before && ../../../node_modules/.bin/vite build)
npm run build
npm run test:touch
ENGINE=webkit npm run test:touch
npm run test:jade
```

安裝對應版本的 Playwright WebKit 和 Chromium 後，另開一個終端啟動基準版。基準版和新版均用新版量測程式，逐次執行，避免同時進行其他高負載工作。

```sh
(cd scratch/perf202/before && PORT=37622 node server/index.ts)
```

```sh
export URL=http://127.0.0.1:37622 SKILLS=1 RAW=1
ENGINE=chromium PROFILE=640 QUALITY=auto REPS=4 node tests/performance.mjs
ENGINE=chromium PROFILE=640 QUALITY=standard REPS=3 node tests/performance.mjs
ENGINE=webkit PROFILE=844 QUALITY=low REPS=4 node tests/performance.mjs
ENGINE=webkit PROFILE=844 QUALITY=auto REPS=2 node tests/performance.mjs
REPEAT_SELECT=1 ENGINE=webkit PROFILE=844 QUALITY=auto REPS=12 node tests/performance.mjs
REPEAT_SELECT=1 ENGINE=chromium PROFILE=640 QUALITY=standard REPS=12 node tests/performance.mjs
unset URL
# 重跑上述六個 node 指令，即自動使用根目錄的新版 dist。
```

### 同機手機對照

`node scripts/phone-check.mjs` 預設只監聽本機。要用手機，電腦和手機須接上同一個可信任的私人網路。把下例位址換成電腦的私人 IPv4，手機瀏覽器開啟終端顯示的網址。測完按 Ctrl+C 關閉。

```sh
PHONE_HOST=192.168.1.10 node scripts/phone-check.mjs scratch/perf202/before/dist dist
```

手機橫拿，保持相同亮度、瀏覽器工具列狀態和更新率，關閉省電模式。依提示操作，按舊、新、新、舊順序交替測試翻 F3、選 B1、吃 B2。測試頁採自動畫質、關閉音訊與對話、隔離練習存檔。結果可複製，只保留於本次頁面。建議記錄機型、系統、瀏覽器版本、電量及機身溫度，確認兩版使用同一畫質。請將這組結果和上面的自動測試分開看。
