import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js forms protected by CleanTalk Anti-Spam",
  description:
    "Starter with a contact form and an order form checked server-side by CleanTalk Anti-Spam: sender reputation, message text and Bot Detector signals. No CAPTCHA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">
        {children}
        {/* CleanTalk Bot Detector: adds a hidden ct_bot_detector_event_token field to every form on the page. */}
        <Script src="https://moderate.cleantalk.org/ct-bot-detector-wrapper.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
