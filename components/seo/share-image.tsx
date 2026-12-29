import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { claimById } from "@/content/claims";
import { profile } from "@/content/profile";
import { sourceById } from "@/content/sources";

export const shareSize = { width: 1200, height: 630 };

/** Light tokens from app/globals.css. An image can't read CSS variables. */
const color = {
  page: "#ffffff",
  ink: "#23262b",
  evidence: "#ece6da",
  evidenceInk2: "#5c564b",
  trace: "#1f4fd8",
};

const font = await readFile(join(process.cwd(), "fonts/share-image-sans.ttf"));

/** Where the sand begins, and the two ends of the line. */
const edge = 748;
const left = 64;
const from = { x: left, y: 548 };
const to = { x: edge + 44, y: 112 };

/** The claim and the first source behind it. */
function shareEvidence(claimId: string) {
  const claim = claimById[claimId];
  const source = sourceById[claim.sources[0]];
  return { claim, source };
}

/** The same image in words, for its alt text. */
export function shareAlt(title: string, claimId: string) {
  const { claim, source } = shareEvidence(claimId);
  return `${title} A claim, "${claim.short}", joined by a line to its source, "${source.title}".`;
}

/** One claim on white, one source on sand, one line between them. */
export function shareImage({ title, claimId }: { title: string; claimId: string }) {
  const { claim, source } = shareEvidence(claimId);
  const titleSize = title.length < 9 ? 116 : title.length < 32 ? 78 : 70;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: color.page, color: color.ink, fontFamily: "Share Image Sans" }}>
        <div style={{ position: "absolute", left: edge, top: 0, width: shareSize.width - edge, height: "100%", background: color.evidence }} />

        <div style={{ position: "absolute", left, top: 56, fontSize: 30, letterSpacing: -0.3 }}>{profile.name}</div>
        <div style={{ position: "absolute", left, top: 136, width: 640, fontSize: titleSize, lineHeight: 1.04, letterSpacing: titleSize * -0.022 }}>
          {title}
        </div>
        <div style={{ position: "absolute", left, bottom: shareSize.height - from.y + 14, width: 610, fontSize: 28, lineHeight: 1.2, letterSpacing: -0.3 }}>
          {claim.short}
        </div>

        <svg width={shareSize.width} height={shareSize.height} viewBox={`0 0 ${shareSize.width} ${shareSize.height}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <path
            d={`M${from.x} ${from.y}H${edge - 124}C${edge - 20} ${from.y} ${edge - 64} ${to.y} ${to.x} ${to.y}`}
            fill="none"
            stroke={color.trace}
            strokeWidth={6}
          />
          <circle cx={to.x} cy={to.y} r={11} fill={color.trace} />
        </svg>

        <div style={{ position: "absolute", left: to.x + 32, top: to.y - 22, width: 330, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, lineHeight: 1.15, letterSpacing: -0.4 }}>{source.title}</div>
          <div style={{ marginTop: 16, fontSize: 23, lineHeight: 1.35, color: color.evidenceInk2 }}>{source.detail}</div>
          {claim.limit ? (
            <div style={{ display: "flex", flexDirection: "column", marginTop: 32, fontSize: 23, lineHeight: 1.35 }}>
              <div>What this does not show</div>
              <div style={{ marginTop: 6, color: color.evidenceInk2 }}>{claim.limit}</div>
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...shareSize, fonts: [{ name: "Share Image Sans", data: font, weight: 400, style: "normal" }] },
  );
}
