/**
 * GitHub Pages serves each page from its own folder, so the page's address ends in a slash, and it
 * redirects addresses without one. Links add the slash, so search engines see one address for
 * each page. Anything that isn't a page on this site is left alone
 */
export function withTrailingSlash(to: string): string {
  const [, path = '', rest = ''] = /^([^?#]*)(.*)$/s.exec(to) ?? [];
  if (!path.startsWith('/') || path.startsWith('//') || path.endsWith('/')) return to;
  if (/\.[a-z0-9]+$/i.test(path)) return to;
  return `${path}/${rest}`;
}

/**
 * React Router fetches the data for a page whose address ends in a slash from {page}/_.data, so
 * accessibility/highlights.data is copied there. The home page's data is already _.data
 */
export function slashDataFile(dataFile: string): string | undefined {
  const page = dataFile.replaceAll('\\', '/').replace(/\.data$/, '');
  if (page === dataFile || page === '_' || page.endsWith('/_') || /\.[^/]*$/.test(page)) {
    return undefined;
  }
  return `${page}/_.data`;
}
