import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";

import { ENGRAMMA_SHORT_INSTALL, ENGRAMMA_WINDOWS_INSTALL } from "../../../data/engramma.mjs";
import { copyText } from "../../../scripts/clipboard.mjs";

// The short install from src/data/engramma.mjs: nginx redirects it to the installer of
// the current release (the contract test keeps the two equal).
export const ENGRAMMA_INSTALLS = {
  unix: { tab: "macOS & Linux", where: "your terminal", command: ENGRAMMA_SHORT_INSTALL as string },
  windows: { tab: "Windows", where: "PowerShell (not as administrator)", command: ENGRAMMA_WINDOWS_INSTALL as string },
} as const;
export type EngrammaSystem = keyof typeof ENGRAMMA_INSTALLS;

/** The visitor's system, in the browser only: the static page shows macOS & Linux. */
export const engrammaSystem = (): EngrammaSystem => (/Windows/.test(navigator.userAgent) ? "windows" : "unix");

/** macOS & Linux, or Windows. */
export function EngrammaSystemSwitch({ system, onChange }: { system: EngrammaSystem; onChange: (system: EngrammaSystem) => void }) {
  return (
    <div aria-label="Your system" className="flex gap-1" role="group">
      {(Object.keys(ENGRAMMA_INSTALLS) as EngrammaSystem[]).map((id) => (
        <button
          aria-pressed={id === system}
          className={`rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${id === system ? "bg-brand-engramma/10 text-brand-engramma" : "text-muted-foreground hover:text-foreground"}`}
          key={id}
          onClick={() => onChange(id)}
          type="button"
        >
          {ENGRAMMA_INSTALLS[id].tab}
        </button>
      ))}
    </div>
  );
}

/** Windows installs the programs only: the setup is a command of its own. */
export function EngrammaWindowsNext() {
  return <>Then open a new terminal and run <code className="font-mono text-foreground">engramma setup</code>.</>;
}

export function EngrammaInstallButton({ children = "Get Engramma", size = "sm", ...props }: ButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [system, setSystem] = useState<EngrammaSystem>("unix");
  const install = ENGRAMMA_INSTALLS[system];

  // The command shows at once: the copy may be slow, refused or never answer.
  async function copy(target: EngrammaSystem) {
    setSystem(target);
    setCopied(false);
    setOpen(true);
    const copied = await copyText(ENGRAMMA_INSTALLS[target].command);
    setCopied(copied);
    // Only a copy that worked is tracked: a refusal leaves the command to select by hand.
    if (copied) window.umami?.track("install_copy", { product: "engramma", where: "install_button" });
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <Button {...props} size={size} variant="engramma" onClick={() => copy(engrammaSystem())}>
          {copied ? <Check /> : <Copy />}{copied ? "Copied" : children}
        </Button>
      </PopoverAnchor>
      <PopoverContent className="terminal-confirmation z-[60] w-[min(360px,calc(100vw-32px))] border-brand-engramma/30 p-5" collisionPadding={16} sideOffset={12}>
        <EngrammaSystemSwitch onChange={copy} system={system} />
        <div aria-live="polite" className="mt-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-engramma"><Terminal className="size-5" />{copied ? "Copied to clipboard" : "Copy this command"}</p>
          <p className="mt-2 text-sm text-muted-foreground">{copied ? `Paste it into ${install.where} to install Engramma.` : `Clipboard unavailable. Select the command and paste it into ${install.where}.`}</p>
          <code className="mt-4 block select-all break-all rounded-md bg-foreground p-3 font-mono text-xs leading-relaxed text-background">{install.command}<span aria-hidden="true" className="terminal-cursor ml-1 inline-block h-3 w-1.5 bg-brand-engramma" /></code>
          {system === "windows" && <p className="mt-3 text-sm text-muted-foreground"><EngrammaWindowsNext /></p>}
        </div>
      </PopoverContent>
    </Popover>
  );
}
