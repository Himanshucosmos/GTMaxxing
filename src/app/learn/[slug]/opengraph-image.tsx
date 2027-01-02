import { ImageResponse } from "next/og";
import { getLessonBySlug } from "@/data/curriculum";

export const alt = "GTMaxxing Free GTM Engineering Module";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ModuleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  const modNum = lesson ? `MOD ${lesson.number}` : "GTMAXXING";
  const phase = lesson ? lesson.phase.toUpperCase() : "OPEN GTM CURRICULUM";
  const title = lesson ? lesson.title : "Free Go-To-Market Engineering Curriculum";
  const summary = lesson
    ? lesson.summary
    : "20 hands-on modules, 5 live calculators, and 70+ credited operator playbooks.";
  const readTime = lesson ? lesson.readTime : "Free Forever";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          color: "#09090B",
          padding: "56px 64px",
          borderTop: "14px solid #0038C8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                backgroundColor: "#0038C8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: "12px", height: "12px", backgroundColor: "#FFFFFF" }} />
            </div>
            <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              GTMaxxing
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#0038C8",
              color: "#FFFFFF",
              padding: "8px 18px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            {`${modNum} · ${phase}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1020px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#09090B",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.45, color: "#52525B" }}>{summary}</div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E4E4E7",
            paddingTop: "22px",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", color: "#71717A", letterSpacing: "0.08em" }}>
                READ TIME
              </span>
              <span style={{ fontSize: "20px", fontWeight: 700, color: "#0038C8" }}>
                {readTime}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", color: "#71717A", letterSpacing: "0.08em" }}>
                ACCESS
              </span>
              <span style={{ fontSize: "20px", fontWeight: 700, color: "#0038C8" }}>
                100% FREE · NO LOGIN
              </span>
            </div>
          </div>

          <span style={{ fontSize: "22px", fontWeight: 700, color: "#09090B" }}>
            gtmaxxing.org
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
