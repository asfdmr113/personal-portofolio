import type { Metadata } from "next";
import "./globals.css";
import { PageTransition } from "@/components/ui/page-transition";

export const metadata: Metadata = {
  title: "Design Engineer Portfolio",
  description:
    "A sophisticated minimalist portfolio blending creative media and technical engineering case studies."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
