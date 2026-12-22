import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { BagPanel } from "@/components/bag-panel";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Menu } from "@/components/menu";
import { Providers } from "@/components/providers";
import { SearchPanel } from "@/components/search-panel";
import { shotSrc } from "@/lib/photos";
import "./globals.css";

const display = localFont({
  src: "../../node_modules/@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2",
  variable: "--font-display",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
});

const body = localFont({
  src: "../../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "400 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Croi, clothes cut loose, regular and slim", template: "%s, Croi" },
  description: "A demo fashion store: streetwear, casual and tailored clothes for women and men, in three cuts.",
  openGraph: {
    siteName: "Croi",
    type: "website",
    images: [
      { url: `${shotSrc({ photo: "puffer2", y: 0.3 }, "1200:630")}&w=1200&fm=jpg&q=80`, width: 1200, height: 630 },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e6e7ea" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#content"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-oxblood px-5 py-3 font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <aside aria-label="Notice" className="gutter bg-oxblood py-2 text-center text-sm text-white">
          Demo store, nothing is for sale.{" "}
          <Link href="/about/" className="font-semibold underline underline-offset-4">
            About this project
          </Link>
        </aside>
        <Providers>
          <Header />
          {children}
          <Footer />
          <Menu />
          <SearchPanel />
          <BagPanel />
        </Providers>
      </body>
    </html>
  );
}
