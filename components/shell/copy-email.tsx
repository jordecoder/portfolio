"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Email links do nothing on many work computers, so the address can be copied too. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const words = { idle: "Copy address", copied: "Copied", failed: "Select it to copy" }[state];
  const Icon = state === "copied" ? Check : Copy;
  // The announcement sits outside the button: a live region inside one takes away the button's name.
  return (
    <>
      <Button look="line" onClick={copy} data-needs-js className="min-w-[10.5rem]">
        <span key={state} className="swap-in inline-flex items-center gap-2">
          <Icon aria-hidden="true" size={16} strokeWidth={2} />
          {words}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {state === "idle" ? "" : words}
      </span>
    </>
  );
}
