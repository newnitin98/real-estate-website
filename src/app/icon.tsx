import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #1A4A6B 0%, #2B6CB0 72%, #C8A96E 100%)",
          color: "white",
          borderRadius: 16,
          fontSize: 34,
          fontWeight: 600,
          fontFamily: "Georgia, serif",
        }}
      >
        FP
      </div>
    ),
    size,
  );
}
