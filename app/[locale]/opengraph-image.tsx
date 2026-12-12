import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "TicketsJet - Compare flights. Skip the markup.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Everything is centred inside the middle 560x560 "safe square" because
// Facebook, WhatsApp and others crop a centred square thumbnail from the image.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#0b1220",
          color: "#ffffff",
          fontFamily: "sans-serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 520,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://ticketsjet.com/icon.png"
            width={192}
            height={192}
            alt="TicketsJet"
            style={{ width: 192, height: 192 }}
          />
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            TicketsJet
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              fontSize: 32,
              color: "#cbd5e1",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            Compare flights. Skip the markup.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
