"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

interface Credenciales {
  usuario: string;
  password: string;
}

const CREDENCIALES_VALIDAS: Credenciales = {
  usuario: "admin",
  password: "123456",
};

export default function EjercicioT3() {
  const [credenciales, setCredenciales] = useState<Credenciales>({
    usuario: "",
    password: "",
  });
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [esValido, setEsValido] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredenciales((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      credenciales.usuario === CREDENCIALES_VALIDAS.usuario &&
      credenciales.password === CREDENCIALES_VALIDAS.password
    ) {
      setMensaje(`¡Bienvenido, ${credenciales.usuario}!`);
      setEsValido(true);
    } else {
      setMensaje("Usuario o contraseña incorrectos.");
      setEsValido(false);
    }
  };

  return (
    <main className={styles.main}>
        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>
      <h1>Ejercicio T3 - Formulario de login tipado</h1>
      <p>Usuario: admin | Contraseña: 123456</p>

      <form onSubmit={handleSubmit} className={styles.formulario}>
        <input
          type="text"
          name="usuario"
          placeholder="Usuario"
          value={credenciales.usuario}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={credenciales.password}
          onChange={handleChange}
          className={styles.input}
        />

        <button type="submit">Iniciar sesión</button>
      </form>

      {mensaje && (
        <p className={esValido ? styles.exito : styles.error}>{mensaje}</p>
      )}
    </main>
  );
}