import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const heading = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading", display: "swap" });

export const metadata: Metadata = {
  title: "YutfiWorkspace | My Project Workspace",
  description: "A collection of my projects, development work and technical explorations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={heading.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}try{if(!sessionStorage.getItem('yw-splash')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('splash-on')}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.title-bar{width:3rem!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
