import { ImageResponse } from "next/og";

// Home screen icon for iPhone and iPad, which do not use the SVG favicon (src/app/icon.svg).
// Same design: white sound bars on the orange-to-rose gradient. iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Bar heights in the 64-unit grid of icon.svg.
const BARS = [16, 36, 26, 12];

export default function AppleIcon() {
  const unit = size.width / 64;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4 * unit,
          background: "linear-gradient(135deg, #f97316, #e11d48)",
        }}
      >
        {BARS.map((height, index) => (
          <div key={index} style={{ width: 8 * unit, height: height * unit, borderRadius: 4 * unit, background: "#fff" }} />
        ))}
      </div>
    ),
    size
  );
}
