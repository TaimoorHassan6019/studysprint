import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "A flashcard app that uses Leitner boxes to show your weakest cards first.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
