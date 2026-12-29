import { ImageResponse } from "next/og";

export const alt = "GTMaxxing | Free Go-To-Market (GTM) Engineering Curriculum & Tools";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          borderTop: "12px solid #0038C8",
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
              backgroundColor: "#EEF3FF",
              border: "1px solid #C7D8FF",
              color: "#0038C8",
              padding: "8px 16px",
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            OPEN GTM CURRICULUM / FREE FOREVER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#09090B",
            }}
          >
            Revenue Systems for Builders.
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.4, color: "#52525B" }}>
            Zero-to-Pro Go-To-Market (GTM) engineering: 20 hands-on modules, 5 live tools,
            open-source GitHub repos, and 49 credited creator playbooks.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E4E4E7",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            {[
              { k: "MODULES", v: "20 LIVE" },
              { k: "TOOLS", v: "5 FREE" },
              { k: "VAULT", v: "49 PLAYBOOKS" },
              { k: "PRICE", v: "$0 FOREVER" },
            ].map((stat) => (
              <div key={stat.k} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "13px", color: "#71717A", letterSpacing: "0.08em" }}>
                  {stat.k}
                </span>
                <span style={{ fontSize: "22px", fontWeight: 700, color: "#0038C8" }}>
                  {stat.v}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "#0038C8",
              color: "#FFFFFF",
              padding: "14px 24px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            gtmaxxing.org
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
