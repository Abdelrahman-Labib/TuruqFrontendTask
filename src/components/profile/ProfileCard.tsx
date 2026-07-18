/**
 * ProfileCard — Server Component
 *
 * Displays a single personal info field in a styled card.
 * Accepts any Lucide icon component via the `icon` prop.
 */

import { LucideIcon } from "lucide-react";
import styles from "./ProfileCard.module.css";

interface ProfileCardProps {
  /** Short label shown above the value, e.g. "Email Address" */
  label: string;
  /** The actual value to display */
  value: string;
  /** Lucide icon component */
  icon: LucideIcon;
}

export default function ProfileCard({ label, value, icon: Icon }: ProfileCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.iconWrap} aria-hidden="true">
        <Icon size={20} strokeWidth={2} />
      </div>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </article>
  );
}
