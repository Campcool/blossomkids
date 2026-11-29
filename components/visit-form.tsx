"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-data";
import { visitServices } from "@/lib/visit-services";

function fieldValue(data: FormData, key: string): string {
  return String(data.get(key) ?? "").trim();
}

function composeMessage(data: FormData): string {
  const lines = [
    `您好，我想預約參觀${site.shortName}：`,
    `・家長姓名：${fieldValue(data, "parentName")}`,
    `・聯絡電話：${fieldValue(data, "phone")}`,
    `・孩子出生年月：${fieldValue(data, "birthMonth")}`,
    `・想了解的服務：${fieldValue(data, "service")}`,
    `・希望聯絡時段：${fieldValue(data, "contactTime") || "不限"}`,
  ];
  const startMonth = fieldValue(data, "startMonth");
  if (startMonth) lines.push(`・預計入學時間：${startMonth}`);
  const message = fieldValue(data, "message");
  if (message) lines.push(`・想先詢問：${message}`);
  lines.push("（此訊息由官網預約表單產生）");
  return lines.join("\n");
}

async function copyText(text: string, isCurrent: () => boolean): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    if (!isCurrent()) return false;
    const previousFocus = document.activeElement;
    const helper = document.createElement("textarea");
    try {
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      helper.remove();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    }
  }
}

export function VisitForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const previewRef = useRef<HTMLHeadingElement>(null);
  const copyVersion = useRef(0);
  const copyLock = useRef(false);
  const [composed, setComposed] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);

  useEffect(() => {
    // Only an explicit, allowlisted public service may prefill an empty choice.
    const service = new URLSearchParams(window.location.search).get("service");
    const match = visitServices.find((item) => item.slug === service);
    const field = formRef.current?.elements.namedItem("service");
    if (match && field instanceof RadioNodeList && !field.value) field.value = match.label;
    return () => { copyVersion.current += 1; };
  }, []);

  useEffect(() => {
    if (composed !== null) previewRef.current?.focus();
  }, [composed]);

  async function copyMessage(message: string) {
    if (copyLock.current) return;
    const version = ++copyVersion.current;
    copyLock.current = true;
    setCopied(false);
    setCopying(true);
    const result = await copyText(message, () => version === copyVersion.current);
    if (version !== copyVersion.current) return;
    copyLock.current = false;
    setCopying(false);
    setCopied(result);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (copyLock.current) return;
    const message = composeMessage(new FormData(event.currentTarget));
    // A future school-owned OA keeps the existing direct-message contract.
    if (site.lineOaId) {
      const oaId = site.lineOaId.startsWith("@") ? site.lineOaId : `@${site.lineOaId}`;
      window.location.href = `https://line.me/R/oaMessage/${encodeURIComponent(oaId)}/?${encodeURIComponent(message)}`;
      return;
    }
    setComposed(message);
    void copyMessage(message);
  }

  function editMessage() {
    copyVersion.current += 1;
    copyLock.current = false;
    setCopying(false);
    setCopied(false);
    setComposed(null);
    // The form remains mounted, so every field and the consent choice survive.
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('[name="parentName"]')?.focus());
  }

  const smsHref = composed ? `sms:${site.phoneHref.replace("tel:", "")}?body=${encodeURIComponent(composed)}` : "";
  return <>
    <noscript>
      <style>{`.visit-workflow { display: none !important; }`}</style>
      <div className="family-nojs"><h3>直接聯絡園方安排參觀</h3><p>訊息整理需要 JavaScript。可直接致電或加入園長 LINE，確認班別、費用與參觀時間。</p><a href={site.phoneHref}>致電 {site.phoneDisplay}</a><a href={site.lineHref}>加入園長 LINE（{site.lineId}）</a></div>
    </noscript>
    <div className="visit-workflow">
      <div hidden={composed !== null}>
        <form ref={formRef} className="visit-form bk-service-form" onSubmit={handleSubmit}>
          <fieldset className="bk-service-options" aria-describedby="bk-service-hint">
            <legend>想了解的服務 <span>*</span></legend>
            <p className="bk-service-hint" id="bk-service-hint">請選一項，也可以先參觀再決定。</p>
            <div className="bk-service-grid">
              {visitServices.map(({ slug, label }) => (
                <label className="bk-service-card" key={slug}>
                  <input type="radio" name="service" value={label} required />
                  <span className="bk-service-dot" aria-hidden="true" />
                  <span className="bk-service-title">{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field-grid">
            <label>家長姓名 <span>*</span><input name="parentName" required autoComplete="name" placeholder="請輸入姓名" /></label>
            <label>聯絡電話 <span>*</span><input name="phone" required type="tel" autoComplete="tel" placeholder="09xx-xxx-xxx" /></label>
            <label>孩子出生年月 <span>*</span><input name="birthMonth" required type="month" /></label>
            <label>希望聯絡時段<select name="contactTime" defaultValue="不限"><option>不限</option><option>09:00–12:00</option><option>13:00–17:00</option><option>17:00–19:00</option></select></label>
            <label>預計入學時間<input name="startMonth" type="month" /></label>
          </div>
          <label>想先詢問的事情<textarea name="message" rows={4} placeholder="例如：接送、供餐、候補名額或孩子需要特別協助的地方（請勿填寫醫療等敏感資料）" /></label>
          <label className="consent-field"><input type="checkbox" required /><span>我同意園方僅為回覆本次預約而使用以上資料，並已閱讀<a href="/privacy" target="_blank" rel="noreferrer">隱私權說明</a>。 *</span></label>
          <button className="button" type="submit">整理預約訊息</button>
          <p className="form-note">資料只留在目前頁面，不會自動上傳或送達；關閉或重新載入頁面後需重新填寫。整理好訊息後，請自行透過 LINE、電話或簡訊向園方確認。</p>
        </form>
      </div>
      {composed !== null && <div className="form-success">
        <span aria-hidden="true">✓</span>
        <h3 ref={previewRef} tabIndex={-1}>預約訊息已整理好</h3>
        <p className="family-copy-status" role="status" aria-live="polite">{copying ? "正在複製訊息…" : copied ? "已複製，尚未傳送給園方。" : "尚未複製。可重試，或選取下方完整訊息手動複製。"}</p>
        <p>加園長 LINE（ID：{site.lineId}）後貼上並自行傳送；收到園方回覆、確認時間後，才完成參觀安排。</p>
        <textarea className="composed-message" readOnly rows={8} value={composed} aria-label="預約訊息內容" />
        <div className="button-row">
          <button className="button button-ghost" type="button" disabled={copying} aria-busy={copying} onClick={() => void copyMessage(composed)}>{copying ? "正在複製…" : copied ? "重新複製訊息" : "複製訊息"}</button>
          <a className="button" href={site.lineHref} target="_blank" rel="noreferrer">開啟 LINE 貼上訊息</a>
          <a className="button button-dark" href={site.phoneHref}>立即致電</a>
          <a className="button button-ghost" href={smsHref}>用簡訊傳送</a>
        </div>
        <button className="text-button" type="button" onClick={editMessage}>返回表單修改</button>
      </div>}
    </div>
  </>;
}
