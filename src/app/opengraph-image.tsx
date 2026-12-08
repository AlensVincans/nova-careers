import { ImageResponse } from "next/og";

export const alt = "Build your future at Nova";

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
                    backgroundColor: "#ffffff",
                    backgroundSize: "150px 150px",
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    textAlign: "center",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "16px",
                    }}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ width: "64px", height: "64px", color: "#FACC15" }}
                    >
                        <path d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07" />
                    </svg>
                    <h1 className="text-4xl font-bold text-white">
                        Build your future at Nova
                    </h1>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}