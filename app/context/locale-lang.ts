export function syncDocumentLang(
  doc: { documentElement: { lang: string } },
  locale: string,
): void {
  doc.documentElement.lang = locale;
}
