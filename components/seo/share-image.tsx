import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { WorkSlug } from "@/content/claims";
import { profile } from "@/content/profile";

export const shareSize = { width: 1200, height: 630 };

/** Light tokens from app/globals.css, as hex because an image can't read CSS variables: tint, three tones, text. */
const tones: Record<WorkSlug, readonly [string, string, string, string, string]> = {
  sentinel: ["#ebf1fa", "#ccdaf0", "#9fb8db", "#6382af", "#3a567f"],
  openquake: ["#faeeea", "#eed2c9", "#d8aa9b", "#a9705e", "#794636"],
  internsearch: ["#e9f4ee", "#c7e0d1", "#96c2a9", "#548f70", "#2a6247"],
  robot: ["#f6f0e7", "#e4d7c0", "#c9b38c", "#987c48", "#6a511e"],
  "agentic-rag": ["#f3eef8", "#dfd4eb", "#c0acd3", "#8d74a4", "#614a75"],
  "analytics-platform": ["#eff2e8", "#d5ddc5", "#afbc93", "#788852", "#4e5c2a"],
  aagis: ["#f9edf2", "#ecd0db", "#d4a7ba", "#a56d85", "#75435a"],
  oraphim: ["#e7f3f7", "#c1dfe8", "#8cbfcf", "#438c9f", "#125f71"],
};
const ink = "#24262b";

const font = await readFile(join(process.cwd(), "fonts/share-image-sans.ttf"));

/** A quiet, fixed pattern: which tone each square takes. */
const pattern = [1, 2, 1, 3, 2, 3, 1, 1, 1, 1, 3, 2, 3, 2, 1, 1];

/** Name, title and one line on the project's tint, with a block of its tones. The home page shows every project's colour. */
export function shareImage({ title, line, slug }: { title: string; line: string; slug?: WorkSlug }) {
  const [tint, , , , text] = tones[slug ?? "sentinel"];
  const squares = slug ? pattern.map((n) => tones[slug][n]) : pattern.map((n, i) => Object.values(tones)[(i * 5 + (i >> 2)) % 8][n]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: tint, color: ink, fontFamily: "Share Image Sans" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700, padding: "64px 0 64px 64px" }}>
          <div style={{ fontSize: 30, color: text }}>{profile.name}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: title.length < 14 ? 92 : 68, lineHeight: 1.05, letterSpacing: -1.8 }}>{title}</div>
            <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.3, color: text }}>{line}</div>
          </div>
        </div>
        <div style={{ position: "absolute", right: 64, top: 125, width: 380, height: 380, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {squares.map((fill, i) => <div key={i} style={{ width: 86, height: 86, borderRadius: 19, background: fill }} />)}
        </div>
      </div>
    ),
    { ...shareSize, fonts: [{ name: "Share Image Sans", data: font, weight: 400, style: "normal" }] },
  );
}
