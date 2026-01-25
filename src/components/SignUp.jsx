import styles from "./styles.module.css";
import { User, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";

// SignUp component: Handles user sign-up form with name, email, and password inputs
export default function SignUp() {
  return (
    <div className={styles.background}>
      <div className={styles.card}>
        <h2 className={styles.title}>Sign Up</h2>
        <form action="" className={styles.container}>
          {/* Name input with icon */}
          <div className={styles.inputWrapper}>
            <User className={styles.icon} />
            <input
              type="text"
              name="name"
              id="name"
              className={styles.inputForm}
              placeholder="Name"
              required
            />
          </div>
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
            Sign Up
          </button>
          <span className={styles.link}>
            <p>
              Already have an account? <Link to="/">Sign In</Link>
            </p>
          </span>
        </form>
      </div>
    </div>
  );
}
