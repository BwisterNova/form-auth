import styles from "./styles.module.css";
import { User, LogOut } from "lucide-react";

// Dashboard component: Displays user dashboard after authentication
export default function Dashboard() {
  return (
    <div className={styles.dashboardBackground}>
      <div className={styles.dashboardCard}>
        <h1 className={styles.dashboardTitle}>Welcome to Your Dashboard</h1>
        <div className={styles.userInfo}>
          <User className={styles.userIcon} />
          <p className={styles.userText}>Hello, User!</p>
        </div>
        <p className={styles.description}>
          This is your personal dashboard. Here you can manage your account,
          view stats, and more.
        </p>
        <button className={styles.logoutButton}>
          <LogOut className={styles.logoutIcon} />
          Logout
        </button>
      </div>
    </div>
  );
}
