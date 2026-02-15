import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LionMB | Premium Concrete Driveways",
  description:
    "Professional concrete driveway installation services. Quality craftsmanship, stunning designs, and lasting results for your home.",
  keywords: [
    "concrete driveways",
    "driveway installation",
    "concrete contractor",
    "stamped concrete",
    "decorative concrete",
    "residential concrete",
  ],
  openGraph: {
    title: "LionMB | Premium Concrete Driveways",
    description:
      "Professional concrete driveway installation services. Quality craftsmanship, stunning designs, and lasting results for your home.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
