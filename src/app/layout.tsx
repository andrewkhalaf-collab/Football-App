import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "FootTrack - Live Football Scores",
  description: "Track live football scores, standings, and players.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Barlow:wght@400;500;600&family=Bebas+Neue&family=Nunito:wght@400;600;700&family=Cairo:wght@400;600;700&family=Teko:wght@400;600&family=Karla:wght@400;600&family=Exo+2:wght@400;600;700&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0 }}>
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
