import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { cx } from "./cx";
import { isPage } from "./href";

export type ButtonLook = "solid" | "soft" | "line" | "quiet";

const base =
  "press type-small inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-center font-medium " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const looks: Record<ButtonLook, string> = {
  solid: "bg-ink text-page fine-hover:bg-trace fine-hover:text-on-trace",
  soft: "bg-tint text-ink fine-hover:bg-tone-1",
  line: "border border-control text-ink fine-hover:border-ink",
  quiet: "text-ink fine-hover:bg-tint",
};

export const buttonClass = (look: ButtonLook) => cx(base, looks[look]);

export function Button({ look = "solid", className, type = "button", ...rest }: ComponentProps<"button"> & { look?: ButtonLook }) {
  return <button type={type} className={cx(buttonClass(look), className)} {...rest} />;
}

export function LinkButton({
  href,
  look = "solid",
  download,
  className,
  children,
}: {
  href: string;
  look?: ButtonLook;
  download?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const classes = cx(buttonClass(look), className);
  if (download || !isPage(href)) {
    return (
      <a href={href} download={download} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
