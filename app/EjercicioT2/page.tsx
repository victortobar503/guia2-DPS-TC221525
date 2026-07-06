"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

type ConversionType = "CtoF" | "FtoC";

export default function EjercicioT2() {
  const [temperatura, setTemperatura] = useState<string>("");
  const [tipoConversion, setTipoConversion] = useState<ConversionType>("CtoF");
  const [resultado, setResultado] = useState<string | null>(null);

  const convertir = () => {
    const valor = parseFloat(temperatura);

    if (isNaN(valor)) {
      setResultado("Por favor ingresa un valor numérico válido.");
      return;
    }

    let conversion: number;

    if (tipoConversion === "CtoF") {
      conversion = (valor * 9) / 5 + 32;
      setResultado(`${valor}°C equivalen a ${conversion.toFixed(2)}°F`);
    } else {
      conversion = ((valor - 32) * 5) / 9;
      setResultado(`${valor}°F equivalen a ${conversion.toFixed(2)}°C`);
    }
  };

  return (
    <main className={styles.main}>
        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>
      <h1>Ejercicio T2 - Conversor de temperaturas</h1>
      <p>Ingresa una temperatura y selecciona el tipo de conversión.</p>

      <div className={styles.formulario}>
        <input
          type="number"
          placeholder="Ingresa la temperatura"
          value={temperatura}
          onChange={(e) => setTemperatura(e.target.value)}
          className={styles.input}
        />

        <select
          value={tipoConversion}
          onChange={(e) => setTipoConversion(e.target.value as ConversionType)}
          className={styles.select}
        >
          <option value="CtoF">Celsius a Fahrenheit</option>
          <option value="FtoC">Fahrenheit a Celsius</option>
        </select>

        <button onClick={convertir}>Convertir</button>
      </div>

      {resultado && <p className={styles.resultado}>{resultado}</p>}
    </main>
  );
}