// homun.app/engramma/install.sh — the script is written at build time from the
// version of src/data/engramma.mjs, so the site and the install say one number.
import { ENGRAMMA_RELEASE } from "../../data/engramma.mjs";
import { engrammaInstallScript } from "../../data/engramma-install.mjs";

export function GET() {
	return new Response(engrammaInstallScript(ENGRAMMA_RELEASE), {
		headers: { "Content-Type": "text/x-shellscript; charset=utf-8" },
	});
}
