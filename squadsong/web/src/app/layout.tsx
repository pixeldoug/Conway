import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SquadSong — Turn your gaming sessions into music",
  description:
    "SquadSong listens to your Discord gaming sessions and generates a custom song from your squad's best moments.",
  openGraph: {
    title: "SquadSong",
    description: "Turn your gaming sessions into music",
    siteName: "SquadSong",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
