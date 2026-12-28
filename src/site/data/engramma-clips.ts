// The release shown in the clips of the Engramma page. Change it when they are
// recorded again (scripts/capture/app-demo): it is part of their address, so
// the CDN, which keeps a file for hours, does not serve the old ones.
export const CLIPS_VERSION = "0.8.0-beta.9";

export const clip = (file: string) => `/engramma/${file}?v=${CLIPS_VERSION}`;
