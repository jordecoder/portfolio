"use client";

import { useEffect, useState } from "react";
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

  const words = { idle: "Copy the address", copied: "Address copied", failed: "Select it to copy" }[state];
  // The announcement sits outside the button: a live region inside one takes away the button's name.
  return (
    <>
      <Button look="line" onClick={copy} data-needs-js className="min-w-[10.5rem]">
        {words}
      </Button>
      <span role="status" className="sr-only">
        {state === "idle" ? "" : words}
      </span>
    </>
  );
}
