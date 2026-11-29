/** Public context only. Never put a family's draft into a navigation URL. */
export const visitServices = [
  { slug: "preschool", label: "幼兒園" },
  { slug: "after-school", label: "安親／課後照顧" },
  { slug: "holiday", label: "寒暑假活動" },
  { slug: "explore", label: "還不確定，想先參觀" },
] as const;

export function visitHref(service?: string) {
  const match = visitServices.find((item) => item.slug === service);
  return match ? `/admissions?service=${match.slug}#visit-form` : "/admissions#visit-form";
}
