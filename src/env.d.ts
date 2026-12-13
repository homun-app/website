// The Umami tracker of the layouts (Base.astro, Site.astro, the docs head) is
// optional: a blocked, unavailable or not yet loaded tracker must be a no-op,
// so every call goes through window.umami?.track(...).
declare global {
	interface Window {
		umami?: {
			track(event: string, data?: Record<string, string>): void;
		};
	}
}

export {};
