import styles from "./styles.module.css";

export default function SignIn() {
  return (
    <div className={styles.background}>
      <form action="" className={styles.container}>
        <input
          type="email"
          name="email"
          id=""
          className={styles.inputForm}
          placeholder="Name"
        />
        <input
          type="password"
          name="password"
          id=""
          className={styles.inputForm}
          placeholder="Passworrd"
        />
        <button className={styles.submit}>Sign In</button>
        <span>
          <p>
            Don't have an account, <a href="/signup">SignUp</a>
          </p>
        </span>
      </form>
    </div>
  );
}
