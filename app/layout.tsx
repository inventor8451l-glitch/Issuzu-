import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactFloat } from "@/components/contact-float";
import { MobileBar } from "@/components/mobile-bar";
import { CinematicIntro } from "@/components/cinematic-intro";

export const metadata: Metadata = {
  title: {
    default: "Isuzu Motors | East African Vehicle Marketplace",
    template: "%s | Isuzu Motors",
  },
  description:
    "Discover quality vehicles across East Africa or let our team source the right vehicle for you.",
  metadataBase: new URL("https://isuzu-gray.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ backgroundColor: "#050608", colorScheme: "dark" }}>
      <head>
        <style>{`
          html, body {
            margin: 0;
            min-height: 100%;
            background: #050608 !important;
          }
          body { background-color: #050608 !important; }
        `}</style>
      </head>
      <body style={{ backgroundColor: "#050608" }}>
        <CinematicIntro />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileBar />
        <ContactFloat />
      </body>
    </html>
  );
}
