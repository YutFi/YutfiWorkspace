import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YutfiWorkspace | My Project Workspace",
  description: "A collection of my projects, development work and technical explorations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.title-bar{width:3rem!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
