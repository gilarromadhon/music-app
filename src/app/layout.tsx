import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "../store/storeProvider";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "../components/site-navbar";
import Sidebar from "../components/site-sidebar";
import { ThemeProvider } from "next-themes";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Self-hosted by Next at build time. Weights match the classes in use: normal, medium, semibold, bold.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Music Dashboard",
  description: "SoundBank — stream, like and queue your favorite songs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads. */}
      <body className={`${poppins.variable} font-sans antialiased`} suppressHydrationWarning>
        <Theme>
          <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
            <StoreProvider>
              <div className="flex flex-row flex-1 h-screen text-white">
                <Navbar />
                <div className="flex-1 w-7/12">
                  <div className="h-full bg-zinc-50 dark:bg-zinc-900 backdrop-blur">{children}</div>
                </div>
                <Sidebar />
              </div>
            </StoreProvider>
          </ThemeProvider>
        </Theme>
        <SpeedInsights />
      </body>
    </html>
  );
}
