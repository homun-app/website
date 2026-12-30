// The first public version of Totum: the ONLY place that holds its date. The countdown and
// every sentence with the date on /totum/, /it/totum/ and the download pages read it here.
//
// - `date` is the day it comes out, YYYY-MM-DD; the countdown ends at midnight in Italy.
// - `out` stays false until it can really be downloaded. When the day comes and `out` is
//   still false, the pages say "any moment now" instead of counting below zero.
export const TOTUM_RELEASE = {
	date: "2027-01-15",
	utcOffset: "+01:00",
	out: false,
};

export const totumReleaseTime = () => Date.parse(`${TOTUM_RELEASE.date}T00:00:00${TOTUM_RELEASE.utcOffset}`);

/** "15 January 2027" / "15 gennaio 2027". */
export const totumReleaseDay = (lang) =>
	new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${TOTUM_RELEASE.date}T12:00:00Z`));
