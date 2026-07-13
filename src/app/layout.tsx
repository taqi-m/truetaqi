import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import EasterEgg from "../components/EasterEgg/EasterEgg";

export const metadata: Metadata = {
  metadataBase: new URL("https://truetaqi.vercel.app"),
  title: "True Taqi | Native Android Developer",
  description:
    "Muhammad Taqi. Native Android Developer building fast apps with Kotlin and Jetpack Compose.",
  keywords: ["Android Developer", "Native Android", "Kotlin", "Jetpack Compose", "Mobile Developer"],
  authors: [{ name: "Muhammad Taqi" }],
  openGraph: {
    title: "True Taqi | Native Android Developer",
    description:
      "Muhammad Taqi. Native Android Developer building fast apps with Kotlin and Jetpack Compose.",
    type: "website",
    url: "https://truetaqi.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "True Taqi | Native Android Developer",
    description:
      "Muhammad Taqi. Native Android Developer building fast apps with Kotlin and Jetpack Compose.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <EasterEgg />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
