/** The picture a page declares for shared links, under /public: the product's own, with its
 *  words in the page's language. */
export function shareImage(pathname) {
	const [, italian, product = "homun"] = /^(\/it(?=\/|$))?(?:(?:\/docs)?\/(totum|engramma)(?=\/|$))?/.exec(pathname);
	return `/share/${product}-${italian ? "it" : "en"}.png`;
}
