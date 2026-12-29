import { Fragment } from "react";
import { Mono } from "@/components/ui/mono";

/** A reason code exactly as recorded. On a narrow screen it wraps after an underscore, not in the middle of a word. */
export function ReasonCode({ code, className }: { code: string; className?: string }) {
  const parts = code.split("_");
  return (
    <Mono className={className}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <>_<wbr /></>}
        </Fragment>
      ))}
    </Mono>
  );
}
