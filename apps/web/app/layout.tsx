import type { Metadata } from "next";
import { NavigationWheel } from "@/components/navigation-wheel";
import "./globals.css";

export const metadata: Metadata = {
  title: "Музика порятунок душі | The Check",
  description: "Знайди улюблений трек на кожній музичній платформі."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uk">
      <body>
        {children}
        <NavigationWheel />
      </body>
    </html>
  );
}
