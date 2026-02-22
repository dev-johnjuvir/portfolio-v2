import Image from "next/image";
import styles from "./styles/page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>

        <div className={styles.intro}>
          <h1 className={styles.title}>Welcome to Next.js!</h1>
        </div>
        <div className={styles.ctas}>
        
        </div>
      </main>
    </div>
  );
}
