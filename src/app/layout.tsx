import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2월 1차 임원진회의",
  description: "header 2026 임원진회의 프레젠테이션",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
