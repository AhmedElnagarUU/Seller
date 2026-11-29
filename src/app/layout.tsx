import type { Metadata } from "next";
import { Archivo, Geist_Mono, Inter, Instrument_Serif } from "next/font/google";
import { Inline } from "@/shared/layout/Inline";
import { AccountMenu } from "@/features/auth/components/AccountMenu";
import { getCurrentUser } from "@/features/auth/session";
import { NotificationBell } from "@/features/notifications/components/NotificationBell";
import { countUnreadNotifications } from "@/features/notifications/notification.service";
import { StoreFooter } from "@/shared/layout/StoreFooter";
import { StoreHeader } from "@/shared/layout/StoreHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bochke",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const FONT_VARIABLES = [inter, archivo, instrumentSerif, geistMono].map((font) => font.variable).join(" ");

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const unreadCount = user ? await countUnreadNotifications(user.id) : 0;
  return (
    <html lang="en" className={FONT_VARIABLES}>
      <body className="bg-background text-text flex min-h-screen flex-col font-sans antialiased">
        <StoreHeader
          accountSlot={
            <Inline>
              {user ? <NotificationBell unreadCount={unreadCount} /> : null}
              <AccountMenu user={user} />
            </Inline>
          }
        />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </body>
    </html>
  );
}
