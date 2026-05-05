import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Blast Radius Analyzer",
  description: "Map what each API key can access. Scan your codebase and infrastructure to visualize the blast radius of every API key."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="26582201-7254-4aa9-95fb-33a53d036ef5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
