import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discover Uttarakhand | The Land of Gods",
  description: "An immersive, digital travel experience through India's premier mountain state. Explore Nainital, Mussoorie, Rishikesh, Auli, and the Valley of Flowers through our interactive 3D map and real-time seasonal atmospheric simulator.",
  keywords: ["Uttarakhand Tourism", "Nainital", "Mussoorie", "Rishikesh", "Auli", "Valley of Flowers", "Himalayas", "Char Dham"],
  authors: [{ name: "Uttarakhand Tourism Board" }],
  openGraph: {
    title: "Discover Uttarakhand | The Land of Gods",
    description: "An immersive, digital travel experience through India's premier mountain state.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased h-full">
      <body className="min-h-full flex flex-col no-scrollbar">
        {children}
      </body>
    </html>
  );
}
