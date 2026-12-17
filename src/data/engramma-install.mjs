// homun.app/engramma/install.sh: the short install of Engramma. It runs the
// release installer of the version in ENGRAMMA_RELEASE (its sha256 check and
// its receipt stay the release's), then hands the terminal to
// `engramma setup`, which walks through memory, assistants and model.
//
// `curl … | sh` feeds the script to sh through a pipe, so the setup reads
// its keys from /dev/tty; with no terminal (CI, a container) it says the
// command to run and exits 0. Arguments after `sh -s --` go to the release
// installer, except --no-setup; ENGRAMMA_NO_SETUP=1 skips the setup too.
//
// Served from src/pages/engramma/install.sh.ts; scripts/check-engramma.mjs
// runs it with sh -n and checks the address against ENGRAMMA_RELEASE.
export function engrammaInstallScript({ version, installerUrl }) {
	return `#!/bin/sh
# Engramma ${version}: install, then the guided setup.
#   curl -LsSf https://homun.app/engramma/install.sh | sh
# Arguments after \`sh -s --\` go to the release installer; --no-setup (or
# ENGRAMMA_NO_SETUP=1) installs without the setup.
set -eu

installer="${installerUrl}"
setup=1
[ -n "\${ENGRAMMA_NO_SETUP:-}" ] && setup=0

# keep every argument for the installer but --no-setup
n=$#
for arg in "$@"; do
	if [ "$arg" = "--no-setup" ]; then setup=0; else set -- "$@" "$arg"; fi
done
shift "$n"

# A previous installation can own an active v1 registry. Do not start setup
# automatically on it. Custom roots still need an explicit operator check.
if [ -e "$HOME/.engramma" ] || [ -e "\${CARGO_HOME:-$HOME/.cargo}/bin/engramma" ] || command -v engramma >/dev/null 2>&1; then
  echo "Existing installation detected. Stop clients and review https://homun.app/docs/engramma/install/#upgrading-a-v1-archive before upgrading." >&2
  if [ "$setup" = 1 ]; then
    echo "After review, use --no-setup to install only the binary." >&2
    exit 1
  fi
fi

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
curl --proto '=https' --tlsv1.2 -LsSf "$installer" -o "$tmp"
sh "$tmp" "$@"

# the binary where the installer put it: the PATH of this shell is not
# updated yet
bin="\${CARGO_HOME:-$HOME/.cargo}/bin/engramma"
if [ ! -x "$bin" ]; then
	echo "engramma was not found at $bin: open a new terminal and run: engramma setup" >&2
	exit 1
fi

if [ "$setup" = 1 ] && ( : </dev/tty >/dev/tty ) 2>/dev/null; then
	echo
	exec "$bin" setup </dev/tty >/dev/tty 2>&1
fi
if [ "$setup" = 1 ]; then
  echo "Installed. Run: $bin setup"
else
  echo "Installed $bin without setup. Check archive compatibility before starting."
fi
`;
}
