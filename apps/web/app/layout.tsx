import { NavigationWheel } from "@/components/navigation-wheel";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Check | Link once. Play anywhere.",
  description: "Find the same track across Spotify, Apple Music, YouTube Music, and more."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uk">
      <body suppressHydrationWarning>
        <NavigationWheel />
        {children}
      </body>
    </html>
  );
}
