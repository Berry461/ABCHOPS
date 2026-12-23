import type { Metadata } from "next";
// Montserrat: static weights render sharper on Windows than a variable font, and match the logo wordmark.
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABCHOPS – Naija small chops, ordered online",
  description:
    "Order Nigerian small chops online from ABCHOPS: springrolls, samosa, puff-puff, chicken, meat pie and party packs for events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
