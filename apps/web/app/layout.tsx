import { NavigationWheel } from "@/widgets/navigation-wheel/ui/navigation-wheel";
import { StyledComponentsRegistry } from "@/shared/lib/styled-components-registry";
import type { Metadata } from "next";
import "./globals.scss";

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
        <StyledComponentsRegistry>
          {children}
          <NavigationWheel />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
