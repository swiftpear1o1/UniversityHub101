import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "University Shortlist Planner",
  description: "A source-linked university shortlist for a 36+ IB target across the UK, Canada, Singapore, Germany, India and Ireland.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}