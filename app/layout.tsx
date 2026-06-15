import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import AnimatedLayout from "@/components/layout/AnimatedLayout";

export const metadata: Metadata = {
  title: "Content Intelligence",
  description: "AI-powered marketing creative analytics and optimization platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-surface">
        <Header />
        <main>
          <AnimatedLayout>{children}</AnimatedLayout>
        </main>
      </body>
    </html>
  );
}
