/** Pages go through the router. Files (/resume.json, the PDF), email and other sites are plain links. */
export function isPage(href: string): boolean {
  const path = href.split(/[?#]/)[0] ?? "";
  return path.startsWith("/") && !path.includes(".");
}
