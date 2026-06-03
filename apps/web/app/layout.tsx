import { NavigationWheel } from "@/widgets/navigation-wheel/ui/navigation-wheel";
import type { Metadata } from "next";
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
      <body suppressHydrationWarning>
        {children}
        <NavigationWheel />
      </body>
    </html>
  );
}
