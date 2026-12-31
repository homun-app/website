/** The picture a page declares for shared links, under /public. The words in the picture are in
 *  the page's language: English pages use the general one until each product has its own. */
export function shareImage(pathname) {
	if (!/^\/it(\/|$)/.test(pathname)) return "/og.png";
	const product = /^\/it(?:\/docs)?\/(totum|engramma)(?:\/|$)/.exec(pathname)?.[1] ?? "homun";
	return `/share/${product}-it.png`;
}
