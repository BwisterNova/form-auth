import styles from "./styles.module.css";

export default function SiginUp() {
  return (
    <div className={styles.background}>
      <form action="" className={styles.container}>
        <input
          type="text"
          name="name"
          id=""
          className={styles.inputForm}
          placeholder="Name"
        />
        <input
          type="email"
          name="email"
          id=""
          className={styles.inputForm}
          placeholder="Email"
        />
        <input
          type="password"
          name="password"
          id=""
          className={styles.inputForm}
          placeholder="Password"
        />
        <button className={styles.submit}>Sign Up</button>
        <span>
          <p>
            Already have an account, <a href="/">SignIn</a>
          </p>
        </span>
      </form>
    </div>
  );
}
