// Copy text to the clipboard, and say whether it worked within a time limit.
//
// navigator.clipboard.writeText can stay pending for good: a clipboard
// manager or a browser extension that sits on the clipboard keeps the promise
// open, with no error. A button that awaits it before showing anything then
// looks dead. So the copy gets a limit: past it, the caller shows the text to
// select by hand, as on a refusal. A late success changes nothing on screen.
export const COPY_LIMIT_MS = 1500;

/** @returns {Promise<boolean>} true when the text is on the clipboard */
export async function copyText(text, limitMs = COPY_LIMIT_MS, clipboard = globalThis.navigator?.clipboard) {
	if (!clipboard?.writeText) return false;
	let timer;
	const late = new Promise((resolve) => { timer = setTimeout(() => resolve(false), limitMs); });
	try {
		return await Promise.race([clipboard.writeText(text).then(() => true, () => false), late]);
	} finally {
		clearTimeout(timer);
	}
}
