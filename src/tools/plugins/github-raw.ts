/**
 * GitHub file pages (github.com/<owner>/<repo>/blob/<ref>/<path>) carry the
 * file inside embedded page data, so readable-text extraction keeps only the
 * page chrome ("242 lines", the path) and drops the code. The same file is
 * served as plain text from raw.githubusercontent.com, so web_fetch reads that.
 */
export function githubRawUrl(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com")
    return null;
  const parts = parsed.pathname.split("/").filter(Boolean);
  // owner / repo / blob / ref / path...
  if (parts.length < 5 || parts[2] !== "blob") return null;
  const [owner, repo, , ...rest] = parts;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${rest.join("/")}`;
}
