import { copyText } from "./clipboard.mjs";

// The Umami event of a block whose copy button is tracked: data-copy-event
// names it, and every other data-copy-event-<key> is one datum of it
// (data-copy-event-where becomes where, data-copy-event-client becomes
// client). A block without the attribute copies as before, untracked.
function copyEvent(block) {
	const name = block.dataset.copyEvent;
	if (!name) return null;
	const data = {};
	for (const [key, value] of Object.entries(block.dataset)) {
		if (key === "copyEvent" || !key.startsWith("copyEvent") || !value) continue;
		data[key.slice("copyEvent".length).toLowerCase()] = value;
	}
	return { name, data };
}

// Copy buttons of the command and terminal windows. The button copies exactly
// the text the window shows, minus what is only drawn: the `$` prompt of a
// command, which would be pasted into a terminal as a stray character.
export function initCopyButtons() {
	for (const block of document.querySelectorAll("[data-command]")) {
		const button = block.querySelector("[data-copy]");
		const code = block.querySelector("code");
		if (!button || !code || button.dataset.copyReady) continue;
		button.dataset.copyReady = "";
		button.addEventListener("click", async () => {
			// A module script is plain JavaScript: it takes no type annotation.
			const shown = code.cloneNode(true);
			for (const prompt of shown.querySelectorAll("[data-prompt]")) prompt.remove();
			const copied = await copyText(shown.textContent ?? "");
			button.textContent = copied ? "Copied" : "Select and copy";
			// Only a copy that worked is tracked: a refusal, an unavailable
			// clipboard or a timeout leaves the text to select by hand, and
			// analytics must never change what the button does.
			if (copied) {
				const event = copyEvent(block);
				if (event) {
					try {
						window.umami?.track(event.name, event.data);
					} catch {
						// A tracker that throws is a tracker that is not there.
					}
				}
			}
			setTimeout(() => (button.textContent = "Copy"), 1800);
		});
	}
}
