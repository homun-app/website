import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";

import { ENGRAMMA_SHORT_INSTALL } from "../../../data/engramma.mjs";
import { copyText } from "../../../scripts/clipboard.mjs";

// The short install from src/data/engramma.mjs: nginx redirects it to the installer of
// the current release (the contract test keeps the two equal).
export const ENGRAMMA_INSTALL_COMMAND: string = ENGRAMMA_SHORT_INSTALL;

export function EngrammaInstallButton({ children = "Get Engramma", size = "sm", ...props }: ButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // The command shows at once: the copy may be slow, refused or never answer.
  async function copy() {
    setCopied(false);
    setOpen(true);
    const copied = await copyText(ENGRAMMA_INSTALL_COMMAND);
    setCopied(copied);
    // Only a copy that worked is tracked: a refusal leaves the command to select by hand.
    if (copied) window.umami?.track("install_copy", { product: "engramma", where: "install_button" });
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <Button {...props} size={size} variant="engramma" onClick={copy}>
          {copied ? <Check /> : <Copy />}{copied ? "Copied" : children}
        </Button>
      </PopoverAnchor>
      <PopoverContent className="terminal-confirmation z-[60] w-[min(360px,calc(100vw-32px))] border-brand-engramma/30 p-5" sideOffset={12}>
        <div aria-live="polite">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-engramma"><Terminal className="size-5" />{copied ? "Copied to clipboard" : "Copy this command"}</p>
          <p className="mt-2 text-sm text-muted-foreground">{copied ? "Paste it into your terminal to install Engramma." : "Clipboard unavailable. Select the command and paste it into your terminal."}</p>
          <code className="mt-4 block select-all break-all rounded-md bg-foreground p-3 font-mono text-xs leading-relaxed text-background">{ENGRAMMA_INSTALL_COMMAND}<span aria-hidden="true" className="terminal-cursor ml-1 inline-block h-3 w-1.5 bg-brand-engramma" /></code>
        </div>
      </PopoverContent>
    </Popover>
  );
}
