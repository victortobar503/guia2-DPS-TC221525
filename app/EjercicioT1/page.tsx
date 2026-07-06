"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

export default function EjercicioT1() {
  const [contador, setContador] = useState<number>(0);

  const incrementar = () => setContador((prev) => prev + 1);
  const decrementar = () => setContador((prev) => (prev > 0 ? prev - 1 : 0));

  return (
    <main className={styles.main}>

        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>
      <h1>Ejercicio T1 - Contador con TypeScript</h1>
      <p>El contador inicia en 0 y no puede ser negativo.</p>

      <div className={styles.contador}>{contador}</div>

      <div className={styles.botones}>
        <button onClick={decrementar}>Decrementar</button>
        <button onClick={incrementar}>Incrementar</button>
      </div>
    </main>
  );
}