import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Browser Form Autopilot – Auto-fill forms across any website",
  description: "Browser extension that learns form patterns and auto-fills personal/business data across websites. Built for freelancers and agency owners who fill 10+ forms weekly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5515d115-ea20-4bbd-83c9-2ebf7651aacb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
