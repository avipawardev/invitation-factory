import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Marathi Invitation Studio | Marathi Wedding Cards & Video Invitations",
  description:
    "Create beautiful Marathi invitation cards and video invitations for weddings, engagements, grahapravesh, haldi-kumkum, naming ceremonies and more. ₹21 per card, Marathi Devanagari support, high-resolution export.",
  keywords: [
    "marathi invitation",
    "lagna patrika",
    "marathi wedding card",
    "marathi video invitation",
    "ganpati invitation",
    "devanagari fonts",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Chrome extensions can inject crxemulator attributes before hydration.
    <html lang="mr" className="h-full" suppressHydrationWarning>
      <body className="h-full">{children}</body>
    </html>
  );
}
