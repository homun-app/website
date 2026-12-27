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

// A file named in a CHANGELOG (docs/windows.md) is in its repository, not on
// this site: it opens there, at the version the notes speak of.
function repositoryLinks() {
	return (tree, file) => {
		const base = file.data.releaseUrl?.replace("/releases/tag/", "/blob/");
		if (!base) return;
		const visit = (node) => {
			const url = node.url;
			if ((node.type === "link" || node.type === "definition") && url && !/^(?:[a-z][a-z0-9+.-]*:|[/#])/i.test(url)) {
				node.url = new URL(url, `${base}/`).href;
			}
			node.children?.forEach(visit);
		};
		visit(tree);
	};
}

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(repositoryLinks)
	.use(remarkRehype)
	.use(rehypeSanitize)
	.use(rehypeStringify);

export async function renderNotes(markdown = "", releaseUrl = undefined) {
	return String(await processor.process({ value: markdown, data: { releaseUrl } }));
}
