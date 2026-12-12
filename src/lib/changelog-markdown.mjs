// The notes of a version, from Markdown to HTML, safely. They come from the
// CHANGELOG.md of other repositories and reach the site through an hourly
// sync that commits on its own: whatever a CHANGELOG holds, the page gets no
// raw HTML (remark-rehype drops it) and no script URL or attribute
// (rehype-sanitize, GitHub's own schema).
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype)
	.use(rehypeSanitize)
	.use(rehypeStringify);

export async function renderNotes(markdown = "") {
	return String(await processor.process(markdown));
}
