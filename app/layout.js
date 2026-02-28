import "./globals.css";

export const metadata = {
  title: "MoMA Lens",
  description: "NYU SPS × MoMA",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: "#0A0A0A" }}>{children}</body>
    </html>
  );
}
