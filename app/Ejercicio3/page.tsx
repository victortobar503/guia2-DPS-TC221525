"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

type Operacion = "suma" | "resta" | "multi" | "div" | "pot" | "raiz";

export default function Home() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [historial, setHistorial] = useState<string[]>([]);

  const calcular = (op: Operacion): void => {

    setError(null);

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || (isNaN(b) && op !== "raiz")) {
      setError("Ingrese números válidos");
      return;
    }

    if (op === "div" && b === 0) {
      setError("Error: División por cero.");
      return;
    }

    if (op === "raiz" && a < 0) {
      setError("Error: No existe raíz real.");
      return;
    }

    let res = 0;
    let texto = "";

    switch(op){

      case "suma":
        res = a + b;
        texto = `${a} + ${b} = ${res}`;
        break;

      case "resta":
        res = a - b;
        texto = `${a} - ${b} = ${res}`;
        break;

      case "multi":
        res = a * b;
        texto = `${a} × ${b} = ${res}`;
        break;

      case "div":
        res = a / b;
        texto = `${a} ÷ ${b} = ${res}`;
        break;

      case "pot":
        res = Math.pow(a,b);
        texto = `${a} ^ ${b} = ${res}`;
        break;

      case "raiz":
        res = Math.sqrt(a);
        texto = `√${a} = ${res}`;
        break;

    }

    res = Math.round(res * 10000000000) / 10000000000;

    setResultado(String(res));

    setHistorial((prev)=>[texto,...prev]);

  };

  return (

    <main className={styles.main}>
        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>

      <div className={styles.calculadora}>

        <h2>Calculadora</h2>

        <input
          type="number"
          placeholder="Primer número"
          value={num1}
          onChange={(e)=>setNum1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Segundo número"
          value={num2}
          onChange={(e)=>setNum2(e.target.value)}
        />

        <div className={styles.botones}>

          <button onClick={()=>calcular("suma")}>Suma</button>

          <button onClick={()=>calcular("resta")}>Resta</button>

          <button onClick={()=>calcular("multi")}>Multiplicación</button>

          <button onClick={()=>calcular("div")}>División</button>

          <button onClick={()=>calcular("pot")}>Potencia</button>

          <button onClick={()=>calcular("raiz")}>Raíz</button>

        </div>

        <button
          className={styles.limpiar}
          onClick={()=>{
            setNum1("");
            setNum2("");
            setResultado(null);
            setError(null);
          }}
        >
          Limpiar
        </button>

        {resultado &&

          <p className={styles.resultado}>
            Resultado: {resultado}
          </p>

        }

        {error &&

          <p className={styles.error}>
            {error}
          </p>

        }

        <hr/>

        <h3>Historial</h3>

        <button
          className={styles.borrar}
          onClick={()=>setHistorial([])}
        >
          Borrar historial
        </button>

        <div className={styles.historial}>

          {

            historial.length===0 ?

            <p>No hay operaciones.</p>

            :

            historial.map((item,index)=>(

              <p key={index}>{item}</p>

            ))

          }

        </div>

      </div>

    </main>

  );

}