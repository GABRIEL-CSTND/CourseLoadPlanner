import type { Metadata } from "next";
// Fonts come from npm (@fontsource), so the site serves the font files itself.
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo-narrow/400.css";
import "@fontsource/archivo-narrow/600.css";
import "@fontsource/archivo-narrow/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Load Planner",
  description: "Enroll in and drop CIT-U CPE courses and see your total units.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans text-ink">{children}</body>
    </html>
  );
}
