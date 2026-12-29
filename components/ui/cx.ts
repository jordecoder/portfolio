/** Joins class names and drops the falsy ones. It does not resolve conflicts between utilities. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
