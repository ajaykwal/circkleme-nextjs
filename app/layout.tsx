import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Circkleme - AI-Powered Event Management",
  description: "No more WhatsApp group chaos. Circkleme uses AI to manage guest lists, send invitations, track RSVPs, and reduce food waste for Indian weddings, birthdays, and family ceremonies.",
  keywords: ["AI event management", "digital invitations India", "RSVP tracking", "guest list management", "reduce food waste events", "WhatsApp alternative invitations"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
