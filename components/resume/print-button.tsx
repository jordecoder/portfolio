"use client";

import { Button } from "@/components/ui/button";

export function PrintButton() {
  return (
    <Button look="line" data-needs-js="" onClick={() => window.print()}>
      Print this page
    </Button>
  );
}
