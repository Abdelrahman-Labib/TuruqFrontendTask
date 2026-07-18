/**
 * Root Page (/) — Server Component
 *
 * Displays 5 personal info cards for the warehouse moderator profile.
 * Data is hardcoded here since it's personal/static information.
 */

import type { Metadata } from "next";
import {
  User,
  Calendar,
  Mail,
  Phone,
  GraduationCap,
} from "lucide-react";
import ProfileCard from "@/components/profile/ProfileCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Home",
  description: "Abdelrahman Labib's moderator profile — Turuq Warehouse Management System.",
};

/** Personal profile data for the 5 cards */
const PROFILE_CARDS = [
  {
    label: "Name",
    value: "Abdelrahman Labib",
    icon: User,
  },
  {
    label: "Age",
    value: "29 years old",
    icon: Calendar,
  },
  {
    label: "Email Address",
    value: "abdolabib601@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone Number",
    value: "+20 106 769 2381",
    icon: Phone,
  },
  {
    label: "University & Graduation",
    value: "El-Shorouk Academy — Computer Science, 2018",
    icon: GraduationCap,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section ───────────────────────────── */}
      <header className={styles.hero}>
        <p className={styles.greeting}>Warehouse Moderator</p>
        <h1 className={styles.title}>
          Welcome, <span>Abdelrahman</span>
        </h1>
        <p className={styles.subtitle}>
          Your profile information is displayed below. Use the sidebar to
          navigate to the products inventory.
        </p>
      </header>

      {/* ── Profile Cards Grid ─────────────────────── */}
      <section aria-label="Moderator profile information">
        <div className={styles.grid}>
          {PROFILE_CARDS.map(({ label, value, icon }) => (
            <ProfileCard key={label} label={label} value={value} icon={icon} />
          ))}
        </div>
      </section>
    </>
  );
}
