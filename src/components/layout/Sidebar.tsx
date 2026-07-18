"use client";

/**
 * Sidebar — Client Component
 *
 * Needs to be a Client Component because it uses `usePathname`
 * to highlight the currently active nav link.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Settings,
  Users,
  BarChart3,
  Warehouse,
} from "lucide-react";
import styles from "./Sidebar.module.css";
import ThemeToggle from "./ThemeToggle";

/* ── Nav item definitions ─────────────────────────────────── */
const NAV_ITEMS = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
];

// Placeholder items that are not yet implemented
const PLACEHOLDER_ITEMS = [
  { label: "Dashboard", icon: BarChart3 },
  { label: "Team", icon: Users },
  { label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar} aria-label="Main navigation">
      {/* Brand */}
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <Warehouse size={18} color="#fff" strokeWidth={2.2} />
        </div>
        <div className={styles.brandName}>Turuq WMS</div>
        <div className={styles.brandSub}>Warehouse Manager</div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <span className={styles.navLabel}>Main</span>

        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          // Mark as active when path matches exactly (home) or starts with (products)
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`${styles.navLink} ${isActive ? styles.active : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={17} strokeWidth={2} />
              <span className={styles.navLinkText}>{label}</span>
            </Link>
          );
        })}

        <span className={styles.navLabel}>Upcoming</span>

        {/* Placeholder links for future pages */}
        {PLACEHOLDER_ITEMS.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className={styles.navLinkDisabled}
            title="Coming soon"
            aria-disabled="true"
          >
            <Icon size={17} strokeWidth={2} />
            <span className={styles.navLinkText}>{label}</span>
            <span className={styles.comingSoon}>Soon</span>
          </div>
        ))}
      </nav>

      {/* Theme toggle in sidebar footer */}
      <div className={styles.footer}>
        <ThemeToggle />
      </div>
    </aside>
  );
}
