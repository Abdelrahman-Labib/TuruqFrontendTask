/**
 * Root Layout — Server Component
 *
 * Theme strategy (per Next.js official docs — preventing-flash-before-hydration.md):
 * - A <script> in <head> runs synchronously during HTML parsing, BEFORE first paint.
 * - It reads "turuq-theme" from localStorage and sets data-theme on <html>.
 * - This prevents both the hydration error AND the flash-of-wrong-theme.
 * - suppressHydrationWarning on <html> tells React to accept whatever data-theme
 *   the script set, rather than throwing a mismatch error.
 * - No next-themes library needed — plain localStorage + CSS variables.
 */

import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: {
    default: "Turuq WMS — Warehouse Moderator App",
    template: "%s | Turuq WMS",
  },
  description:
    "A warehouse management system for moderators to view and manage product inventory efficiently.",
};

/** Inline script that applies saved theme before first paint — no flash, no hydration error */
const THEME_SCRIPT = `(function(){
  try {
    var t = localStorage.getItem("turuq-theme");
    if (t === "light" || t === "dark") {
      document.documentElement.setAttribute("data-theme", t);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch(e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /*
     * suppressHydrationWarning on <html>: the inline script mutates data-theme
     * before React hydrates. React would otherwise warn about the attribute
     * mismatch between server HTML and the DOM the script already changed.
     * This prop tells React to accept the DOM as-is for this element.
     */
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Apply saved theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="app-shell">
          {/* Persistent sidebar navigation */}
          <Sidebar />

          {/* Page content */}
          <main className="main-content">
            <div className="page-wrapper">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
