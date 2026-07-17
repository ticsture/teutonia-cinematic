import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TwV Teutonia zu Saarbrücken im BDIC",
  description: "Seit 1921: Gemeinschaft, Verantwortung und ein Zuhause in Saarbrücken-St. Arnual.",
  metadataBase: new URL("https://www.teutonia.saarland"),
  openGraph: {
    title: "Aus einem Zeichen wird ein Zuhause.",
    description: "TwV Teutonia zu Saarbrücken im BDIC · Seit 1921",
    images: ["/media/edit5up.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
