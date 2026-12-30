import type { HomePageProps } from "./types"
import styles from "./styles.module.css"

export function HomePage({ aboutLink }: HomePageProps) {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="sign-in-heading">
        <h1 id="sign-in-heading">Sign in</h1>
        <p className={styles.description}>Enter your email address to continue.</p>
        <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="email">Email address</label>
          <input
            autoComplete="email"
            id="email"
            name="email"
            placeholder="name@example.com"
            required
            type="email"
          />
          <button type="submit">Continue</button>
        </form>
        <footer className={styles.footer}>{aboutLink}</footer>
      </section>
    </main>
  )
}
