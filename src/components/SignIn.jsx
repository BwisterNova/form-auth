import styles from "./styles.module.css";
import { Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";

// SignIn component: Handles user sign-in form with email and password inputs
export default function SignIn() {
  return (
    <div className={styles.background}>
      <div className={styles.card}>
        <h2 className={styles.title}>Sign In</h2>
        <form action="" className={styles.container}>
          {/* Email input with icon */}
          <div className={styles.inputWrapper}>
            <Mail className={styles.icon} />
            <input
              type="email"
              name="email"
              id="email"
              className={styles.inputForm}
              placeholder="Email"
              required
            />
          </div>
          {/* Password input with icon */}
          <div className={styles.inputWrapper}>
            <Lock className={styles.icon} />
            <input
              type="password"
              name="password"
              id="password"
              className={styles.inputForm}
              placeholder="Password"
              required
            />
          </div>
          <button type="submit" className={styles.submit}>
            Sign In
          </button>
          <span className={styles.link}>
            <p>
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </span>
        </form>
      </div>
    </div>
  );
}
