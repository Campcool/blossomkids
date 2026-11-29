# AI-README｜Codex × Claude 交接文件

## 2026-11-29 家長動線與參觀流程接續

接續既有 PR #6 並合入最新 main `eddcd19`。首頁三種家長入口、家長專區資料狀態與聯絡出口、服務對應參觀連結、表單返回保留與真實複製狀態已實作。設計比較、來源、測試與限制見 [本輪交接](docs/design/2026-11-29-family-journey.md)。費用／名額與隱藏師資／影像規則保留。最終 CI／合併／部署與延後正式連線證據寫在 [PR #6](https://github.com/Campcool/blossomkids/pull/6)，未完成不預稱成功；歷史待審狀態以本輪證據為準。恢復後先讀本摘要與 PR 最終狀態，勿全文重跑已完成檢查。


2026-11-27：8頁搜尋與分享metadata已獨立設定，詳 [本輪交付](docs/search-exposure-2026-11-27.md)及AI-README頂部。既有資料邊界、隱藏師資與照片、Pages發布方式維持。

> 這不是一般的專案介紹，而是本網站的 AI 維護與交接文件。Codex、Claude 或其他接手者開始工作前，請先完整閱讀本檔案。

## 2026-10-27 預約參觀服務卡片（Codex）

- 使用者看過原始／提案實際對比後回覆「繼續」，本輪僅處理華兒園該稿。
- 四個既有服務改為表單頂部原生單選卡，保留未預選／必填、原值與訊息整理及LINE／電話／簡訊。
- Uiverse片段改作，樣式限縮並沿用品牌；通知見 public/licenses/uiverse-visit-service-cards.txt。
- 設計及驗證方法見 [本輪交付紀錄](docs/design/2026-10-27-visit-service-cards.md)。瀏覽器新增原值、鍵盤、焦點與手機欄寬檢查，仍驗真正out/；狀態以PR／Actions為準。
- 不變更未補內容的隱藏策略、園所事實或部署／DNS。真機及正式營運成效未驗。

## 2026-10-17 未補師資與照片先隱藏（業主最新指示）

- 業主已明確授權：師資與環境／活動影像未補齊時先不對消費者顯示；取得並核對資料後再恢復。這項指示優先於下方歷史紀錄的「保留佔位／等待點頭」。
- **接手 AI 必須主動提醒業主補件**，先讀 [補件交接清單](docs/CONTENT-HANDOFF.md)；列明師資資料與授權照片、教室／閱讀角落、活動紀錄、故事影像及其他年度相簿所需資料。未補齊時保持隱藏，不重新顯示待補卡。
- `lib/content-visibility.ts` 控制師資／活動區及其導覽入口；其他空照片佔位移出公開頁，剩餘卡片、相簿與故事文字依實際內容排版。已提供的六張環境設備照、打碼畢業照與園所事實保留。
- 補件後先替換模板、核對來源與授權，再恢復區塊；須同時檢查 metadata、首頁入口、頁內／跨頁連結、320／390／768／1440 版面與預約流程。不得只切開關讓佔位內容曝光。
- 收費、名額等其他待確認狀態維持原有說明。沿用本次網站維護已授權的「覆查通過後推 main」流程。

## 2026-10-17 幼兒園主題與閱讀節奏更新（Codex，分支審閱）

- 分支：`codex/kindergarten-reading-20261017`，由 `main` 的 `f4a8ec7` 開出；使用者已於 2026-10-17 授權再次覆查通過後合併 main。
- 依 Campcool/AI-skill 最新 `c91e250` 的 UI/UX 主技能與四來源整合方法，保留 Next.js／React、Iansui 與園所事實，採用「幼兒園探索手冊」閱讀方向。
- 首頁新增紙藝繪本主視覺；首頁與幼兒園頁新增繪本、自然、美感三個主題及原生展開的親子活動提案。插畫、課程示意與園所實拍分別標明，不增加未確認的園內課程承諾。
- 七頁加入段落捷徑；統一段落間距、字級、服務卡、班別圖文及一日作息。樣式集中於 `app/editorial.css`，設計規則同步 `DESIGN.md`。中文文案變動後已重產字型子集。
- 預約流程文案明確說明需將整理好的訊息透過 LINE 傳送或致電確認；不宣稱表單自動送達。待園方補齊資料、打碼照片、地址、電話與 LINE 保留。
- 新增 `npm run test:browser`（Playwright Chromium）驗證正式 `out/`，PR 與正式部署管線皆在上傳前執行。包含四種尺寸、原生段落導覽、圖片、字型、鍵盤、預約流程、無 JS 聯絡與 FAQ。不是像素差異比對；未測真機／Safari／Firefox／Lighthouse。
- 本地驗證：TypeScript、ESLint、Next 靜態建置、vinext 開發建置、19/19 內容測試、32/32 瀏覽器版面與 5/5 互動檢查通過；獨立覆審補件完成（限所提供畫面與紀錄）。
- 完整來源、指令、限制與預覽：[交付紀錄](docs/design/2026-10-17-update.md)。正式網站仍由 GitHub Pages 託管，不變更 DNS／Sites 綁定。獨立覆審已完成，使用者已授權覆查通過後合併。部署與正式站驗證結果以 PR / Actions 紀錄為準。

## 專案摘要

- 專案：華兒園精緻幼兒園官方網站
- 正式網域：https://blossomkids.tw
- `www` 網域：https://www.blossomkids.tw
- GitHub：https://github.com/Campcool/blossomkids
- Sites 專案 ID：`appgprj_6a5baa3db6d88191b03834b85e865857`
- 主要語言：繁體中文
- 時區：Asia/Taipei

網站服務範圍包含兩歲專班、幼兒園與國小課後照顧，重點是讓家長快速看懂日程、環境、費用、招生與聯絡資訊。

## GitHub Actions runtime 升級（2026-08-25，Codex）

GitHub Pages 的檢查與部署 workflow 已升至官方 Node 24 世代：`checkout@v7`、
`setup-node@v7`、`upload-pages-artifact@v5`、`deploy-pages@v5`。網站本身仍以 Node 22
建置，未改網站內容或任何對外事實；PR 合併前須等待另一位 AI 覆審與使用者授權。

## 正式託管與網域（2026-07-20 業主最終決定，優先於任何舊描述）

**正式網站由 GitHub Pages 託管**，透過 `.github/workflows/deploy-pages.yml` 在每次 push `main` 時以 `STATIC_EXPORT=1 npx next build` 產出靜態站自動部署。

- GoDaddy DNS：`@` 四筆 A 記錄指向 `185.199.108–111.153`，`www` CNAME 指向 `campcool.github.io`。
- repo Settings → Pages：Source＝GitHub Actions、Custom domain＝`blossomkids.tw`、Enforce HTTPS 開啟。
- 2026-07-20 曾發生：OpenAI Sites 透過 GoDaddy Domain Connect 把 DNS 改走，導致網域回到未打碼舊版。業主已恢復 DNS 並刪除 `_openai-site-verification`（含 .www）與 `_cf-custom-hostname`（含 .www）四筆 TXT 認領記錄。
- ⚠️ **絕對不要**再把本網域綁定到 OpenAI Sites／chatgpt.site 或改走 DNS；chatgpt.site 僅得作為開發預覽，且其上不得保留未去識別的兒童照片。
- 外部驗證工具：手動觸發 `.github/workflows/site-check.yml` 可從 GitHub 主機實測正式站內容與供應者。

## 技術架構

- Next.js 16（正式站以 `output: "export"` 產出純靜態檔）
- React 19
- TypeScript
- vinext／Vite（僅供本機開發與 chatgpt.site 預覽；正式站不使用）
- Iansui 芫荽手寫字體，子集化為 woff2 作為童趣塗鴉標題字

> `worker/`、`db/` 是原 starter 模板留下的 Cloudflare／Sites 檔案，**正式站（GitHub Pages 靜態輸出）完全不使用**。（`drizzle/`、`examples/`、`.openai/hosting.json` 已於 2026-08-16 刪除；`worker/index.ts` 刻意保留，因 Cloudflare Vite plugin 的 RSC 管線需要合法 `config.main`。）`tsconfig.json` 已將它們排除於 `next build` 型別檢查外，請勿在正式頁面 import 這些模組（會引入 `cloudflare:workers` 等靜態站不支援的相依）。

### 部署管線（重要）

- push `main` → `.github/workflows/deploy-pages.yml` 以 `STATIC_EXPORT=1 npx next build` 產出 `out/` → 部署 GitHub Pages。**push 即自動更新正式站，不需另外操作。**
- `next.config.ts` 只在 `STATIC_EXPORT=1` 時啟用 `output: export` 與 `images.unoptimized`；本機 `npm run dev`／vinext 預覽行為不受影響。
- `public/CNAME`（=`blossomkids.tw`）會隨 build 進入 `out/`；與 repo 根目錄 `CNAME` 保持一致。
- `.github/workflows/site-check.yml`（手動觸發）可從 GitHub 主機實測正式站，回報供應者、畢業照檔名、GSC 驗證檔與圖片狀態，用來確認 DNS 有無被改走。

常用指令：

```bash
npm install
npm run dev
npm run build
npm test
npm run lint
```

Node.js 需求：`>=22.13.0`。

## 重要目錄

```text
app/                         各頁面與全站樣式
components/                  共用頁首、頁尾、圖卡與聯絡元件
lib/site-data.ts             園所電話、地址、地圖、LINE 等共用資料（單一來源）
public/images/               網站照片與課程插圖
public/images/toys/cutouts/  快速分頁用的啟蒙教具／七巧板去背圖示
public/fonts/                Iansui-subset.woff2（子集化標題字型）與 OFL 授權
fonts-src/                   Iansui-Regular.ttf 原始字型（不隨網站發布，供重跑子集用）
scripts/subset-font.py       重新產生字型子集（新增頁面文案後須執行，見下）
tests/                       頁面內容與版面規則測試
.github/workflows/           deploy-pages.yml（正式部署）、site-check.yml（線上實測）
worker/ db/ drizzle/ examples/  starter 模板遺留，正式站不使用（已排除於型別檢查）
```

### 字型子集維護

標題手寫字型只嵌入網站實際用到的字元（約 300KB，原始 TTF 約 9MB）。**新增或大改頁面中文文案後，必須執行 `python3 scripts/subset-font.py` 重新產生 `public/fonts/Iansui-subset.woff2`**，否則新字會退回系統字型顯示。需求：`pip install fonttools brotli`。

主要頁面：

- `/`：首頁
- `/preschool`：幼兒園
- `/after-school`：安親課後
- `/campus`：校園日常
- `/admissions`：招生參觀
- `/parents`：家長專區
- `/about`：關於我們與公開資訊

## 已確立的設計規則

後續修改請維持以下原則：

1. 標題使用童趣手寫感，但內文必須清楚易讀。
2. 中文段落依語意斷句，不可只依容器寬度任意換行。
3. Slogan 使用短句、同層級字級與明確節奏，不要忽大忽小。
4. 桌機快速分頁橫向平均分配；目前區域要稍微放大並清楚標示。
5. 桌機聯絡工具為右側直立浮動列；行動裝置保留底部操作形式。
6. 電話、LINE、預約參觀圖示在所有位置維持同一套視覺。
7. 分頁 favicon 使用去背、放大的七巧板小鳥色塊圖示。
8. 日程、課程與班級內容應搭配可愛且有實際意義的插圖。
9. 避免過高卡片、無意義留白、重複 CTA 與重複文案。
10. 地址需醒目並可開啟 Google 地圖，標示「三和夜市口旁」及「位於三重三和路主要幹道」。

## 已確認的園所資料

- 園所名稱：新北市私立華兒園精緻幼兒園
- 地址：新北市三重區三和路二段 75 號 2 樓
- 電話：(02) 2976-1536
- 地標：三和夜市口旁
- 道路說明：位於三重三和路主要幹道

`lib/site-data.ts` 是共用資料的單一來源。不要在多個元件中各自寫死電話或地址。

### LINE 聯絡與預約表單機制（2026-07-20）

- 目前全站 LINE 入口＝**園長個人 LINE**，ID `18250021`（`site.lineId`／`site.lineHref = https://line.me/ti/p/~18250021`）。
- 預約表單（`components/visit-form.tsx`）送出後不會自動上傳任何資料：在瀏覽器把欄位組成一則訊息並自動複製，家長再以「加園長 LINE 貼上／致電／簡訊」其一送出。
- **升級路徑**：園方若申請 LINE 官方帳號，只要在 `site.lineOaId` 填入 `@ID`，表單會自動改為直接開啟 LINE 聊天視窗並預填訊息（`line.me/R/oaMessage`），無需改其他程式。
- ⚠️ `site.lineId` 只能是華兒園自己的 LINE，不可借用其他事業的帳號。

## 內容狀態與注意事項

網站仍有部分資料標示為「待園方補充」或「待核對」，包括：

- 班級最新名額與候補狀態
- 正式招生年齡與出生年月範圍
- 最新學年度完整收費項目
- 補助、延托、寒暑假與退費規則
- 師資姓名、資格、年資與照片
- 立案字號、保險與最新公開資料
- 正式 LINE 官方帳號

未取得來源前，不要自行臆測或把待確認資料改成已確認事實。

## GitHub 儲存庫完整性提醒

使用 GitHub 網頁上傳 ZIP 時，隱藏檔可能被漏掉。目前請優先確認下列檔案存在：

### ~~`.openai/hosting.json`~~ — 已於 2026-08-16 刪除，**不要重建**

這是 OpenAI Sites starter 模板的遺留物（D1/R2 佔位 binding），已在 commit
`ee67eb4` 隨其他 starter 殘留一併刪除，`vite.config.ts` 也同時移除了對它的匯入。
正式站是 GitHub Pages 靜態輸出，完全不使用 Cloudflare 資源，缺少它不影響建置。

若你從 ZIP 重建 repo 後發現「少了 `.openai/hosting.json`」，那是**正確狀態**，
請勿依本節舊版指示把它加回來。

### `.gitignore`

至少應忽略：

```gitignore
/node_modules
/.npm-cache/
/.next/
/.vinext/
/dist/
/.wrangler/
/.env*
```

不要提交 `.env`、金鑰、登入資訊或其他秘密資料。

## AI 接手流程

Codex、Claude 或其他 AI 接手時，請依序進行：

1. 讀完本文件，再檢查 `git status` 與最近提交。
2. 確認 `.gitignore` 存在（`.openai/hosting.json` 已刪除，見下方「GitHub 儲存庫完整性提醒」，不要重建）。
3. 先閱讀 `lib/site-data.ts`、`app/page.tsx`、`app/globals.css` 與相關共用元件。
4. 保留使用者既有修改，不可用重設或覆寫方式清除不相關變更。
5. 修改文字時全面檢查中文斷句、標點、層級與行動裝置顯示。
6. 修改圖示或圖片時，保持去背、視覺一致與替代文字完整。
7. 修改文案後若動到新中文字元，執行 `python3 scripts/subset-font.py` 重產字型子集。
8. 執行 `STATIC_EXPORT=1 npm run build:static && npm test`，並依變更範圍執行 lint 或瀏覽器檢查。（`npm test` 的斷言讀 `out/`，也就是實際部署的產物，所以必須先建置。`npm run build` 是 vinext 本機開發用的建置，不產出 `out/`。）
9. 提交前確認桌機與行動裝置版面、電話／LINE／地圖連結及 favicon。
10. **push `main` 即自動部署正式站**（GitHub Pages）；不需、也不應手動改 DNS 或綁定 chatgpt.site／OpenAI Sites。部署後可手動觸發 `site-check.yml` 確認線上內容。

## 完成條件

每次交接前至少確認：

- [ ] 主要頁面可正常開啟
- [ ] 桌機與行動裝置沒有明顯溢出或遮擋
- [ ] 中文段落與 Slogan 斷句自然
- [ ] 電話、LINE、預約與地圖連結正確
- [ ] 圖片、字體及 favicon 可正常載入
- [ ] `npm run build` 成功
- [ ] `npm test` 成功
- [ ] 未提交秘密資料或無關檔案
- [ ] 若已發布，正式網域與 `www` 均可使用 HTTPS

## 交接留言格式

AI 完成一輪工作後，請留下簡短紀錄：

```text
日期：YYYY-MM-DD
處理者：Codex／Claude
完成：
- （填寫）

驗證：
- （填寫）

尚待確認：
- （填寫）
```

## 待辦與下一步（2026-07-20）

### 🔑 只有業主／園方能做（AI 勿代做，可提醒）
- [ ] **Google 商家檔案**（最高優先）：business.google.com 建立「華兒園精緻幼兒園」，地址驗證後填營業時間與環境照。對「三重 幼兒園／安親班」在地搜尋效益最大，比官網 SEO 更快見效。
- [ ] **真實園所照片**：教室、遊戲區、活動實拍取代目前示意圖與 placeholder；有孩子入鏡須家長書面授權，AI 可協助眼部打碼。
- [ ] **LINE 官方帳號**（可選）：申請後把 `@ID` 交給 AI 填入 `site.lineOaId`，表單即升級為預填模式。
- [ ] 園方補齊：收費明細、招生年齡／出生年月對照、師資姓名資歷、每週菜單、學期行事曆、常用文件、立案字號、核定人數與負責人核對。
- [ ] Google Search Console：已驗證所有權並提交 sitemap；後續請求首頁建立索引、觀察索引涵蓋率。

### 🟠 AI 可做（等業主決定或有素材後）
- [ ] **隱藏空白區塊（歷史提案；師資與影像已於 2026-10-17 授權，見最新交接）**：目前多頁有整片「待補／待確認」灰標，滿版 placeholder 可能傷害家長信任。建議暫時隱藏無真實內容的區塊，讓上線版看起來完整，待資料到位再逐區打開。（2026-08-16 評估：實作方案已備妥，點一次頭即可執行。）
- [ ] 結構化資料加強：`Preschool` schema 補營業時間、地理座標、服務區域、priceRange（部分需園方確認）。
- [ ] 收到園方資料後，逐項填入並移除對應 `StatusBadge` 待補標示；動到中文文案記得重跑字型子集。

### ⚠️ 絕不可做
- 把 `blossomkids.tw` 綁回 OpenAI Sites／chatgpt.site 或改走 DNS（見「正式託管與網域」段，2026-07-20 曾因此出事）。
- 讓未去識別的兒童照片出現在任何公開位置（正式站、預覽站或 repo）。

---

最後更新：2026-07-20，由 Claude 依 GitHub Pages 正式託管、預約表單、合規與 SEO 現況整理（更正 Codex 原稿中「正式站為 Sites」等已過時描述）。

## 變更紀錄（新條目加在最上面）

### 2026-08-16（Manus，第二輪 100 分制優化）
- 圖片成本優化：幼兒園頁 4 張課程示意圖 PNG（2.4–2.7MB／張，合計約 10MB）重編碼為 WebP（<200KB／張，降幅 >93%），家長第一眼看到的課程頁傳輸量大幅下降。
- Starter 遺留清理：刪除 `.openai/hosting.json`（D1/R2 佔位 binding）、`drizzle/meta/_journal.json`、`examples/d1/`（示範程式碼）、928KB 未被引用的舊 favicon `favicon-tangram-bird.png`。`worker/index.ts` 保留：Cloudflare Vite plugin 的 RSC/SSR 管線要求 `config.main` 指向合法 worker 入口（實測 `undefined` 或空 config 會破壞 RSC build），正式部署（GitHub Pages 靜態輸出）不使用該 worker。
- `vite.config.ts` 簡化：移除 `./.openai/hosting.json` 匯入、佔位資料庫 ID 與 D1/R2 local binding 設定；Cloudflare plugin 僅保留 RSC/SSR 所需設定。
- 測試防護：`/preschool` 新增「課程圖必須為 WebP、不得有 PNG」斷言與「單張圖片 <300KB」預算斷言（`tests/rendered-html.test.mjs`，18 項全綠）；踩坑紀錄——跨行 regex `.*` 會從 WebP 一路匹配到頁尾其他 PNG，斷言需以 `[^"'\s]*` 限域。
- 除錯心得：vinext build 失敗且重裝 node_modules 無效時，優先清 `.vinext` 與 `node_modules/.vite` 快取（含已移除模組的錯誤快取狀態）。
- 驗證：`npm test` 18/18、`npx tsc --noEmit` 通過、防假綠確認（改回 PNG 引用會被抓住）。

### 2026-08-16（Manus）
- 測試擴充：新增 `tests/site-pages.test.mjs`（13 項：7 頁路由 200＋品牌事實斷言、招生表單與收費誠實宣告、隱私頁、JSON-LD、sitemap/robots 產出完整性）；`npm test` 升級為跑全部測試檔（17 項全綠，防假綠驗證通過：破壞 sitemap 內容會被抓住）。
- CI 補強：`.github/workflows/site-check.yml` 新增 push `main`／PR 的 `build-and-test` 檢查（tsc 型別檢查＋靜態輸出 build＋全套測試）；原有 `live-probe`（手動觸發實測正式站）保留不動。
  > ⚠️ **2026-08-17 更正**：原文稱這是「門禁」，但它與 `deploy-pages.yml` 並行、無 `needs` 相依，擋不住部署。真正的門禁已於 2026-08-17 移入 `deploy-pages.yml`，本 workflow 也已拿掉 `push: main`。
- 辯證結論（未動程式碼）：多頁「待補／待確認」灰標依 2026-07-20 業主策略維持現狀，AI 不代業主隱藏或補內容；placeholder 數量未設 CI 斷言，因內容狀態由園方資料決定。

### 2026-07-20（Claude）
- 建立 GitHub Pages 部署管線（STATIC_EXPORT 條件式靜態輸出，vinext 預覽不受影響）；綁定 blossomkids.tw，Source 設為 GitHub Actions。
- 預約表單正式可用：組訊息＋自動複製，提供園長 LINE（ID 18250021，`lib/site-data.ts`）／致電／簡訊三管道；日後填 `lineOaId` 自動升級官方帳號預填。
- 畢業照 13 位孩童眼部遮蔽（改名 `graduation-30-masked.jpg`）；未遮蔽原圖不得再進公開 repo。
- 文案合規：大班移除ㄅㄆㄇ/ABC、「蒙氏」改「啟蒙」、裁罰資訊依業主指示不揭露、內部工作語氣改正式文案。
- 新增 `/privacy` 隱私權頁、robots.txt、sitemap.xml、GSC 驗證檔；字型子集化 9.1MB→300KB（`scripts/subset-font.py`）、OG 圖 2.5MB→144KB。
- 網域事件：OpenAI Sites 曾透過 Domain Connect 改走 DNS，已恢復並刪除相關 TXT 認領記錄（見「正式託管與網域」段）。
- 同步測試 `tests/rendered-html.test.mjs` 至新狀態（打碼圖名、og-v3.jpg、大班文案、woff2 字型、園長 LINE）；`npm test` 3/3 通過。
