import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Ejercicios de React - Guia 2 - TC221525</h1>

      <p>Seleccione el ejercicio que desea visualizar:</p>

      <div className={styles.botones}>
        <Link href="/Ejercicio1">
          <button>Ejercicio 1</button>
        </Link>
        <Link href="/Ejercicio2">
          <button>Ejercicio 2</button>
        </Link>
          <Link href="/Ejercicio3">
          <button>Ejercicio 3</button>
        </Link>
            <Link href="/Ejercicio4">
          <button>Ejercicio 4</button>
        </Link>
        <Link href="/EjercicioT1">
          <button>Ejercicio T1</button>
        </Link>
        <Link href="/EjercicioT2">
          <button>Ejercicio T2</button>
        </Link>
        <Link href="/EjercicioT3">
          <button>Ejercicio T3</button>
        </Link>
        
      </div>
    </main>
  );
}