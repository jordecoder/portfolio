import { jsonResume } from "@/components/resume/json-resume";

export const dynamic = "force-static";

export function GET() {
  return new Response(`${JSON.stringify(jsonResume(), null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
