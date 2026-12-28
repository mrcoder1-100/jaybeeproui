import type { Metadata } from "next";
import "./globals.css";
import { JaybeeGuideWidget } from "@/components/shared/JaybeeGuideWidget";

export const metadata: Metadata = {
  title: "AdvocatePro — Powered by JAYBEE AI",
  description:
    "Don't Ask. It Already Understands. Intelligent document analysis, legal summarisation, drafting, and automated preparation powered by JAYBEE.",
};

const themeInitScript = `(function(){try{if(localStorage.getItem('advocatepro-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-transparent text-[#12202b] dark:text-[#edf3f7]">
        {children}
        <JaybeeGuideWidget />
      </body>
    </html>
  );
}
