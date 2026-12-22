import type { Metadata, Viewport } from "next";
import { Geist, Hedvig_Letters_Serif } from "next/font/google";
import { profile } from "@/content/profile";
import { palette } from "@/lib/palette";
import { isProduction, siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Heads, figures and the wordmark. The face has one weight.
const hedvig = Hedvig_Letters_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hedvig",
  display: "swap",
});

const title = `${profile.name}, ${profile.jobTitle}`;
const description =
  "Senior software engineer building SaaS products with Java and Spring Boot on the back end and React and TypeScript on the front.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@mateussgn",
  },
  // Staging (GitHub Pages) must not compete with the real domain in search results.
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: palette.paper },
    { media: "(prefers-color-scheme: dark)", color: palette.paperDark },
  ],
  colorScheme: "light dark",
};

/**
 * Applies a theme the visitor picked earlier before the page paints, so it
 * never flashes the wrong colors. Without a stored pick, the CSS follows the
 * device setting.
 */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The theme script may set data-theme before React hydrates.
    <html lang="en" className={`${geist.variable} ${hedvig.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
