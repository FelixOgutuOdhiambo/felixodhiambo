import type { Metadata } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SITE_URL, SITE_NAME } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Data Ecosystem Specialist, Aviation`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Felix Ogutu Odhiambo is a senior data ecosystem specialist in aviation: data engineering, data science and BI across network planning, revenue management, operations, safety and CORSIA emissions. Microsoft Fabric, Python, SQL, Power BI.",
  authors: [{ name: SITE_NAME }],
  keywords: [
    "Data Ecosystem Specialist",
    "Aviation Data Scientist",
    "Aviation Data Engineer",
    "Airline Network Planning Analyst",
    "Revenue Management Analytics",
    "Business Intelligence",
    "Microsoft Fabric",
    "Power BI",
    "Python",
    "SQL",
    "CORSIA",
    "Nairobi",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} · Data Ecosystem Specialist, Aviation`,
    description:
      "Aviation data engineering, data science and BI: turning network, revenue, operations and emissions data into decisions.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · Data Ecosystem Specialist, Aviation`,
    description:
      "Aviation data engineering, data science and BI: turning network, revenue, operations and emissions data into decisions.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-svh flex flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={150}>
            <SiteChrome>{children}</SiteChrome>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
