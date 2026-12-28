import assert from "node:assert/strict";
import test from "node:test";
import { readFile, stat } from "node:fs/promises";
import { render, outPath } from "./_render.mjs";

// ── 品牌核心事實（每頁都應一致）───────────────────────────
const brandFacts = [
  /新北市三重區三和路二段75號2樓/,
  /tel:\+886229761536/,
  /line\.me\/ti\/p\/~18250021/,
];

for (const page of [
  "/",
  "/preschool",
  "/after-school",
  "/admissions",
  "/campus",
  "/about",
  "/parents",
]) {
  test(`${page} responds 200 with brand facts`, async () => {
    const response = await render(page);
    assert.equal(response.status, 200, `${page} should respond 200`);
    const html = await response.text();
    assert.ok(html.length > 5_000, `${page} should render substantial HTML`);
    for (const fact of brandFacts) {
      assert.match(html, fact, `${page} should contain ${fact}`);
    }
  });
}

// ── 招生頁：表單與收費誠實宣告 ────────────────────────────
test("admissions has the working visit form and honest fee disclaimer", async () => {
  const html = await (await render("/admissions")).text();
  assert.match(html, /id="visit-form"/, "visit form anchor");
  assert.match(html, /預約參觀/, "form heading");
  assert.match(
    html,
    /實際金額請以現場詢問及園方最新正式文件為準/,
    "fee disclaimer",
  );
  assert.match(html, /收費逐項清楚/, "fee section heading");
  assert.match(html, /04/, "process step count");
});

// ── 隱私頁：隱私權政策存在 ───────────────────────────────
test("privacy policy page exists", async () => {
  const html = await (await render("/privacy")).text();
  assert.equal((await render("/privacy")).status, 200);
  assert.match(html, /隱私權/, "privacy content present");
});

// ── JSON-LD 結構化資料 ──────────────────────────────────
test("homepage carries ld+json structured data", async () => {
  const html = await (await render("/")).text();
  assert.match(html, /application\/ld\+json/);
});

// ── sitemap / robots 靜態產出存在（GitHub Pages 直接提供 out/）───
for (const file of ["sitemap.xml", "robots.txt", "llms.txt"]) {
  test(`${file} produced by build`, async () => {
    await stat(outPath(file));
  });
}

test("sitemap.xml lists the admissions page", async () => {
  const xml = await readFile(outPath("sitemap.xml"), "utf-8");
  assert.match(xml, /admissions/, "admissions page should be listed");
});

// ── 防呆：確認測到的是真的上線產物 ────────────────────────────
// 這套測試曾經掛在 vinext 的 dist/ 上，全綠但驗的不是部署的東西。
// 這一條讓那種錯誤無法再靜默發生。
test("tests run against the deployed static export, not the dev bundle", async () => {
  const html = await (await render("/")).text();
  assert.ok(html.length > 5_000, "out/index.html 必須存在且有內容——若為空，代表沒先跑 STATIC_EXPORT=1 next build");
  await stat(outPath("index.html"));
});

// 未補資料不能只用 CSS 隱藏；靜態 HTML 也不可輸出空照片／師資佔位。
test("public pages omit pending photo and teacher placeholders but keep supplied media", async () => {
  for (const route of ["/", "/preschool", "/campus", "/about"]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /maintenance-slot|人員形象照取得授權後更新|實拍照片候補|活動日期與班級待補/, route);
  }
  const campus = await (await render("/campus")).text();
  for (const filename of ["bedding-storage.png", "stainless-tableware.jpg", "kitchen-screen-door.jpg", "boiled-drinking-water.png", "wash-area.png", "toilet-partitions.png", "graduation-30-masked.jpg"]) {
    assert.ok(campus.includes(filename), `keep supplied photo: ${filename}`);
  }
});

test("llms.txt lists confirmed facts and pending items honestly", async () => {
  const text = await readFile(outPath("llms.txt"), "utf-8");
  assert.match(text, /新北市私立華兒園精緻幼兒園/);
  assert.match(text, /新北市三重區三和路二段75號2樓/);
  assert.match(text, /\(02\) 2976-1536/);
  assert.match(text, /幼兒園48人/);
  assert.match(text, /最後更新日期：2026-12-11/);
  assert.match(text, /收費與退費金額：待園方確認/);
  assert.match(text, /當月菜單以園所現場公告為準/);
});

test("homepage FAQ and parents reference menu are explicit", async () => {
  const home = await (await render("/")).text();
  assert.match(home, /華兒園在哪裡？/);
  assert.match(home, /有延托嗎？延托到幾點？/);
  assert.match(home, /學年度與屆數說明待園方確認/);
  const parents = await (await render("/parents")).text();
  assert.match(parents, /參考菜單，當月菜單以園所現場公告為準/);
  const afterSchool = await (await render("/after-school")).text();
  assert.match(afterSchool, /國小課後照顧/);
  assert.doesNotMatch(afterSchool, /放學有人接/);
});

test("local search landing pages have branded titles and matching visible headings", async () => {
  const checks = [
    ["/", "三重幼兒園・兩歲專班・國小課後照顧｜華兒園", /<h1>三重<br\s*\/?><span>幼兒園<\/span><\/h1>/],
    ["/preschool", "三重幼兒園課程・幼幼班至大班｜華兒園", /<h1><span[^>]*>幼兒園課程<\/span><span[^>]*>幼幼班到大班<\/span><\/h1>/],
    ["/admissions", "三重幼兒園招生・預約參觀｜華兒園", /<h1><span[^>]*>幼兒園招生<\/span><span[^>]*>預約參觀<\/span><\/h1>/],
  ];
  for (const [route, title, heading] of checks) {
    const html = await (await render(route)).text();
    assert.ok(html.includes(`<title>${title}</title>`), route);
    assert.ok(html.includes(`property="og:title" content="${title}"`), route);
    assert.match(html, heading, route);
    assert.match(html, /名額.{0,100}(費用|向園方確認)|費用.{0,100}名額/, route);
    assert.match(html, /三和路二段75號2樓/, route);
  }
  const home = (await (await render("/")).text()).replace(/<script\b[\s\S]*?<\/script>/gi, "");
  const faq = home.match(/<section[^>]*id="parent-questions"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(faq, /href="\/admissions#eligibility"/);
  assert.match(faq, /href="\/admissions#fees"/);
  assert.match(faq, /href="\/preschool#daily-rhythm"/);
  assert.match(faq, /href="https:\/\/maps\.google\.com\//);
  assert.match(faq, /href="tel:\+886229761536"/);
});
