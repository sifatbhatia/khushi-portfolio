import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khushi — Digital Marketing That Grows Brands",
  description:
    "Khushi helps brands scale through data-driven digital marketing. SEO, paid ads, content strategy, and social media that deliver real ROI.",
  keywords: [
    "digital marketing",
    "SEO",
    "paid ads",
    "social media marketing",
    "content strategy",
    "Khushi",
  ],
  openGraph: {
    title: "Khushi — Digital Marketing That Grows Brands",
    description:
      "Data-driven digital marketing that delivers measurable growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        {children}
      </body>
    </html>
  );
}