"use client";

import { usePathname } from "next/navigation";
import { visitHref } from "@/lib/visit-services";
import Link from "next/link";
import { site } from "@/lib/site-data";
import { ContactIcon } from "@/components/contact-icon";

export function ContactDock() {
  const path = usePathname();
  const parentPage = path === "/parents";
  const href = parentPage ? "/parents#communication" : visitHref(path === "/preschool" ? "preschool" : path === "/after-school" ? "after-school" : undefined);
  return (
    <nav className="contact-dock" aria-label="快速聯絡園所">
      <a className="dock-action dock-phone" href={site.phoneHref} aria-label={`立即致電 ${site.phoneDisplay}`}>
        <ContactIcon type="phone" className="dock-symbol" />
        <span className="dock-copy"><small>招生專線</small><strong>立即致電</strong></span>
      </a>
      <a className="dock-action dock-line" href={site.lineHref} target="_blank" rel="noreferrer" aria-label="加入華兒園 LINE 好友">
        <ContactIcon type="line" className="dock-symbol" />
        <span className="dock-copy"><small>線上聯絡</small><strong>加 LINE 好友</strong></span>
      </a>
      <Link className="dock-action dock-visit" href={href}>
        <ContactIcon type="visit" className="dock-symbol" />
        <span className="dock-copy"><small>{parentPage ? "親師聯繫" : "到園了解"}</small><strong>{parentPage ? "聯絡園方" : "預約參觀"}</strong></span>
      </Link>
    </nav>
  );
}
