import type { Metadata } from "next";
import "./globals.css";
import "./calendar.css";
import "./flow.css";
import "./editor.css";
export const metadata: Metadata = { title: "Klaviyo Reference — Demo marketing console", description: "A local, demo-only ecommerce marketing automation reference." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
