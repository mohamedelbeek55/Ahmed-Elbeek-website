import type { ReactNode } from "react";
import "@/app/globals.css";
import { cairo, plusJakarta } from "@/lib/fonts";
import { sharedViewport } from "@/lib/metadata";

export const viewport = sharedViewport;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cairo.variable} ${plusJakarta.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('elbeek-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-accent/30 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
