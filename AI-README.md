# AI-README｜華兒園精緻幼兒園官方網站交接文件

## 2026-11-29 家長動線與參觀流程接續

接續既有 PR #6 並合入最新 main `eddcd19`。首頁三種家長入口、家長專區資料狀態與聯絡出口、服務對應參觀連結、表單返回保留與真實複製狀態已實作。設計比較、來源、測試與限制見 [本輪交接](docs/design/2026-11-29-family-journey.md)。費用／名額與隱藏師資／影像規則保留。最終 CI／合併／部署與延後正式連線證據寫在 [PR #6](https://github.com/Campcool/blossomkids/pull/6)，未完成不預稱成功；歷史待審狀態以本輪證據為準。恢復後先讀本摘要與 PR 最終狀態，勿全文重跑已完成檢查。


## 2026-11-27 搜尋曝光優化（本輪）

各頁canonical及本地搜尋／分享資訊。8個公開路由使用共用metadata helper，各頁獨立canonical、title、description、og:url／title／description、Twitter資訊；首頁不在root layout設定canonical，避免子頁被合併首頁。Preschool補穩定#school；依規則重產Iansui字型子集。保留未補師資／照片隱藏及所有招生資料邊界。

基準 `4a89c348ae3733e7333adeb0592edae15cd42349`。Next正式out建置、TypeScript、ESLint、20項內容測試通過；搜尋門禁實際讀8個HTML（處理Next的同名路由資源目錄），非僅首頁。 修改、回退、CI／正式驗證界線及成效待辦見 [本輪交付](docs/search-exposure-2026-11-27.md)。待辦：核對本輪CI／正式新頁，並以GSC及實際營運樣本追蹤。新增正式產物搜尋門禁；未驗排名、AI引用、正式LINE收件或營收。既有歷史待辦按日期保留，本輪授權優先。


> 本倉庫的完整交接文件是 `README.md`（Codex × Claude × Manus 共同維護的 AI-readme）。本檔案是**供 AI 快速定位的索引與最新狀態快照**：接手者讀完本檔後，應完整閱讀 `README.md` 再動手。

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

## 2026-08-25 GitHub Actions Node 24 runtime（Codex）

workflow 已升至 `checkout@v7`、`setup-node@v7`、`upload-pages-artifact@v5`、
`deploy-pages@v5`；Pages 上傳 Action 內部使用 `upload-artifact@v7`。網站建置仍使用
Node 22，本輪未改招生事實、電話、LINE、GA4、案例或照片。完整紀錄同步在 `README.md`。

## 2026-08-24 手機 UI/UX 優化（Codex，待審查）

- 分支：`codex/ui-polish-blossomkids-2026-08-24`，從遠端 `main` 的 `304c0cb` 開出；不得未經使用者同意合併。
- 手機隱藏 32px utility bar，移除 sticky header 內重複的電話／LINE 圓鈕；保留底部三項 contact dock，避免同一操作在上下各出現一次。390x844 實測 sticky header 高 121px（優化前約 159px）。
- 手機 H1 改用 3rem／420px 以下 2.65rem 的穩定 breakpoint 尺寸，不再隨 viewport 連續縮放。
- 首頁、幼兒園作息與全站 page map 的裝飾圖改用 Next `Image` 並提供 intrinsic width/height，降低載入版面位移。
- 使用者表示真實園所照後續提供；本輪未替換照片、未改園所事實、電話、LINE、GA4 或招生資料。同步更新 `DESIGN.md` 的單一行動聯絡面與字級規則。
- 驗證：ESLint、`STATIC_EXPORT=1 npm run build:static`、`npm test` 19/19、`git diff --check` 全綠；390x844 首頁與 `/preschool`、1440x1000 桌機實際渲染皆無水平溢位與 console error/warning。

## 專案現況（2026-08-16 快照）

| 項目 | 狀態 |
|---|---|
| 正式網域 | https://blossomkids.tw / https://www.blossomkids.tw，**GitHub Pages 託管**（GoDaddy DNS A 記錄） |
| 技術棧 | Next.js 16（`STATIC_EXPORT=1` 靜態輸出）＋React 19＋TS，vinext/Vite 僅本機開發 |
| 主要頁面 | 7 頁：`/` `/preschool` `/after-school` `/campus` `/admissions` `/parents` `/about` |
| 測試基線 | `npm test` **19 項全綠**，斷言對象＝`out/`（正式部署產物），防假綠已實測 |
| CI | `deploy-pages.yml` 是**唯一的門禁**：tsc → build → test → upload → deploy 同一條相依鏈；`site-check.yml` 只跑 PR 與手動線上實測 |
| 滿分制評分 | **96**（業主內容天花板：灰標待補、視覺回歸測試空缺） |
| 最新 commit | 2026-08-17（Claude 交叉複驗：門禁與測試對象修正） |

## 最近修改方向與進度（兩輪迭代紀錄）

**第一輪（2026-08-16，commit `5379b94`）**：安全網從 0 到 1。新增 `tests/site-pages.test.mjs` 13 項（7 頁路由 200、品牌事實斷言、招生表單誠實宣告、JSON-LD、sitemap/robots 完整性）；`npm test` 升級為全套 17 項；`site-check.yml` 新增 push/PR 的 build-and-test 檢查（tsc＋靜態輸出 build＋全測）。
> ⚠️ **2026-08-17 更正**：原文寫「門禁保證『綠才可上線』」，這句不成立。當時的
> tsc/build/test 在 `site-check.yml`，那支 workflow 與 `deploy-pages.yml` **並行**、
> 彼此沒有 `needs` 相依，測試紅了站還是照上。且測試讀的是 vinext 的 `dist/`，
> 不是實際部署的 `out/`。兩項都已於 2026-08-17 修正（見下方第三輪）。

**第二輪（2026-08-16，commit `ee67eb4`，100 分制優化）**：
1. **圖片成本**：`/preschool` 課程頁 4 張 PNG（2.4–2.7MB/張）轉 WebP（<200KB/張，傳輸量降 93%+）。
2. **Starter 遺留清理**：刪 `.openai/`（除 `hosting.json` 見下方警告）、`drizzle/examples/`、928KB 舊 favicon；`worker/index.ts` **刻意保留**（Cloudflare Vite plugin RSC 管線需要合法 `config.main`，實測 `undefined` 會破壞 build）。
3. **vite.config.ts 簡化**：移除 hosting.json 匯入、佔位 DB ID 與 D1/R2 bindings（正式站不用 Cloudflare）。
4. **測試斷言**：課程圖必須 WebP、單圖 <300KB 預算斷言。

**第三輪（2026-08-17，Claude 交叉複驗）**：修正前兩輪的兩個結構性問題，兩者都
讓「全綠」與「安全」脫鉤。

1. **門禁改成真的門禁**。tsc + build + test 移進 `deploy-pages.yml` 的 `build` job，
   排在 `upload-pages-artifact` 之前。任一失敗 → 走不到 upload → `deploy`
   因 `needs: build` 不執行 → 線上維持前一版。檢查必須跟 upload 在同一條相依鏈上，
   放在另一支並行的 workflow 裡不叫門禁。
2. **測試對象改成 `out/`**。原本 `render()` 匯入 `dist/server/index.js`，那是
   vinext/Vite 的 Worker SSR bundle——本檔自己就寫著「vinext/Vite 僅本機開發」。
   全部 11 項頁面斷言驗的都是不會上線的產物，真正部署的 `out/` 從未被檢查。
   新增 `tests/_render.mjs` 統一從 `out/` 讀靜態匯出的 HTML，兩支測試檔共用。
   同時新增一條防呆斷言：`out/index.html` 不存在或為空就失敗，避免哪天又
   靜默改回測別的東西。
3. `npm test` 不再自己跑 `vinext build`（Codex 指出的重複建置）。改為純跑測試，
   由 CI 先 `STATIC_EXPORT=1 next build` 產出 `out/`。本機要跑測試前也需先建置：
   `STATIC_EXPORT=1 npm run build:static && npm test`。
4. `site-check.yml` 拿掉 `push: main`（同一次推送已由門禁跑過），改為只服務 PR
   與手動線上實測；PR path filter 補上 `worker/**`、`db/**`、`drizzle.config.ts`
   （不進正式站，但會影響 vinext build 與型別檢查）。
5. 驗證：19 項全綠（原 18 項＋新防呆 1 項）；防假綠實測——移走 `out/` 後
   `npm test` exit 1、35 項報錯，還原後 exit 0。

**滿分制重評扣分項（刻意保留，均有對沖）**：
- 多頁「待園方補充」灰標＝業主策略（誠實標記），方案已備妥，園方點一次頭即可隱藏。
- 視覺回歸測試空缺（下一輪建 Playwright 網後補）。

## 接手注意事項（必讀，詳細在 README.md）

1. **推 main 即部署正式站**，且 `deploy-pages.yml` 會先跑 tsc + build + `npm test`
   （19 項），不過不上線。本機跑測試前要先 `STATIC_EXPORT=1 npm run build:static`，
   因為斷言讀的是 `out/`。
2. **改中文文案後必跑 `python3 scripts/subset-font.py`** 重產字型子集（否則新字退回系統字型）。
3. **⚠️ 絕對不要把 blossomkids.tw 綁回 OpenAI Sites／chatgpt.site 或改 DNS**——2026-07-20 曾因此網域回到未打碼舊版。
4. **⚠️ 未去識別的兒童照片不可進任何公開位置**（正式站、預覽站或 repo）。
5. **vinext build 失敗且重裝 node_modules 無效時**：先清 `.vinext` 與 `node_modules/.vite` 快取（含已移除模組的錯誤快取狀態）。
6. **`.openai/hosting.json` 已刪**：README.md 該段已於 2026-08-17 一併更正
   （原本三處要求「確認它存在」，照做會重建一個被刻意刪除的檔案）。
7. 跨行 regex 陷阱：斷言 `/curriculum/.*\.png` 會從 WebP 匹配到頁尾其他 PNG，須用 `[^"'\s]*` 限域。
8. **測試讀的是 `out/`（`next build` 靜態匯出），不是 `dist/`（vinext）**。
   兩條建置管線都存在，但只有 `out/` 會上線。若日後新增測試，一律從 `out/` 讀；
   `tests/_render.mjs` 已封裝好。另有一條防呆斷言會在 `out/index.html` 不存在
   或為空時失敗，避免哪天又靜默改回測 `dist/`。
9. **`site-check.yml` 不再掛 `push: main`**。同一次推送已由 `deploy-pages.yml`
   的門禁跑過 tsc + build + test，重跑只是重複耗時。該 workflow 保留給 PR
   前置檢查與 `workflow_dispatch` 的線上實測。

## 業主待辦（AI 勿代做，可提醒）

Google 商家檔案（最高優先）、真實園所照片（入鏡需家長書面授權）、LINE 官方帳號（填 `site.lineOaId` 即升級預填表單）、園方資料補齊（收費、招生年齡、師資、立案字號）。

**GSC**：本站已驗證（與 `leakdoctor.tw` 共用驗證碼 `google00a268e494d7ca7a`，
驗證檔在 `public/google00a268e494d7ca7a.html`，**不要刪**）。sitemap 已於
2026-08-17 提交、狀態成功；當時 GSC 顯示上次讀取為 08-14，會自行重抓。
首頁索引請求仍待業主操作。

---

詳細架構、目錄、設計規則、已確認園所資料與交接流程請見 `README.md` 末尾變更紀錄（新條目在最上）。

最後更新：2026-08-24（Codex 手機 UI/UX 優化，待他方 AI 審查與使用者合併授權）。
