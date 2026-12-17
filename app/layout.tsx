import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YutfiWorkspace | My Project Workspace",
  description: "A collection of my projects, development work and technical explorations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <div aria-hidden className="live-sunset" />
        {children}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.title-bar{width:3rem!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
