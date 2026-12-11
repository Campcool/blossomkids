import { pageMetadata } from "@/lib/page-metadata";
import { SectionNav } from "@/components/section-nav";
import { site } from "@/lib/site-data";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";

export const metadata = pageMetadata("/parents", "家長專區・菜單與園務公告", "三重華兒園家長公告、行事曆、菜單、常用文件與聯絡方式，集中查閱公開園務資訊。");

const menuPreview = [
  { day: "第 1 日", morning: "餛飩湯", lunch: "白飯、馬鈴薯佐雞肉、蝦仁炒蛋、時蔬、蘿蔔貢丸湯、水果", afternoon: "海帶芽毛豆粥" },
  { day: "第 2 日", morning: "銀魚粥", lunch: "地瓜飯、冬瓜佐豆干、番茄炒蛋、時蔬、味噌豆腐湯、水果", afternoon: "香菇米粉湯" },
  { day: "第 3 日", morning: "蘑菇濃湯", lunch: "白飯、滷豬肉豆干、三色炒蛋、時蔬、火鍋湯、水果", afternoon: "銀絲卷" },
  { day: "第 4 日", morning: "鮮肉細粉", lunch: "稀飯、黃瓜雞絲、炒豆包、時蔬、紫菜蛋花湯、水果", afternoon: "關東煮" },
  { day: "第 5 日", morning: "瘦肉粥", lunch: "蛋炒飯、玉米佐四色、豆芽炒火腿、時蔬、火鍋湯、水果", afternoon: "仙草粉條湯" },
];

export default function ParentsPage() {
  return (
    <>
      <PageHero eyebrow="FOR FAMILIES" title="消息不漏接｜資料隨手找" description="菜單、行事曆、園務公告與常用文件，都集中在同一頁。" note="公開頁面不刊登孩子姓名、健康、出缺席與個別學習紀錄。" action={{ href: "#meals", label: "查看餐點預覽" }} />
      <SectionNav items={[{ href: "#calendar", label: "行事消息" }, { href: "#meals", label: "每日餐點" }, { href: "#documents", label: "常用文件" }, { href: "#communication", label: "親師溝通" }]} />
      <div id="page-content">
        <section className="section updates-section toy-section toy-rainbow" id="calendar">
          <div className="container">
            <SectionHeading eyebrow="LATEST UPDATES" title="學期消息｜先看適用日期" description="以下為已取得的 115 上學期參考；當月活動、放假及異動，請依園方最新通知。" />
            <div className="notice-grid">
              <article className="notice-feature"><span>開學資訊</span><time dateTime="2026-08-03">2026.08.03</time><h3>115 學年度上學期開學</h3><p>此為 115 學年度上學期歷史資訊，適用學期為 115 上學期；最新名額、日期與參觀安排請直接洽詢園方。</p><StatusBadge>115 上學期・歷史資訊</StatusBadge></article>
              <article><span>健康照顧</span><time dateTime="2026-08-25">2026.08.25</time><h3>發展檢測與視力檢查</h3><p>期初身高體重、幼兒發展檢測與視力檢查依行事曆安排。</p><StatusBadge>行事曆已取得</StatusBadge></article>
              <article><span>寢具清潔</span><time>每月公告</time><h3>棉被清洗日</h3><p>原則上約每兩週安排一次，實際日期請依園方當月通知準備。</p><StatusBadge>家長請留意通知</StatusBadge></article>
            </div>
          </div>
        </section>

        <section className="section meal-page toy-section toy-tablets" id="meals">
          <div className="container">
            <SectionHeading eyebrow="REFERENCE MENU" title="參考菜單｜先看五日預覽" description="以下為歷史資料整理的參考菜單，不是本週或今日菜單。當月菜單以園所現場公告為準，過敏原與安親供餐請另向園方確認。" />
            <div className="monthly-menu">
              <div className="menu-controls"><span>上午點心</span><strong>參考菜單・前 5 日預覽（歷史資料）</strong><span>下午點心</span></div>
              <p id="menu-scroll-hint" className="family-help">窄螢幕可左右捲動查看完整餐點。</p>
              <div className="menu-table-scroll" role="region" aria-label="五日餐點輪流表" aria-describedby="menu-scroll-hint" tabIndex={0}>
                <table className="menu-preview">
                  <caption className="sr-only">參考菜單，前五日預覽，非日期菜單，當月菜單以園所現場公告為準</caption>
                  <thead><tr><th scope="col">輪流日</th><th scope="col">上午點心</th><th scope="col">午餐</th><th scope="col">下午點心</th></tr></thead>
                  <tbody>
                    {menuPreview.map((meal) => <tr key={meal.day}><th scope="row">{meal.day}</th><td>{meal.morning}</td><td>{meal.lunch}</td><td>{meal.afternoon}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <div className="menu-meta"><span>參考菜單，當月菜單以園所現場公告為準</span><span>每日午餐含水果</span><span>肉類採用國產豬、牛肉</span><span>完整輪流表待正式版本確認</span></div>
            </div>
          </div>
        </section>

        <section className="section soft-section documents-section toy-section toy-shapes" id="documents">
          <div className="container">
            <SectionHeading eyebrow="DOWNLOADS" title="常用文件｜確認版本再索取" description="以下文件尚未提供公開下載；請向園方索取最新版，不以暫行資料代替正式文件。" />
            <div className="download-list">
              {[
                ["學期行事曆", "115 上學期資料已取得", "正式版本確認中"],
                ["新生入園準備清單", "用品清單已取得", "內容核對中"],
                ["家長手冊", "115 上學期暫行版已取得", "正式版本確認中"],
                ["託藥單", "須配合家長同意書使用", "表單待上傳"],
                ["接送人變更申請", "園方指定流程", "表單待上傳"],
                ["收退費辦法", "115 學年度資料已取得", "實際金額以現場詢問為主"],
              ].map(([title, meta, status]) => <div key={title}><span className="file-mark">文件</span><div><h3>{title}</h3><p>{meta}</p></div><StatusBadge>{status}</StatusBadge></div>)}
            </div>
            <p className="family-help">需要託藥或變更接送人時，先與園方確認指定表單及辦理方式。</p>
            <a className="button" href={site.phoneHref}>致電索取最新版文件</a>
          </div>
        </section>

        <section className="section privacy-section toy-section toy-cylinders" id="communication">
          <div className="container info-grid compact-info">
            <div><p className="eyebrow">PRIVACY & COMMUNICATION</p><h2>公開資訊清楚<br />個人資料守好</h2><p>健康、出缺席、學習紀錄與聯絡簿，只在園方指定的個別管道傳送。</p><a className="button" href={site.phoneHref}>致電園方 {site.phoneDisplay}</a><a className="text-link" href={site.lineHref} target="_blank" rel="noreferrer">開啟園長 LINE</a></div>
            <div className="policy-list"><div><strong>一般公告</strong><p>官網與園方正式社群</p></div><div><strong>個別聯繫</strong><p>請直接致電園方，確認適用的個別聯繫方式</p></div><div><strong>照片使用</strong><p>書面授權、可撤回與下架流程</p></div><div><strong>資料保存</strong><p>期限、用途與刪除方式待補</p></div></div>
          </div>
        </section>
      </div>
    </>
  );
}
