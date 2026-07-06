import styles from "./page.module.css";
import { JSX } from "react/jsx-runtime";
import Link from "next/link";

const element: JSX.Element = (
  <>
    <h1>Hola, Mundo!</h1>
    <h2>Son las {new Date().toTimeString()}</h2>
  </>
);

export default function Home() {
  return (
    <main className={styles.main}>
        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>
    

      <div className={styles.content}>
        {element}
      </div>
    </main>
  );
}